import type { ThemePreference } from '@/domain/common';

type ResolvedTheme = Exclude<ThemePreference, 'system'>;

const STORAGE_KEY = 'portfolio-theme';
const LIGHT_QUERY = '(prefers-color-scheme: light)';
const ORDER: readonly ThemePreference[] = ['dark', 'light', 'system'];

export const themeColors: Record<ResolvedTheme, string> = { dark: '#0a0a0a', light: '#fafafa' };

const listeners = new Set<() => void>();
// Keeps the toggle working when storage is blocked.
let sessionPreference: ThemePreference | null = null;

const isPreference = (value: unknown): value is ThemePreference =>
  ORDER.includes(value as ThemePreference);

const readStored = (): ThemePreference | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isPreference(stored) ? stored : null;
  } catch {
    return null;
  }
};

export const getThemePreference = (): ThemePreference => {
  const fallback = document.documentElement.dataset.defaultTheme;
  return sessionPreference ?? readStored() ?? (isPreference(fallback) ? fallback : 'dark');
};

const applyTheme = () => {
  const preference = getThemePreference();
  const systemTheme = window.matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark';
  const theme = preference === 'system' ? systemTheme : preference;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[theme]);
};

const notify = () => {
  applyTheme();
  listeners.forEach((listener) => listener());
};

export const setThemePreference = (preference: ThemePreference) => {
  sessionPreference = preference;
  try {
    localStorage.setItem(STORAGE_KEY, preference);
  } catch {
    // The choice still applies for this visit.
  }
  notify();
};

export const nextTheme = (preference: ThemePreference): ThemePreference =>
  ORDER[(ORDER.indexOf(preference) + 1) % ORDER.length] ?? 'dark';

const handleStorage = (event: StorageEvent) => {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  sessionPreference = null;
  notify();
};

export const subscribeToTheme = (listener: () => void) => {
  const systemTheme = window.matchMedia(LIGHT_QUERY);
  if (listeners.size === 0) {
    window.addEventListener('storage', handleStorage);
    systemTheme.addEventListener('change', applyTheme);
  }
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener('storage', handleStorage);
      systemTheme.removeEventListener('change', applyTheme);
    }
  };
};
