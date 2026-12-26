'use client';

import { useSyncExternalStore } from 'react';
import type { ThemePreference } from '@/domain/common';
import { getThemePreference, nextTheme, setThemePreference, subscribeToTheme } from './theme-store';

const getServerPreference = (): ThemePreference => 'dark';

export const useTheme = () => {
  const theme = useSyncExternalStore(subscribeToTheme, getThemePreference, getServerPreference);
  const upcoming = nextTheme(theme);
  return { theme, upcoming, cycleTheme: () => setThemePreference(upcoming) };
};
