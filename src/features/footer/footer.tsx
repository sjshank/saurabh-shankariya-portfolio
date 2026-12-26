import { GraduationCap, Globe } from 'lucide-react';
import type { Profile } from '@/domain/profile';
import { CopyButton } from '@/shared/ui/copy-button';

export const Footer = ({ profile }: { profile: Profile }) => (
  <footer className="border-t border-line pt-8">
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-xs text-fg-muted">
          <GraduationCap className="h-4 w-4 shrink-0 text-indigo-mark" aria-hidden />
          <span>{profile.education}</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-fg-subtle">
          <Globe className="h-3.5 w-3.5 shrink-0 text-cyan-mark" aria-hidden />
          <span>{profile.languages.join(' • ')}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-fg-subtle">
        <CopyButton
          value={profile.email}
          label={profile.labels.email}
          className="transition-colors hover:text-fg"
        >
          {profile.email}
        </CopyButton>
        {profile.links.map((link) => (
          <span key={link.url} className="flex items-center gap-3">
            <span className="text-fg-faint" aria-hidden>
              •
            </span>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          </span>
        ))}
      </div>
    </div>
  </footer>
);
