'use client';

import { Orbit as OrbitIcon, Pause, Play } from 'lucide-react';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import type { Orbit, OrbitKeyword } from '@/domain/orbit';
import type { Profile } from '@/domain/profile';
import { accentDot } from '@/shared/lib/accent';
import { cn } from '@/shared/lib/cn';
import { SpotlightCard } from '@/shared/ui/spotlight-card';

type RingName = 'inner' | 'outer';

const RINGS: Record<
  RingName,
  { radius: string; duration: number; offset: number; direction: 'orbit-cw' | 'orbit-ccw' }
> = {
  inner: { radius: '31cqi', duration: 32, offset: 0, direction: 'orbit-cw' },
  outer: { radius: '40cqi', duration: 48, offset: 18, direction: 'orbit-ccw' },
};

const COUNTER_DIRECTION = { 'orbit-cw': 'orbit-ccw', 'orbit-ccw': 'orbit-cw' } as const;

const spin = (name: string, duration: number): CSSProperties => ({
  animationName: name,
  animationDuration: `${duration}s`,
  animationTimingFunction: 'linear',
  animationIterationCount: 'infinite',
});

const diameter = (radius: string): string => `calc(${radius} * 2)`;

const OrbitPill = ({ keyword, ring }: { keyword: OrbitKeyword; ring: RingName }) => (
  <span
    className={cn(
      'inline-flex max-w-26 items-center gap-1.5 rounded-xl border bg-surface-raised px-2 py-1 text-center font-mono text-[10px] leading-tight shadow-sm',
      ring === 'inner' ? 'border-line-strong font-medium text-fg' : 'border-line text-fg-muted',
    )}
  >
    <span
      aria-hidden
      className={cn('h-1.5 w-1.5 shrink-0 rounded-full', accentDot[keyword.accent])}
    />
    {keyword.label}
  </span>
);

const OrbitTrack = ({
  keywords,
  ring,
  isPlaying,
}: {
  keywords: OrbitKeyword[];
  ring: RingName;
  isPlaying: boolean;
}) => {
  const { radius, duration, offset, direction } = RINGS[ring];
  const step = 360 / keywords.length;
  const playState = cn(
    !isPlaying && '[animation-play-state:paused]',
    'group-hover/orbit:[animation-play-state:paused]',
  );

  return (
    <div
      aria-hidden
      className={cn('absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2', playState)}
      style={{ width: diameter(radius), height: diameter(radius), ...spin(direction, duration) }}
    >
      {keywords.map((keyword, index) => {
        const angle = offset + index * step;
        return (
          <div
            key={keyword.id}
            className="absolute top-1/2 left-1/2 h-0 w-0"
            style={{ transform: `rotate(${angle}deg) translateX(${radius})` }}
          >
            <div
              className={cn('absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2', playState)}
              style={{ rotate: `${-angle}deg`, ...spin(COUNTER_DIRECTION[direction], duration) }}
            >
              <OrbitPill keyword={keyword} ring={ring} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const KeywordOrbit = ({
  orbit,
  profile,
  avatarSrc,
}: {
  orbit: Orbit;
  profile: Pick<Profile, 'initials' | 'jobTitle'>;
  avatarSrc: string | null;
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const { inner, outer } = orbit.rings;

  return (
    <SpotlightCard className="flex flex-col p-5 sm:p-6 lg:col-span-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <OrbitIcon className="h-3.5 w-3.5 text-cyan-mark" aria-hidden />
          <h2 className="font-mono text-[10px] tracking-widest text-fg-subtle uppercase">
            {orbit.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setIsPlaying((playing) => !playing)}
          aria-label={isPlaying ? 'Pause orbit animation' : 'Play orbit animation'}
          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-control text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <Play className="h-3.5 w-3.5" aria-hidden />
          )}
        </button>
      </div>

      <div className="group/orbit @container relative mx-auto aspect-square w-full max-w-90 rounded-xl border border-line-soft bg-well bg-dot-grid">
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 size-[40cqi] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow blur-2xl"
        />
        {(['inner', 'outer'] as const).map((ring) => (
          <div
            key={ring}
            aria-hidden
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line"
            style={{ width: diameter(RINGS[ring].radius), height: diameter(RINGS[ring].radius) }}
          />
        ))}

        <OrbitTrack keywords={inner} ring="inner" isPlaying={isPlaying} />
        <OrbitTrack keywords={outer} ring="outer" isPlaying={isPlaying} />

        <div className="absolute top-1/2 left-1/2 flex size-[22cqi] -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full border border-line-strong bg-surface-raised shadow-md">
          {avatarSrc ? (
            <Image
              src={avatarSrc}
              alt=""
              width={96}
              height={96}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <span aria-hidden className="font-mono text-sm font-bold text-fg">
              {profile.initials}
            </span>
          )}
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-fg-subtle">{profile.jobTitle}</p>

      <ul className="sr-only">
        {[...inner, ...outer].map((keyword) => (
          <li key={keyword.id}>{keyword.label}</li>
        ))}
      </ul>
    </SpotlightCard>
  );
};
