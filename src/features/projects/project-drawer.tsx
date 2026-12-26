import { Check, ChevronRight, Layers, ShieldCheck, Terminal, X } from 'lucide-react';
import { Dialog } from 'radix-ui';
import type { Project, ProjectLabels } from '@/domain/project';
import { cn } from '@/shared/lib/cn';
import { Pill } from '@/shared/ui/pill';

interface ProjectDrawerProps {
  project: Project;
  labels: ProjectLabels;
  onAskAi: () => void;
}

interface DetailListProps {
  title: string;
  items: string[];
  icon: typeof Layers;
  marker: typeof Check;
  titleClassName: string;
  markerClassName: string;
}

const DetailList = ({
  title,
  items,
  icon: Icon,
  marker: Marker,
  titleClassName,
  markerClassName,
}: DetailListProps) => (
  <div className="space-y-2.5">
    <h3
      className={cn(
        'flex items-center gap-2 font-mono text-[11px] tracking-wider uppercase',
        titleClassName,
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {title}
    </h3>
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-fg-muted">
          <Marker className={cn('mt-0.5 h-4 w-4 shrink-0', markerClassName)} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const ProjectDrawer = ({ project, labels, onAskAi }: ProjectDrawerProps) => (
  <Dialog.Portal>
    <Dialog.Overlay className="fixed inset-0 z-50 bg-scrim backdrop-blur-sm" />
    <Dialog.Content
      aria-describedby={undefined}
      className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-line bg-surface p-6 outline-none sm:p-8"
    >
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] tracking-widest text-indigo-ink uppercase">
              {project.category} • {project.client}
            </div>
            <Dialog.Title className="mt-1 text-2xl font-semibold text-fg">
              {project.title}
            </Dialog.Title>
          </div>
          <Dialog.Close
            aria-label={`${labels.close} ${project.title}`}
            className="rounded-lg bg-tint p-2 text-fg-subtle transition-colors hover:bg-tint-strong hover:text-fg"
          >
            <X className="h-4 w-4" aria-hidden />
          </Dialog.Close>
        </div>

        <div className="space-y-1.5 rounded-xl border border-line bg-surface-raised p-4">
          <h3 className="font-mono text-[10px] tracking-wider text-fg-subtle uppercase">
            {labels.challenge}
          </h3>
          <p className="text-sm leading-relaxed text-fg-soft">{project.challenge}</p>
        </div>

        <DetailList
          title={labels.highlights}
          items={project.highlights}
          icon={Layers}
          marker={ChevronRight}
          titleClassName="text-cyan-ink"
          markerClassName="text-cyan-mark"
        />
        <DetailList
          title={labels.impact}
          items={project.impact}
          icon={ShieldCheck}
          marker={Check}
          titleClassName="text-emerald-ink"
          markerClassName="text-emerald-mark"
        />

        <div className="space-y-2">
          <h3 className="font-mono text-[10px] tracking-wider text-fg-faint uppercase">
            {labels.techStack}
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {project.allTags.map((tag) => (
              <Pill key={tag} className="rounded-lg px-2.5 py-1 text-[10px]">
                {tag}
              </Pill>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-line pt-4">
        <button
          type="button"
          onClick={onAskAi}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-indigo-ink hover:underline"
        >
          <Terminal className="h-3.5 w-3.5" aria-hidden />
          {labels.askAi}
        </button>
        <Dialog.Close className="rounded-xl bg-primary px-4 py-2 text-xs font-medium text-on-primary transition-colors hover:bg-primary-hover">
          {labels.close}
        </Dialog.Close>
      </div>
    </Dialog.Content>
  </Dialog.Portal>
);
