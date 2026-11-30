import type { ReactNode } from 'react';
import { useProse } from './proseTheme';

const MONO = "'JetBrains Mono',monospace";

function ArrowMarkers({ id, color, accent }: { id: string; color: string; accent: string }) {
  return (
    <defs>
      <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill={color} />
      </marker>
      <marker id={`${id}-arrow-accent`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill={accent} />
      </marker>
    </defs>
  );
}

interface BoxProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines?: string[];
  highlight?: boolean;
}

function Box({ x, y, w, h, title, lines = [], highlight }: BoxProps) {
  const { c, accent, accentSoft } = useProse();
  const top = y + h / 2 - (lines.length * 15) / 2 + 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={9}
        fill={highlight ? accentSoft : c.bgAlt}
        stroke={highlight ? accent : c.border}
        strokeWidth={highlight ? 1.6 : 1}
      />
      <text x={x + w / 2} y={top} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={c.text}>
        {title}
      </text>
      {lines.map((line, i) => (
        <text key={line} x={x + w / 2} y={top + 17 + i * 15} textAnchor="middle" fontSize={11} fontFamily={MONO} fill={c.textFaint}>
          {line}
        </text>
      ))}
    </g>
  );
}

function Label({ x, y, children, anchor = 'start', accent }: { x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; accent?: boolean }) {
  const { c, accent: accentColor } = useProse();
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={11.5} fontWeight={600} fill={accent ? accentColor : c.textMuted}>
      {children}
    </text>
  );
}

/** Fig 1: what talks to what, with the credential's path highlighted. */
export function ArchitectureDiagram() {
  const { c, accent } = useProse();
  const line = { stroke: c.textFaint, strokeWidth: 1.4, fill: 'none' };
  const hot = { stroke: accent, strokeWidth: 2, fill: 'none' };
  return (
    <svg viewBox="0 0 760 400" width="100%" role="img" aria-label="AI Meter architecture: claude.ai, the app with its sign-in window, Keychain item, usage client and refresh coordinator, a shared JSON file, and the sandboxed widget.">
      <ArrowMarkers id="arch" color={c.textFaint} accent={accent} />

      <Box x={16} y={140} w={150} h={110} title="claude.ai" lines={['login page', '/api/organizations', '/{org}/usage']} />

      <rect x={212} y={22} width={324} height={360} rx={14} fill="none" stroke={c.border} strokeDasharray="5 5" />
      <text x={230} y={44} fontSize={11} fontFamily={MONO} fill={c.textFaint}>
        AI Meter app · unsandboxed
      </text>
      <Box x={234} y={62} w={280} h={56} title="Sign-in window" lines={['WKWebView on claude.ai/login']} />
      <Box x={234} y={146} w={280} h={56} title="Keychain item" lines={['this Mac only · app only']} highlight />
      <Box x={234} y={230} w={280} h={56} title="Usage client" lines={['GET · Cookie: sessionKey=…']} />
      <Box x={234} y={314} w={280} h={56} title="Refresh coordinator" lines={['poll 5 min · rate limit 30 s']} />

      <Box x={572} y={108} w={180} h={72} title="usage-snapshot.json" lines={['~/Library/Application', 'Support/AIMeter']} />
      <Box x={572} y={262} w={180} h={84} title="Widget extension" lines={['sandboxed', 'no network, no Keychain']} />

      {/* 1: sign in on claude.ai's own page */}
      <path d="M166,170 L234,96" {...line} markerStart="url(#arch-arrow)" markerEnd="url(#arch-arrow)" />
      <Label x={196} y={114} anchor="end">① you sign in</Label>
      {/* 2-4: the credential's path */}
      <path d="M374,118 L374,144" {...hot} markerEnd="url(#arch-arrow-accent)" />
      <Label x={384} y={136} accent>② sessionKey cookie</Label>
      <path d="M374,202 L374,228" {...hot} markerEnd="url(#arch-arrow-accent)" />
      <Label x={384} y={220} accent>③ read</Label>
      <path d="M234,258 L168,228" {...hot} markerEnd="url(#arch-arrow-accent)" />
      <Label x={150} y={276} accent>④ GET usage</Label>
      {/* 5-6: data only, no credential */}
      <path d="M514,334 L592,182" {...line} markerEnd="url(#arch-arrow)" />
      <Label x={538} y={226}>⑤ write</Label>
      <path d="M662,180 L662,260" {...line} markerEnd="url(#arch-arrow)" />
      <Label x={670} y={226}>⑥ read</Label>
      {/* 7: refresh hint back to the app */}
      <path d="M572,330 L516,348" {...line} strokeDasharray="4 4" markerEnd="url(#arch-arrow)" />
      <Label x={664} y={372} anchor="middle">⑦ “please refresh” signal</Label>
    </svg>
  );
}

/** Fig 2: the sign-in handshake, step by step. */
export function SignInSequence() {
  const { c, accent } = useProse();
  const lanes = ['You', 'claude.ai login page', 'Cookie observer', 'claude.ai API', 'Keychain'];
  const xs = [70, 225, 385, 545, 690];

  const messages: { y: number; from: number; to: number; label: string; hot?: boolean; dashed?: boolean }[] = [
    { y: 100, from: 0, to: 1, label: 'type email / SSO / code' },
    { y: 155, from: 3, to: 1, label: 'Set-Cookie: sessionKey, lastActiveOrg', hot: true },
    { y: 205, from: 1, to: 2, label: 'cookiesDidChange → getAllCookies()', hot: true },
    { y: 255, from: 2, to: 3, label: 'GET /api/organizations (only if no org cookie)', dashed: true },
    { y: 305, from: 2, to: 4, label: 'SecItemAdd({ sessionKey, orgId })', hot: true },
  ];

  return (
    <svg viewBox="0 0 760 380" width="100%" role="img" aria-label="Sign-in sequence: you log in on claude.ai's page, claude.ai sets the sessionKey cookie, the app's cookie observer reads it, optionally looks up the organization, and saves both to the Keychain.">
      <ArrowMarkers id="seq" color={c.textFaint} accent={accent} />
      {lanes.map((lane, i) => (
        <g key={lane}>
          <rect x={xs[i] - 66} y={16} width={132} height={38} rx={8} fill={c.bgAlt} stroke={c.border} />
          <text x={xs[i]} y={40} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={c.text}>
            {lane}
          </text>
          <line x1={xs[i]} y1={54} x2={xs[i]} y2={334} stroke={c.textFaint} strokeOpacity={0.45} strokeDasharray="3 5" />
        </g>
      ))}
      {messages.map((m) => {
        const color = m.hot ? accent : c.textFaint;
        const marker = m.hot ? 'url(#seq-arrow-accent)' : 'url(#seq-arrow)';
        const mid = (xs[m.from] + xs[m.to]) / 2;
        return (
          <g key={m.label}>
            <line
              x1={xs[m.from]}
              y1={m.y}
              x2={xs[m.to] + (m.to > m.from ? -4 : 4)}
              y2={m.y}
              stroke={color}
              strokeWidth={m.hot ? 2 : 1.4}
              strokeDasharray={m.dashed ? '5 4' : undefined}
              markerEnd={marker}
            />
            <text x={mid} y={m.y - 9} textAnchor="middle" fontSize={11} fontFamily={MONO} fill={m.hot ? accent : c.textMuted}>
              {m.label}
            </text>
          </g>
        );
      })}
      <text x={(xs[0] + xs[1]) / 2} y={118} textAnchor="middle" fontSize={10.5} fontStyle="italic" fill={c.textFaint}>
        (the app never sees these)
      </text>
      <rect x={160} y={340} width={600} height={30} rx={8} fill={c.bgAlt} stroke={c.border} />
      <text x={460} y={360} textAnchor="middle" fontSize={12} fill={c.textMuted}>
        Sign-in window closes · polling starts · the widget gets its first snapshot
      </text>
    </svg>
  );
}

/** Fig 3: the credential's lifecycle from capture to revocation. */
export function CredentialLifecycle() {
  const { c, accent } = useProse();
  const steps = [
    { title: 'Captured', lines: ["from the web view's", 'cookie store'] },
    { title: 'Stored', lines: ['Keychain, this', 'device only'] },
    { title: 'Read', lines: ['at most once', 'every 30 s'] },
    { title: 'Sent', lines: ['Cookie header,', 'claude.ai only'] },
    { title: 'Revoked', lines: ['on 401: Keychain +', 'web data wiped'] },
  ];
  const xs = [76, 228, 380, 532, 684];
  return (
    <svg viewBox="0 0 760 170" width="100%" role="img" aria-label="Credential lifecycle: captured, stored, read, sent, revoked.">
      <line x1={xs[0]} y1={50} x2={xs[4]} y2={50} stroke={accent} strokeWidth={2} />
      {steps.map((s, i) => (
        <g key={s.title}>
          <circle cx={xs[i]} cy={50} r={19} fill={c.card} stroke={accent} strokeWidth={2} />
          <text x={xs[i]} y={55} textAnchor="middle" fontSize={13} fontWeight={700} fill={accent}>
            {i + 1}
          </text>
          <text x={xs[i]} y={100} textAnchor="middle" fontSize={14} fontWeight={700} fill={c.text}>
            {s.title}
          </text>
          {s.lines.map((l, j) => (
            <text key={l} x={xs[i]} y={121 + j * 16} textAnchor="middle" fontSize={11.5} fill={c.textFaint}>
              {l}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}
