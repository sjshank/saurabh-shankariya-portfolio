import { z } from 'zod';
import { editorSchemaField, idSchema, textSchema, uniqueListOf } from './common';

export const expertiseSchema = z.strictObject({
  ...editorSchemaField,
  title: textSchema,
  subtitle: textSchema,
  items: uniqueListOf(
    z.strictObject({ id: idSchema, label: textSchema, skills: z.array(textSchema).min(1) }),
  ),
});

export type Expertise = z.infer<typeof expertiseSchema>;
