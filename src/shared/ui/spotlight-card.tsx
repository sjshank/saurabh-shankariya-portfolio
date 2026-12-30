'use client';

import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface SpotlightCardProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export const SpotlightCard = ({ id, className, children }: SpotlightCardProps) => (
  <div
    id={id}
    className={cn(
      'group relative overflow-hidden rounded-2xl border border-line bg-surface/95 transition-all duration-300 before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:bg-linear-to-r before:from-transparent before:via-tint before:to-transparent before:transition-transform before:duration-700 hover:border-line-strong hover:before:translate-x-full',
      className,
    )}
  >
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-line-strong to-transparent" />
    <div className="relative z-10 h-full">{children}</div>
  </div>
);
