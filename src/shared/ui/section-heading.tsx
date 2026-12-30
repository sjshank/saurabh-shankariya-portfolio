interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export const SectionHeading = ({ title, subtitle }: SectionHeadingProps) => (
  <div className="flex items-start gap-3">
    <span
      aria-hidden
      className="mt-1 h-6 w-1 shrink-0 rounded-full bg-linear-to-b from-indigo-mark to-cyan-mark"
    />
    <div>
      <h2 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">{title}</h2>
      {subtitle && <p className="mt-1 font-mono text-xs text-fg-faint">{subtitle}</p>}
    </div>
  </div>
);
