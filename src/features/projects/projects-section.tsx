import { FolderKanban } from 'lucide-react';
import type { Projects } from '@/domain/project';
import { SectionHeading } from '@/shared/ui/section-heading';
import { ProjectCard } from './project-card';

export const ProjectsSection = ({ projects }: { projects: Projects }) => (
  <section id="projects" className="reveal scroll-mt-24 space-y-4">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <SectionHeading title={projects.title} icon={FolderKanban} />
      <span className="font-mono text-[11px] text-fg-faint">{projects.hint}</span>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {projects.items.map((project) => (
        <ProjectCard key={project.id} project={project} labels={projects.labels} />
      ))}
    </div>
  </section>
);
