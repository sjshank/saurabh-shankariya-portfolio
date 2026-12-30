import architectures from '@content/architectures.json';
import assistant from '@content/assistant.json';
import experience from '@content/experience.json';
import expertise from '@content/expertise.json';
import orbit from '@content/orbit.json';
import profile from '@content/profile.json';
import projects from '@content/projects.json';
import site from '@content/site.json';
import { parseContent } from './parse-content';

export const content = parseContent({
  architectures,
  assistant,
  experience,
  expertise,
  orbit,
  profile,
  projects,
  site,
});
