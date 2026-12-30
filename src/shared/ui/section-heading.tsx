import type { LucideIcon } from 'lucide-react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
}

export const SectionHeading = ({ title, subtitle, icon: Icon }: SectionHeadingProps) => (
  <div className="flex items-start gap-3">
    {Icon && <Icon className="mt-1 h-5 w-5 shrink-0 text-fg-muted" aria-hidden />}
    <div>
      <h2 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">{title}</h2>
      {subtitle && <p className="mt-1 font-mono text-xs text-fg-faint">{subtitle}</p>}
    </div>
  </div>
);
