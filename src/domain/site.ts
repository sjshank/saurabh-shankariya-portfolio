import { z } from 'zod';
import {
  editorSchemaField,
  httpsUrlSchema,
  sectionIdSchema,
  textSchema,
  themePreferenceSchema,
  uniqueListOf,
} from './common';

export const siteSchema = z.strictObject({
  ...editorSchemaField,
  url: httpsUrlSchema,
  title: textSchema,
  description: textSchema.max(200),
  locale: z.string().regex(/^[a-z]{2}_[A-Z]{2}$/),
  defaultTheme: themePreferenceSchema,
  availability: z.strictObject({ enabled: z.boolean(), label: textSchema }),
  navigation: uniqueListOf(z.strictObject({ id: sectionIdSchema, label: textSchema })),
  askAiLabel: textSchema,
  cv: z.strictObject({ href: z.string().regex(/^\/[\w./-]+\.pdf$/), label: textSchema }),
  skipLinkLabel: textSchema,
  toast: z.strictObject({ copied: textSchema, failed: textSchema }),
  notFound: z.strictObject({ title: textSchema, message: textSchema, action: textSchema }),
});

export type Site = z.infer<typeof siteSchema>;
