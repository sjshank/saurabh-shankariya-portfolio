import { z } from 'zod';

export const accentSchema = z.enum(['neutral', 'indigo', 'cyan', 'blue', 'emerald']);
export const sectionIdSchema = z.enum(['overview', 'expertise', 'projects', 'experience']);
export const themePreferenceSchema = z.enum(['dark', 'light', 'system']);

export const textSchema = z.string().trim().min(1);
export const idSchema = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use lowercase kebab-case');
export const httpsUrlSchema = z.url({ protocol: /^https$/ });

export const uniqueListOf = <T extends z.ZodType<{ id: string }>>(item: T) =>
  z
    .array(item)
    .min(1)
    .superRefine((items, ctx) => {
      const seen = new Set<string>();
      items.forEach(({ id }, index) => {
        if (seen.has(id)) {
          ctx.addIssue({ code: 'custom', path: [index, 'id'], message: `Duplicate id "${id}"` });
        }
        seen.add(id);
      });
    });

// Lets each JSON file point VS Code at its generated schema.
export const editorSchemaField = { $schema: z.string().optional() };

export type Accent = z.infer<typeof accentSchema>;
export type SectionId = z.infer<typeof sectionIdSchema>;
export type ThemePreference = z.infer<typeof themePreferenceSchema>;
