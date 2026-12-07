import { GrammarPoint, LanguageId, LessonTopic, QuizQuestion, VocabItem } from '../types';
import { EN_GRAMMAR, EN_TOPICS, EN_VOCAB } from './curriculum_en';
import { JA_GRAMMAR, JA_TOPICS, JA_VOCAB } from './curriculum_ja';
import { KO_GRAMMAR, KO_TOPICS, KO_VOCAB } from './curriculum_ko';

export const TOPICS_BY_LANG: Record<LanguageId, LessonTopic[]> = {
  en: EN_TOPICS,
  ja: JA_TOPICS,
  ko: KO_TOPICS,
};

export const VOCAB_BY_LANG: Record<LanguageId, VocabItem[]> = {
  en: EN_VOCAB,
  ja: JA_VOCAB,
  ko: KO_VOCAB,
};

export const GRAMMAR_BY_LANG: Record<LanguageId, GrammarPoint[]> = {
  en: EN_GRAMMAR,
  ja: JA_GRAMMAR,
  ko: KO_GRAMMAR,
};

export const ALL_VOCAB: VocabItem[] = [...EN_VOCAB, ...JA_VOCAB, ...KO_VOCAB];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generates dynamic, varied quiz questions for a language (optionally filtered by topic)
 * combining meaning recognition, listening comprehension, and reverse translation.
 */
export function buildQuizQuestions(
  lang: LanguageId,
  topicId: string = 'all',
  count: number = 8
): QuizQuestion[] {
  const pool =
    topicId === 'all'
      ? VOCAB_BY_LANG[lang]
      : VOCAB_BY_LANG[lang].filter((v) => v.topicId === topicId);

  const fullPool = VOCAB_BY_LANG[lang];
  const selected = shuffleArray(pool).slice(0, Math.min(count, pool.length));

  return selected.map((item, idx) => {
    const distractors = shuffleArray(
      fullPool.filter((other) => other.id !== item.id)
    ).slice(0, 3);

    const modeCycle: QuizQuestion['mode'][] = ['meaning', 'listening', 'reverse'];
    const mode = modeCycle[idx % modeCycle.length];

    if (mode === 'reverse') {
      const optionsRaw = shuffleArray([item.word, ...distractors.map((d) => d.word)]);
      return {
        id: `q-${item.id}-${idx}`,
        lang,
        topicId: item.topicId,
        mode,
        prompt: `Từ nào có nghĩa là "${item.meaning}"?`,
        subPrompt: `Loại từ: ${item.partOfSpeech}`,
        audioText: item.word,
        options: optionsRaw,
        correctIndex: optionsRaw.indexOf(item.word),
        explanation: `"${item.word}" (${item.reading}) nghĩa là "${item.meaning}". Ví dụ: ${item.example}`,
      };
    }

    if (mode === 'listening') {
      const optionsRaw = shuffleArray([
        item.meaning,
        ...distractors.map((d) => d.meaning),
      ]);
      return {
        id: `q-${item.id}-${idx}`,
        lang,
        topicId: item.topicId,
        mode,
        prompt: 'Nghe phát âm và chọn nghĩa tiếng Việt đúng:',
        subPrompt: `Gợi ý phát âm: ${item.reading}`,
        audioText: item.word,
        options: optionsRaw,
        correctIndex: optionsRaw.indexOf(item.meaning),
        explanation: `Âm vừa nghe là "${item.word}" (${item.reading}) — nghĩa là "${item.meaning}".`,
      };
    }

    const optionsRaw = shuffleArray([
      item.meaning,
      ...distractors.map((d) => d.meaning),
    ]);
    return {
      id: `q-${item.id}-${idx}`,
      lang,
      topicId: item.topicId,
      mode: 'meaning',
      prompt: item.word,
      subPrompt: item.subText ? `${item.subText} • ${item.reading}` : item.reading,
      audioText: item.word,
      options: optionsRaw,
      correctIndex: optionsRaw.indexOf(item.meaning),
      explanation: `"${item.word}" (${item.reading}) nghĩa là "${item.meaning}". Ví dụ: ${item.exampleMeaning}`,
    };
  });
}
