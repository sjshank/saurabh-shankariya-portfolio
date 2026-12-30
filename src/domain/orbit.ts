import { z } from 'zod';
import { accentSchema, editorSchemaField, idSchema, textSchema, uniqueListOf } from './common';

export const orbitKeywordSchema = z.strictObject({
  id: idSchema,
  label: textSchema,
  accent: accentSchema,
});

export const orbitSchema = z.strictObject({
  ...editorSchemaField,
  title: textSchema,
  rings: z.strictObject({
    inner: uniqueListOf(orbitKeywordSchema),
    outer: uniqueListOf(orbitKeywordSchema),
  }),
});

export type Orbit = z.infer<typeof orbitSchema>;
export type OrbitKeyword = z.infer<typeof orbitKeywordSchema>;
