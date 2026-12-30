'use client';

import { Briefcase, ChevronRight } from 'lucide-react';
import { Tabs } from 'radix-ui';
import type { Experience, Role } from '@/domain/experience';
import { Pill } from '@/shared/ui/pill';
import { SectionHeading } from '@/shared/ui/section-heading';
import { SpotlightCard } from '@/shared/ui/spotlight-card';

const RoleSummary = ({ role }: { role: Role }) => (
  <Tabs.Trigger
    value={role.id}
    className="block w-full rounded-2xl border border-line bg-surface/80 p-4 text-left transition-all hover:border-line-strong data-[state=active]:border-indigo-mark/50 data-[state=active]:bg-surface-active data-[state=active]:shadow-[0_0_24px_-12px_var(--indigo-mark)]"
  >
    <span className="flex items-center justify-between gap-2">
      <span className="text-sm font-semibold text-fg">{role.company}</span>
      <span className="font-mono text-[10px] text-fg-subtle">{role.period}</span>
    </span>
    <span className="mt-1 flex items-center justify-between gap-2">
      <span className="text-xs font-medium text-indigo-ink">{role.role}</span>
      <span className="text-right font-mono text-[10px] text-fg-faint">{role.client}</span>
    </span>
  </Tabs.Trigger>
);

const RoleDetails = ({ role }: { role: Role }) => (
  <SpotlightCard className="h-full p-6 sm:p-7">
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <div className="font-mono text-[11px] tracking-wider text-indigo-ink uppercase">
            {role.period} • {role.location}
          </div>
          <h3 className="mt-1 text-xl font-semibold text-fg">
            {role.role} — {role.company}
          </h3>
          <div className="mt-0.5 text-xs text-fg-subtle">{role.client}</div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {role.metrics.map((metric) => (
            <Pill key={metric} tone="success" className="px-2.5 py-1 text-[10px]">
              {metric}
            </Pill>
          ))}
        </div>
      </div>

      <ul className="space-y-3">
        {role.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-muted"
          >
            <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-indigo-mark" aria-hidden />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-4">
      {role.tags.map((tag) => (
        <Pill key={tag} className="rounded-lg px-2.5 py-1 text-[10px]">
          {tag}
        </Pill>
      ))}
    </div>
  </SpotlightCard>
);

export const ExperienceSection = ({ experience }: { experience: Experience }) => (
  <section id="experience" className="scroll-mt-24 space-y-4">
    <SectionHeading title={experience.title} icon={Briefcase} />

    <Tabs.Root
      defaultValue={experience.items[0]?.id}
      orientation="vertical"
      className="grid grid-cols-1 gap-4 lg:grid-cols-12"
    >
      <Tabs.List aria-label={experience.title} className="space-y-2 lg:col-span-5">
        {experience.items.map((role) => (
          <RoleSummary key={role.id} role={role} />
        ))}
      </Tabs.List>

      {/* Every role stays in the HTML so search engines can index it. */}
      {experience.items.map((role) => (
        <Tabs.Content
          key={role.id}
          value={role.id}
          forceMount
          className="rounded-2xl data-[state=inactive]:hidden lg:col-span-7"
        >
          <RoleDetails role={role} />
        </Tabs.Content>
      ))}
    </Tabs.Root>
  </section>
);
