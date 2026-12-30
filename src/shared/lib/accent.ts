import type { Accent } from '@/domain/common';

// Full class names are required because Tailwind only detects literal strings.
export const accentText: Record<Accent, string> = {
  neutral: 'text-fg',
  indigo: 'text-indigo-ink',
  cyan: 'text-cyan-ink',
  blue: 'text-blue-ink',
  emerald: 'text-emerald-ink',
};

export const accentStroke: Record<Accent, string> = {
  neutral: 'stroke-fg-subtle',
  indigo: 'stroke-indigo-mark',
  cyan: 'stroke-cyan-mark',
  blue: 'stroke-blue-mark',
  emerald: 'stroke-emerald-mark',
};

export const accentFill: Record<Accent, string> = {
  neutral: 'fill-fg-subtle',
  indigo: 'fill-indigo-mark',
  cyan: 'fill-cyan-mark',
  blue: 'fill-blue-mark',
  emerald: 'fill-emerald-mark',
};

export const accentDot: Record<Accent, string> = {
  neutral: 'bg-fg-subtle',
  indigo: 'bg-indigo-mark',
  cyan: 'bg-cyan-mark',
  blue: 'bg-blue-mark',
  emerald: 'bg-emerald-mark',
};
