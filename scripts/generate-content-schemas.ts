import { mkdirSync, writeFileSync } from 'node:fs';
import { z } from 'zod';
import { contentSchemas } from '@/domain/content';

mkdirSync('content/schemas', { recursive: true });

Object.entries(contentSchemas).forEach(([name, schema]) => {
  const jsonSchema = z.toJSONSchema(schema, { io: 'input' });
  writeFileSync(`content/schemas/${name}.schema.json`, `${JSON.stringify(jsonSchema, null, 2)}\n`);
});
