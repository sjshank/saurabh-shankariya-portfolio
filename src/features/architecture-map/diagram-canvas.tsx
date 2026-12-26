import type { KeyboardEvent } from 'react';
import type { Diagram, DiagramNode } from '@/domain/architecture';
import { accentFill, accentStroke } from '@/shared/lib/accent';
import { cn } from '@/shared/lib/cn';
import { getEdgePath, getNodeWidth, NODE_HEIGHT } from './geometry';

interface DiagramCanvasProps {
  diagram: Diagram;
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
}

interface NodeProps {
  node: DiagramNode;
  density: Diagram['density'];
  selected: boolean;
  onSelect: () => void;
}

const fontSizes = {
  comfortable: { label: 10.3, sub: 8.6 },
  compact: { label: 9.8, sub: 8.2 },
};

const Node = ({ node, density, selected, onSelect }: NodeProps) => {
  const width = getNodeWidth(node, density);
  const left = -width / 2;

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onSelect();
  };

  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      transform={`translate(${node.x}, ${node.y})`}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      className="group/node cursor-pointer outline-none"
    >
      <rect
        x={left}
        y={-NODE_HEIGHT / 2}
        width={width}
        height={NODE_HEIGHT}
        rx="10"
        strokeWidth={selected ? 1.75 : 1}
        className={cn(
          'group-focus-visible/node:stroke-indigo-mark group-focus-visible/node:stroke-[2.5]',
          selected ? cn('fill-node-active', accentStroke[node.accent]) : 'fill-node stroke-line',
        )}
      />
      <circle
        cx={left + 12}
        cy="-6"
        r="2.6"
        opacity={selected ? 1 : 0.6}
        className={accentFill[node.accent]}
      />
      <text
        x={left + 20}
        y="-2"
        fontSize={fontSizes[density].label}
        fontWeight="600"
        className="fill-fg font-sans"
      >
        {node.label}
      </text>{' '}
      <text
        x={left + 12}
        y="12"
        fontSize={fontSizes[density].sub}
        className="fill-fg-subtle font-mono"
      >
        {node.sub}
      </text>
    </g>
  );
};

export const DiagramCanvas = ({ diagram, selectedNodeId, onSelectNode }: DiagramCanvasProps) => (
  <svg
    viewBox={`0 0 ${diagram.width} ${diagram.height}`}
    role="group"
    aria-label={`${diagram.label} interactive system diagram`}
    className="max-h-61.25 w-full min-w-135 select-none"
  >
    <defs>
      <filter id="node-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {diagram.groups.map((group) => (
      <g key={group.label}>
        <rect
          x={group.x}
          y={group.y}
          width={group.width}
          height={group.height}
          rx="12"
          strokeDasharray="4 4"
          className="fill-indigo-mark/5 stroke-line"
        />
        <text x={group.x + 12} y={group.y + 12} fontSize="8.5" className="fill-fg-faint font-mono">
          {group.label}
        </text>
      </g>
    ))}

    {diagram.edges.map((edge) => {
      const path = getEdgePath(edge, diagram);
      return (
        <g key={edge.id}>
          <path
            d={path}
            fill="none"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="stroke-line-strong"
          />
          <circle r="3" filter="url(#node-glow)" className="fill-indigo-mark motion-reduce:hidden">
            <animateMotion dur={`${edge.durationSeconds}s`} repeatCount="indefinite" path={path} />
          </circle>
        </g>
      );
    })}

    {diagram.nodes.map((node) => (
      <Node
        key={node.id}
        node={node}
        density={diagram.density}
        selected={node.id === selectedNodeId}
        onSelect={() => onSelectNode(node.id)}
      />
    ))}
  </svg>
);
