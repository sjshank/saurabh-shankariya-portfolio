import { z } from 'zod';
import { editorSchemaField, idSchema, textSchema, uniqueListOf } from './common';

const roleSchema = z.strictObject({
  id: idSchema,
  company: textSchema,
  client: textSchema,
  role: textSchema,
  period: textSchema,
  location: textSchema,
  metrics: z.array(textSchema),
  bullets: z.array(textSchema).min(1),
  tags: z.array(textSchema),
});

export const experienceSchema = z.strictObject({
  ...editorSchemaField,
  title: textSchema,
  items: uniqueListOf(roleSchema),
});

export type Experience = z.infer<typeof experienceSchema>;
export type Role = Experience['items'][number];
