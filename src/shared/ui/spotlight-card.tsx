'use client';

import type { MouseEvent, ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface SpotlightCardProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

const trackPointer = (event: MouseEvent<HTMLDivElement>) => {
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
  card.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
};

export const SpotlightCard = ({ id, className, children }: SpotlightCardProps) => (
  <div
    id={id}
    onMouseMove={trackPointer}
    className={cn(
      'group/spotlight relative overflow-hidden rounded-2xl border border-line bg-surface/95 transition-all duration-300 hover:border-line-strong',
      className,
    )}
  >
    <div className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 bg-spotlight group-hover/spotlight:opacity-100" />
    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-line-strong to-transparent" />
    <div className="relative z-10 h-full">{children}</div>
  </div>
);
