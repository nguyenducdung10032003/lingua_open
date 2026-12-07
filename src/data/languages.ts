import { LanguageId, LanguageMeta } from '../types';

export const LANGUAGES: Record<LanguageId, LanguageMeta> = {
  en: {
    id: 'en',
    name: 'Tiếng Anh',
    nativeName: 'English',
    shortCode: 'EN',
    speechLang: 'en-US',
    tagline: 'Ngôn ngữ toàn cầu cho công việc, du lịch & công nghệ',
    description:
      'Làm chủ phát âm chuẩn IPA, 4 chủ đề giao tiếp thực tế, flashcard luyện nghe và ngữ pháp cốt lõi dễ nhớ.',
    levelLabel: 'A1 – B1 • Giao tiếp & Công việc',
    alphabetLabel: 'Phát âm IPA',
    accentColor: '#2563eb',
    accentSoft: 'rgba(37, 99, 235, 0.12)',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)',
  },
  ja: {
    id: 'ja',
    name: 'Tiếng Nhật',
    nativeName: '日本語',
    shortCode: 'JP',
    speechLang: 'ja-JP',
    tagline: 'Khám phá văn hóa Nhật Bản từ bảng chữ cái tới hội thoại N5',
    description:
      'Học trọn bộ Hiragana, Katakana, Kanji N5 nhập môn, mẫu câu giao tiếp hàng ngày và trợ từ tiếng Nhật.',
    levelLabel: 'N5 – N4 • Nhập môn & Đời sống',
    alphabetLabel: 'Hiragana, Katakana & Kanji',
    accentColor: '#e11d48',
    accentSoft: 'rgba(225, 29, 72, 0.12)',
    gradient: 'linear-gradient(135deg, #e11d48 0%, #fb7185 100%)',
  },
  ko: {
    id: 'ko',
    name: 'Tiếng Hàn',
    nativeName: '한국어',
    shortCode: 'KR',
    speechLang: 'ko-KR',
    tagline: 'Chinh phục bảng chữ cái Hangul khoa học và giao tiếp tự nhiên',
    description:
      'Hiểu nguyên lý ghép vần Hangul chỉ trong vài phút, thực hành từ vựng TOPIK I, kính ngữ và hội thoại thông dụng.',
    levelLabel: 'TOPIK I • Cơ bản & Giao tiếp',
    alphabetLabel: 'Bảng chữ Hangul & Ghép vần',
    accentColor: '#0d9488',
    accentSoft: 'rgba(13, 148, 136, 0.12)',
    gradient: 'linear-gradient(135deg, #0d9488 0%, #14b8a6 100%)',
  },
};

export const LANGUAGE_LIST: LanguageMeta[] = [
  LANGUAGES.en,
  LANGUAGES.ja,
  LANGUAGES.ko,
];
