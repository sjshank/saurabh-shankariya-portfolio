interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export const SectionHeading = ({ title, subtitle }: SectionHeadingProps) => (
  <div>
    <h2 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">{title}</h2>
    {subtitle && <p className="mt-1 font-mono text-xs text-fg-faint">{subtitle}</p>}
  </div>
);
