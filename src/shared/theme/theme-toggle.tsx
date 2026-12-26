'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import type { ThemePreference } from '@/domain/common';
import { useTheme } from './use-theme';

const icons: Record<ThemePreference, typeof Sun> = { dark: Moon, light: Sun, system: Monitor };

export const ThemeToggle = () => {
  const { theme, upcoming, cycleTheme } = useTheme();
  const Icon = icons[theme];
  const label = `Theme: ${theme}. Switch to ${upcoming}`;

  return (
    <button
      type="button"
      onClick={cycleTheme}
      aria-label={label}
      title={label}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-control text-fg-subtle transition-colors hover:border-line-strong hover:text-fg"
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
    </button>
  );
};
