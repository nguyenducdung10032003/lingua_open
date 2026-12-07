import { LanguageId, UserProgress } from '../types';

const STORAGE_KEY = 'linguafree_progress_v1';
const THEME_KEY = 'linguafree_theme_v1';

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDefaultProgress(): UserProgress {
  return {
    xp: 0,
    todayXp: 0,
    dailyGoal: 60,
    streak: 1,
    lastStudyDate: getTodayDateString(),
    masteredVocabIds: [],
    reviewVocabIds: [],
    bookmarkedVocabIds: [],
    completedLessonIds: [],
    quizBestScores: {
      en: 0,
      ja: 0,
      ko: 0,
    },
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const defaults = getDefaultProgress();
    const today = getTodayDateString();

    let streak = parsed.streak ?? defaults.streak;
    let todayXp = parsed.todayXp ?? 0;

    if (parsed.lastStudyDate && parsed.lastStudyDate !== today) {
      const last = new Date(parsed.lastStudyDate);
      const curr = new Date(today);
      const diffDays = Math.round(
        (curr.getTime() - last.getTime()) / (1000 * 60 * 60 * 24)
      );
      if (diffDays > 1) {
        streak = 1;
      } else if (diffDays === 1) {
        streak = (parsed.streak ?? 0) + 1;
      }
      todayXp = 0;
    }

    return {
      ...defaults,
      ...parsed,
      todayXp,
      streak,
      lastStudyDate: today,
      quizBestScores: {
        ...defaults.quizBestScores,
        ...(parsed.quizBestScores ?? {}),
      },
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function addXp(prev: UserProgress, amount: number): UserProgress {
  const today = getTodayDateString();
  return {
    ...prev,
    xp: prev.xp + amount,
    todayXp: (prev.lastStudyDate === today ? prev.todayXp : 0) + amount,
    lastStudyDate: today,
  };
}

export function updateQuizScore(
  prev: UserProgress,
  lang: LanguageId,
  scorePercent: number
): UserProgress {
  return {
    ...prev,
    quizBestScores: {
      ...prev.quizBestScores,
      [lang]: Math.max(prev.quizBestScores[lang] ?? 0, scorePercent),
    },
  };
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}
