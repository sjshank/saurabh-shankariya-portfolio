import { z } from 'zod';
import { accentSchema, editorSchemaField, httpsUrlSchema, textSchema } from './common';

export const profileSchema = z.strictObject({
  ...editorSchemaField,
  name: textSchema,
  initials: textSchema.max(4),
  jobTitle: textSchema,
  avatar: z.string().regex(/^\/[\w-]+(\/[\w-]+)*\.\w+$/, 'Use a path to a file inside public'),
  eyebrow: textSchema,
  headline: textSchema,
  headlineAccent: textSchema,
  summary: textSchema,
  email: z.email(),
  phone: z.string().regex(/^\+[\d ]{8,}$/),
  labels: z.strictObject({ copyEmail: textSchema, email: textSchema, phone: textSchema }),
  links: z
    .array(
      z.strictObject({
        icon: z.enum(['linkedin', 'github', 'website']),
        label: textSchema,
        url: httpsUrlSchema,
      }),
    )
    .min(1),
  metrics: z.strictObject({
    title: textSchema,
    items: z
      .array(z.strictObject({ value: textSchema, label: textSchema, accent: accentSchema }))
      .min(1),
  }),
  education: textSchema,
  languages: z.array(textSchema).min(1),
});

export type Profile = z.infer<typeof profileSchema>;
export type ProfileLink = Profile['links'][number];
