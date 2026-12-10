import {
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from '@xyflow/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiCpu, FiRotateCcw } from 'react-icons/fi';
import './IsometricDiagram.css';

export type IsometricVariante = 'padrao' | 'laranja' | 'azul' | 'verde' | 'erro';

export interface IsometricNo {
  id: string;
  label: string;
  subtitulo?: string;
  position: { x: number; y: number };
  variante?: IsometricVariante;
  destaque?: boolean;
}

export interface IsometricAresta {
  id: string;
  source: string;
  target: string;
  label?: string;
  destaque?: boolean;
}

export interface IsometricCena {
  id: string;
  titulo: string;
  descricao: string;
  nos: IsometricNo[];
  arestas?: IsometricAresta[];
}

export interface IsometricDiagramProps {
  titulo?: string;
  cenas: IsometricCena[];
}

interface IsoNodeCustomData extends Record<string, unknown> {
  label: string;
  subtitulo?: string;
  variante: IsometricVariante;
  highlighted: boolean;
}

type IsoFlowNode = Node<IsoNodeCustomData, 'isoNode'>;

function IsometricCustomNode({ data }: NodeProps<IsoFlowNode>) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.86, y: 10 }}
      animate={{
        opacity: data.highlighted ? 1 : 0.5,
        scale: data.highlighted ? 1.03 : 0.98,
        y: 0,
      }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`iso-node iso-node--${data.variante} ${
        data.highlighted ? 'iso-node--active' : 'iso-node--dimmed'
      }`}
    >
      <Handle type="target" position={Position.Left} className="iso-node__handle" />
      <Handle type="target" position={Position.Top} id="top" className="iso-node__handle" />
      <strong className="iso-node__label">{data.label}</strong>
      {data.subtitulo && <span className="iso-node__sub">{data.subtitulo}</span>}
      <Handle type="source" position={Position.Right} className="iso-node__handle" />
      <Handle type="source" position={Position.Bottom} id="bottom" className="iso-node__handle" />
    </motion.div>
  );
}

const NODE_TYPES = { isoNode: IsometricCustomNode };

function IsometricFlowCanvas({
  nodes,
  edges,
  sceneKey,
  ariaLabel,
}: {
  nodes: IsoFlowNode[];
  edges: Edge[];
  sceneKey: string;
  ariaLabel: string;
}) {
  const { fitView } = useReactFlow();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      fitView({ padding: 0.22, duration: 240 });
    }, 30);
    return () => window.clearTimeout(timer);
  }, [sceneKey, fitView]);

  return (
    <div className="iso-diagram__canvas" role="region" aria-label={ariaLabel}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={NODE_TYPES}
        fitView
        fitViewOptions={{ padding: 0.22 }}
        minZoom={0.45}
        maxZoom={1.6}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        proOptions={{ hideAttribution: true }}
      >
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}

export function IsometricDiagram({
  titulo = 'Diagrama Animado Passo a Passo',
  cenas,
}: IsometricDiagramProps) {
  const [sceneIndex, setSceneIndex] = useState(0);

  const safeIndex = Math.min(sceneIndex, Math.max(cenas.length - 1, 0));
  const currentScene = cenas[safeIndex];
  const prevScene = safeIndex > 0 ? cenas[safeIndex - 1] : null;

  const { flowNodes, flowEdges } = useMemo(() => {
    if (!currentScene) {
      return { flowNodes: [] as IsoFlowNode[], flowEdges: [] as Edge[] };
    }

    const prevNodeIds = new Set(prevScene ? prevScene.nos.map((n) => n.id) : []);
    const hasExplicitHighlight = currentScene.nos.some((n) => n.destaque !== undefined);

    const nodes: IsoFlowNode[] = currentScene.nos.map((n) => {
      const highlighted = hasExplicitHighlight
        ? Boolean(n.destaque)
        : safeIndex === 0 || !prevNodeIds.has(n.id);

      return {
        id: n.id,
        type: 'isoNode',
        position: n.position,
        draggable: false,
        selectable: false,
        data: {
          label: n.label,
          subtitulo: n.subtitulo,
          variante: n.variante ?? 'padrao',
          highlighted,
        },
      };
    });

    const nodeHighlightMap = new Map(nodes.map((n) => [n.id, n.data.highlighted]));

    const edges: Edge[] = (currentScene.arestas ?? []).map((e) => {
      const isActive =
        e.destaque !== undefined
          ? e.destaque
          : Boolean(nodeHighlightMap.get(e.target) || nodeHighlightMap.get(e.source));

      return {
        id: e.id,
        source: e.source,
        target: e.target,
        label: e.label,
        animated: isActive,
        style: {
          stroke: isActive ? '#D97706' : '#94A3B8',
          strokeWidth: isActive ? 2.5 : 1.6,
          opacity: isActive ? 1 : 0.45,
        },
        labelStyle: {
          fill: 'var(--text-primary)',
          fontSize: 11,
          fontWeight: 600,
        },
        labelBgStyle: {
          fill: 'var(--bg-surface)',
          fillOpacity: 0.92,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: isActive ? '#D97706' : '#94A3B8',
        },
      };
    });

    return { flowNodes: nodes, flowEdges: edges };
  }, [currentScene, prevScene, safeIndex]);

  if (!currentScene) return null;

  const isFirst = safeIndex === 0;
  const isLast = safeIndex === cenas.length - 1;

  return (
    <section className="iso-diagram card" aria-label={titulo}>
      <header className="iso-diagram__header">
        <div className="iso-diagram__title-group">
          <span className="iso-diagram__icon" aria-hidden="true">
            <FiCpu size={20} />
          </span>
          <div>
            <h3 className="iso-diagram__title">{titulo}</h3>
            <span className="iso-diagram__counter">
              Cena {safeIndex + 1} de {cenas.length}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="iso-diagram__reset-btn"
          disabled={isFirst}
          onClick={() => setSceneIndex(0)}
          aria-label="Voltar para a primeira cena"
        >
          <FiRotateCcw size={16} aria-hidden="true" /> Reiniciar
        </button>
      </header>

      <ReactFlowProvider>
        <IsometricFlowCanvas
          nodes={flowNodes}
          edges={flowEdges}
          sceneKey={currentScene.id}
          ariaLabel={`Cena ${safeIndex + 1}: ${currentScene.titulo}`}
        />
      </ReactFlowProvider>

      <div className="iso-diagram__info" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <strong className="iso-diagram__scene-title">
              Passo {safeIndex + 1}: {currentScene.titulo}
            </strong>
            <p className="iso-diagram__scene-desc">{currentScene.descricao}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="iso-diagram__dots" role="tablist" aria-label="Selecionar cena do diagrama">
        {cenas.map((cena, idx) => (
          <button
            key={cena.id}
            type="button"
            role="tab"
            aria-selected={idx === safeIndex}
            aria-label={`Ir para a cena ${idx + 1}: ${cena.titulo}`}
            onClick={() => setSceneIndex(idx)}
            className={`iso-diagram__dot ${idx === safeIndex ? 'iso-diagram__dot--active' : ''} ${
              idx < safeIndex ? 'iso-diagram__dot--done' : ''
            }`}
          />
        ))}
      </div>

      <footer className="iso-diagram__controls">
        <button
          type="button"
          className="btn btn--secondary iso-diagram__btn"
          disabled={isFirst}
          onClick={() => setSceneIndex((prev) => Math.max(prev - 1, 0))}
          aria-label="Passo Anterior"
        >
          <FiChevronLeft size={20} aria-hidden="true" /> Passo Anterior
        </button>

        <button
          type="button"
          className="btn btn--primary iso-diagram__btn"
          disabled={isLast}
          onClick={() => setSceneIndex((prev) => Math.min(prev + 1, cenas.length - 1))}
          aria-label="Próximo Passo"
        >
          Próximo Passo <FiChevronRight size={20} aria-hidden="true" />
        </button>
      </footer>
    </section>
  );
}
