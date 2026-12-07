import {
  ArrowRight,
  Award,
  CheckCircle2,
  Headphones,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildQuizQuestions, TOPICS_BY_LANG } from '../data';
import { LANGUAGES } from '../data/languages';
import { LanguageId, QuizQuestion } from '../types';
import { speakText } from '../utils/speech';

interface QuizArenaProps {
  lang: LanguageId;
  initialTopicId?: string;
  bestScore: number;
  onFinishQuiz: (scorePercent: number, xpEarned: number) => void;
}

export function QuizArena({
  lang,
  initialTopicId = 'all',
  bestScore,
  onFinishQuiz,
}: QuizArenaProps) {
  const topics = TOPICS_BY_LANG[lang];
  const meta = LANGUAGES[lang];

  const [topicId, setTopicId] = useState<string>(initialTopicId);
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    buildQuizQuestions(lang, initialTopicId, 8)
  );
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [finished, setFinished] = useState<boolean>(false);

  const restartQuiz = (nextTopic: string = topicId) => {
    const nextQ = buildQuizQuestions(lang, nextTopic, nextTopic === 'all' ? 8 : 6);
    setQuestions(nextQ);
    setCurrentIdx(0);
    setSelectedIdx(null);
    setCorrectCount(0);
    setFinished(false);
  };

  useEffect(() => {
    setTopicId(initialTopicId);
    restartQuiz(initialTopicId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, initialTopicId]);

  const currentQ = questions[currentIdx];

  useEffect(() => {
    if (currentQ?.mode === 'listening' && currentQ.audioText && !finished) {
      speakText(currentQ.audioText, lang, 0.9);
    }
  }, [currentQ, lang, finished]);

  const handleChoose = (optIdx: number) => {
    if (selectedIdx !== null || !currentQ) return;
    setSelectedIdx(optIdx);
    if (optIdx === currentQ.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      const finalScore = Math.round((correctCount / questions.length) * 100);
      const earnedXp = correctCount * 10 + 10;
      setFinished(true);
      onFinishQuiz(finalScore, earnedXp);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
    }
  };

  if (finished) {
    const pct = Math.round((correctCount / questions.length) * 100);
    const earnedXp = correctCount * 10 + 10;
    return (
      <div className="card" style={{ maxWidth: 620, margin: '0 auto', textAlign: 'center', padding: 36 }}>
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: '50%',
            background: 'var(--lang-accent-soft)',
            color: 'var(--lang-accent)',
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto 16px',
          }}
        >
          <Award size={34} />
        </div>
        <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 800 }}>
          Hoàn thành bài kiểm tra {meta.name}!
        </h2>
        <p style={{ margin: '0 0 20px', color: 'var(--text-soft)' }}>
          Bạn trả lời đúng {correctCount}/{questions.length} câu hỏi.
        </p>

        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div style={{ padding: 16, borderRadius: 14, background: 'var(--bg-subtle)' }}>
            <div style={{ fontSize: 12.5, color: 'var(--text-soft)', fontWeight: 700 }}>
              Điểm đạt được
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, color: 'var(--lang-accent)' }}>
              {pct}%
            </div>
          </div>
          <div style={{ padding: 16, borderRadius: 14, background: 'var(--bg-subtle)' }}>
            <div style={{ fontSize: 12.5, color: 'var(--text-soft)', fontWeight: 700 }}>
              Kinh nghiệm nhận thêm
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, color: 'var(--success)' }}>
              +{earnedXp} XP
            </div>
          </div>
        </div>

        <button className="btn btn-primary" onClick={() => restartQuiz(topicId)}>
          <RotateCcw size={17} /> Làm bộ đề mới
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Kiểm tra & Luyện nghe {meta.name}</h2>
          <p className="section-sub">
            Kết hợp nhận diện từ vựng, nghe phát âm và dịch ngược. Điểm cao nhất: {bestScore}%
          </p>
        </div>

        <button className="btn btn-outline btn-sm" onClick={() => restartQuiz(topicId)}>
          <RotateCcw size={15} /> Tạo đề mới
        </button>
      </div>

      {/* Topic Filter */}
      <div className="filter-row">
        <button
          className={`chip-btn ${topicId === 'all' ? 'active' : ''}`}
          onClick={() => {
            setTopicId('all');
            restartQuiz('all');
          }}
        >
          Tổng hợp (8 câu)
        </button>
        {topics.map((t) => (
          <button
            key={t.id}
            className={`chip-btn ${topicId === t.id ? 'active' : ''}`}
            onClick={() => {
              setTopicId(t.id);
              restartQuiz(t.id);
            }}
          >
            {t.title}
          </button>
        ))}
      </div>

      {currentQ && (
        <div className="card" style={{ maxWidth: 680, margin: '0 auto' }}>
          {/* Progress bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 13,
              fontWeight: 700,
              color: 'var(--text-soft)',
              marginBottom: 8,
            }}
          >
            <span>
              Câu {currentIdx + 1} / {questions.length}
            </span>
            <span>Đúng: {correctCount}</span>
          </div>
          <div className="progress-track-subtle" style={{ marginBottom: 22 }}>
            <div
              className="progress-fill-accent"
              style={{
                width: `${((currentIdx + 1) / questions.length) * 100}%`,
              }}
            />
          </div>

          <div style={{ marginBottom: 18 }}>
            <span className="badge badge-accent" style={{ marginBottom: 10 }}>
              {currentQ.mode === 'listening'
                ? 'Luyện nghe'
                : currentQ.mode === 'reverse'
                ? 'Chọn từ tương ứng'
                : 'Chọn nghĩa đúng'}
            </span>

            {currentQ.mode === 'listening' ? (
              <div>
                <h3 style={{ margin: '0 0 12px', fontSize: 19, fontWeight: 800 }}>
                  {currentQ.prompt}
                </h3>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    className="btn btn-primary"
                    onClick={() =>
                      currentQ.audioText && speakText(currentQ.audioText, lang, 0.92)
                    }
                  >
                    <Headphones size={17} /> Nghe phát âm
                  </button>
                  <button
                    className="btn btn-outline"
                    onClick={() =>
                      currentQ.audioText && speakText(currentQ.audioText, lang, 0.65)
                    }
                  >
                    Nghe chậm (0.7x)
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>
                    {currentQ.prompt}
                  </h3>
                  {currentQ.audioText && currentQ.mode === 'meaning' && (
                    <button
                      className="audio-btn"
                      onClick={() =>
                        speakText(currentQ.audioText!, lang, 0.92)
                      }
                    >
                      <Volume2 size={15} /> Nghe
                    </button>
                  )}
                </div>
                {currentQ.subPrompt && (
                  <p
                    style={{
                      margin: '6px 0 0',
                      fontSize: 14,
                      color: 'var(--lang-accent)',
                      fontWeight: 600,
                    }}
                  >
                    {currentQ.subPrompt}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {currentQ.options.map((opt, idx) => {
              const isChosen = selectedIdx === idx;
              const isCorrect = idx === currentQ.correctIndex;
              let statusClass = '';
              if (selectedIdx !== null) {
                if (isCorrect) statusClass = 'correct';
                else if (isChosen) statusClass = 'wrong';
              }

              return (
                <button
                  key={idx}
                  disabled={selectedIdx !== null}
                  onClick={() => handleChoose(idx)}
                  className={`quiz-option ${statusClass}`}
                >
                  <span>{opt}</span>
                  {selectedIdx !== null && isCorrect && (
                    <CheckCircle2 size={18} />
                  )}
                  {selectedIdx !== null && isChosen && !isCorrect && (
                    <XCircle size={18} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {selectedIdx !== null && (
            <div
              style={{
                marginTop: 18,
                padding: 16,
                borderRadius: 14,
                background:
                  selectedIdx === currentQ.correctIndex
                    ? 'var(--success-soft)'
                    : 'var(--danger-soft)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: 14.5,
                    color:
                      selectedIdx === currentQ.correctIndex
                        ? 'var(--success)'
                        : 'var(--danger)',
                    marginBottom: 4,
                  }}
                >
                  {selectedIdx === currentQ.correctIndex
                    ? 'Chính xác! +10 XP'
                    : 'Chưa đúng rồi, ghi nhớ nhé:'}
                </div>
                <div style={{ fontSize: 13.5 }}>{currentQ.explanation}</div>
              </div>

              <button className="btn btn-primary btn-sm" onClick={handleNext}>
                {currentIdx + 1 >= questions.length ? 'Xem kết quả' : 'Câu tiếp theo'}
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
