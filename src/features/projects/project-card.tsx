'use client';

import { ArrowUpRight } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useState } from 'react';
import type { Project, ProjectLabels } from '@/domain/project';
import { useUi } from '@/shared/state/ui-provider';
import { Pill } from '@/shared/ui/pill';
import { SpotlightCard } from '@/shared/ui/spotlight-card';
import { ProjectDrawer } from './project-drawer';

interface ProjectCardProps {
  project: Project;
  labels: ProjectLabels;
}

export const ProjectCard = ({ project, labels }: ProjectCardProps) => {
  const [open, setOpen] = useState(false);
  const { setPaletteOpen } = useUi();

  const askAi = () => {
    setOpen(false);
    setPaletteOpen(true);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <SpotlightCard className="group min-h-61.25 cursor-pointer p-6 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_var(--indigo-mark)]">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-widest text-fg-faint uppercase">
              {project.category}
            </span>
            <Pill className="rounded px-2 py-0.5 text-[10px]">{project.client}</Pill>
          </div>

          <h3 className="text-lg font-semibold text-fg transition-colors group-hover:text-indigo-ink">
            <Dialog.Trigger className="text-left after:absolute after:-inset-6 after:content-['']">
              {project.title}
            </Dialog.Trigger>
          </h3>

          <p className="text-sm leading-relaxed text-fg-subtle">{project.summary}</p>
        </div>

        <div className="mt-5 space-y-3 border-t border-line pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {project.metrics.map((metric) => (
                <Pill key={metric} tone="success" className="px-2.5 py-0.5 text-[11px] font-medium">
                  {metric}
                </Pill>
              ))}
            </div>

            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-fg-subtle transition-colors group-hover:text-fg">
              {labels.inspect}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.topTags.map((tag) => (
              <Pill key={tag} className="rounded-md px-2 py-0.5 text-[10px]">
                {tag}
              </Pill>
            ))}
          </div>
        </div>
      </SpotlightCard>

      <ProjectDrawer project={project} labels={labels} onAskAi={askAi} />
    </Dialog.Root>
  );
};
