'use client';

import { Check, TriangleAlert } from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import { useUi } from '@/shared/state/ui-provider';

export const Toaster = () => {
  const { toast } = useUi();
  const Icon = toast?.tone === 'error' ? TriangleAlert : Check;

  return (
    <div role="status" className="fixed right-5 bottom-5 z-60">
      {toast && (
        <div
          className={cn(
            'flex items-center gap-2 rounded-xl border bg-surface-raised px-4 py-2.5 font-mono text-xs shadow-2xl',
            toast.tone === 'error'
              ? 'border-danger-mark/40 text-danger-ink'
              : 'border-emerald-mark/40 text-emerald-ink',
          )}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden />
          {toast.message}
        </div>
      )}
    </div>
  );
};
