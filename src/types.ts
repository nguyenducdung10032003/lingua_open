export type LanguageId = 'en' | 'ja' | 'ko';

export type LearningTab =
  | 'overview'
  | 'alphabet'
  | 'lessons'
  | 'flashcards'
  | 'quiz'
  | 'grammar'
  | 'notebook';

export interface LanguageMeta {
  id: LanguageId;
  name: string;
  nativeName: string;
  shortCode: string;
  speechLang: string;
  tagline: string;
  description: string;
  levelLabel: string;
  alphabetLabel: string;
  accentColor: string;
  accentSoft: string;
  gradient: string;
}

export interface AlphabetChar {
  id: string;
  char: string;
  reading: string;
  vietnameseHint: string;
  group: string;
  category: string;
  exampleWord: string;
  exampleReading: string;
  exampleMeaning: string;
  note?: string;
}

export interface VocabItem {
  id: string;
  lang: LanguageId;
  topicId: string;
  word: string;
  subText?: string; // e.g., Kanji or Hangul breakdown
  reading: string; // IPA / Romaji / Romanization
  meaning: string;
  partOfSpeech: string;
  level: 'Cơ bản' | 'Sơ cấp' | 'Trung cấp';
  example: string;
  exampleReading: string;
  exampleMeaning: string;
}

export interface DialogueLine {
  speaker: string;
  text: string;
  reading: string;
  meaning: string;
}

export interface LessonTopic {
  id: string;
  lang: LanguageId;
  title: string;
  subtitle: string;
  level: 'Cơ bản' | 'Sơ cấp' | 'Trung cấp';
  durationMinutes: number;
  iconName: string;
  dialogue: DialogueLine[];
  culturalTip: string;
}

export interface GrammarPoint {
  id: string;
  lang: LanguageId;
  title: string;
  pattern: string;
  level: 'Cơ bản' | 'Sơ cấp' | 'Trung cấp';
  explanation: string;
  tip: string;
  examples: {
    sentence: string;
    reading: string;
    meaning: string;
  }[];
}

export interface QuizQuestion {
  id: string;
  lang: LanguageId;
  topicId: string;
  mode: 'meaning' | 'listening' | 'reverse';
  prompt: string;
  subPrompt?: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface UserProgress {
  xp: number;
  todayXp: number;
  dailyGoal: number;
  streak: number;
  lastStudyDate: string;
  masteredVocabIds: string[];
  reviewVocabIds: string[];
  bookmarkedVocabIds: string[];
  completedLessonIds: string[];
  quizBestScores: Record<LanguageId, number>;
}
