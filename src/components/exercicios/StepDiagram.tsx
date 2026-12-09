import {
  Background,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from '@xyflow/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiLayers, FiRotateCcw } from 'react-icons/fi';
import './StepDiagram.css';

export interface StepDiagramNo {
  id: string;
  label: string;
  subtitulo?: string;
  position: { x: number; y: number };
}

export interface StepDiagramAresta {
  id: string;
  source: string;
  target: string;
  label?: string;
}

export interface StepDiagramPasso {
  id: string;
  titulo: string;
  descricao: string;
  elementosVisiveis: string[];
}

export interface StepDiagramProps {
  titulo?: string;
  nos: StepDiagramNo[];
  arestas: StepDiagramAresta[];
  passos: StepDiagramPasso[];
}

interface StepNodeCustomData extends Record<string, unknown> {
  label: string;
  subtitulo?: string;
  highlighted: boolean;
}

type StepFlowNode = Node<StepNodeCustomData, 'stepNode'>;

function StepCustomNode({ data }: NodeProps<StepFlowNode>) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{
        opacity: data.highlighted ? 1 : 0.55,
        scale: data.highlighted ? 1.03 : 1,
      }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`step-node ${data.highlighted ? 'step-node--active' : 'step-node--dimmed'}`}
    >
      <Handle type="target" position={Position.Left} className="step-node__handle" />
      <strong className="step-node__label">{data.label}</strong>
      {data.subtitulo && <span className="step-node__sub">{data.subtitulo}</span>}
      <Handle type="source" position={Position.Right} className="step-node__handle" />
    </motion.div>
  );
}

const NODE_TYPES = { stepNode: StepCustomNode };

export function StepDiagram({
  titulo = 'Diagrama Interativo',
  nos,
  arestas,
  passos,
}: StepDiagramProps) {
  const [stepIndex, setStepIndex] = useState(0);

  const safeIndex = Math.min(stepIndex, Math.max(passos.length - 1, 0));
  const currentStep = passos[safeIndex];
  const prevStep = safeIndex > 0 ? passos[safeIndex - 1] : null;

  const { flowNodes, flowEdges } = useMemo(() => {
    if (!currentStep) {
      return { flowNodes: [] as StepFlowNode[], flowEdges: [] as Edge[] };
    }

    const visibleSet = new Set(currentStep.elementosVisiveis);
    const prevSet = new Set(prevStep ? prevStep.elementosVisiveis : []);

    // Destaca os elementos recém-introduzidos neste passo (ou todos no passo 1)
    const newlyVisible = currentStep.elementosVisiveis.filter((id) => !prevSet.has(id));
    const highlightSet = new Set(
      newlyVisible.length > 0 ? newlyVisible : currentStep.elementosVisiveis
    );

    const nodes: StepFlowNode[] = nos
      .filter((n) => visibleSet.has(n.id))
      .map((n) => ({
        id: n.id,
        type: 'stepNode',
        position: n.position,
        draggable: false,
        selectable: false,
        data: {
          label: n.label,
          subtitulo: n.subtitulo,
          highlighted: highlightSet.has(n.id),
        },
      }));

    const edges: Edge[] = arestas
      .filter((e) => visibleSet.has(e.id) && visibleSet.has(e.source) && visibleSet.has(e.target))
      .map((e) => {
        const isActive = highlightSet.has(e.id) || highlightSet.has(e.target);
        return {
          id: e.id,
          source: e.source,
          target: e.target,
          label: e.label,
          animated: isActive,
          style: {
            stroke: isActive ? 'var(--aws-orange)' : 'var(--border-color)',
            strokeWidth: isActive ? 2.6 : 1.8,
            opacity: isActive ? 1 : 0.6,
          },
          labelStyle: {
            fill: 'var(--text-primary)',
            fontSize: 12,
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
  }, [nos, arestas, currentStep, prevStep]);

  if (!currentStep) return null;

  const isFirst = safeIndex === 0;
  const isLast = safeIndex === passos.length - 1;

  return (
    <section className="step-diagram card" aria-label={titulo}>
      <header className="step-diagram__header">
        <div className="step-diagram__title-group">
          <span className="step-diagram__icon" aria-hidden="true">
            <FiLayers size={20} />
          </span>
          <div>
            <h3 className="step-diagram__title">{titulo}</h3>
            <span className="step-diagram__counter">
              Passo {safeIndex + 1} de {passos.length}
            </span>
          </div>
        </div>

        <button
          type="button"
          className="step-diagram__reset-btn"
          onClick={() => setStepIndex(0)}
          disabled={isFirst}
          aria-label="Reiniciar diagrama para o primeiro passo"
        >
          <FiRotateCcw size={16} aria-hidden="true" /> Reiniciar
        </button>
      </header>

      <div className="step-diagram__canvas" role="region" aria-label={`Fluxo visual: ${currentStep.titulo}`}>
        <ReactFlow
          nodes={flowNodes}
          edges={flowEdges}
          nodeTypes={NODE_TYPES}
          fitView
          fitViewOptions={{ padding: 0.25 }}
          minZoom={0.45}
          maxZoom={1.6}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          proOptions={{ hideAttribution: true }}
        >
          <Background gap={18} size={1} color="var(--border-color)" />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>

      <div className="step-diagram__info" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <strong className="step-diagram__step-title">
              Passo {safeIndex + 1}: {currentStep.titulo}
            </strong>
            <p className="step-diagram__step-desc">{currentStep.descricao}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="step-diagram__dots" role="tablist" aria-label="Selecionar passo do diagrama">
        {passos.map((passo, idx) => (
          <button
            key={passo.id}
            type="button"
            role="tab"
            aria-selected={idx === safeIndex}
            aria-label={`Ir para o passo ${idx + 1}: ${passo.titulo}`}
            onClick={() => setStepIndex(idx)}
            className={`step-diagram__dot ${idx === safeIndex ? 'step-diagram__dot--active' : ''} ${
              idx < safeIndex ? 'step-diagram__dot--done' : ''
            }`}
          />
        ))}
      </div>

      <footer className="step-diagram__controls">
        <button
          type="button"
          className="btn btn--secondary step-diagram__btn"
          disabled={isFirst}
          onClick={() => setStepIndex((prev) => Math.max(prev - 1, 0))}
          aria-label="Voltar para o passo anterior"
        >
          <FiChevronLeft size={20} aria-hidden="true" /> Passo Anterior
        </button>

        <button
          type="button"
          className="btn btn--primary step-diagram__btn"
          disabled={isLast}
          onClick={() => setStepIndex((prev) => Math.min(prev + 1, passos.length - 1))}
          aria-label="Avançar para o próximo passo"
        >
          Próximo Passo <FiChevronRight size={20} aria-hidden="true" />
        </button>
      </footer>
    </section>
  );
}
