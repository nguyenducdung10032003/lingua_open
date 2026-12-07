import { Bookmark, CheckCircle2, Search, Volume2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ALL_VOCAB } from '../data';
import { LANGUAGES } from '../data/languages';
import { LanguageId, UserProgress } from '../types';
import { speakText } from '../utils/speech';

interface VocabNotebookProps {
  activeLang: LanguageId;
  progress: UserProgress;
  onToggleBookmark: (vocabId: string) => void;
  onMarkMastered: (vocabId: string) => void;
}

export function VocabNotebook({
  activeLang,
  progress,
  onToggleBookmark,
  onMarkMastered,
}: VocabNotebookProps) {
  const [langFilter, setLangFilter] = useState<'all' | LanguageId>(activeLang);
  const [statusFilter, setStatusFilter] = useState<'all' | 'bookmarked' | 'mastered'>('all');
  const [query, setQuery] = useState<string>('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_VOCAB.filter((item) => {
      if (langFilter !== 'all' && item.lang !== langFilter) return false;
      if (
        statusFilter === 'bookmarked' &&
        !progress.bookmarkedVocabIds.includes(item.id)
      ) {
        return false;
      }
      if (
        statusFilter === 'mastered' &&
        !progress.masteredVocabIds.includes(item.id)
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.reading.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        (item.subText && item.subText.toLowerCase().includes(q))
      );
    });
  }, [
    langFilter,
    statusFilter,
    query,
    progress.bookmarkedVocabIds,
    progress.masteredVocabIds,
  ]);

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Sổ tay & Tra cứu từ vựng 3 ngôn ngữ</h2>
          <p className="section-sub">
            Tìm kiếm nhanh giữa {ALL_VOCAB.length} từ vựng Anh – Nhật – Hàn hoặc ôn lại các từ bạn đã lưu.
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: 12,
            marginBottom: 14,
          }}
        >
          <div style={{ position: 'relative' }}>
            <Search
              size={17}
              style={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-soft)',
              }}
            />
            <input
              type="text"
              className="input-search"
              placeholder="Tìm theo từ gốc, phiên âm (romaji/IPA) hoặc nghĩa tiếng Việt..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div className="filter-row" style={{ marginBottom: 0 }}>
            <button
              className={`chip-btn ${langFilter === 'all' ? 'active' : ''}`}
              onClick={() => setLangFilter('all')}
            >
              Tất cả ngôn ngữ
            </button>
            <button
              className={`chip-btn ${langFilter === 'en' ? 'active' : ''}`}
              onClick={() => setLangFilter('en')}
            >
              Tiếng Anh
            </button>
            <button
              className={`chip-btn ${langFilter === 'ja' ? 'active' : ''}`}
              onClick={() => setLangFilter('ja')}
            >
              Tiếng Nhật
            </button>
            <button
              className={`chip-btn ${langFilter === 'ko' ? 'active' : ''}`}
              onClick={() => setLangFilter('ko')}
            >
              Tiếng Hàn
            </button>
          </div>

          <div className="filter-row" style={{ marginBottom: 0 }}>
            <button
              className={`chip-btn ${statusFilter === 'all' ? 'active' : ''}`}
              onClick={() => setStatusFilter('all')}
            >
              Mọi trạng thái ({filtered.length})
            </button>
            <button
              className={`chip-btn ${statusFilter === 'bookmarked' ? 'active' : ''}`}
              onClick={() => setStatusFilter('bookmarked')}
            >
              Đã lưu ({progress.bookmarkedVocabIds.length})
            </button>
            <button
              className={`chip-btn ${statusFilter === 'mastered' ? 'active' : ''}`}
              onClick={() => setStatusFilter('mastered')}
            >
              Đã thuộc ({progress.masteredVocabIds.length})
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 36 }}>
          <p style={{ margin: 0, color: 'var(--text-soft)' }}>
            Không tìm thấy từ vựng phù hợp với từ khóa hoặc bộ lọc hiện tại.
          </p>
        </div>
      ) : (
        <div className="grid-2">
          {filtered.map((item) => {
            const langMeta = LANGUAGES[item.lang];
            const saved = progress.bookmarkedVocabIds.includes(item.id);
            const mastered = progress.masteredVocabIds.includes(item.id);
            return (
              <div key={item.id} className="card" style={{ padding: 18 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 10,
                    marginBottom: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      className="badge"
                      style={{
                        background: langMeta.accentSoft,
                        color: langMeta.accentColor,
                      }}
                    >
                      {langMeta.shortCode} • {langMeta.name}
                    </span>
                    <span className="badge badge-subtle">
                      {item.partOfSpeech}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      className="audio-btn"
                      onClick={() => speakText(item.word, item.lang, 0.92)}
                    >
                      <Volume2 size={14} />
                    </button>
                    <button
                      className="audio-btn"
                      onClick={() => onToggleBookmark(item.id)}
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

                <div style={{ fontSize: 21, fontWeight: 800 }}>
                  {item.word}{' '}
                  {item.subText && (
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: 'var(--text-soft)',
                      }}
                    >
                      ({item.subText})
                    </span>
                  )}
                </div>
                <div
                  style={{
                    fontSize: 13.5,
                    color: langMeta.accentColor,
                    fontWeight: 600,
                    marginBottom: 6,
                  }}
                >
                  {item.reading}
                </div>
                <div style={{ fontSize: 15.5, fontWeight: 700, marginBottom: 10 }}>
                  {item.meaning}
                </div>

                <div
                  style={{
                    fontSize: 13,
                    color: 'var(--text-soft)',
                    paddingTop: 10,
                    borderTop: '1px dashed var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div>
                    <div>{item.example}</div>
                    <div>→ {item.exampleMeaning}</div>
                  </div>
                  <button
                    className={`btn btn-sm ${mastered ? 'btn-outline' : 'btn-primary'}`}
                    style={{
                      flexShrink: 0,
                      background: mastered ? undefined : langMeta.accentColor,
                    }}
                    onClick={() => onMarkMastered(item.id)}
                  >
                    <CheckCircle2 size={14} />
                    {mastered ? 'Đã thuộc' : 'Thuộc'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
