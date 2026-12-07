import { Sparkles, Volume2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ALPHABETS } from '../data/alphabets';
import { LANGUAGES } from '../data/languages';
import { AlphabetChar, LanguageId } from '../types';
import {
  composeHangulSyllable,
  HANGUL_FINALS,
  HANGUL_INITIALS,
  HANGUL_MEDIALS,
} from '../utils/hangul';
import { speakText } from '../utils/speech';

interface AlphabetLabProps {
  lang: LanguageId;
}

export function AlphabetLab({ lang }: AlphabetLabProps) {
  const items = ALPHABETS[lang];
  const meta = LANGUAGES[lang];

  const categories = useMemo(
    () => Array.from(new Set(items.map((item) => item.category))),
    [items]
  );

  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]);
  const [selectedItem, setSelectedItem] = useState<AlphabetChar>(items[0]);

  // Hangul composer state (used when lang === 'ko')
  const [initIdx, setInitIdx] = useState<number>(0);
  const [medIdx, setMedIdx] = useState<number>(0);
  const [finIdx, setFinIdx] = useState<number>(0);

  useEffect(() => {
    setSelectedCategory(categories[0]);
    setSelectedItem(items[0]);
  }, [lang, categories, items]);

  const filtered = useMemo(
    () => items.filter((item) => item.category === selectedCategory),
    [items, selectedCategory]
  );

  const handleSelectChar = (item: AlphabetChar) => {
    setSelectedItem(item);
    const toSpeak = lang === 'en' ? item.exampleWord : item.char;
    speakText(toSpeak, lang, 0.9);
  };

  const selectedInit = HANGUL_INITIALS[initIdx];
  const selectedMed = HANGUL_MEDIALS[medIdx];
  const selectedFin = HANGUL_FINALS[finIdx];
  const composedChar = composeHangulSyllable(
    selectedInit.idx,
    selectedMed.idx,
    selectedFin.idx
  );
  const composedRom = `${selectedInit.rom}${selectedMed.rom}${selectedFin.rom}`;

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">
            {meta.alphabetLabel} — {meta.name}
          </h2>
          <p className="section-sub">
            Nhấn vào từng ký tự để nghe phát âm bản xứ và xem mẹo đọc bằng tiếng Việt.
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="filter-row">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`chip-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => {
              setSelectedCategory(cat);
              const first = items.find((i) => i.category === cat);
              if (first) setSelectedItem(first);
            }}
          >
            {cat} ({items.filter((i) => i.category === cat).length})
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.7fr) minmax(280px, 1fr)',
          gap: 20,
          alignItems: 'start',
        }}
        className="alpha-layout"
      >
        {/* Grid of characters */}
        <div className="card">
          <div className="grid-auto">
            {filtered.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectChar(item)}
                  className={`alpha-tile ${isSelected ? 'selected' : ''}`}
                >
                  <span className="alpha-char">{item.char}</span>
                  <span className="alpha-reading">{item.reading}</span>
                  <span className="alpha-hint">{item.exampleWord}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Inspector Card */}
        {selectedItem && (
          <div className="card" style={{ position: 'sticky', top: 92 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}
            >
              <span className="badge badge-accent">{selectedItem.group}</span>
              <button
                className="audio-btn"
                onClick={() =>
                  speakText(
                    lang === 'en' ? selectedItem.exampleWord : selectedItem.char,
                    lang,
                    0.9
                  )
                }
              >
                <Volume2 size={15} />
                Nghe âm
              </button>
            </div>

            <div
              style={{
                textAlign: 'center',
                padding: '22px 12px',
                borderRadius: 16,
                background: 'var(--bg-subtle)',
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.15 }}>
                {selectedItem.char}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: 'var(--lang-accent)',
                  marginTop: 6,
                }}
              >
                {selectedItem.reading}
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--text-soft)',
                  textTransform: 'uppercase',
                  marginBottom: 4,
                }}
              >
                Mẹo phát âm cho người Việt
              </div>
              <p style={{ margin: 0, fontSize: 14.5 }}>
                {selectedItem.vietnameseHint}
              </p>
            </div>

            <div
              style={{
                padding: 14,
                borderRadius: 12,
                border: '1px solid var(--border)',
                background: 'var(--bg)',
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--text-soft)',
                  marginBottom: 6,
                }}
              >
                Từ ví dụ minh họa
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800 }}>
                    {selectedItem.exampleWord}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-soft)' }}>
                    {selectedItem.exampleReading} — {selectedItem.exampleMeaning}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    className="audio-btn"
                    title="Nghe chuẩn"
                    onClick={() => speakText(selectedItem.exampleWord, lang, 0.95)}
                  >
                    <Volume2 size={15} />
                  </button>
                  <button
                    className="audio-btn"
                    title="Nghe chậm"
                    onClick={() => speakText(selectedItem.exampleWord, lang, 0.65)}
                  >
                    0.7x
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Special Korean Hangul Interactive Composer */}
      {lang === 'ko' && (
        <div className="card" style={{ marginTop: 22 }}>
          <div className="section-header" style={{ marginBottom: 14 }}>
            <div>
              <h3
                style={{
                  margin: 0,
                  fontSize: 18,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Sparkles size={18} color="var(--lang-accent)" />
                Thực hành ghép âm Hangul (Phụ âm đầu + Nguyên âm + Patchim)
              </h3>
              <p className="section-sub">
                Chữ Hàn được ghép thành khối âm tiết rất logic. Hãy thử chọn tổ hợp bất kỳ bên dưới!
              </p>
            </div>
          </div>

          <div className="grid-3" style={{ alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
                1. Phụ âm đầu
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {HANGUL_INITIALS.map((c, idx) => (
                  <button
                    key={c.char}
                    className={`chip-btn ${initIdx === idx ? 'active' : ''}`}
                    style={{ padding: '6px 10px' }}
                    onClick={() => setInitIdx(idx)}
                  >
                    {c.char}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>
                2. Nguyên âm
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {HANGUL_MEDIALS.map((v, idx) => (
                  <button
                    key={v.char}
                    className={`chip-btn ${medIdx === idx ? 'active' : ''}`}
                    style={{ padding: '6px 10px' }}
                    onClick={() => setMedIdx(idx)}
                  >
                    {v.char}
                  </button>
                ))}
              </div>

              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  marginTop: 12,
                  marginBottom: 8,
                }}
              >
                3. Phụ âm cuối (Patchim - tùy chọn)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {HANGUL_FINALS.map((f, idx) => (
                  <button
                    key={f.char}
                    className={`chip-btn ${finIdx === idx ? 'active' : ''}`}
                    style={{ padding: '5px 10px', fontSize: 12 }}
                    onClick={() => setFinIdx(idx)}
                  >
                    {f.char}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                textAlign: 'center',
                padding: 20,
                borderRadius: 16,
                background: 'var(--bg-subtle)',
              }}
            >
              <div style={{ fontSize: 12, color: 'var(--text-soft)', fontWeight: 700 }}>
                {selectedInit.char} + {selectedMed.char}
                {selectedFin.idx > 0 ? ` + ${selectedFin.char}` : ''}
              </div>
              <div
                style={{
                  fontSize: 64,
                  fontWeight: 800,
                  lineHeight: 1.2,
                  margin: '6px 0',
                }}
              >
                {composedChar}
              </div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: 'var(--lang-accent)',
                  marginBottom: 12,
                }}
              >
                [{composedRom || 'a'}]
              </div>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => speakText(composedChar, 'ko', 0.85)}
              >
                <Volume2 size={15} />
                Phát âm khối chữ này
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 860px) {
          .alpha-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
