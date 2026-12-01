export type SkillTree = 'dev' | 'mgmt' | 'biz';

export interface GameSkill {
  id: string;
  name: string;
  tree: SkillTree;
  evidence: string;
}

export interface GameBoss {
  name: string;
  intro: string;
  question: string;
  options: string[];
  correct: number;
  hint: string;
  result: string;
}

export interface GameBadge {
  id: string;
  icon: string;
  name: string;
  desc: string;
}

/** Player achievements (how the visitor plays) — distinct from career badges. */
export type AchievementId =
  | 'press-start'
  | 'hello-world'
  | 'recruiter'
  | 'background-check'
  | 'time-traveler'
  | 'first-try'
  | 'never-give-up'
  | 'full-tree'
  | 'flawless'
  | 'completionist'
  | 'next-level'
  | 'word-of-mouth'
  | 'speedrunner'
  | 'bunny-hop';

export interface GameZone {
  id: string;
  year: string;
  company: string;
  role: string;
  miniCv: string[];
  skills: GameSkill[];
  boss?: GameBoss;
  badge?: GameBadge;
}

export interface GameDictionary {
  page: { title: string; intro: string; noscript: string };
  ui: {
    startTitle: string;
    tagline: string;
    howTitle: string;
    how: string[];
    recruiterNote: string;
    startBtn: string;
    openMapBtn: string;
    hudXp: string;
    hudSkills: string;
    hudMap: string;
    hudCv: string;
    bossPrompt: string;
    skillUnlocked: string;
    badgeEarned: string;
    bossChallenge: string;
    wrongTitle: string;
    tryAgain: string;
    victoryTitle: string;
    continueBtn: string;
    closeBtn: string;
    mapTitle: string;
    mapHint: string;
    travelBtn: string;
    cvTitle: string;
    shareBtn: string;
    shareCopied: string;
    resetBtn: string;
    trees: Record<SkillTree, string>;
    touchLeft: string;
    touchRight: string;
    touchJump: string;
    touchAction: string;
    achievementsBtn: string;
    achievementsTitle: string;
    achievementsHint: string;
    achievementUnlocked: string;
    secretAchievement: string;
  };
  achievements: Record<AchievementId, { name: string; desc: string }>;
  final: {
    title: string;
    body: string;
    statsXp: string;
    statsSkills: string;
    statsBadges: string;
    statsAchievements: string;
    ctaContact: string;
    ctaResume: string;
    ctaLinkedin: string;
    replay: string;
    shareText: string;
  };
  zones: GameZone[];
}
