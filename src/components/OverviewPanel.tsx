import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Flame,
  GraduationCap,
  Layers,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { GRAMMAR_BY_LANG, TOPICS_BY_LANG, VOCAB_BY_LANG } from '../data';
import { ALPHABETS } from '../data/alphabets';
import { LANGUAGE_LIST, LANGUAGES } from '../data/languages';
import { LanguageId, LearningTab, UserProgress } from '../types';

interface OverviewPanelProps {
  activeLang: LanguageId;
  progress: UserProgress;
  onSelectLang: (lang: LanguageId) => void;
  onNavigate: (tab: LearningTab) => void;
}

export function OverviewPanel({
  activeLang,
  progress,
  onSelectLang,
  onNavigate,
}: OverviewPanelProps) {
  const meta = LANGUAGES[activeLang];
  const topics = TOPICS_BY_LANG[activeLang];
  const vocab = VOCAB_BY_LANG[activeLang];
  const grammar = GRAMMAR_BY_LANG[activeLang];
  const alphaCount = ALPHABETS[activeLang].length;

  const masteredInLang = vocab.filter((v) =>
    progress.masteredVocabIds.includes(v.id)
  ).length;
  const completedLessonsInLang = topics.filter((t) =>
    progress.completedLessonIds.includes(t.id)
  ).length;

  const dailyPct = Math.min(
    100,
    Math.round((progress.todayXp / progress.dailyGoal) * 100)
  );

  const quickModules: {
    tab: LearningTab;
    title: string;
    desc: string;
    metaText: string;
    icon: typeof BookOpen;
  }[] = [
    {
      tab: 'alphabet',
      title: meta.alphabetLabel,
      desc:
        activeLang === 'en'
          ? 'Luyện 18 âm IPA quan trọng nhất kèm từ ví dụ chuẩn bản xứ.'
          : activeLang === 'ja'
          ? 'Trọn bộ 46 Hiragana, 46 Katakana và Kanji N5 căn bản.'
          : 'Bảng chữ Hangul đầy đủ kèm công cụ ghép vần tương tác.',
      metaText: `${alphaCount} mục phát âm`,
      icon: Volume2,
    },
    {
      tab: 'lessons',
      title: 'Bài học & Hội thoại',
      desc: '4 chủ đề giao tiếp thực tế kèm hội thoại có âm thanh và mẹo văn hóa.',
      metaText: `${completedLessonsInLang}/${topics.length} bài hoàn thành`,
      icon: BookOpen,
    },
    {
      tab: 'flashcards',
      title: 'Thẻ ghi nhớ (Flashcards)',
      desc: 'Lật thẻ 3D, nghe phát âm chậm/chuẩn và đánh dấu mức độ ghi nhớ.',
      metaText: `${masteredInLang}/${vocab.length} từ đã thuộc`,
      icon: Layers,
    },
    {
      tab: 'quiz',
      title: 'Luyện tập & Kiểm tra',
      desc: 'Bài test đa dạng: nghe hiểu, chọn nghĩa và dịch ngược có chấm điểm XP.',
      metaText: `Điểm cao nhất: ${progress.quizBestScores[activeLang] ?? 0}%`,
      icon: Brain,
    },
    {
      tab: 'grammar',
      title: 'Ngữ pháp cốt lõi',
      desc: 'Tóm tắt cấu trúc câu quan trọng nhất bằng tiếng Việt dễ hiểu.',
      metaText: `${grammar.length} chủ điểm ngữ pháp`,
      icon: GraduationCap,
    },
    {
      tab: 'notebook',
      title: 'Sổ tay từ vựng 3 ngôn ngữ',
      desc: 'Tra cứu nhanh toàn bộ từ vựng Anh – Nhật – Hàn và các từ đã đánh dấu.',
      metaText: `${progress.bookmarkedVocabIds.length} từ đã lưu`,
      icon: Sparkles,
    },
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-banner">
        <div>
          <div className="hero-eyebrow">
            <Sparkles size={14} />
            100% Miễn phí • Học trực tiếp trên trình duyệt
          </div>
          <h1 className="hero-title">
            Học {meta.name} ({meta.nativeName}) hiệu quả mỗi ngày
          </h1>
          <p className="hero-desc">{meta.description}</p>
          <div className="hero-actions">
            <button
              className="btn btn-white"
              onClick={() => onNavigate('lessons')}
            >
              <BookOpen size={17} />
              Bắt đầu bài học
            </button>
            <button
              className="btn btn-glass"
              onClick={() => onNavigate('alphabet')}
            >
              <Volume2 size={17} />
              {meta.alphabetLabel}
            </button>
            <button
              className="btn btn-glass"
              onClick={() => onNavigate('quiz')}
            >
              <Brain size={17} />
              Kiểm tra nhanh
            </button>
          </div>
        </div>

        <div className="goal-card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 4,
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.9 }}>
              Mục tiêu hôm nay
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              <Flame size={15} /> {progress.streak} ngày liên tiếp
            </span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            {progress.todayXp} / {progress.dailyGoal} XP
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${dailyPct}%` }} />
          </div>
          <div style={{ fontSize: 12.5, opacity: 0.9 }}>
            {dailyPct >= 100
              ? 'Tuyệt vời! Bạn đã hoàn thành mục tiêu học hôm nay.'
              : `Còn ${progress.dailyGoal - progress.todayXp} XP nữa để đạt mục tiêu ngày.`}
          </div>
        </div>
      </section>

      {/* 3-Language Switcher Cards */}
      <div className="section-header">
        <div>
          <h2 className="section-title">Chọn lộ trình ngôn ngữ của bạn</h2>
          <p className="section-sub">
            Chuyển đổi linh hoạt giữa Tiếng Anh, Tiếng Nhật và Tiếng Hàn bất cứ lúc nào.
          </p>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: 28 }}>
        {LANGUAGE_LIST.map((langItem) => {
          const langVocab = VOCAB_BY_LANG[langItem.id];
          const masteredCount = langVocab.filter((v) =>
            progress.masteredVocabIds.includes(v.id)
          ).length;
          const pct = Math.round((masteredCount / langVocab.length) * 100);
          const isActive = langItem.id === activeLang;

          return (
            <div
              key={langItem.id}
              className="card card-hover"
              style={{
                borderColor: isActive ? langItem.accentColor : undefined,
                boxShadow: isActive
                  ? `0 0 0 1px ${langItem.accentColor}, var(--shadow-md)`
                  : undefined,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                  }}
                >
                  <span
                    className="badge"
                    style={{
                      background: langItem.accentSoft,
                      color: langItem.accentColor,
                    }}
                  >
                    {langItem.shortCode} • {langItem.nativeName}
                  </span>
                  {isActive && (
                    <span className="badge badge-success">
                      <CheckCircle2 size={12} /> Đang học
                    </span>
                  )}
                </div>
                <h3 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 800 }}>
                  {langItem.name}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13.5,
                    color: 'var(--text-soft)',
                  }}
                >
                  {langItem.tagline}
                </p>
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 12.5,
                    fontWeight: 600,
                    marginBottom: 6,
                    color: 'var(--text-muted)',
                  }}
                >
                  <span>Từ vựng đã thuộc</span>
                  <span>
                    {masteredCount}/{langVocab.length} ({pct}%)
                  </span>
                </div>
                <div className="progress-track-subtle">
                  <div
                    className="progress-fill-accent"
                    style={{
                      width: `${pct}%`,
                      background: langItem.gradient,
                    }}
                  />
                </div>
                <button
                  className={isActive ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
                  style={{
                    width: '100%',
                    marginTop: 14,
                    background: isActive ? langItem.accentColor : undefined,
                  }}
                  onClick={() => {
                    onSelectLang(langItem.id);
                    if (isActive) onNavigate('lessons');
                  }}
                >
                  {isActive ? 'Tiếp tục học ngay' : `Chuyển sang ${langItem.name}`}
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Modules Grid */}
      <div className="section-header">
        <div>
          <h2 className="section-title">Công cụ học {meta.name}</h2>
          <p className="section-sub">
            Tất cả tính năng đều mở khóa hoàn toàn miễn phí — chọn một chế độ để bắt đầu.
          </p>
        </div>
      </div>

      <div className="grid-3">
        {quickModules.map((mod) => {
          const Icon = mod.icon;
          return (
            <button
              key={mod.tab}
              onClick={() => onNavigate(mod.tab)}
              className="card card-hover"
              style={{
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background: 'var(--lang-accent-soft)',
                    color: 'var(--lang-accent)',
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: 14,
                  }}
                >
                  <Icon size={21} />
                </div>
                <h3 style={{ margin: '0 0 6px', fontSize: 16.5, fontWeight: 700 }}>
                  {mod.title}
                </h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-soft)' }}>
                  {mod.desc}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  paddingTop: 10,
                  borderTop: '1px solid var(--border)',
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: 'var(--lang-accent)',
                }}
              >
                <span>{mod.metaText}</span>
                <ArrowRight size={15} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
