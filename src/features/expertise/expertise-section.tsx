import { Cpu } from 'lucide-react';
import type { Expertise } from '@/domain/expertise';
import { SectionHeading } from '@/shared/ui/section-heading';
import { SpotlightCard } from '@/shared/ui/spotlight-card';

export const ExpertiseSection = ({ expertise }: { expertise: Expertise }) => (
  <section id="expertise" className="scroll-mt-24 space-y-4">
    <SectionHeading title={expertise.title} subtitle={expertise.subtitle} icon={Cpu} />

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {expertise.items.map((domain) => (
        <SpotlightCard key={domain.id} className="p-5">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-line pb-2.5">
              <h3 className="text-sm font-semibold tracking-tight text-fg">{domain.label}</h3>
              <span className="font-mono text-[10px] text-fg-faint">{domain.skills.length}</span>
            </div>

            <ul className="flex flex-wrap gap-1.5">
              {domain.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-line bg-surface-raised px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </SpotlightCard>
      ))}
    </div>
  </section>
);
