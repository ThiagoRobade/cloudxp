import type { IsometricCena } from '../../components/diagramas/IsometricDiagram';
import type {
  SimulacaoAresta,
  SimulacaoNo,
  SimulacaoPasso,
} from '../../components/diagramas/LessonViewer';
import type { DragCategory, DragItem } from '../../components/DragAndDrop/DragAndDrop';
import type {
  StepDiagramAresta,
  StepDiagramNo,
  StepDiagramPasso,
} from '../../components/exercicios/StepDiagram';
import type { MatchPairItem } from '../../components/MatchPairs/MatchPairs';
import type { QuestionData } from '../../components/MultipleChoiceQuestion/MultipleChoiceQuestion';

export type EncontroIcone =
  | 'FiCpu'
  | 'FiLayers'
  | 'FiSliders'
  | 'FiActivity'
  | 'FiServer'
  | 'FiMessageSquare'
  | 'FiEye'
  | 'FiMic'
  | 'FiGrid'
  | 'FiSearch'
  | 'FiTrendingUp'
  | 'FiCloud'
  | 'FiAward'
  | 'FiShield'
  | 'FiLock';

export interface BlocoTexto {
  tipo: 'texto';
  titulo?: string;
  conteudo: string;
}

export interface BlocoDestaque {
  tipo: 'destaque';
  titulo?: string;
  conteudo: string;
}

export interface BlocoAnalogia {
  tipo: 'analogia';
  titulo?: string;
  conteudo: string;
}

export interface BlocoImagemPlaceholder {
  tipo: 'imagem_placeholder';
  legenda: string;
  descricaoDiagrama: string;
  urlImagem?: string;
}

export interface BlocoTabelaDados {
  tipo: 'tabela_dados';
  titulo?: string;
  colunas: string[];
  linhas: string[][];
}

export interface FlashcardData {
  frontTitle: string;
  frontSubtitle?: string;
  backTitle: string;
  backContent: string;
  tag?: string;
}

export type ExercicioVisualPayload =
  | {
      variante: 'quiz';
      questao: QuestionData;
    }
  | {
      variante: 'match_pairs';
      titulo?: string;
      pares: MatchPairItem[];
    }
  | {
      variante: 'flashcards';
      titulo?: string;
      cards: FlashcardData[];
    }
  | {
      variante: 'drag_and_drop';
      titulo?: string;
      instrucao?: string;
      categorias: DragCategory[];
      itens: DragItem[];
    };

export interface BlocoExercicioVisual {
  tipo: 'exercicio_visual';
  exercicio: ExercicioVisualPayload;
}

export interface BlocoDiagramaInterativo {
  tipo: 'diagrama_interativo';
  titulo?: string;
  nos: StepDiagramNo[];
  arestas: StepDiagramAresta[];
  passos: StepDiagramPasso[];
}

export interface BlocoDiagramaPassoAPasso {
  tipo: 'diagrama_passo_a_passo';
  titulo?: string;
  cenas: IsometricCena[];
}

export interface BlocoSimulacaoVisual {
  tipo: 'simulacao_visual';
  titulo: string;
  subtitulo?: string;
  nos: SimulacaoNo[];
  arestas: SimulacaoAresta[];
  passos: SimulacaoPasso[];
}

export type BlocoConteudo =
  | BlocoTexto
  | BlocoDestaque
  | BlocoAnalogia
  | BlocoImagemPlaceholder
  | BlocoTabelaDados
  | BlocoExercicioVisual
  | BlocoDiagramaInterativo
  | BlocoDiagramaPassoAPasso
  | BlocoSimulacaoVisual;

export interface Licao {
  id: string;
  titulo: string;
  objetivo: string;
  xpRecompensa: number;
  blocos: BlocoConteudo[];
}

export interface SimuladoQuestao {
  id: string;
  cenario: string;
  pergunta: string;
  alternativas: [string, string, string, string];
  correta: 0 | 1 | 2 | 3;
  explicacao: string;
}

export interface Encontro {
  id: string;
  titulo: string;
  descricao: string;
  icone: EncontroIcone;
  corDestaque: string;
  totalLicoes: number;
  licoes: Licao[];
  simulado?: SimuladoQuestao[];
}
