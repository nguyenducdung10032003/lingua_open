import {
  Bookmark,
  Brain,
  CheckCircle2,
  Clock,
  Layers,
  Lightbulb,
  MessageSquare,
  Volume2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { TOPICS_BY_LANG, VOCAB_BY_LANG } from '../data';
import { LanguageId, LearningTab, UserProgress } from '../types';
import { speakText } from '../utils/speech';

interface LessonExplorerProps {
  lang: LanguageId;
  progress: UserProgress;
  onCompleteLesson: (lessonId: string) => void;
  onToggleBookmark: (vocabId: string) => void;
  onJumpToPractice: (tab: LearningTab, topicId: string) => void;
}

export function LessonExplorer({
  lang,
  progress,
  onCompleteLesson,
  onToggleBookmark,
  onJumpToPractice,
}: LessonExplorerProps) {
  const topics = TOPICS_BY_LANG[lang];
  const allVocab = VOCAB_BY_LANG[lang];
  const [selectedTopicId, setSelectedTopicId] = useState<string>(topics[0].id);
  const [showTranslations, setShowTranslations] = useState<boolean>(true);

  useEffect(() => {
    setSelectedTopicId(topics[0].id);
  }, [lang, topics]);

  const activeTopic =
    topics.find((t) => t.id === selectedTopicId) ?? topics[0];
  const lessonVocab = allVocab.filter((v) => v.topicId === activeTopic.id);
  const isCompleted = progress.completedLessonIds.includes(activeTopic.id);

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Lộ trình bài học theo chủ đề</h2>
          <p className="section-sub">
            Luyện hội thoại thực tế, học từ vựng trọng tâm và ghi chú văn hóa bản xứ.
          </p>
        </div>
      </div>

      {/* Topic Selector Cards */}
      <div className="grid-2" style={{ marginBottom: 22 }}>
        {topics.map((topic, index) => {
          const active = topic.id === activeTopic.id;
          const done = progress.completedLessonIds.includes(topic.id);
          return (
            <button
              key={topic.id}
              onClick={() => setSelectedTopicId(topic.id)}
              className="card card-hover"
              style={{
                textAlign: 'left',
                borderColor: active ? 'var(--lang-accent)' : undefined,
                background: active ? 'var(--lang-accent-soft)' : undefined,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 14,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 6,
                  }}
                >
                  <span className="badge badge-subtle">Bài {index + 1}</span>
                  <span className="badge badge-accent">{topic.level}</span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 12,
                      color: 'var(--text-soft)',
                    }}
                  >
                    <Clock size={12} /> {topic.durationMinutes} phút
                  </span>
                </div>
                <div style={{ fontSize: 16.5, fontWeight: 800, marginBottom: 4 }}>
                  {topic.title}
                </div>
                <div style={{ fontSize: 13.5, color: 'var(--text-soft)' }}>
                  {topic.subtitle}
                </div>
              </div>

              {done && (
                <span className="badge badge-success" style={{ flexShrink: 0 }}>
                  <CheckCircle2 size={13} /> Xong
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Lesson Content */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            paddingBottom: 16,
            borderBottom: '1px solid var(--border)',
            marginBottom: 18,
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>
              {activeTopic.title}
            </h3>
            <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--text-soft)' }}>
              {activeTopic.subtitle}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => setShowTranslations((s) => !s)}
            >
              {showTranslations ? 'Ẩn nghĩa tiếng Việt' : 'Hiện nghĩa tiếng Việt'}
            </button>
            <button
              className={`btn btn-sm ${isCompleted ? 'btn-outline' : 'btn-primary'}`}
              onClick={() => onCompleteLesson(activeTopic.id)}
            >
              <CheckCircle2 size={15} />
              {isCompleted ? 'Đã hoàn thành bài học' : 'Đánh dấu hoàn thành (+20 XP)'}
            </button>
          </div>
        </div>

        {/* Dialogue Section */}
        <div style={{ marginBottom: 22 }}>
          <h4
            style={{
              margin: '0 0 12px',
              fontSize: 15,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <MessageSquare size={17} color="var(--lang-accent)" />
            Hội thoại giao tiếp mẫu
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {activeTopic.dialogue.map((line, i) => (
              <div
                key={i}
                style={{
                  padding: 14,
                  borderRadius: 14,
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 12,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: 'var(--lang-accent)',
                      marginBottom: 3,
                    }}
                  >
                    {line.speaker}
                  </div>
                  <div style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 3 }}>
                    {line.text}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-soft)' }}>
                    {line.reading}
                  </div>
                  {showTranslations && (
                    <div
                      style={{
                        fontSize: 13.5,
                        color: 'var(--text-muted)',
                        marginTop: 5,
                        fontWeight: 500,
                      }}
                    >
                      → {line.meaning}
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                  <button
                    className="audio-btn"
                    onClick={() => speakText(line.text, lang, 0.95)}
                  >
                    <Volume2 size={14} /> Nghe
                  </button>
                  <button
                    className="audio-btn"
                    title="Nghe chậm"
                    onClick={() => speakText(line.text, lang, 0.7)}
                  >
                    0.7x
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cultural Tip */}
        <div
          style={{
            padding: 16,
            borderRadius: 14,
            background: 'var(--lang-accent-soft)',
            border: '1px solid color-mix(in srgb, var(--lang-accent) 25%, transparent)',
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
            marginBottom: 22,
          }}
        >
          <Lightbulb
            size={20}
            color="var(--lang-accent)"
            style={{ flexShrink: 0, marginTop: 2 }}
          />
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 3 }}>
              Mẹo giao tiếp & Văn hóa bản xứ
            </div>
            <div style={{ fontSize: 13.5, color: 'var(--text)' }}>
              {activeTopic.culturalTip}
            </div>
          </div>
        </div>

        {/* Lesson Vocabulary List */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              marginBottom: 12,
            }}
          >
            <h4 style={{ margin: 0, fontSize: 15, fontWeight: 800 }}>
              Từ vựng trọng tâm ({lessonVocab.length} từ)
            </h4>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => onJumpToPractice('flashcards', activeTopic.id)}
              >
                <Layers size={14} /> Luyện Flashcard bài này
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onJumpToPractice('quiz', activeTopic.id)}
              >
                <Brain size={14} /> Kiểm tra bài này
              </button>
            </div>
          </div>

          <div className="grid-2">
            {lessonVocab.map((v) => {
              const saved = progress.bookmarkedVocabIds.includes(v.id);
              const mastered = progress.masteredVocabIds.includes(v.id);
              return (
                <div
                  key={v.id}
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    border: '1px solid var(--border)',
                    background: 'var(--bg)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 8,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 800 }}>
                        {v.word}{' '}
                        {v.subText && (
                          <span
                            style={{
                              fontSize: 13.5,
                              fontWeight: 600,
                              color: 'var(--text-soft)',
                            }}
                          >
                            ({v.subText})
                          </span>
                        )}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: 'var(--lang-accent)',
                          fontWeight: 600,
                        }}
                      >
                        {v.reading}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        className="audio-btn"
                        onClick={() => speakText(v.word, lang, 0.92)}
                        title="Nghe phát âm"
                      >
                        <Volume2 size={14} />
                      </button>
                      <button
                        className="audio-btn"
                        onClick={() => onToggleBookmark(v.id)}
                        title="Lưu vào sổ tay"
                        style={{
                          color: saved ? 'var(--warning)' : undefined,
                          borderColor: saved ? 'var(--warning)' : undefined,
                        }}
                      >
                        <Bookmark
                          size={14}
                          fill={saved ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>
                  </div>

                  <div style={{ fontSize: 14.5, fontWeight: 700 }}>
                    {v.meaning}{' '}
                    {mastered && (
                      <span
                        className="badge badge-success"
                        style={{ marginLeft: 6 }}
                      >
                        Đã thuộc
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      fontSize: 12.5,
                      color: 'var(--text-soft)',
                      paddingTop: 6,
                      borderTop: '1px dashed var(--border)',
                    }}
                  >
                    <div>{v.example}</div>
                    {showTranslations && <div>→ {v.exampleMeaning}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
