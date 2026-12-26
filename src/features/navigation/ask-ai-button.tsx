'use client';

import { Sparkles } from 'lucide-react';
import { useUi } from '@/shared/state/ui-provider';

export const AskAiButton = ({ label }: { label: string }) => {
  const { setPaletteOpen } = useUi();

  return (
    <button
      type="button"
      onClick={() => setPaletteOpen(true)}
      className="inline-flex items-center gap-2 rounded-lg border border-line bg-control px-3 py-1.5 text-xs text-fg-soft transition-all hover:border-indigo-mark/50 hover:text-fg"
    >
      <Sparkles className="h-3.5 w-3.5 text-indigo-mark" aria-hidden />
      <span>{label}</span>
      <kbd className="rounded bg-tint-strong px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
        ⌘K
      </kbd>
    </button>
  );
};
