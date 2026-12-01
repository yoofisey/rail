import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { loadThemeChoice, saveThemeChoice, type ThemeChoice } from '@/lib/account';
import { darkColors, lightColors, type RailColors } from './tokens';

export type ResolvedScheme = 'light' | 'dark';

interface RailThemeValue {
  choice: ThemeChoice;
  setChoice: (choice: ThemeChoice) => void;
  scheme: ResolvedScheme;
  isDark: boolean;
  colors: RailColors;
}

const RailThemeContext = createContext<RailThemeValue | null>(null);

export function RailThemeProvider({ children }: { children: ReactNode }) {
  const deviceScheme = useColorScheme();
  const [choice, setChoiceState] = useState<ThemeChoice>('system');

  useEffect(() => {
    let live = true;
    loadThemeChoice().then((saved) => {
      if (live) setChoiceState(saved);
    });
    return () => {
      live = false;
    };
  }, []);

  const setChoice = useCallback((next: ThemeChoice) => {
    setChoiceState(next);
    void saveThemeChoice(next);
  }, []);

  const isDark = choice === 'dark' || (choice === 'system' && deviceScheme === 'dark');
  const scheme: ResolvedScheme = isDark ? 'dark' : 'light';
  const colors = isDark ? darkColors : lightColors;

  const value = useMemo<RailThemeValue>(
    () => ({ choice, setChoice, scheme, isDark, colors }),
    [choice, setChoice, scheme, isDark, colors],
  );

  return <RailThemeContext.Provider value={value}>{children}</RailThemeContext.Provider>;
}

export function useRailTheme(): RailThemeValue {
  const value = useContext(RailThemeContext);
  if (!value) throw new Error('useRailTheme must be used inside RailThemeProvider.');
  return value;
}
