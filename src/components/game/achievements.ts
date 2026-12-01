'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { AchievementId } from '@/content/game/types';

/**
 * Player achievements: rewards for HOW the visitor plays (exploring, persisting,
 * speedrunning, reaching out). They are separate from the career badges, which
 * are Philip's real milestones. Achievements are stored in their own key and
 * survive "restart from zero", like platform achievements do.
 */
export interface AchievementDef {
  id: AchievementId;
  icon: string;
  /** Secret achievements show as "???" until unlocked. */
  secret?: boolean;
}

/** Display order. */
export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'press-start', icon: '▶️' },
  { id: 'hello-world', icon: '💎' },
  { id: 'recruiter', icon: '🗺️' },
  { id: 'background-check', icon: '📄' },
  { id: 'time-traveler', icon: '⏪' },
  { id: 'first-try', icon: '🎯' },
  { id: 'never-give-up', icon: '🔁' },
  { id: 'full-tree', icon: '🌳' },
  { id: 'flawless', icon: '💯' },
  { id: 'completionist', icon: '🏆' },
  { id: 'next-level', icon: '🤝' },
  { id: 'word-of-mouth', icon: '📣' },
  { id: 'speedrunner', icon: '⚡', secret: true },
  { id: 'bunny-hop', icon: '🐇', secret: true },
];

/** Thresholds, kept here so the descriptions in the dictionaries stay in sync. */
export const CV_ERAS_FOR_BACKGROUND_CHECK = 5;
export const JUMPS_FOR_BUNNY_HOP = 100;
/** Walking straight to the end takes ~71 s of active play (dialogs pause the clock). */
export const SPEEDRUN_SECONDS = 80;

const STORAGE_KEY = 'cq-achievements-v1';

interface AchievementStore {
  /** id -> ISO date of unlock */
  unlocked: Partial<Record<AchievementId, string>>;
  /** eras whose mini-CV was opened (lifetime) */
  cvZones: number[];
  /** lifetime jump count */
  jumps: number;
}

function emptyStore(): AchievementStore {
  return { unlocked: {}, cvZones: [], jumps: 0 };
}

function loadStore(): AchievementStore {
  if (typeof window === 'undefined') return emptyStore();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    const p = JSON.parse(raw) as Partial<AchievementStore>;
    return {
      unlocked: p.unlocked && typeof p.unlocked === 'object' ? p.unlocked : {},
      cvZones: Array.isArray(p.cvZones) ? p.cvZones.filter((n) => typeof n === 'number') : [],
      jumps: typeof p.jumps === 'number' ? p.jumps : 0,
    };
  } catch {
    return emptyStore();
  }
}

function saveStore(s: AchievementStore) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable: achievements last for this visit only */
  }
}

/** Fire an Umami custom event when analytics is configured; no-op otherwise. */
export function trackGame(event: string, data: Record<string, string | number> = {}) {
  try {
    const payload: Record<string, string> = {};
    for (const [k, v] of Object.entries(data)) payload[k] = String(v);
    window.umami?.track(event, payload);
  } catch {
    /* analytics must never break the game */
  }
}

/**
 * Achievement state + side effects. Every function returned is stable, so it is
 * safe to call from engine callbacks created once at mount.
 */
export function useAchievements() {
  const storeRef = useRef<AchievementStore>(emptyStore());
  const [unlocked, setUnlocked] = useState<Partial<Record<AchievementId, string>>>({});
  const [toasts, setToasts] = useState<AchievementId[]>([]);

  // Load after mount (localStorage is client-only; avoids hydration mismatch)
  useEffect(() => {
    storeRef.current = loadStore();
    setUnlocked(storeRef.current.unlocked);
  }, []);

  const unlock = useCallback((id: AchievementId) => {
    const s = storeRef.current;
    if (s.unlocked[id]) return;
    s.unlocked = { ...s.unlocked, [id]: new Date().toISOString() };
    saveStore(s);
    setUnlocked(s.unlocked);
    setToasts((q) => [...q, id]);
    trackGame('game-achievement', { id });
  }, []);

  const recordCvZone = useCallback(
    (zone: number) => {
      const s = storeRef.current;
      if (!s.cvZones.includes(zone)) {
        s.cvZones = [...s.cvZones, zone];
        saveStore(s);
      }
      if (s.cvZones.length >= CV_ERAS_FOR_BACKGROUND_CHECK) unlock('background-check');
    },
    [unlock]
  );

  const recordJump = useCallback(() => {
    const s = storeRef.current;
    s.jumps += 1;
    if (s.jumps >= JUMPS_FOR_BUNNY_HOP) unlock('bunny-hop');
    else if (s.jumps % 10 === 0) saveStore(s); // persist periodically, not on every jump
  }, [unlock]);

  const dismissToast = useCallback(() => setToasts((q) => q.slice(1)), []);

  // Auto-dismiss the toast on screen. Keyed on the current id only, so new
  // unlocks joining the queue don't restart the visible toast's timer.
  const current = toasts[0] ?? null;
  useEffect(() => {
    if (!current) return;
    const t = setTimeout(dismissToast, 3000);
    return () => clearTimeout(t);
  }, [current, dismissToast]);

  return { unlocked, unlock, recordCvZone, recordJump, toast: current, dismissToast };
}
