import { z } from 'zod';
import { editorSchemaField, idSchema, textSchema, uniqueListOf } from './common';

const projectSchema = z.strictObject({
  id: idSchema,
  category: textSchema,
  title: textSchema,
  client: textSchema,
  summary: textSchema,
  metrics: z.array(textSchema).min(1),
  topTags: z.array(textSchema).min(1),
  allTags: z.array(textSchema).min(1),
  challenge: textSchema,
  highlights: z.array(textSchema).min(1),
  impact: z.array(textSchema).min(1),
});

export const projectsSchema = z.strictObject({
  ...editorSchemaField,
  title: textSchema,
  hint: textSchema,
  labels: z.strictObject({
    inspect: textSchema,
    challenge: textSchema,
    highlights: textSchema,
    impact: textSchema,
    techStack: textSchema,
    askAi: textSchema,
    close: textSchema,
  }),
  items: uniqueListOf(projectSchema),
});

export type Projects = z.infer<typeof projectsSchema>;
export type Project = Projects['items'][number];
export type ProjectLabels = Projects['labels'];
