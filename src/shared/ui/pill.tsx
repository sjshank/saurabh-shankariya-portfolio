import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface PillProps {
  tone?: 'neutral' | 'success';
  className?: string;
  children: ReactNode;
}

const tones = {
  neutral: 'border-line bg-tint text-fg-muted',
  success: 'border-emerald-mark/25 bg-emerald-mark/10 text-emerald-ink rounded-full',
};

export const Pill = ({ tone = 'neutral', className, children }: PillProps) => (
  <span className={cn('border font-mono', tones[tone], className)}>{children}</span>
);
