'use client';

import type { ReactNode } from 'react';
import { useUi } from '@/shared/state/ui-provider';

interface CopyButtonProps {
  value: string;
  label: string;
  className?: string;
  children: ReactNode;
}

export const CopyButton = ({ value, label, className, children }: CopyButtonProps) => {
  const { copy } = useUi();

  return (
    <button type="button" onClick={() => void copy(value, label)} className={className}>
      {children}
    </button>
  );
};
