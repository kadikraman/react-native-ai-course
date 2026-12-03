import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useColorScheme, useWindowDimensions } from 'react-native';

import { desktopMinWidth, layouts, palettes, type Layout, type Palette, type Scheme } from '@/theme';

type Theme = {
  c: Palette;
  l: Layout;
  scheme: Scheme;
  isDesktop: boolean;
  toggleScheme: () => void;
};

const ThemeContext = createContext<Theme | null>(null);

// The static HTML is rendered without a window or a system color scheme, so the
// first render uses the desktop light page and the real values apply after hydration.
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [choice, setChoice] = useState<Scheme | null>(null);
  const system = useColorScheme();
  const { width } = useWindowDimensions();

  useEffect(() => setMounted(true), []);

  const scheme: Scheme = choice ?? (mounted && system === 'dark' ? 'dark' : 'light');
  const isDesktop = !mounted || width >= desktopMinWidth;

  const theme: Theme = {
    c: palettes[scheme],
    l: isDesktop ? layouts.desktop : layouts.phone,
    scheme,
    isDesktop,
    toggleScheme: () => setChoice(scheme === 'dark' ? 'light' : 'dark'),
  };

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return theme;
}
