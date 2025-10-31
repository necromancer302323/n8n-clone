import { Position } from '@xyflow/react';
import {
  atom
} from 'recoil';
const initialNodes = [
  {
    id: "1",
    position: { x: -200, y: 0 },
    data: { label: "start" },
    type: "bidirectionalTrigger",
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    triggerType: "webhook",
  },
  {
    id: "2",
    position: { x: 0, y: 0 },
    data: { label: "Node 2" },
    type: "BiDirectionalNodes",
    metadata: "https://hooks.zapier.com/hooks/catch/25171248/ui85w8i/",
  },
];
export const nodesState = atom({
  key: 'nodesState',
  default: initialNodes, 
}); 