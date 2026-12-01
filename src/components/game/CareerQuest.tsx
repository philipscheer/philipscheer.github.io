'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { GameDictionary, SkillTree } from '@/content/game';
import { zonePalettes } from '@/content/game';
import { CareerQuestEngine, type EngineZone } from './engine';
import { ACHIEVEMENTS, SPEEDRUN_SECONDS, trackGame, useAchievements } from './achievements';

type Overlay =
  | { kind: 'achievements' }
  | { kind: 'skill'; z: number; s: number }
  | { kind: 'boss'; z: number; phase: 'intro' | 'wrong' | 'result'; order: number[] }
  | { kind: 'badge'; z: number }
  | { kind: 'cv' }
  | { kind: 'map' }
  | { kind: 'final' };

const TREE_BADGE_CLASS: Record<SkillTree, string> = {
  dev: 'bg-sky-500/15 text-sky-500',
  mgmt: 'bg-amber-500/15 text-amber-500',
  biz: 'bg-emerald-500/15 text-emerald-500',
};

const STORAGE_KEY = 'cq-progress-v1';

interface SavedProgress {
  xp: number;
  collected: string[];
  defeated: number[];
  badges: string[];
  /** zones where the player gave a wrong answer in this run */
  wrong: number[];
}

function loadProgress(): SavedProgress {
  const empty: SavedProgress = { xp: 0, collected: [], defeated: [], badges: [], wrong: [] };
  if (typeof window === 'undefined') return empty;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty;
    const p = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      xp: typeof p.xp === 'number' ? p.xp : 0,
      collected: Array.isArray(p.collected) ? p.collected : [],
      defeated: Array.isArray(p.defeated) ? p.defeated : [],
      badges: Array.isArray(p.badges) ? p.badges : [],
      wrong: Array.isArray(p.wrong) ? p.wrong : [],
    };
  } catch {
    return empty;
  }
}

function shuffle(n: number): number[] {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function CareerQuest({
  dict,
  locale,
  linkedinUrl,
}: {
  dict: GameDictionary;
  locale: 'en' | 'pt';
  linkedinUrl: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<CareerQuestEngine | null>(null);

  const [started, setStarted] = useState(false);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [zone, setZone] = useState(0);
  const [saved] = useState<SavedProgress>(loadProgress);
  const [xp, setXp] = useState(saved.xp);
  const [collected, setCollected] = useState<Set<string>>(() => new Set(saved.collected));
  const [defeated, setDefeated] = useState<Set<number>>(() => new Set(saved.defeated));
  const [badges, setBadges] = useState<string[]>(saved.badges);
  const [wrong, setWrong] = useState<Set<number>>(() => new Set(saved.wrong));
  const [bossPromptZone, setBossPromptZone] = useState<number>(-1);
  const [copied, setCopied] = useState(false);
  const finishedRef = useRef(false);
  const collectedRef = useRef(collected);
  const defeatedRef = useRef(defeated);
  collectedRef.current = collected;
  defeatedRef.current = defeated;

  const ach = useAchievements();
  /** last zone seen by the engine; used to detect walking back in time */
  const prevZoneRef = useRef(0);
  /** fast-travel used this session (disqualifies the speedrun) */
  const mapUsedRef = useRef(false);
  /** zones already reported to analytics this session */
  const reachedRef = useRef<Set<number>>(new Set());

  const totalSkills = useMemo(
    () => dict.zones.reduce((acc, z) => acc + z.skills.length, 0),
    [dict.zones]
  );
  const totalBadges = useMemo(() => dict.zones.filter((z) => z.badge).length, [dict.zones]);
  const totalBosses = useMemo(() => dict.zones.filter((z) => z.boss).length, [dict.zones]);
  const unlockedCount = ACHIEVEMENTS.filter((a) => ach.unlocked[a.id]).length;

  // Engine lifecycle
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engineZones: EngineZone[] = dict.zones.map((z) => ({
      year: z.year,
      company: z.company,
      skillTrees: z.skills.map((s) => s.tree),
      hasBoss: Boolean(z.boss),
      bossName: z.boss?.name ?? '',
    }));

    const engine = new CareerQuestEngine(canvas, engineZones, zonePalettes, {
      onSkillTouch: (z, s) => {
        setCollected((prev) => {
          if (prev.has(`${z}:${s}`)) return prev;
          setXp((x) => x + 10);
          return new Set(prev).add(`${z}:${s}`);
        });
        setOverlay({ kind: 'skill', z, s });
        ach.unlock('hello-world');
      },
      onBossRange: (z, inRange) => setBossPromptZone(inRange ? z : -1),
      onBossInteract: (z) =>
        setOverlay({ kind: 'boss', z, phase: 'intro', order: shuffle(dict.zones[z].boss?.options.length ?? 3) }),
      onZoneChange: (z) => {
        if (z < prevZoneRef.current) ach.unlock('time-traveler');
        prevZoneRef.current = z;
        setZone(z);
        if (!reachedRef.current.has(z)) {
          reachedRef.current.add(z);
          trackGame('game-zone', { zone: dict.zones[z]?.id ?? z });
        }
      },
      onJump: () => ach.recordJump(),
      onFinish: () => {
        if (!finishedRef.current) {
          finishedRef.current = true;
          const seconds = Math.round(engineRef.current?.playTime ?? 0);
          if (!mapUsedRef.current && seconds > 0 && seconds < SPEEDRUN_SECONDS) ach.unlock('speedrunner');
          trackGame('game-finish', { seconds, map: mapUsedRef.current ? 'yes' : 'no' });
          setOverlay({ kind: 'final' });
        }
      },
    });
    engineRef.current = engine;
    engine.start();
    // Restore saved progress (also protects against dev double-mount)
    engine.restoreState(collectedRef.current, defeatedRef.current);
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dict]);

  // Pause while any overlay is open or before the start
  useEffect(() => {
    const engine = engineRef.current;
    if (engine) engine.paused = !started || overlay !== null;
  }, [started, overlay]);

  // Persist progress
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          xp,
          collected: Array.from(collected),
          defeated: Array.from(defeated),
          badges,
          wrong: Array.from(wrong),
        } satisfies SavedProgress)
      );
    } catch {
      /* storage unavailable — progress is session-only */
    }
  }, [xp, collected, defeated, badges, wrong]);

  // Progress-based achievements (also granted for progress restored from a save)
  useEffect(() => {
    const trees = new Map<string, { total: number; got: number }>();
    dict.zones.forEach((z, zi) =>
      z.skills.forEach((s, si) => {
        const t = trees.get(s.tree) ?? { total: 0, got: 0 };
        t.total += 1;
        if (collected.has(`${zi}:${si}`)) t.got += 1;
        trees.set(s.tree, t);
      })
    );
    if (Array.from(trees.values()).some((t) => t.total > 0 && t.got === t.total)) ach.unlock('full-tree');
    if (collected.size >= totalSkills && defeated.size >= totalBosses) ach.unlock('completionist');
  }, [collected, defeated, dict.zones, totalSkills, totalBosses, ach.unlock]);

  const closeOverlay = useCallback(() => setOverlay(null), []);

  // autoFocus on a bottom button scrolls long dialogs (map, achievements) to the
  // end; keep the focus for keyboard users but show the dialog from the top.
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
  }, [overlay?.kind]);

  // Keyboard on overlays: Escape closes; Enter/Space confirms the primary action
  useEffect(() => {
    if (!overlay) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeOverlay();
        return;
      }
      // Digits 1..N answer the boss question directly
      if (overlay.kind === 'boss' && overlay.phase === 'intro' && /^[1-9]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < overlay.order.length) {
          e.preventDefault();
          answerBoss(overlay.z, idx, overlay.order);
        }
        return;
      }
      if (e.key !== 'Enter' && e.key !== ' ') return;
      // A focused button/link already handles Enter/Space natively — avoid double fire
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'BUTTON' || tag === 'A') return;
      e.preventDefault();
      if (overlay.kind === 'boss') {
        if (overlay.phase === 'result') afterBossResult(overlay.z);
        else if (overlay.phase === 'wrong') {
          const boss = dict.zones[overlay.z].boss!;
          setOverlay({ kind: 'boss', z: overlay.z, phase: 'intro', order: shuffle(boss.options.length) });
        }
        // intro: an answer must be chosen explicitly
      } else {
        closeOverlay();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overlay, closeOverlay]);

  const answerBoss = (z: number, displayIdx: number, order: number[]) => {
    const boss = dict.zones[z].boss;
    if (!boss) return;
    if (order[displayIdx] === boss.correct) {
      engineRef.current?.markBossDefeated(z);
      const nowDefeated = new Set(defeated).add(z);
      setDefeated(nowDefeated);
      setXp((prev) => prev + 25);
      setOverlay({ kind: 'boss', z, phase: 'result', order });
      ach.unlock(wrong.has(z) ? 'never-give-up' : 'first-try');
      // Only granted on a live defeat, so pre-achievement saves can't claim it
      if (nowDefeated.size >= totalBosses && wrong.size === 0) ach.unlock('flawless');
      trackGame('game-boss', { zone: dict.zones[z].id, retried: wrong.has(z) ? 'yes' : 'no' });
    } else {
      setWrong((prev) => new Set(prev).add(z));
      setOverlay({ kind: 'boss', z, phase: 'wrong', order });
    }
  };

  const afterBossResult = (z: number) => {
    const badge = dict.zones[z].badge;
    if (badge && !badges.includes(badge.id)) {
      trackGame('game-badge', { id: badge.id });
      setBadges((prev) => [...prev, badge.id]);
      setOverlay({ kind: 'badge', z });
    } else {
      closeOverlay();
    }
  };

  const travel = (z: number) => {
    mapUsedRef.current = true;
    prevZoneRef.current = z; // a teleport is not "walking back in time"
    ach.unlock('recruiter');
    trackGame('game-travel', { zone: dict.zones[z].id });
    engineRef.current?.teleport(z);
    setZone(z);
    setStarted(true);
    finishedRef.current = false;
    closeOverlay();
  };

  const shareResult = async () => {
    const text = dict.final.shareText
      .replace('{skills}', `${collected.size}/${totalSkills}`)
      .replace('{badges}', `${badges.length}/${totalBadges}`)
      .replace('{achievements}', `${unlockedCount}/${ACHIEVEMENTS.length}`)
      .replace('{url}', `https://philipscheer.github.io/${locale}/play/`);
    try {
      await navigator.clipboard.writeText(text);
      ach.unlock('word-of-mouth');
      trackGame('game-share');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const resetRun = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* noop */
    }
    window.location.reload();
  };

  const startGame = (withMap: boolean) => {
    setStarted(true);
    if (withMap) setOverlay({ kind: 'map' });
    ach.unlock('press-start');
    trackGame('game-start', { mode: withMap ? 'map' : 'play' });
  };

  const openCv = () => {
    setOverlay({ kind: 'cv' });
    ach.recordCvZone(zone);
  };

  const ctaClick = (type: 'contact' | 'resume' | 'linkedin') => {
    ach.unlock('next-level');
    trackGame('game-cta', { type });
  };

  const zoneData = dict.zones[zone] ?? dict.zones[0];
  const earnedBadges = dict.zones.filter((z) => z.badge && badges.includes(z.badge.id));

  const btnPrimary =
    'rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-fg transition hover:bg-primary-hover';
  const btnSecondary =
    'rounded-lg border border-line/15 px-5 py-2.5 text-sm font-semibold text-fg transition hover:border-primary hover:text-primary';

  return (
    <div className="relative mt-8 overflow-hidden rounded-2xl border border-line/10 bg-[#0b1120]">
      {/* Stage */}
      <div className="relative h-[420px] w-full md:h-[500px]" aria-label={dict.ui.startTitle}>
        <canvas ref={canvasRef} className="absolute inset-0" role="img" aria-label={dict.page.intro} />

        {/* HUD */}
        {started && (
          <>
            <div className="pointer-events-none absolute left-3 top-3 rounded-lg bg-black/55 px-3 py-2 font-mono text-xs text-white backdrop-blur-sm">
              <div className="font-bold">{zoneData.year}</div>
              <div className="opacity-80">{zoneData.company}</div>
            </div>
            <div className="absolute right-3 top-3 flex max-w-[68%] flex-wrap items-center justify-end gap-2">
              <div className="pointer-events-none rounded-lg bg-black/55 px-3 py-2 font-mono text-xs text-white backdrop-blur-sm">
                {dict.ui.hudXp} {xp} · {dict.ui.hudSkills} {collected.size}/{totalSkills}
                {earnedBadges.length > 0 && (
                  <span className="ml-1">
                    {earnedBadges.map((z) => (
                      <span key={z.badge!.id} title={z.badge!.name}>
                        {z.badge!.icon}
                      </span>
                    ))}
                  </span>
                )}
              </div>
              <button
                onClick={() => setOverlay({ kind: 'map' })}
                className="rounded-lg bg-black/55 px-3 py-2 font-mono text-xs font-bold text-white backdrop-blur-sm transition hover:bg-black/75"
              >
                {dict.ui.hudMap}
              </button>
              <button
                onClick={openCv}
                className="rounded-lg bg-black/55 px-3 py-2 font-mono text-xs font-bold text-white backdrop-blur-sm transition hover:bg-black/75"
              >
                {dict.ui.hudCv}
              </button>
              <button
                onClick={() => setOverlay({ kind: 'achievements' })}
                aria-label={`${dict.ui.achievementsBtn} ${unlockedCount}/${ACHIEVEMENTS.length}`}
                className="rounded-lg bg-black/55 px-3 py-2 font-mono text-xs font-bold text-white backdrop-blur-sm transition hover:bg-black/75"
              >
                🏆 {unlockedCount}/{ACHIEVEMENTS.length}
              </button>
            </div>

            {/* Boss prompt */}
            {bossPromptZone >= 0 && overlay === null && (
              <button
                onClick={() => engineRef.current?.interact()}
                className="absolute bottom-24 left-1/2 -translate-x-1/2 animate-pulse rounded-lg bg-red-600/90 px-4 py-2 font-mono text-sm font-bold text-white shadow-lg transition hover:bg-red-500 motion-reduce:animate-none md:bottom-16"
              >
                ⚔ {dict.zones[bossPromptZone].boss?.name} — {dict.ui.bossPrompt}
              </button>
            )}

            {/* Touch controls (any coarse-pointer device, including tablets) */}
            <div className="absolute inset-x-0 bottom-3 hidden items-end justify-between px-4 [@media(pointer:coarse)]:flex">
              <div className="flex gap-2">
                <TouchBtn label="◀" aria={dict.ui.touchLeft} onDown={() => engineRef.current?.setMove(-1)} onUp={() => engineRef.current?.setMove(0)} />
                <TouchBtn label="▶" aria={dict.ui.touchRight} onDown={() => engineRef.current?.setMove(1)} onUp={() => engineRef.current?.setMove(0)} />
              </div>
              <div className="flex gap-2">
                <TouchBtn label="⤒" aria={dict.ui.touchJump} onDown={() => engineRef.current?.jump()} />
                <TouchBtn label="E" aria={dict.ui.touchAction} onDown={() => engineRef.current?.interact()} />
              </div>
            </div>
          </>
        )}

        {/* Title screen */}
        {!started && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/60 px-6 text-center backdrop-blur-[2px]">
            <h2 className="font-mono text-3xl font-black tracking-widest text-white md:text-5xl">
              {dict.ui.startTitle}
            </h2>
            <p className="max-w-xl text-sm text-white/85 md:text-base">{dict.ui.tagline}</p>
            <div className="max-w-md rounded-xl bg-black/45 p-4 text-left">
              <div className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-white/70">
                {dict.ui.howTitle}
              </div>
              <ul className="space-y-1 text-xs leading-relaxed text-white/80 md:text-sm">
                {dict.ui.how.map((h) => (
                  <li key={h}>· {h}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => startGame(false)}
                autoFocus
                className={`${btnPrimary} animate-pulse font-mono motion-reduce:animate-none`}
              >
                ▶ {dict.ui.startBtn}
              </button>
              <button
                onClick={() => startGame(true)}
                className="rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/60"
              >
                {dict.ui.openMapBtn}
              </button>
            </div>
            <p className="max-w-md text-xs text-white/60">{dict.ui.recruiterNote}</p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
              <button
                onClick={() => setOverlay({ kind: 'achievements' })}
                className="text-xs font-semibold text-white/60 underline-offset-2 transition hover:text-white hover:underline"
              >
                🏆 {dict.ui.achievementsBtn} {unlockedCount}/{ACHIEVEMENTS.length}
              </button>
              {(collected.size > 0 || badges.length > 0 || xp > 0) && (
                <button
                  onClick={resetRun}
                  className="text-xs font-semibold text-white/60 underline-offset-2 transition hover:text-white hover:underline"
                >
                  ↻ {dict.ui.resetBtn}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Achievement toast: non-blocking, announced politely to screen readers */}
        <div
          className={`pointer-events-none absolute inset-x-0 z-20 flex justify-center px-4 ${
            overlay ? 'top-1' : 'top-24 md:top-16'
          }`}
          aria-live="polite"
        >
          {ach.toast && (
            <button
              key={ach.toast}
              onClick={ach.dismissToast}
              className="pointer-events-auto flex items-center gap-3 rounded-xl border border-amber-400/50 bg-black/80 px-4 py-2.5 text-left shadow-xl backdrop-blur-sm motion-safe:animate-[cq-toast_0.35s_ease-out]"
            >
              <span className="text-2xl leading-none" aria-hidden="true">
                {ACHIEVEMENTS.find((a) => a.id === ach.toast)?.icon}
              </span>
              <span>
                <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  🏆 {dict.ui.achievementUnlocked}
                </span>
                <span className="block text-sm font-bold text-white">{dict.achievements[ach.toast].name}</span>
              </span>
            </button>
          )}
        </div>

        {/* Overlays */}
        {overlay && (
          <div
            className="absolute inset-0 z-10 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
          >
            <div
              ref={dialogRef}
              className="max-h-full w-full max-w-lg overflow-y-auto rounded-2xl border border-line/10 bg-bg p-6 shadow-2xl"
            >
              {overlay.kind === 'skill' && (() => {
                const skill = dict.zones[overlay.z].skills[overlay.s];
                return (
                  <div className="text-center">
                    <div className="text-xs font-bold uppercase tracking-widest text-primary">
                      {dict.ui.skillUnlocked} · +10 {dict.ui.hudXp}
                    </div>
                    <div className="mt-3 text-2xl font-black text-fg">{skill.name}</div>
                    <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${TREE_BADGE_CLASS[skill.tree]}`}>
                      {dict.ui.trees[skill.tree]}
                    </span>
                    <p className="mt-3 text-sm text-muted">{skill.evidence}</p>
                    <button onClick={closeOverlay} autoFocus className={`${btnPrimary} mt-5`}>
                      {dict.ui.continueBtn}
                    </button>
                  </div>
                );
              })()}

              {overlay.kind === 'boss' && (() => {
                const boss = dict.zones[overlay.z].boss!;
                return (
                  <div>
                    <div className="text-center text-xs font-bold uppercase tracking-widest text-red-500">
                      {dict.ui.bossChallenge}
                    </div>
                    <div className="mt-2 text-center font-mono text-xl font-black text-fg md:text-2xl">
                      {boss.name}
                    </div>
                    {overlay.phase === 'intro' && (
                      <>
                        <p className="mt-3 text-sm italic text-muted">{boss.intro}</p>
                        <p className="mt-4 text-sm font-semibold text-fg">{boss.question}</p>
                        <div className="mt-4 space-y-2">
                          {overlay.order.map((optIdx, i) => (
                            <button
                              key={boss.options[optIdx]}
                              onClick={() => answerBoss(overlay.z, i, overlay.order)}
                              className="w-full rounded-lg border border-line/15 px-4 py-3 text-left text-sm text-fg transition hover:border-primary hover:text-primary"
                            >
                              {i + 1}. {boss.options[optIdx]}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                    {overlay.phase === 'wrong' && (
                      <div className="mt-4 text-center">
                        <div className="text-lg font-bold text-fg">{dict.ui.wrongTitle}</div>
                        <p className="mt-2 text-sm text-muted">💡 {boss.hint}</p>
                        <button
                          onClick={() =>
                            setOverlay({
                              kind: 'boss',
                              z: overlay.z,
                              phase: 'intro',
                              order: shuffle(boss.options.length),
                            })
                          }
                          autoFocus
                          className={`${btnPrimary} mt-5`}
                        >
                          {dict.ui.tryAgain}
                        </button>
                      </div>
                    )}
                    {overlay.phase === 'result' && (
                      <div className="mt-4 text-center">
                        <div className="text-lg font-bold text-primary">
                          ✓ {dict.ui.victoryTitle} · +25 {dict.ui.hudXp}
                        </div>
                        <p className="mt-3 rounded-xl border border-primary/25 bg-primary/5 p-4 text-sm font-medium text-fg">
                          {boss.result}
                        </p>
                        <button onClick={() => afterBossResult(overlay.z)} autoFocus className={`${btnPrimary} mt-5`}>
                          {dict.ui.continueBtn}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()}

              {overlay.kind === 'badge' && (() => {
                const badge = dict.zones[overlay.z].badge!;
                return (
                  <div className="text-center">
                    <div className="text-xs font-bold uppercase tracking-widest text-amber-500">
                      {dict.ui.badgeEarned}
                    </div>
                    <div className="mt-3 text-5xl">{badge.icon}</div>
                    <div className="mt-2 text-2xl font-black text-fg">{badge.name}</div>
                    <p className="mt-3 text-sm text-muted">{badge.desc}</p>
                    <button onClick={closeOverlay} autoFocus className={`${btnPrimary} mt-5`}>
                      {dict.ui.continueBtn}
                    </button>
                  </div>
                );
              })()}

              {overlay.kind === 'cv' && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-primary">
                    {dict.ui.cvTitle} · {zoneData.year}
                  </div>
                  <div className="mt-2 text-xl font-black text-fg">{zoneData.company}</div>
                  <div className="text-sm font-medium text-muted">{zoneData.role}</div>
                  <ul className="mt-4 space-y-2">
                    {zoneData.miniCv.map((b) => (
                      <li key={b} className="flex gap-2 text-sm leading-relaxed text-muted">
                        <span className="text-primary">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <button onClick={closeOverlay} autoFocus className={`${btnSecondary} mt-5`}>
                    {dict.ui.closeBtn}
                  </button>
                </div>
              )}

              {overlay.kind === 'map' && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-primary">
                    {dict.ui.mapTitle}
                  </div>
                  <p className="mt-1 text-xs text-muted">{dict.ui.mapHint}</p>
                  <div className="mt-4 space-y-1.5">
                    {dict.zones.map((z, i) => (
                      <button
                        key={z.id}
                        onClick={() => travel(i)}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition hover:border-primary ${
                          i === zone ? 'border-primary/50 bg-primary/5' : 'border-line/10'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-fg">
                            {z.company}
                            {z.badge && badges.includes(z.badge.id) && (
                              <span className="ml-1">{z.badge.icon}</span>
                            )}
                          </div>
                          <div className="truncate text-xs text-muted">{z.role}</div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="font-mono text-xs font-bold text-muted">{z.year}</div>
                          <div className="text-xs font-semibold text-primary">
                            {dict.ui.travelBtn} →
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <button onClick={closeOverlay} autoFocus className={`${btnSecondary} mt-4`}>
                    {dict.ui.closeBtn}
                  </button>
                </div>
              )}

              {overlay.kind === 'achievements' && (
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="text-xs font-bold uppercase tracking-widest text-primary">
                      {dict.ui.achievementsTitle}
                    </div>
                    <div className="font-mono text-sm font-black text-fg">
                      {unlockedCount}/{ACHIEVEMENTS.length}
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-muted">{dict.ui.achievementsHint}</p>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {ACHIEVEMENTS.map((a) => {
                      const done = Boolean(ach.unlocked[a.id]);
                      const hidden = a.secret && !done;
                      const text = dict.achievements[a.id];
                      return (
                        <li
                          key={a.id}
                          className={`flex items-start gap-3 rounded-lg border p-3 ${
                            done ? 'border-primary/40 bg-primary/5' : 'border-line/10 opacity-60'
                          }`}
                        >
                          <span className={`text-2xl leading-none ${done ? '' : 'grayscale'}`} aria-hidden="true">
                            {hidden ? '❔' : a.icon}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-fg">
                              {hidden ? '???' : text.name}
                              <span className="sr-only"> · {done ? '✓' : '✗'}</span>
                            </div>
                            <div className="text-xs leading-snug text-muted">
                              {hidden ? dict.ui.secretAchievement : text.desc}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  <button onClick={closeOverlay} autoFocus className={`${btnSecondary} mt-4`}>
                    {dict.ui.closeBtn}
                  </button>
                </div>
              )}

              {overlay.kind === 'final' && (
                <div className="text-center">
                  <div className="text-4xl">🏁</div>
                  <div className="mt-2 text-2xl font-black text-fg">{dict.final.title}</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{dict.final.body}</p>
                  <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <Stat label={dict.final.statsXp} value={String(xp)} />
                    <Stat label={dict.final.statsSkills} value={`${collected.size}/${totalSkills}`} />
                    <Stat label={dict.final.statsBadges} value={`${badges.length}/${totalBadges}`} />
                    <Stat label={dict.final.statsAchievements} value={`${unlockedCount}/${ACHIEVEMENTS.length}`} />
                  </div>
                  <div className="mt-6 flex flex-col gap-2">
                    <a href={`/${locale}/contact/`} onClick={() => ctaClick('contact')} className={btnPrimary}>
                      {dict.final.ctaContact}
                    </a>
                    <a
                      href={`/resume/philip-scheer-cv-${locale}.pdf`}
                      download
                      onClick={() => ctaClick('resume')}
                      className={btnSecondary}
                    >
                      {dict.final.ctaResume}
                    </a>
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => ctaClick('linkedin')}
                      className={btnSecondary}
                    >
                      {dict.final.ctaLinkedin}
                    </a>
                    <button onClick={shareResult} className={btnSecondary}>
                      {copied ? `✓ ${dict.ui.shareCopied}` : `⧉ ${dict.ui.shareBtn}`}
                    </button>
                    <div className="mt-1 flex items-center justify-center gap-4">
                      <button
                        onClick={closeOverlay}
                        className="text-xs font-semibold text-muted transition hover:text-primary"
                      >
                        {dict.ui.closeBtn}
                      </button>
                      <button
                        onClick={resetRun}
                        className="text-xs font-semibold text-muted transition hover:text-primary"
                      >
                        ↻ {dict.final.replay}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line/10 p-3">
      <div className="font-mono text-lg font-black text-primary">{value}</div>
      <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">
        {label}
      </div>
    </div>
  );
}

function TouchBtn({
  label,
  aria,
  onDown,
  onUp,
}: {
  label: string;
  aria: string;
  onDown: () => void;
  onUp?: () => void;
}) {
  return (
    <button
      aria-label={aria}
      className="h-14 w-14 select-none rounded-full bg-white/15 font-mono text-xl font-bold text-white backdrop-blur-sm active:bg-white/30"
      onPointerDown={(e) => {
        e.preventDefault();
        onDown();
      }}
      onPointerUp={onUp}
      onPointerLeave={onUp}
      onPointerCancel={onUp}
      onContextMenu={(e) => e.preventDefault()}
    >
      {label}
    </button>
  );
}
