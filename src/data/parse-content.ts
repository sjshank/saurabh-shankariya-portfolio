import { z } from 'zod';
import { contentSchema, type Content } from '@/domain/content';

export const parseContent = (raw: unknown): Content => {
  const result = contentSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(`Invalid portfolio content\n${z.prettifyError(result.error)}`);
  }
  return result.data;
};
