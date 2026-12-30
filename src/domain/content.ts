import { z } from 'zod';
import { architecturesSchema } from './architecture';
import { assistantSchema } from './assistant';
import { experienceSchema } from './experience';
import { expertiseSchema } from './expertise';
import { orbitSchema } from './orbit';
import { profileSchema } from './profile';
import { projectsSchema } from './project';
import { siteSchema } from './site';

export const contentSchemas = {
  site: siteSchema,
  profile: profileSchema,
  architectures: architecturesSchema,
  expertise: expertiseSchema,
  orbit: orbitSchema,
  projects: projectsSchema,
  experience: experienceSchema,
  assistant: assistantSchema,
};

export const contentSchema = z.strictObject(contentSchemas);

export type Content = z.infer<typeof contentSchema>;
