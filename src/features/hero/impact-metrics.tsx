import { Zap } from 'lucide-react';
import type { Profile } from '@/domain/profile';
import { accentText } from '@/shared/lib/accent';
import { cn } from '@/shared/lib/cn';
import { SpotlightCard } from '@/shared/ui/spotlight-card';

export const ImpactMetrics = ({ metrics }: { metrics: Profile['metrics'] }) => (
  <SpotlightCard className="animate-enter p-5 [animation-delay:120ms] lg:col-span-4">
    <div className="mb-3 flex items-center justify-between">
      <h2 className="font-mono text-[10px] tracking-widest text-fg-subtle uppercase">
        {metrics.title}
      </h2>
      <Zap className="h-3.5 w-3.5 text-emerald-mark" aria-hidden />
    </div>

    <dl className="grid grid-cols-2 gap-3">
      {metrics.items.map((metric) => (
        <div
          key={metric.label}
          className="flex flex-col-reverse justify-center rounded-xl border border-line-soft bg-surface-raised p-3.5 transition-colors hover:border-line-strong"
        >
          <dt className="mt-1 text-[11px] text-fg-subtle">{metric.label}</dt>
          <dd
            className={cn(
              'font-mono text-2xl font-semibold tracking-tight',
              accentText[metric.accent],
            )}
          >
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  </SpotlightCard>
);
