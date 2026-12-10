import { Handle, Position, type Node, type NodeProps } from '@xyflow/react';
import { motion } from 'framer-motion';
import './IsometricNode.css';

export type IsometricNodeColor = 'laranja' | 'azul' | 'verde' | 'erro' | 'aws';

export interface IsometricNodeData extends Record<string, unknown> {
  label: string;
  subtitulo?: string;
  cor: IsometricNodeColor;
  isCurrent: boolean;
}

export type IsometricFlowNode = Node<IsometricNodeData, 'isometric'>;

export function IsometricNode({ data }: NodeProps<IsometricFlowNode>) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: data.isCurrent ? 1 : 0.5,
        scale: data.isCurrent ? 1.04 : 0.98,
      }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className={`iso3d-node iso3d-node--${data.cor} ${
        data.isCurrent ? 'iso3d-node--active' : 'iso3d-node--dimmed'
      }`}
    >
      <Handle type="target" position={Position.Left} className="iso3d-node__handle" />
      <Handle type="target" position={Position.Top} id="top" className="iso3d-node__handle" />

      <div className="iso3d-node__top-face">
        <strong className="iso3d-node__label">{data.label}</strong>
        {data.subtitulo && <span className="iso3d-node__sub">{data.subtitulo}</span>}
      </div>

      <Handle type="source" position={Position.Right} className="iso3d-node__handle" />
      <Handle type="source" position={Position.Bottom} id="bottom" className="iso3d-node__handle" />
    </motion.div>
  );
}
