import { GraduationCap, Lightbulb, Volume2 } from 'lucide-react';
import { GRAMMAR_BY_LANG } from '../data';
import { LANGUAGES } from '../data/languages';
import { LanguageId } from '../types';
import { speakText } from '../utils/speech';

interface GrammarGuideProps {
  lang: LanguageId;
}

export function GrammarGuide({ lang }: GrammarGuideProps) {
  const points = GRAMMAR_BY_LANG[lang];
  const meta = LANGUAGES[lang];

  return (
    <div>
      <div className="section-header">
        <div>
          <h2 className="section-title">Ngữ pháp cốt lõi — {meta.name}</h2>
          <p className="section-sub">
            Tổng hợp các cấu trúc câu nền tảng nhất giúp bạn tự ghép câu ngay lập tức.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {points.map((gp, index) => (
          <div key={gp.id} className="card">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 12,
                flexWrap: 'wrap',
                marginBottom: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: 'var(--lang-accent-soft)',
                    color: 'var(--lang-accent)',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 800,
                  }}
                >
                  {index + 1}
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>
                    {gp.title}
                  </h3>
                </div>
              </div>

              <span className="badge badge-accent">
                <GraduationCap size={13} /> {gp.level}
              </span>
            </div>

            <div
              style={{
                padding: '12px 16px',
                borderRadius: 12,
                background: 'var(--bg-subtle)',
                fontWeight: 800,
                fontSize: 15,
                color: 'var(--lang-accent)',
                marginBottom: 12,
                borderLeft: '4px solid var(--lang-accent)',
              }}
            >
              {gp.pattern}
            </div>

            <p style={{ margin: '0 0 14px', fontSize: 14.5, color: 'var(--text)' }}>
              {gp.explanation}
            </p>

            <div
              style={{
                padding: '10px 14px',
                borderRadius: 12,
                background: 'var(--warning-soft)',
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
                marginBottom: 16,
                fontSize: 13.5,
              }}
            >
              <Lightbulb
                size={17}
                color="var(--warning)"
                style={{ flexShrink: 0, marginTop: 2 }}
              />
              <div>
                <strong>Mẹo nhớ nhanh:</strong> {gp.tip}
              </div>
            </div>

            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-soft)', marginBottom: 8 }}>
              Ví dụ minh họa
            </div>
            <div className="grid-2">
              {gp.examples.map((ex, i) => (
                <div
                  key={i}
                  style={{
                    padding: 13,
                    borderRadius: 12,
                    border: '1px solid var(--border)',
                    background: 'var(--bg)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 15.5, fontWeight: 700 }}>
                      {ex.sentence}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-soft)' }}>
                      {ex.reading}
                    </div>
                    <div
                      style={{
                        fontSize: 13.5,
                        fontWeight: 600,
                        marginTop: 4,
                        color: 'var(--text-muted)',
                      }}
                    >
                      → {ex.meaning}
                    </div>
                  </div>
                  <button
                    className="audio-btn"
                    onClick={() => speakText(ex.sentence, lang, 0.9)}
                  >
                    <Volume2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
