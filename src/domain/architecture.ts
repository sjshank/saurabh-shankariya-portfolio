import { z } from 'zod';
import { accentSchema, editorSchemaField, idSchema, textSchema, uniqueListOf } from './common';

const nodeSchema = z.strictObject({
  id: idSchema,
  label: textSchema,
  sub: textSchema,
  note: textSchema,
  accent: accentSchema,
  x: z.number(),
  y: z.number(),
  width: z.number().positive().optional(),
});

const edgeSchema = z.strictObject({
  id: idSchema,
  from: idSchema,
  to: idSchema,
  path: z
    .string()
    .regex(/^M[\d\s.,MLCQHVZ-]+$/i)
    .optional()
    .describe('Optional SVG path. Omit it to draw the connector automatically.'),
  durationSeconds: z.number().positive().default(2),
});

const diagramSchema = z
  .strictObject({
    id: idSchema,
    label: textSchema,
    width: z.number().positive(),
    height: z.number().positive(),
    density: z.enum(['comfortable', 'compact']).default('comfortable'),
    groups: z
      .array(
        z.strictObject({
          label: textSchema,
          x: z.number(),
          y: z.number(),
          width: z.number().positive(),
          height: z.number().positive(),
        }),
      )
      .default([]),
    nodes: uniqueListOf(nodeSchema),
    edges: uniqueListOf(edgeSchema),
  })
  .superRefine((diagram, ctx) => {
    const nodeIds = new Set(diagram.nodes.map((node) => node.id));
    diagram.edges.forEach((edge, index) => {
      (['from', 'to'] as const).forEach((end) => {
        if (!nodeIds.has(edge[end])) {
          ctx.addIssue({
            code: 'custom',
            path: ['edges', index, end],
            message: `Unknown node "${edge[end]}" in diagram "${diagram.id}"`,
          });
        }
      });
    });
  });

export const architecturesSchema = z.strictObject({
  ...editorSchemaField,
  title: textSchema,
  items: uniqueListOf(diagramSchema),
});

export type Architectures = z.infer<typeof architecturesSchema>;
export type Diagram = Architectures['items'][number];
export type DiagramNode = Diagram['nodes'][number];
export type DiagramEdge = Diagram['edges'][number];
