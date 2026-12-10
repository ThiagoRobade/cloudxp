import {
  Controls,
  MarkerType,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
} from '@xyflow/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import {
  FiArrowLeft,
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
  FiPlay,
  FiTerminal,
} from 'react-icons/fi';
import {
  IsometricNode,
  type IsometricFlowNode,
  type IsometricNodeColor,
} from './IsometricNode';
import './LessonViewer.css';

export interface SimulacaoNo {
  id: string;
  label: string;
  subtitulo?: string;
  position: { x: number; y: number };
  cor?: IsometricNodeColor;
}

export interface SimulacaoAresta {
  id: string;
  source: string;
  target: string;
  label?: string;
}

export interface SimulacaoPasso {
  id: string;
  titulo: string;
  textoExplicativo: string;
  nosVisiveis: string[];
  arestasVisiveis: string[];
  comandoTerminal?: string;
  saidaTerminal?: string;
}

export interface LessonViewerProps {
  titulo: string;
  subtitulo?: string;
  nos: SimulacaoNo[];
  arestas: SimulacaoAresta[];
  passos: SimulacaoPasso[];
  defaultOpen?: boolean;
  onClose?: () => void;
}

const NODE_TYPES = { isometric: IsometricNode };

function FlowCanvasInner({
  nodes,
  edges,
  stepId,
  ariaLabel,
}: {
  nodes: IsometricFlowNode[];
  edges: Edge[];
  stepId: string;
  ariaLabel: string;
}) {
  const { fitView } = useReactFlow();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      fitView({ padding: 0.25, duration: 260 });
    }, 40);
    return () => window.clearTimeout(timer);
  }, [stepId, fitView]);

  return (
    <div className="lv-stage" role="region" aria-label={ariaLabel}>
      {/* Plano com perspectiva 3D isométrica ao fundo */}
      <div className="lv-iso-backdrop" aria-hidden="true">
        <div className="lv-iso-grid" />
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={NODE_TYPES}
        fitView
        fitViewOptions={{ padding: 0.25 }}
        minZoom={0.4}
        maxZoom={1.7}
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

function SimulatedTerminal({
  command,
  output,
}: {
  command?: string;
  output?: string;
}) {
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    setTypedLength(0);
    if (!command) return;

    const interval = window.setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= command.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 2;
      });
    }, 18);

    return () => window.clearInterval(interval);
  }, [command]);

  if (!command) return null;

  const displayed = command.slice(0, typedLength);
  const doneTyping = typedLength >= command.length;

  return (
    <div className="lv-terminal" aria-label="Terminal AWS simulado">
      <div className="lv-terminal__bar">
        <span className="lv-terminal__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="lv-terminal__title">
          <FiTerminal size={13} aria-hidden="true" /> aws-cli — cloudxp-shell
        </span>
      </div>
      <div className="lv-terminal__body">
        <div className="lv-terminal__line">
          <span className="lv-terminal__prompt">$</span>
          <span>{displayed}</span>
          {!doneTyping && <span className="lv-terminal__cursor" aria-hidden="true" />}
        </div>
        {doneTyping && output && <div className="lv-terminal__output">{output}</div>}
      </div>
    </div>
  );
}

export function LessonViewer({
  titulo,
  subtitulo,
  nos,
  arestas,
  passos,
  defaultOpen = false,
  onClose,
}: LessonViewerProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [stepIndex, setStepIndex] = useState(0);

  const safeIndex = Math.min(stepIndex, Math.max(passos.length - 1, 0));
  const currentStep = passos[safeIndex];
  const prevStep = safeIndex > 0 ? passos[safeIndex - 1] : null;

  const handleClose = () => {
    setIsOpen(false);
    onClose?.();
  };

  // Trava o scroll da página enquanto estiver em tela cheia e suporta atalhos de teclado
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      } else if (event.key === 'ArrowRight') {
        setStepIndex((prev) => Math.min(prev + 1, passos.length - 1));
      } else if (event.key === 'ArrowLeft') {
        setStepIndex((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, passos.length]);

  const { flowNodes, flowEdges } = useMemo(() => {
    if (!currentStep) {
      return { flowNodes: [] as IsometricFlowNode[], flowEdges: [] as Edge[] };
    }

    const visibleNodes = new Set(currentStep.nosVisiveis);
    const visibleEdges = new Set(currentStep.arestasVisiveis);
    const prevNodes = new Set(prevStep ? prevStep.nosVisiveis : []);

    const newlyAdded = currentStep.nosVisiveis.filter((id) => !prevNodes.has(id));
    const currentFocus = new Set(newlyAdded.length > 0 ? newlyAdded : currentStep.nosVisiveis);

    const mappedNodes: IsometricFlowNode[] = nos
      .filter((n) => visibleNodes.has(n.id))
      .map((n) => ({
        id: n.id,
        type: 'isometric',
        position: n.position,
        draggable: false,
        selectable: false,
        data: {
          label: n.label,
          subtitulo: n.subtitulo,
          cor: n.cor ?? 'aws',
          isCurrent: currentFocus.has(n.id),
        },
      }));

    const mappedEdges: Edge[] = arestas
      .filter((e) => visibleEdges.has(e.id) && visibleNodes.has(e.source) && visibleNodes.has(e.target))
      .map((e) => {
        const isHighlighted = currentFocus.has(e.target) || currentFocus.has(e.source);
        return {
          id: e.id,
          source: e.source,
          target: e.target,
          label: e.label,
          animated: isHighlighted,
          style: {
            stroke: isHighlighted ? '#F59E0B' : '#64748B',
            strokeWidth: isHighlighted ? 2.8 : 1.8,
            opacity: isHighlighted ? 1 : 0.45,
          },
          labelStyle: {
            fill: '#F8FAFC',
            fontSize: 12,
            fontWeight: 600,
          },
          labelBgStyle: {
            fill: '#1E293B',
            fillOpacity: 0.92,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: isHighlighted ? '#F59E0B' : '#64748B',
          },
        };
      });

    return { flowNodes: mappedNodes, flowEdges: mappedEdges };
  }, [nos, arestas, currentStep, prevStep]);

  if (!currentStep) return null;

  const isFirst = safeIndex === 0;
  const isLast = safeIndex === passos.length - 1;
  const progressPercent = Math.round(((safeIndex + 1) / passos.length) * 100);

  if (!isOpen) {
    return (
      <section className="lv-launcher card" aria-label={`Simulação visual: ${titulo}`}>
        <div className="lv-launcher__content">
          <span className="badge">Experiência Imersiva · Tela Cheia</span>
          <h3 className="lv-launcher__title">{titulo}</h3>
          <p className="lv-launcher__desc">
            {subtitulo ??
              `Explore esta arquitetura em ${passos.length} passos animados com blocos 3D e terminal AWS simulado.`}
          </p>
        </div>

        <button
          type="button"
          className="btn btn--primary btn--large lv-launcher__btn"
          onClick={() => {
            setStepIndex(0);
            setIsOpen(true);
          }}
        >
          <FiPlay size={20} aria-hidden="true" /> Iniciar Simulação Visual
          <FiMaximize2 size={18} aria-hidden="true" />
        </button>
      </section>
    );
  }

  return (
    <div
      className="lv-fullscreen"
      role="dialog"
      aria-modal="true"
      aria-label={`Simulação visual em tela cheia: ${titulo}`}
    >
      {/* Barra superior fina */}
      <header className="lv-topbar">
        <button
          type="button"
          className="lv-topbar__back"
          onClick={handleClose}
          aria-label="Voltar para a lição"
        >
          <FiArrowLeft size={20} aria-hidden="true" /> Voltar
        </button>

        <h2 className="lv-topbar__title">{titulo}</h2>

        <span className="lv-topbar__counter">
          Passo {safeIndex + 1} de {passos.length}
        </span>

        <div className="lv-topbar__progress" aria-hidden="true">
          <div style={{ width: `${progressPercent}%` }} />
        </div>
      </header>

      {/* Canvas central com perspectiva isométrica 3D */}
      <ReactFlowProvider>
        <FlowCanvasInner
          nodes={flowNodes}
          edges={flowEdges}
          stepId={currentStep.id}
          ariaLabel={`Passo ${safeIndex + 1}: ${currentStep.titulo}`}
        />
      </ReactFlowProvider>

      {/* Terminal AWS simulado */}
      <SimulatedTerminal
        command={currentStep.comandoTerminal}
        output={currentStep.saidaTerminal}
      />

      {/* Caixa de diálogo inferior estilo Visual Novel */}
      <footer className="lv-dialogue">
        <div className="lv-dialogue__text" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <span className="lv-dialogue__tag">
                Passo {safeIndex + 1} · {currentStep.titulo}
              </span>
              <p className="lv-dialogue__body">{currentStep.textoExplicativo}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lv-dialogue__actions">
          <button
            type="button"
            className="btn btn--secondary lv-dialogue__btn"
            disabled={isFirst}
            onClick={() => setStepIndex((prev) => Math.max(prev - 1, 0))}
          >
            <FiChevronLeft size={20} aria-hidden="true" /> Anterior
          </button>

          {isLast ? (
            <button
              type="button"
              className="btn btn--primary lv-dialogue__btn"
              onClick={handleClose}
            >
              Concluir Simulação
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--primary lv-dialogue__btn"
              onClick={() => setStepIndex((prev) => Math.min(prev + 1, passos.length - 1))}
            >
              Próximo <FiChevronRight size={20} aria-hidden="true" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
