import type { ComponentType, CSSProperties } from 'react';
import type { Colors } from '../theme';
import { articles } from '../writing';
import { ProseContext, makeProseTheme } from './articles/proseTheme';
import AiMeterArticle from './articles/AiMeterArticle';

interface ArticleProps {
  slug: string;
  c: Colors;
  dark: boolean;
  isMobile: boolean;
}

const BODIES: Record<string, ComponentType> = {
  'ai-meter': AiMeterArticle,
};

export default function Article({ slug, c, dark, isMobile }: ArticleProps) {
  const meta = articles.find((a) => a.slug === slug);
  const Body = BODIES[slug];

  const pageWrapStyle: CSSProperties = { padding: isMobile ? '48px 0 80px' : '80px 0 120px', background: c.bg };
  const innerStyle: CSSProperties = { maxWidth: 740, margin: '0 auto', padding: isMobile ? '0 20px' : '0 44px' };
  const kickerStyle: CSSProperties = {
    fontFamily: "'JetBrains Mono',monospace",
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: '.1em',
    color: c.textFaint,
  };

  const backLink = (
    <a href="#/writing" style={kickerStyle}>
      ← Writing
    </a>
  );

  if (!meta || !Body) {
    return (
      <div style={pageWrapStyle}>
        <div style={innerStyle}>
          {backLink}
          <p style={{ fontSize: 16, color: c.textMuted, marginTop: 24 }}>That post doesn’t exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={pageWrapStyle}>
      <article style={innerStyle}>
        {backLink}
        <h1
          style={{
            fontSize: isMobile ? 30 : 40,
            fontWeight: 800,
            letterSpacing: '-.02em',
            lineHeight: 1.15,
            color: c.text,
            margin: '22px 0 14px',
          }}
        >
          {meta.title}
        </h1>
        <div style={{ ...kickerStyle, textTransform: 'none', letterSpacing: '.02em', marginBottom: isMobile ? 28 : 36 }}>
          {meta.date} · {meta.readTime}
        </div>
        <ProseContext.Provider value={makeProseTheme(c, dark, isMobile)}>
          <Body />
        </ProseContext.Provider>
      </article>
    </div>
  );
}
