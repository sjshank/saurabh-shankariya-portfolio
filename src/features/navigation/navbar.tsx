import Image from 'next/image';
import Link from 'next/link';
import { Download } from 'lucide-react';
import type { Profile } from '@/domain/profile';
import type { Site } from '@/domain/site';
import { ThemeToggle } from '@/shared/theme/theme-toggle';
import { AskAiButton } from './ask-ai-button';
import { SectionNav } from './section-nav';

interface NavbarProps {
  site: Pick<Site, 'navigation' | 'availability' | 'askAiLabel' | 'cv'>;
  profile: Pick<Profile, 'name' | 'initials'>;
  avatarSrc: string | null;
}

export const Navbar = ({ site, profile, avatarSrc }: NavbarProps) => (
  <header className="sticky top-0 z-40 border-b border-line bg-canvas/80 backdrop-blur-xl">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
      <a href="#overview" className="group flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line-strong bg-control transition-colors group-hover:border-indigo-mark/60">
          {avatarSrc ? (
            <Image
              src={avatarSrc}
              alt=""
              width={36}
              height={36}
              priority
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <span aria-hidden className="font-mono text-xs font-bold tracking-tighter text-fg">
              {profile.initials}
            </span>
          )}
        </span>
        <span className="sr-only text-sm font-semibold tracking-tight text-fg-soft transition-colors group-hover:text-fg sm:not-sr-only">
          {profile.name}
        </span>
      </a>

      <SectionNav items={site.navigation} />

      <div className="flex items-center gap-2.5">
        {site.availability.enabled && (
          <div className="hidden items-center gap-2 rounded-full border border-emerald-mark/25 bg-emerald-mark/10 px-2.5 py-1 sm:inline-flex">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-mark opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-mark" />
            </span>
            <span className="font-mono text-[10px] tracking-tight text-emerald-ink">
              {site.availability.label}
            </span>
          </div>
        )}
        <Link
          href={site.cv.href}
          prefetch={false}
          download
          className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-control px-3 py-1.5 text-xs text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
        >
          <Download className="h-3.5 w-3.5" aria-hidden />
          <span className="sr-only sm:not-sr-only">{site.cv.label}</span>
        </Link>
        <ThemeToggle />
        <AskAiButton label={site.askAiLabel} />
      </div>
    </div>
  </header>
);
