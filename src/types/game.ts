export type LanguageCode = 'en' | 'hi' | 'ne' | 'ja' | 'fr';

export type GameState =
  | 'LANGUAGE_SELECT'
  | 'TITLE_MENU'
  | 'PLAYING'
  | 'DIALOGUE'
  | 'WISDOM_COUNSEL'
  | 'KATHA_PLAYER'
  | 'PAUSED'
  | 'JOURNAL'
  | 'QUESTS'
  | 'DAY_SUMMARY';

export type TimePhase =
  | 'BRAHMAMUHURTA'
  | 'PRATAH_SEVA'
  | 'SATSANG_SABHA'
  | 'SANDHYA_AARTI';

export type CameraMode = 'FOLLOW' | 'ASAN_DARBAR' | 'ORBIT_KELI_KUNJ';

export type MoveDirection = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface Meters {
  shanti: number; // Inner Peace (0-100)
  karuna: number; // Compassion & Seva (0-100)
  bhakti: number; // Devotion & Naam Jap (0-100)
  prana: number; // Physical Vitality (0-100)
}

export interface MeterDelta {
  shanti?: number;
  karuna?: number;
  bhakti?: number;
  prana?: number;
}

export interface DialogueChoice {
  id: string;
  label: string;
  tone: 'Wisdom' | 'Firm Truth' | 'Gentle Empathy';
  maharajReply: string;
  teachingTitle: string;
  teachingQuote: string;
  delta: MeterDelta;
  isOptimal: boolean;
}

export interface SeekerScenario {
  id: string;
  name: string;
  role: string;
  locationLabel: string;
  // World coordinates in 3D scene (meters): X east-west, Z north-south
  x: number;
  z: number;
  imageUrl: string;
  question: string;
  context: string;
  choices: DialogueChoice[];
}

export type SevaType =
  | 'DIYA'
  | 'GAUSHALA'
  | 'TULSI'
  | 'PRASADAM'
  | 'CHARANAMRIT'
  | 'FLOWERS';

export interface SevaSpot {
  id: string;
  type: SevaType;
  title: string;
  actionLabel: string;
  description: string;
  x: number;
  z: number;
  cooldownSec: number;
  delta: MeterDelta;
}

export interface UnlockedTeaching {
  scenarioId: string;
  seekerName: string;
  teachingTitle: string;
  teachingQuote: string;
  unlockedAt: string;
}

export type QuestCategory = 'CHANTING' | 'SEVA' | 'FORGIVENESS' | 'DISCIPLINE';

export type QuestMetricKey =
  | 'NAAM_JAP'
  | 'SEVA_ACTS'
  | 'SEEKERS_GUIDED'
  | 'OBSTACLES_DISSOLVED'
  | 'PERSONAL_PRACTICE';

export interface SpiritualQuest {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  metricKey: QuestMetricKey;
  target: number;
  progress: number;
  pointsReward: number;
  completed: boolean;
  isPersonalized?: boolean;
  reflectionPrompt?: string;
}

export interface PersonalCounselEntry {
  id: string;
  struggle: string;
  focusArea: string;
  language: LanguageCode;
  greeting: string;
  guidance: string;
  practicalStep: string;
  mantraReflection: string;
  suggestedQuestTitle: string;
  suggestedQuestCategory: QuestCategory;
  createdAt: string;
  questAdded?: boolean;
}

export interface PersistentProgress {
  selectedLanguage: LanguageCode | null;
  lifetimeNaamJap: number;
  lifetimeMalas: number;
  daysCompleted: number;
  spiritualPoints: number;
  questDateKey: string;
  dailyQuests: SpiritualQuest[];
  unlockedTeachings: UnlockedTeaching[];
  personalCounsels: PersonalCounselEntry[];
}

export interface SessionSummary {
  naamJapCount: number;
  malasCompleted: number;
  seekersGuided: number;
  sevaPerformed: number;
  obstaclesDissolved: number;
  spiritualPointsEarned: number;
  finalMeters: Meters;
  outcome: 'COMPLETED' | 'RESTED';
}
