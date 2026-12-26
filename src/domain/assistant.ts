import { z } from 'zod';
import { editorSchemaField, idSchema, sectionIdSchema, textSchema, uniqueListOf } from './common';

const actionSchema = z.discriminatedUnion('type', [
  z.strictObject({ type: z.literal('go-to-section'), label: textSchema, section: sectionIdSchema }),
  z.strictObject({ type: z.literal('copy-email'), label: textSchema }),
  z.strictObject({ type: z.literal('next-diagram'), label: textSchema }),
  z.strictObject({ type: z.literal('next-theme'), label: textSchema }),
]);

const presetSchema = z.strictObject({
  id: idSchema,
  query: textSchema,
  tag: textSchema,
  title: textSchema,
  lines: z.array(textSchema).min(1),
});

export const assistantSchema = z.strictObject({
  ...editorSchemaField,
  title: textSchema,
  placeholder: textSchema,
  actionsLabel: textSchema,
  presetsLabel: textSchema,
  agentName: textSchema,
  streamingLabel: textSchema,
  completeLabel: textSchema,
  emptyMessage: textSchema,
  actions: z.array(actionSchema),
  presets: uniqueListOf(presetSchema),
});

export type Assistant = z.infer<typeof assistantSchema>;
export type AssistantAction = Assistant['actions'][number];
export type AssistantPreset = Assistant['presets'][number];
