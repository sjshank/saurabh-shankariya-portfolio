import { resolveAvatar } from '@/data/avatar';
import { content } from '@/data/content';
import { ArchitectureMap } from '@/features/architecture-map';
import { CommandPalette } from '@/features/command-palette';
import { ExperienceSection } from '@/features/experience';
import { ExpertiseSection } from '@/features/expertise';
import { Footer } from '@/features/footer';
import { IdentityCard, ImpactMetrics, KeywordOrbit } from '@/features/hero';
import { Navbar } from '@/features/navigation';
import { ProjectsSection } from '@/features/projects';
import { UiProvider } from '@/shared/state/ui-provider';
import { Toaster } from '@/shared/ui/toaster';
import { StructuredData } from './structured-data';

const { site, profile, orbit, architectures, expertise, projects, experience, assistant } = content;
const avatarSrc = resolveAvatar(profile.avatar);

const diagrams = architectures.items.map(({ id, nodes }) => ({
  id,
  firstNodeId: nodes[0]?.id ?? '',
}));

const HomePage = () => (
  <UiProvider diagrams={diagrams} toastMessages={site.toast}>
    <StructuredData site={site} profile={profile} />
    <a
      href="#content"
      className="sr-only z-60 rounded-lg bg-primary px-4 py-2 text-sm text-on-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {site.skipLinkLabel}
    </a>
    <Navbar site={site} profile={profile} avatarSrc={avatarSrc} />

    <div className="relative z-10 mx-auto max-w-6xl space-y-14 px-4 pt-8 pb-20 sm:px-6">
      <main id="content" tabIndex={-1} className="space-y-14 outline-none">
        <section id="overview" className="grid scroll-mt-24 grid-cols-1 gap-4 lg:grid-cols-12">
          <IdentityCard profile={profile} />
          <KeywordOrbit orbit={orbit} profile={profile} avatarSrc={avatarSrc} />
          <ImpactMetrics metrics={profile.metrics} />
          <ArchitectureMap architectures={architectures} />
        </section>
        <ExpertiseSection expertise={expertise} />
        <ProjectsSection projects={projects} />
        <ExperienceSection experience={experience} />
      </main>
      <Footer profile={profile} />
    </div>

    <CommandPalette
      assistant={assistant}
      email={{ value: profile.email, label: profile.labels.email }}
    />
    <Toaster />
  </UiProvider>
);

export default HomePage;
