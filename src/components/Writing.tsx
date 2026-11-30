import { useState, type CSSProperties } from 'react';
import type { Colors } from '../theme';
import { articles } from '../writing';

interface WritingProps {
  c: Colors;
  isMobile: boolean;
}

export default function Writing({ c, isMobile }: WritingProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const pad = isMobile ? '0 20px' : '0 44px';

  const pageWrapStyle: CSSProperties = { padding: isMobile ? '56px 0 80px' : '90px 0 110px', background: c.bg };
  const sectionInnerStyle: CSSProperties = { maxWidth: 1080, margin: '0 auto', padding: pad };
  const pageTitleStyle: CSSProperties = {
    fontFamily: "'JetBrains Mono',monospace",
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: '.1em',
    color: c.textFaint,
    marginBottom: isMobile ? 20 : 28,
  };

  const gridStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: isMobile ? 20 : 28,
  };

  const cardStyle = (slug: string): CSSProperties => ({
    display: 'flex',
    flexDirection: 'column',
    background: c.card,
    border: `1px solid ${hovered === slug ? c.textFaint : c.border}`,
    borderRadius: 14,
    overflow: 'hidden',
    transform: hovered === slug ? 'translateY(-3px)' : 'none',
    transition: 'transform .2s ease,border-color .2s ease',
  });

  const coverStyle = (slug: string): CSSProperties => ({
    display: 'block',
    width: '100%',
    aspectRatio: '16 / 10',
    objectFit: 'cover',
    borderBottom: `1px solid ${c.border}`,
    transform: hovered === slug ? 'scale(1.03)' : 'none',
    transition: 'transform .35s ease',
  });

  return (
    <div style={pageWrapStyle}>
      <div style={sectionInnerStyle}>
        <div style={pageTitleStyle}>Writing</div>
        <div style={gridStyle}>
          {articles.map((a) => (
            <a
              key={a.slug}
              href={`#/writing/${a.slug}`}
              onMouseEnter={() => setHovered(a.slug)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(a.slug)}
              onBlur={() => setHovered(null)}
              style={cardStyle(a.slug)}
            >
              <div style={{ overflow: 'hidden', background: c.bgAlt }}>
                <img src={a.cover} alt={a.coverAlt} loading="lazy" style={coverStyle(a.slug)} />
              </div>
              <div style={{ padding: '18px 20px 20px', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5, color: c.textFaint }}>
                  {a.date} · {a.readTime}
                </div>
                <div style={{ fontSize: 17, fontWeight: 700, color: c.text, lineHeight: 1.3 }}>{a.title}</div>
                <div style={{ fontSize: 13.5, color: c.textMuted, lineHeight: 1.55 }}>{a.desc}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
