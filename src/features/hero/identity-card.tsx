import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import type { Profile } from '@/domain/profile';
import { BrandIcon } from '@/shared/ui/brand-icon';
import { CopyButton } from '@/shared/ui/copy-button';
import { SpotlightCard } from '@/shared/ui/spotlight-card';

export const IdentityCard = ({ profile }: { profile: Profile }) => (
  <SpotlightCard className="animate-enter p-6 sm:p-8 lg:col-span-8">
    <div className="space-y-4">
      <p className="inline-flex items-center gap-2 rounded-full border border-indigo-mark/20 bg-indigo-mark/10 px-2.5 py-1 font-mono text-[10px] tracking-widest text-indigo-ink uppercase">
        <span className="relative flex h-1.5 w-1.5" aria-hidden>
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-mark opacity-60" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-mark" />
        </span>
        {profile.eyebrow}
      </p>

      <h1 className="text-3xl leading-[1.1] font-semibold tracking-tight text-fg sm:text-4xl lg:text-[44px]">
        <span className="block">{profile.headline}</span>
        <span className="block text-gradient-animated bg-linear-to-r from-indigo-ink via-cyan-ink to-emerald-ink bg-clip-text text-transparent">
          {profile.headlineAccent}
        </span>
      </h1>

      <p className="max-w-2xl text-sm leading-relaxed text-fg-subtle sm:text-base">
        {profile.summary}
      </p>
    </div>

    <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-line pt-5">
      <CopyButton
        value={profile.email}
        label={profile.labels.email}
        className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-xs font-medium text-on-primary transition-colors hover:bg-primary-hover"
      >
        <Mail className="h-3.5 w-3.5" aria-hidden />
        {profile.labels.copyEmail}
      </CopyButton>

      <CopyButton
        value={profile.phone}
        label={profile.labels.phone}
        className="inline-flex items-center gap-2 rounded-xl border border-line bg-control px-3.5 py-2 font-mono text-xs text-fg-soft transition-colors hover:border-line-strong"
      >
        <Phone className="h-3.5 w-3.5 text-fg-subtle" aria-hidden />
        {profile.phone}
      </CopyButton>

      {profile.links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-control px-3.5 py-2 text-xs text-fg-muted transition-colors hover:border-indigo-mark/40 hover:text-fg"
        >
          <BrandIcon icon={link.icon} className="h-3.5 w-3.5 text-indigo-mark" />
          {link.label}
          <ArrowUpRight className="h-3 w-3 text-fg-faint" aria-hidden />
        </a>
      ))}
    </div>
  </SpotlightCard>
);
