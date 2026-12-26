'use client';

import { Activity } from 'lucide-react';
import type { Architectures } from '@/domain/architecture';
import { cn } from '@/shared/lib/cn';
import { useUi } from '@/shared/state/ui-provider';
import { SpotlightCard } from '@/shared/ui/spotlight-card';
import { DiagramCanvas } from './diagram-canvas';

export const ArchitectureMap = ({ architectures }: { architectures: Architectures }) => {
  const { diagramId, nodeId, selectDiagram, selectNode } = useUi();
  const diagram = architectures.items.find(({ id }) => id === diagramId) ?? architectures.items[0];
  const node = diagram?.nodes.find(({ id }) => id === nodeId) ?? diagram?.nodes[0];

  if (!diagram || !node) return null;

  return (
    <SpotlightCard id="architecture-map" className="scroll-mt-24 p-5 sm:p-6 lg:col-span-12">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-indigo-mark" aria-hidden />
          <h2 className="font-mono text-[11px] tracking-widest text-fg-muted uppercase">
            {architectures.title}
          </h2>
        </div>

        <div
          role="group"
          aria-label={architectures.title}
          className="inline-flex flex-wrap gap-1 rounded-xl border border-line bg-canvas p-1"
        >
          {architectures.items.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === diagram.id}
              onClick={() => selectDiagram(item.id)}
              className={cn(
                'rounded-lg border px-3 py-1 font-mono text-[11px] transition-all',
                item.id === diagram.id
                  ? 'border-indigo-mark/35 bg-indigo-mark/15 text-indigo-ink'
                  : 'border-transparent text-fg-subtle hover:text-fg-soft',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-line-soft bg-well p-3 sm:p-4">
        <DiagramCanvas diagram={diagram} selectedNodeId={node.id} onSelectNode={selectNode} />
      </div>

      <div
        aria-live="polite"
        className="mt-3.5 flex flex-col gap-2 rounded-xl border border-line bg-well px-3.5 py-2.5 sm:flex-row sm:items-center"
      >
        <span className="inline-flex w-fit shrink-0 rounded border border-indigo-mark/25 bg-indigo-mark/10 px-2 py-0.5 font-mono text-[10px] text-indigo-ink uppercase">
          {node.label}
        </span>
        <p className="font-mono text-xs leading-relaxed text-fg-muted">{node.note}</p>
      </div>
    </SpotlightCard>
  );
};
