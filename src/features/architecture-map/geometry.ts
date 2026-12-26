import type { Diagram, DiagramEdge, DiagramNode } from '@/domain/architecture';

export const NODE_HEIGHT = 44;

const DEFAULT_WIDTH: Record<Diagram['density'], number> = { comfortable: 124, compact: 116 };

export const getNodeWidth = (node: DiagramNode, density: Diagram['density']): number =>
  node.width ?? DEFAULT_WIDTH[density];

export const getEdgePath = (edge: DiagramEdge, diagram: Diagram): string => {
  if (edge.path) return edge.path;

  const from = diagram.nodes.find(({ id }) => id === edge.from);
  const to = diagram.nodes.find(({ id }) => id === edge.to);
  if (!from || !to) return '';

  const fromHalf = getNodeWidth(from, diagram.density) / 2;
  const toHalf = getNodeWidth(to, diagram.density) / 2;

  if (Math.abs(to.x - from.x) > fromHalf + toHalf) {
    const direction = Math.sign(to.x - from.x);
    const startX = from.x + direction * fromHalf;
    const endX = to.x - direction * toHalf;
    const middleX = (startX + endX) / 2;
    return `M ${startX} ${from.y} C ${middleX} ${from.y}, ${middleX} ${to.y}, ${endX} ${to.y}`;
  }

  const direction = Math.sign(to.y - from.y);
  const startY = from.y + (direction * NODE_HEIGHT) / 2;
  const endY = to.y - (direction * NODE_HEIGHT) / 2;
  const middleY = (startY + endY) / 2;
  return `M ${from.x} ${startY} L ${from.x} ${middleY} L ${to.x} ${middleY} L ${to.x} ${endY}`;
};
