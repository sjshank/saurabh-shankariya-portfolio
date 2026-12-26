import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { contentSchemas } from '@/domain/content';
import { content } from './content';
import { parseContent } from './parse-content';

const copyContent = () => structuredClone(content);

describe('parseContent', () => {
  it('accepts the published content', () => {
    expect(() => parseContent(copyContent())).not.toThrow();
  });

  it('reports a connector that points to a missing node', () => {
    const broken = copyContent();
    broken.architectures.items[0]!.edges[0]!.to = 'missing-node';
    expect(() => parseContent(broken)).toThrow(/Unknown node "missing-node"/);
  });

  it('reports duplicate project ids', () => {
    const broken = copyContent();
    broken.projects.items.push(broken.projects.items[0]!);
    expect(() => parseContent(broken)).toThrow(/Duplicate id/);
  });

  it('rejects misspelled fields and unsafe links', () => {
    const broken = copyContent();
    broken.profile.links[0]!.url = 'javascript:alert(1)';
    expect(() => parseContent(broken)).toThrow(/links\[0\]\.url/);
    expect(() => parseContent({ ...copyContent(), extra: true })).toThrow(/extra/);
  });
});

describe('editor schemas', () => {
  it.each(Object.entries(contentSchemas))('%s is up to date', (name, schema) => {
    const saved = JSON.parse(readFileSync(`content/schemas/${name}.schema.json`, 'utf8'));
    expect(saved).toEqual(JSON.parse(JSON.stringify(z.toJSONSchema(schema, { io: 'input' }))));
  });
});
