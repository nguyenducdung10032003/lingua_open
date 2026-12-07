import { LanguageId } from '../types';

const LANG_CODES: Record<LanguageId, string> = {
  en: 'en-US',
  ja: 'ja-JP',
  ko: 'ko-KR',
};

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function findBestVoice(lang: LanguageId): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const target = LANG_CODES[lang].toLowerCase();
  const prefix = lang.toLowerCase();

  const exact = voices.find((v) => v.lang.toLowerCase() === target);
  if (exact) return exact;

  const startsWithPrefix = voices.find((v) =>
    v.lang.toLowerCase().startsWith(prefix)
  );
  return startsWithPrefix ?? null;
}

export function speakText(
  text: string,
  lang: LanguageId,
  rate: number = 0.95,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  if (!isSpeechSupported() || !text.trim()) {
    onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANG_CODES[lang];
    utterance.rate = rate;

    const voice = findBestVoice(lang);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}
