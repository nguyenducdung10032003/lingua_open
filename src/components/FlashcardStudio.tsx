import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  Volume2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { TOPICS_BY_LANG, VOCAB_BY_LANG } from '../data';
import { LanguageId, UserProgress } from '../types';
import { speakText } from '../utils/speech';

interface FlashcardStudioProps {
  lang: LanguageId;
  initialTopicId?: string;
  progress: UserProgress;
  onMarkMastered: (vocabId: string) => void;
  onMarkReview: (vocabId: string) => void;
  onToggleBookmark: (vocabId: string) => void;
}

export function FlashcardStudio({
  lang,
  initialTopicId = 'all',
  progress,
  onMarkMastered,
  onMarkReview,
  onToggleBookmark,
}: FlashcardStudioProps) {
  const topics = TOPICS_BY_LANG[lang];
  const allVocab = VOCAB_BY_LANG[lang];

  const [topicFilter, setTopicFilter] = useState<string>(initialTopicId);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [index, setIndex] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);

  useEffect(() => {
    setTopicFilter(initialTopicId);
    setIndex(0);
    setFlipped(false);
  }, [lang, initialTopicId]);

  const deck = useMemo(() => {
    let list = allVocab;
    if (topicFilter === 'review') {
      list = allVocab.filter(
        (v) =>
          progress.reviewVocabIds.includes(v.id) ||
          !progress.masteredVocabIds.includes(v.id)
      );
    } else if (topicFilter === 'bookmarked') {
      list = allVocab.filter((v) =>
        progress.bookmarkedVocabIds.includes(v.id)
      );
    } else if (topicFilter !== 'all') {
      list = allVocab.filter((v) => v.topicId === topicFilter);
    }

    if (shuffleSeed === 0) return list;
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 7 + shuffleSeed * 13) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [
    allVocab,
    topicFilter,
    shuffleSeed,
    progress.reviewVocabIds,
    progress.masteredVocabIds,
    progress.bookmarkedVocabIds,
  ]);

  const current = deck[index] ?? deck[0];

  const goNext = () => {
    if (!deck.length) return;
    setFlipped(false);
    setIndex((prev) => (prev + 1) % deck.length);
  };

  const goPrev = () => {
    if (!deck.length) return;
    setFlipped(false);
    setIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Thẻ ghi nhớ Flashcard 3D</h2>
          <p className="section-sub">
            Nhấn vào thẻ để lật xem nghĩa và câu ví dụ. Nghe phát âm tốc độ chuẩn hoặc chậm.
          </p>
        </div>

        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            setShuffleSeed((s) => s + 1);
            setIndex(0);
            setFlipped(false);
          }}
        >
          <Shuffle size={15} /> Xáo trộn thẻ
        </button>
      </div>

      {/* Topic Filter */}
      <div className="filter-row">
        <button
          className={`chip-btn ${topicFilter === 'all' ? 'active' : ''}`}
          onClick={() => {
            setTopicFilter('all');
            setIndex(0);
            setFlipped(false);
          }}
        >
          Tất cả ({allVocab.length})
        </button>
        {topics.map((t) => (
          <button
            key={t.id}
            className={`chip-btn ${topicFilter === t.id ? 'active' : ''}`}
            onClick={() => {
              setTopicFilter(t.id);
              setIndex(0);
              setFlipped(false);
            }}
          >
            {t.title}
          </button>
        ))}
        <button
          className={`chip-btn ${topicFilter === 'bookmarked' ? 'active' : ''}`}
          onClick={() => {
            setTopicFilter('bookmarked');
            setIndex(0);
            setFlipped(false);
          }}
        >
          Đã đánh dấu
        </button>
      </div>

      {!current ? (
        <div className="card" style={{ textAlign: 'center', padding: 40 }}>
          <p style={{ margin: '0 0 12px', color: 'var(--text-soft)' }}>
            Chưa có từ vựng nào trong bộ lọc này.
          </p>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setTopicFilter('all')}
          >
            Xem tất cả từ vựng
          </button>
        </div>
      ) : (
        <div>
          {/* Progress counter */}
          <div
            style={{
              maxWidth: 640,
              margin: '0 auto 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 13.5,
              fontWeight: 700,
              color: 'var(--text-soft)',
            }}
          >
            <span>
              Thẻ {index + 1} / {deck.length}
            </span>
            <span>
              {progress.masteredVocabIds.includes(current.id)
                ? '✓ Đã thuộc từ này'
                : 'Nhấn vào thẻ để lật'}
            </span>
          </div>

          <div className="flashcard-stage">
            <div
              className={`flashcard-inner ${flipped ? 'flipped' : ''}`}
              onClick={() => setFlipped((f) => !f)}
            >
              {/* Front Face */}
              <div className="flashcard-face">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span className="badge badge-accent">
                    {current.partOfSpeech} • {current.level}
                  </span>
                  <div
                    style={{ display: 'flex', gap: 6 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      className="audio-btn"
                      onClick={() => speakText(current.word, lang, 0.92)}
                    >
                      <Volume2 size={14} /> Nghe
                    </button>
                    <button
                      className="audio-btn"
                      onClick={() => speakText(current.word, lang, 0.65)}
                    >
                      0.7x
                    </button>
                    <button
                      className="audio-btn"
                      onClick={() => onToggleBookmark(current.id)}
                      style={{
                        color: progress.bookmarkedVocabIds.includes(current.id)
                          ? 'var(--warning)'
                          : undefined,
                      }}
                    >
                      <Bookmark
                        size={14}
                        fill={
                          progress.bookmarkedVocabIds.includes(current.id)
                            ? 'currentColor'
                            : 'none'
                        }
                      />
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flashcard-word">{current.word}</div>
                  {current.subText && (
                    <div
                      style={{
                        textAlign: 'center',
                        fontSize: 18,
                        color: 'var(--text-soft)',
                        fontWeight: 600,
                      }}
                    >
                      {current.subText}
                    </div>
                  )}
                  <div
                    style={{
                      textAlign: 'center',
                      fontSize: 17,
                      fontWeight: 700,
                      color: 'var(--lang-accent)',
                      marginTop: 6,
                    }}
                  >
                    {current.reading}
                  </div>
                </div>

                <div
                  style={{
                    textAlign: 'center',
                    fontSize: 13,
                    color: 'var(--text-soft)',
                  }}
                >
                  Chạm để xem nghĩa tiếng Việt & ví dụ
                </div>
              </div>

              {/* Back Face */}
              <div className="flashcard-face flashcard-back">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span className="badge badge-subtle">{current.word}</span>
                  <div
                    style={{ display: 'flex', gap: 6 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      className="audio-btn"
                      onClick={() => speakText(current.example, lang, 0.92)}
                    >
                      <Volume2 size={14} /> Nghe câu ví dụ
                    </button>
                  </div>
                </div>

                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: 'var(--text-soft)',
                      textTransform: 'uppercase',
                      marginBottom: 4,
                    }}
                  >
                    Nghĩa tiếng Việt
                  </div>
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      color: 'var(--lang-accent)',
                      marginBottom: 16,
                    }}
                  >
                    {current.meaning}
                  </div>

                  <div
                    style={{
                      padding: 16,
                      borderRadius: 14,
                      background: 'var(--bg-subtle)',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 3 }}>
                      {current.example}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: 'var(--text-soft)',
                        marginBottom: 4,
                      }}
                    >
                      {current.exampleReading}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>
                      → {current.exampleMeaning}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    textAlign: 'center',
                    fontSize: 13,
                    color: 'var(--text-soft)',
                  }}
                >
                  Chạm lại để quay về mặt trước
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div
            style={{
              maxWidth: 640,
              margin: '20px auto 0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <button className="btn btn-outline" onClick={goPrev}>
              <ChevronLeft size={17} /> Trước
            </button>

            <div style={{ display: 'flex', gap: 10 }}>
              <button
                className="btn btn-outline"
                onClick={() => {
                  onMarkReview(current.id);
                  goNext();
                }}
              >
                <RotateCcw size={16} /> Cần ôn lại (+3 XP)
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  onMarkMastered(current.id);
                  goNext();
                }}
              >
                <CheckCircle2 size={16} /> Đã thuộc (+8 XP)
              </button>
            </div>

            <button className="btn btn-outline" onClick={goNext}>
              Sau <ChevronRight size={17} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
