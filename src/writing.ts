export interface ArticleMeta {
  slug: string;
  title: string;
  desc: string;
  date: string;
  readTime: string;
}

export const articles: ArticleMeta[] = [
  {
    slug: 'ai-meter',
    title: 'Building AI Meter: How a macOS Widget Signs In to Claude',
    desc: 'A menu bar app and desktop widget for Claude usage limits, and a close look at how it captures, stores, and uses your claude.ai session.',
    date: 'Nov 2026',
    readTime: '4 min read',
  },
];
