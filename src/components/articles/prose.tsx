import type { CSSProperties, ReactNode } from 'react';
import { useProse } from './proseTheme';

const MONO = "'JetBrains Mono',monospace";

export function H2({ id, children }: { id?: string; children: ReactNode }) {
  const { c, isMobile } = useProse();
  return (
    <h2
      id={id}
      style={{
        fontSize: isMobile ? 21 : 23,
        fontWeight: 700,
        letterSpacing: '-.01em',
        color: c.text,
        margin: `${isMobile ? 40 : 52}px 0 14px`,
        lineHeight: 1.3,
      }}
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  const { c } = useProse();
  return <h3 style={{ fontSize: 17, fontWeight: 700, color: c.text, margin: '30px 0 10px' }}>{children}</h3>;
}

export function P({ children }: { children: ReactNode }) {
  const { c, isMobile } = useProse();
  return <p style={{ fontSize: isMobile ? 15.5 : 16.5, lineHeight: 1.75, color: c.textMuted, margin: '0 0 18px' }}>{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
  const { c, isMobile } = useProse();
  return (
    <ul style={{ fontSize: isMobile ? 15.5 : 16.5, lineHeight: 1.7, color: c.textMuted, margin: '0 0 20px', paddingLeft: 22 }}>
      {children}
    </ul>
  );
}

export function LI({ children }: { children: ReactNode }) {
  return <li style={{ marginBottom: 8 }}>{children}</li>;
}

export function Strong({ children }: { children: ReactNode }) {
  const { c } = useProse();
  return <strong style={{ color: c.text, fontWeight: 700 }}>{children}</strong>;
}

export function Code({ children }: { children: ReactNode }) {
  const { c } = useProse();
  return (
    <code
      style={{
        fontFamily: MONO,
        fontSize: '.84em',
        background: c.bgAlt,
        border: `1px solid ${c.border}`,
        borderRadius: 5,
        padding: '1px 5px',
        color: c.text,
        overflowWrap: 'anywhere',
      }}
    >
      {children}
    </code>
  );
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  const { c } = useProse();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: c.text, textDecoration: 'underline', textUnderlineOffset: 3, textDecorationColor: c.textFaint }}
    >
      {children}
    </a>
  );
}

export function CodeBlock({ label, children }: { label?: string; children: string }) {
  const { c, isMobile } = useProse();
  return (
    <div style={{ margin: '6px 0 24px', border: `1px solid ${c.border}`, borderRadius: 10, overflow: 'hidden', background: c.bgAlt }}>
      {label && (
        <div
          style={{
            fontFamily: MONO,
            fontSize: 11,
            letterSpacing: '.06em',
            color: c.textFaint,
            padding: '8px 14px',
            borderBottom: `1px solid ${c.border}`,
          }}
        >
          {label}
        </div>
      )}
      <pre
        style={{
          margin: 0,
          padding: isMobile ? '12px 14px' : '14px 18px',
          fontFamily: MONO,
          fontSize: isMobile ? 11.5 : 12.5,
          lineHeight: 1.65,
          color: c.text,
          overflowX: 'auto',
        }}
      >
        {children.trim()}
      </pre>
    </div>
  );
}

export function Callout({ title, children }: { title: string; children: ReactNode }) {
  const { c, accent, accentSoft } = useProse();
  return (
    <aside
      style={{
        margin: '0 0 28px',
        padding: '16px 18px',
        borderRadius: 10,
        border: `1px solid ${accent}`,
        background: accentSoft,
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontSize: 11,
          textTransform: 'uppercase',
          letterSpacing: '.1em',
          fontWeight: 600,
          color: accent,
          marginBottom: 8,
        }}
      >
        {title}
      </div>
      <div style={{ fontSize: 14.5, lineHeight: 1.65, color: c.textMuted }}>{children}</div>
    </aside>
  );
}

export function Screenshot({ src, alt, caption, maxWidth }: { src: string; alt: string; caption: string; maxWidth: number }) {
  const { c } = useProse();
  return (
    <figure style={{ margin: '10px 0 30px' }}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ display: 'block', width: '100%', maxWidth, height: 'auto', margin: '0 auto', borderRadius: 14, border: `1px solid ${c.border}` }}
      />
      <figcaption style={{ fontSize: 13, color: c.textFaint, marginTop: 10, lineHeight: 1.55, textAlign: 'center' }}>{caption}</figcaption>
    </figure>
  );
}

export function Figure({ caption, minWidth, children }: { caption: string; minWidth?: number; children: ReactNode }) {
  const { c, isMobile } = useProse();
  const scrollStyle: CSSProperties = { overflowX: isMobile && minWidth ? 'auto' : 'visible' };
  return (
    <figure style={{ margin: '10px 0 30px' }}>
      <div
        style={{
          border: `1px solid ${c.border}`,
          borderRadius: 12,
          background: c.card,
          padding: isMobile ? 12 : 18,
          ...scrollStyle,
        }}
      >
        <div style={{ minWidth: isMobile ? minWidth : undefined }}>{children}</div>
      </div>
      <figcaption style={{ fontSize: 13, color: c.textFaint, marginTop: 10, lineHeight: 1.55 }}>
        {isMobile && minWidth ? 'Swipe the diagram to see all of it. ' : ''}
        {caption}
      </figcaption>
    </figure>
  );
}
