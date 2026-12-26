'use client';

import { Command, Sparkles, Terminal } from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useEffect, useRef, useState } from 'react';
import type { Assistant, AssistantAction, AssistantPreset } from '@/domain/assistant';
import { cn } from '@/shared/lib/cn';
import { useUi } from '@/shared/state/ui-provider';
import { useTheme } from '@/shared/theme/use-theme';
import { useTokenStream } from './use-token-stream';

interface CommandPaletteProps {
  assistant: Assistant;
  email: { value: string; label: string };
}

const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView();

const formatAnswer = ({ title, lines }: AssistantPreset) => `// ${title}\n\n${lines.join('\n')}`;

export const CommandPalette = ({ assistant, email }: CommandPaletteProps) => {
  const { paletteOpen, setPaletteOpen, togglePalette, selectNextDiagram, copy } = useUi();
  const { cycleTheme } = useTheme();
  const { text, isStreaming, start } = useTokenStream();
  const [query, setQuery] = useState('');
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const returnFocusTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        togglePalette();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePalette]);

  const search = query.trim().toLowerCase();
  const presets = assistant.presets.filter((preset) =>
    `${preset.query}\n${preset.tag}`.toLowerCase().includes(search),
  );

  const runPreset = (preset: AssistantPreset) => {
    setActivePresetId(preset.id);
    start(formatAnswer(preset));
  };

  const runAction = (action: AssistantAction) => {
    if (action.type === 'next-theme') {
      cycleTheme();
      return;
    }

    setPaletteOpen(false);
    if (action.type === 'go-to-section') scrollToSection(action.section);
    if (action.type === 'copy-email') void copy(email.value, email.label);
    if (action.type === 'next-diagram') {
      selectNextDiagram();
      scrollToSection('architecture-map');
    }
  };

  return (
    <Dialog.Root open={paletteOpen} onOpenChange={setPaletteOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-scrim backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={() => {
            returnFocusTo.current = document.activeElement as HTMLElement | null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocusTo.current?.focus({ preventScroll: true });
          }}
          className="fixed top-[9vh] left-1/2 z-50 max-h-[85vh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 overflow-x-hidden overflow-y-auto rounded-2xl border border-line-strong bg-surface shadow-2xl outline-none"
        >
          <Dialog.Title className="sr-only">{assistant.title}</Dialog.Title>

          <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
            <Command className="h-4 w-4 shrink-0 text-indigo-mark" aria-hidden />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={assistant.placeholder}
              aria-label={assistant.placeholder}
              className="w-full bg-transparent text-sm text-fg placeholder-fg-faint outline-none"
            />
            <Dialog.Close className="rounded bg-tint-strong px-2 py-1 font-mono text-[10px] text-fg-subtle hover:text-fg">
              ESC
            </Dialog.Close>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-b border-line px-3 py-2.5">
            <span className="mr-1 font-mono text-[10px] text-fg-faint uppercase">
              {assistant.actionsLabel}
            </span>
            {assistant.actions.map((action) => (
              <button
                key={action.label}
                type="button"
                onClick={() => runAction(action)}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-xs',
                  action.type === 'next-diagram'
                    ? 'bg-indigo-mark/15 text-indigo-ink hover:bg-indigo-mark/25'
                    : 'bg-tint text-fg-muted hover:bg-tint-strong',
                )}
              >
                {action.label}
              </button>
            ))}
          </div>

          <div className="space-y-1 border-b border-line p-3">
            <div className="px-2 pb-1 font-mono text-[10px] tracking-wider text-fg-faint uppercase">
              {assistant.presetsLabel}
            </div>
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => runPreset(preset)}
                className={cn(
                  'flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left text-sm transition-colors',
                  preset.id === activePresetId
                    ? 'border-indigo-mark/35 bg-indigo-mark/15 text-fg'
                    : 'border-transparent text-fg-muted hover:bg-tint',
                )}
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-indigo-mark" aria-hidden />
                  {preset.query}
                </span>
                <span className="shrink-0 rounded bg-tint px-2 py-0.5 font-mono text-[10px] text-fg-subtle">
                  {preset.tag}
                </span>
              </button>
            ))}
          </div>

          <div aria-live="polite" aria-busy={isStreaming} className="min-h-37.5 bg-well p-4">
            {activePresetId ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px] text-fg-faint">
                  <span className="flex items-center gap-1.5 text-emerald-ink">
                    <span
                      className={cn(
                        'h-1.5 w-1.5 rounded-full bg-emerald-mark',
                        isStreaming && 'animate-pulse',
                      )}
                    />
                    {isStreaming ? assistant.streamingLabel : assistant.completeLabel}
                  </span>
                  <span>{assistant.agentName}</span>
                </div>
                <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap text-fg-soft">
                  {text}
                  {isStreaming && (
                    <span className="ml-0.5 inline-block h-3.5 w-2 animate-pulse bg-indigo-mark align-middle" />
                  )}
                </pre>
              </div>
            ) : (
              <div className="flex h-30 flex-col items-center justify-center gap-2 text-center text-fg-faint">
                <Terminal className="h-5 w-5" aria-hidden />
                <p className="font-mono text-xs">{assistant.emptyMessage}</p>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
