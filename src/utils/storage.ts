import {
  LanguageCode,
  PersistentProgress,
  PersonalCounselEntry,
  QuestCategory,
  SpiritualQuest,
  UnlockedTeaching,
} from '../types/game';

const STORAGE_KEY = 'vrindavan_sadhana_progress_v3';

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function generateDailyQuests(dateKey: string): SpiritualQuest[] {
  const seed = dateKey.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  const chantingVariants: SpiritualQuest[] = [
    {
      id: `q-chant-${dateKey}`,
      title: 'Brahmamuhurta Naam Jap',
      description: 'Chant "Radha" 27 times peacefully as you walk the 3D Parikrama path.',
      category: 'CHANTING',
      metricKey: 'NAAM_JAP',
      target: 27,
      progress: 0,
      pointsReward: 40,
      completed: false,
    },
    {
      id: `q-chant-mala-${dateKey}`,
      title: 'Half-Mala Steadiness',
      description: 'Offer 54 rhythmic Radha Naam chants to steady the mind.',
      category: 'CHANTING',
      metricKey: 'NAAM_JAP',
      target: 54,
      progress: 0,
      pointsReward: 65,
      completed: false,
    },
  ];

  const sevaVariants: SpiritualQuest[] = [
    {
      id: `q-seva-${dateKey}`,
      title: 'Selfless Seva in Vrindavan',
      description: 'Perform 3 acts of Seva—serve cows at the Gaushala, light Yamuna diyas, or tend Tulsi.',
      category: 'SEVA',
      metricKey: 'SEVA_ACTS',
      target: 3,
      progress: 0,
      pointsReward: 50,
      completed: false,
    },
    {
      id: `q-seva-satsang-${dateKey}`,
      title: 'Radha Keli Kunj & Ghat Seva',
      description: 'Complete 2 acts of Seva around Radha Keli Kunj and the Yamuna Ghat.',
      category: 'SEVA',
      metricKey: 'SEVA_ACTS',
      target: 2,
      progress: 0,
      pointsReward: 40,
      completed: false,
    },
  ];

  const forgivenessVariants: SpiritualQuest[] = [
    {
      id: `q-forgive-${dateKey}`,
      title: 'Practice Forgiveness Today',
      description:
        'Release one lingering grievance or harsh thought toward someone in your real life.',
      category: 'FORGIVENESS',
      metricKey: 'PERSONAL_PRACTICE',
      target: 1,
      progress: 0,
      pointsReward: 60,
      completed: false,
      reflectionPrompt:
        'Silently wish peace to someone who tested your patience recently, refusing to carry bitterness.',
    },
    {
      id: `q-forgive-speech-${dateKey}`,
      title: 'Guard Speech With Gentleness',
      description:
        'Resolve to pause before replying in anger today and speak one healing word.',
      category: 'FORGIVENESS',
      metricKey: 'PERSONAL_PRACTICE',
      target: 1,
      progress: 0,
      pointsReward: 60,
      completed: false,
      reflectionPrompt:
        'When provoked today, chant Radha once inwardly before speaking.',
    },
  ];

  const disciplineVariants: SpiritualQuest[] = [
    {
      id: `q-calm-${dateKey}`,
      title: 'Dissolve Inner Distractions',
      description: 'Calm 3 inner obstacles (Krodh, Lobh, Ego) using your Naam Jap lotus wave.',
      category: 'DISCIPLINE',
      metricKey: 'OBSTACLES_DISSOLVED',
      target: 3,
      progress: 0,
      pointsReward: 45,
      completed: false,
    },
    {
      id: `q-seekers-${dateKey}`,
      title: 'Serve Troubled Hearts',
      description: 'Listen to and guide 3 real seekers around Radha Keli Kunj and Parikrama.',
      category: 'DISCIPLINE',
      metricKey: 'SEEKERS_GUIDED',
      target: 3,
      progress: 0,
      pointsReward: 55,
      completed: false,
    },
  ];

  return [
    chantingVariants[seed % chantingVariants.length],
    sevaVariants[(seed + 1) % sevaVariants.length],
    forgivenessVariants[seed % forgivenessVariants.length],
    disciplineVariants[(seed + 1) % disciplineVariants.length],
  ];
}

export function loadProgress(): PersistentProgress {
  const today = getTodayKey();
  const fallback: PersistentProgress = {
    selectedLanguage: null,
    lifetimeNaamJap: 0,
    lifetimeMalas: 0,
    daysCompleted: 0,
    spiritualPoints: 0,
    questDateKey: today,
    dailyQuests: generateDailyQuests(today),
    unlockedTeachings: [],
    personalCounsels: [],
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistentProgress>;

    const isSameDay = parsed.questDateKey === today;
    const dailyQuests =
      isSameDay && Array.isArray(parsed.dailyQuests) && parsed.dailyQuests.length > 0
        ? parsed.dailyQuests
        : generateDailyQuests(today);

    const validLangs: LanguageCode[] = ['en', 'hi', 'ne', 'ja', 'fr'];
    const selectedLanguage = validLangs.includes(parsed.selectedLanguage as LanguageCode)
      ? (parsed.selectedLanguage as LanguageCode)
      : null;

    return {
      selectedLanguage,
      lifetimeNaamJap: Number(parsed.lifetimeNaamJap) || 0,
      lifetimeMalas: Number(parsed.lifetimeMalas) || 0,
      daysCompleted: Number(parsed.daysCompleted) || 0,
      spiritualPoints: Number(parsed.spiritualPoints) || 0,
      questDateKey: today,
      dailyQuests,
      unlockedTeachings: Array.isArray(parsed.unlockedTeachings)
        ? parsed.unlockedTeachings
        : [],
      personalCounsels: Array.isArray(parsed.personalCounsels)
        ? parsed.personalCounsels
        : [],
    };
  } catch {
    return fallback;
  }
}

export function saveProgress(progress: PersistentProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordTeaching(
  current: PersistentProgress,
  teaching: UnlockedTeaching
): PersistentProgress {
  const exists = current.unlockedTeachings.some(
    (t) =>
      t.scenarioId === teaching.scenarioId &&
      t.teachingTitle === teaching.teachingTitle
  );
  const updatedTeachings = exists
    ? current.unlockedTeachings
    : [teaching, ...current.unlockedTeachings];

  const next: PersistentProgress = {
    ...current,
    unlockedTeachings: updatedTeachings,
  };
  saveProgress(next);
  return next;
}

export function createPersonalizedQuest(
  title: string,
  description: string,
  category: QuestCategory
): SpiritualQuest {
  return {
    id: `q-custom-${Date.now()}`,
    title,
    description,
    category,
    metricKey: 'PERSONAL_PRACTICE',
    target: 1,
    progress: 0,
    pointsReward: 65,
    completed: false,
    isPersonalized: true,
    reflectionPrompt: description,
  };
}

export function savePersonalCounsel(
  current: PersistentProgress,
  entry: PersonalCounselEntry
): PersistentProgress {
  const next: PersistentProgress = {
    ...current,
    personalCounsels: [entry, ...current.personalCounsels].slice(0, 20),
  };
  saveProgress(next);
  return next;
}
