import {
  Bookmark,
  BookOpen,
  Brain,
  Flame,
  Globe2,
  GraduationCap,
  Home,
  Layers,
  Moon,
  RotateCcw,
  Sun,
  Trophy,
  Volume2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AlphabetLab } from './components/AlphabetLab';
import { FlashcardStudio } from './components/FlashcardStudio';
import { GrammarGuide } from './components/GrammarGuide';
import { LessonExplorer } from './components/LessonExplorer';
import { OverviewPanel } from './components/OverviewPanel';
import { QuizArena } from './components/QuizArena';
import { VocabNotebook } from './components/VocabNotebook';
import { LANGUAGE_LIST, LANGUAGES } from './data/languages';
import { LanguageId, LearningTab, UserProgress } from './types';
import {
  addXp,
  getDefaultProgress,
  loadProgress,
  loadTheme,
  saveProgress,
  saveTheme,
  updateQuizScore,
} from './utils/storage';

export function App() {
  const [activeLang, setActiveLang] = useState<LanguageId>('en');
  const [activeTab, setActiveTab] = useState<LearningTab>('overview');
  const [practiceTopicId, setPracticeTopicId] = useState<string>('all');
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [toast, setToast] = useState<string | null>(null);

  const meta = LANGUAGES[activeLang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--lang-accent', meta.accentColor);
    root.style.setProperty('--lang-accent-soft', meta.accentSoft);
    root.style.setProperty('--lang-gradient', meta.gradient);
  }, [meta]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleToggleBookmark = (vocabId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedVocabIds.includes(vocabId);
      const bookmarkedVocabIds = exists
        ? prev.bookmarkedVocabIds.filter((id) => id !== vocabId)
        : [...prev.bookmarkedVocabIds, vocabId];
      return { ...prev, bookmarkedVocabIds };
    });
  };

  const handleMarkMastered = (vocabId: string) => {
    setProgress((prev) => {
      const already = prev.masteredVocabIds.includes(vocabId);
      const masteredVocabIds = already
        ? prev.masteredVocabIds
        : [...prev.masteredVocabIds, vocabId];
      const reviewVocabIds = prev.reviewVocabIds.filter((id) => id !== vocabId);
      const next = { ...prev, masteredVocabIds, reviewVocabIds };
      return already ? next : addXp(next, 8);
    });
    showToast('Đã đánh dấu thuộc từ vựng (+8 XP)');
  };

  const handleMarkReview = (vocabId: string) => {
    setProgress((prev) => {
      const reviewVocabIds = prev.reviewVocabIds.includes(vocabId)
        ? prev.reviewVocabIds
        : [...prev.reviewVocabIds, vocabId];
      return addXp({ ...prev, reviewVocabIds }, 3);
    });
    showToast('Đã thêm vào danh sách ôn tập (+3 XP)');
  };

  const handleCompleteLesson = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessonIds.includes(lessonId)) return prev;
      const next = {
        ...prev,
        completedLessonIds: [...prev.completedLessonIds, lessonId],
      };
      return addXp(next, 20);
    });
    showToast('Hoàn thành bài học! +20 XP');
  };

  const handleFinishQuiz = (scorePercent: number, xpEarned: number) => {
    setProgress((prev) => {
      const withScore = updateQuizScore(prev, activeLang, scorePercent);
      return addXp(withScore, xpEarned);
    });
    showToast(`Hoàn thành kiểm tra! +${xpEarned} XP`);
  };

  const handleResetProgress = () => {
    if (
      window.confirm(
        'Bạn có chắc muốn đặt lại toàn bộ tiến độ học tập và XP về ban đầu không?'
      )
    ) {
      const fresh = getDefaultProgress();
      setProgress(fresh);
      showToast('Đã đặt lại tiến độ học tập');
    }
  };

  const shortAlphabetTabLabel: Record<LanguageId, string> = {
    en: 'Phát âm IPA',
    ja: 'Bảng chữ Nhật',
    ko: 'Bảng chữ Hangul',
  };

  const navTabs: {
    id: LearningTab;
    label: string;
    icon: typeof Home;
    badge?: string;
  }[] = [
    { id: 'overview', label: 'Tổng quan', icon: Home },
    { id: 'alphabet', label: shortAlphabetTabLabel[activeLang], icon: Volume2 },
    { id: 'lessons', label: 'Bài học', icon: BookOpen },
    { id: 'flashcards', label: 'Flashcards', icon: Layers },
    { id: 'quiz', label: 'Kiểm tra', icon: Brain },
    { id: 'grammar', label: 'Ngữ pháp', icon: GraduationCap },
    {
      id: 'notebook',
      label: 'Sổ tay từ vựng',
      icon: Bookmark,
      badge:
        progress.bookmarkedVocabIds.length > 0
          ? String(progress.bookmarkedVocabIds.length)
          : undefined,
    },
  ];

  return (
    <div className="app-shell">
      {/* Top Navbar */}
      <header className="topbar">
        <div className="topbar-inner">
          <button
            className="brand"
            onClick={() => setActiveTab('overview')}
          >
            <div className="brand-mark">
              <Globe2 size={21} />
            </div>
            <div>
              <div className="brand-title">
                LinguaOpen
                <span className="free-pill">MIỄN PHÍ</span>
              </div>
              <div className="brand-sub">
                Học Tiếng Anh • Tiếng Nhật • Tiếng Hàn
              </div>
            </div>
          </button>

          {/* Language Selector */}
          <div className="lang-switcher" role="tablist" aria-label="Chọn ngôn ngữ">
            {LANGUAGE_LIST.map((item) => {
              const active = item.id === activeLang;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={active}
                  className={`lang-pill ${active ? 'active' : ''}`}
                  onClick={() => {
                    setActiveLang(item.id);
                    setPracticeTopicId('all');
                  }}
                >
                  <span
                    className="lang-code-badge"
                    style={{ background: item.accentColor }}
                  >
                    {item.shortCode}
                  </span>
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* User Stats & Theme */}
          <div className="topbar-stats">
            <div className="stat-chip" title="Chuỗi ngày học liên tiếp">
              <Flame size={15} color="#f97316" />
              <span>{progress.streak}</span>
            </div>
            <div className="stat-chip" title="Tổng điểm kinh nghiệm">
              <Trophy size={15} color="#eab308" />
              <span>{progress.xp} XP</span>
            </div>
            <button
              className="icon-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              title={theme === 'light' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'}
              aria-label="Đổi giao diện sáng tối"
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <button
              className="icon-btn"
              onClick={handleResetProgress}
              title="Đặt lại tiến độ học tập"
              aria-label="Đặt lại tiến độ"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Secondary Navigation */}
      <nav className="subnav-wrap" aria-label="Chức năng học tập">
        <div className="subnav">
          {navTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                className={`nav-tab ${active ? 'active' : ''}`}
                onClick={() => {
                  if (tab.id !== 'flashcards' && tab.id !== 'quiz') {
                    setPracticeTopicId('all');
                  }
                  setActiveTab(tab.id);
                }}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
                {tab.badge && <span className="tab-badge">{tab.badge}</span>}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'overview' && (
          <OverviewPanel
            activeLang={activeLang}
            progress={progress}
            onSelectLang={setActiveLang}
            onNavigate={(tab) => {
              setPracticeTopicId('all');
              setActiveTab(tab);
            }}
          />
        )}

        {activeTab === 'alphabet' && <AlphabetLab lang={activeLang} />}

        {activeTab === 'lessons' && (
          <LessonExplorer
            lang={activeLang}
            progress={progress}
            onCompleteLesson={handleCompleteLesson}
            onToggleBookmark={handleToggleBookmark}
            onJumpToPractice={(tab, topicId) => {
              setPracticeTopicId(topicId);
              setActiveTab(tab);
            }}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardStudio
            lang={activeLang}
            initialTopicId={practiceTopicId}
            progress={progress}
            onMarkMastered={handleMarkMastered}
            onMarkReview={handleMarkReview}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizArena
            lang={activeLang}
            initialTopicId={practiceTopicId}
            bestScore={progress.quizBestScores[activeLang] ?? 0}
            onFinishQuiz={handleFinishQuiz}
          />
        )}

        {activeTab === 'grammar' && <GrammarGuide lang={activeLang} />}

        {activeTab === 'notebook' && (
          <VocabNotebook
            activeLang={activeLang}
            progress={progress}
            onToggleBookmark={handleToggleBookmark}
            onMarkMastered={handleMarkMastered}
          />
        )}
      </main>

      {/* Toast Notification */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 60,
            background: '#0f172a',
            color: '#fff',
            padding: '11px 18px',
            borderRadius: 12,
            fontSize: 13.5,
            fontWeight: 700,
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          {toast}
        </div>
      )}

      <footer className="footer">
        <strong>LinguaOpen</strong> — Nền tảng học Tiếng Anh, Tiếng Nhật & Tiếng Hàn
        miễn phí cho cộng đồng. Phát âm sử dụng Web Speech API trực tiếp trên trình duyệt,
        tiến độ học được lưu tự động trên thiết bị của bạn.
      </footer>
    </div>
  );
}

export default App;
