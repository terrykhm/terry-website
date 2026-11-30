import { createContext, useContext } from 'react';
import type { Colors } from '../../theme';

export interface ProseTheme {
  c: Colors;
  dark: boolean;
  isMobile: boolean;
  /** Single highlight color, reserved for anything that carries the user's credential. */
  accent: string;
  accentSoft: string;
}

export const ProseContext = createContext<ProseTheme | null>(null);

export function useProse(): ProseTheme {
  const theme = useContext(ProseContext);
  if (!theme) throw new Error('useProse must be used inside <ProseContext.Provider>');
  return theme;
}

export function makeProseTheme(c: Colors, dark: boolean, isMobile: boolean): ProseTheme {
  return {
    c,
    dark,
    isMobile,
    accent: dark ? 'oklch(80% 0.14 75)' : 'oklch(56% 0.15 55)',
    accentSoft: dark ? 'oklch(80% 0.14 75 / 0.12)' : 'oklch(56% 0.15 55 / 0.09)',
  };
}
