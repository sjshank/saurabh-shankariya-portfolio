import { describe, expect, it } from 'vitest';
import type { Diagram, DiagramNode } from '@/domain/architecture';
import { getEdgePath } from './geometry';

const createNode = (id: string, x: number, y: number): DiagramNode => ({
  id,
  x,
  y,
  label: id,
  sub: id,
  note: id,
  accent: 'indigo',
  width: 100,
});

const diagram: Diagram = {
  id: 'diagram',
  label: 'Diagram',
  width: 600,
  height: 200,
  density: 'comfortable',
  groups: [],
  nodes: [createNode('a', 100, 50), createNode('b', 300, 50), createNode('c', 100, 150)],
  edges: [],
};

const createEdge = (from: string, to: string, path?: string) => ({
  id: 'edge',
  from,
  to,
  path,
  durationSeconds: 2,
});

describe('getEdgePath', () => {
  it('prefers the path from the content file', () => {
    expect(getEdgePath(createEdge('a', 'b', 'M 1 2 L 3 4'), diagram)).toBe('M 1 2 L 3 4');
  });

  it('connects side by side nodes between their facing edges', () => {
    expect(getEdgePath(createEdge('a', 'b'), diagram)).toBe('M 150 50 C 200 50, 200 50, 250 50');
    expect(getEdgePath(createEdge('b', 'a'), diagram)).toBe('M 250 50 C 200 50, 200 50, 150 50');
  });

  it('connects stacked nodes from bottom to top', () => {
    expect(getEdgePath(createEdge('a', 'c'), diagram)).toBe(
      'M 100 72 L 100 100 L 100 100 L 100 128',
    );
  });
});
