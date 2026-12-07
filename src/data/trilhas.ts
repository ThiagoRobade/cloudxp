import type { DragCategory, DragItem } from '../components/DragAndDrop/DragAndDrop';
import type { MatchPairItem } from '../components/MatchPairs/MatchPairs';
import type { QuestionData } from '../components/MultipleChoiceQuestion/MultipleChoiceQuestion';

export type ModuloIcone =
  | 'cpu'
  | 'layers'
  | 'sliders'
  | 'activity'
  | 'server'
  | 'message'
  | 'eye'
  | 'mic'
  | 'grid'
  | 'search'
  | 'trending'
  | 'cloud'
  | 'shield'
  | 'lock'
  | 'award';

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

export type BlocoConteudo =
  | BlocoTexto
  | BlocoDestaque
  | BlocoAnalogia
  | BlocoImagemPlaceholder
  | BlocoTabelaDados
  | BlocoExercicioVisual;

export interface Licao {
  id: string;
  titulo: string;
  objetivo: string;
  xpRecompensa: number;
  blocos: BlocoConteudo[];
}

export interface ModuloTrilha {
  id: string;
  titulo: string;
  descricao: string;
  icone: ModuloIcone;
  licoes: Licao[];
}

export const TRILHAS: ModuloTrilha[] = [
  {
    id: 'encontro-1',
    titulo: 'Encontro 1: Fundamentos de IA, ML e Deep Learning',
    descricao:
      'Estrutura pronta para receber o conteúdo do PDF 1: conceitos iniciais, analogias, diagramas e exercícios interativos.',
    icone: 'cpu',
    licoes: [
      {
        id: 'm1-licao-1',
        titulo: 'Lição 1: Estrutura de Exemplo (Pronta para o PDF 1)',
        objetivo:
          'Demonstrar os blocos visuais de texto, destaque, analogia, diagrama e tabela antes da importação do PDF 1.',
        xpRecompensa: 100,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'Conceito Inicial',
            conteudo:
              '[Placeholder PDF 1] Aqui entra o texto curto e direto (máximo de 3 linhas) explicando o conceito principal da lição.',
          },
          {
            tipo: 'destaque',
            titulo: 'Ponto de Atenção AWS',
            conteudo:
              '[Placeholder PDF 1] Regra ou definição essencial que costuma cair na prova da certificação.',
          },
          {
            tipo: 'analogia',
            titulo: 'Analogia do Dia a Dia',
            conteudo:
              '[Placeholder PDF 1] Explicação no estilo Técnica de Feynman conectando o conceito técnico a algo simples.',
          },
          {
            tipo: 'imagem_placeholder',
            legenda: 'Diagrama Ilustrativo — Encontro 1',
            descricaoDiagrama:
              'Espaço reservado para o diagrama oficial do PDF 1 (ex.: hierarquia IA > ML > DL > IA Generativa).',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Tabela Comparativa (Exemplo)',
            colunas: ['Conceito', 'Característica Principal', 'Quando Usar'],
            linhas: [
              ['Item A', 'Descrição curta A', 'Caso de uso A'],
              ['Item B', 'Descrição curta B', 'Caso de uso B'],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'm1-l1-q1',
                prompt: '[Placeholder PDF 1] Questão rápida de verificação da Lição 1.',
                options: [
                  { id: 'a', text: 'Alternativa A (exemplo)' },
                  { id: 'b', text: 'Alternativa B (resposta correta de exemplo)' },
                  { id: 'c', text: 'Alternativa C (exemplo)' },
                  { id: 'd', text: 'Alternativa D (exemplo)' },
                ],
                correctOptionId: 'b',
                explanation:
                  'Explicação curta e objetiva exibida imediatamente após confirmar a resposta.',
              },
            },
          },
        ],
      },
      {
        id: 'm1-licao-2',
        titulo: 'Lição 2: Prática Interativa (Flashcards, Pares e Drag & Drop)',
        objetivo:
          'Validar os componentes interativos dentro do ConteudoRenderer prontos para os próximos PDFs.',
        xpRecompensa: 150,
        blocos: [
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'flashcards',
              titulo: 'Revisão com Flashcards',
              cards: [
                {
                  tag: 'Conceito',
                  frontTitle: 'Frente do Card 1',
                  frontSubtitle: 'Clique para virar',
                  backTitle: 'Verso',
                  backContent: '[Placeholder PDF 1] Definição curta do conceito.',
                },
                {
                  tag: 'Conceito',
                  frontTitle: 'Frente do Card 2',
                  frontSubtitle: 'Clique para virar',
                  backTitle: 'Verso',
                  backContent: '[Placeholder PDF 1] Exemplo prático do conceito.',
                },
              ],
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'drag_and_drop',
              titulo: 'Categorize os Conceitos',
              categorias: [
                { id: 'cat-1', titulo: 'Categoria 1' },
                { id: 'cat-2', titulo: 'Categoria 2' },
              ],
              itens: [
                { id: 'i-1', texto: 'Exemplo A', categoriaCorretaId: 'cat-1' },
                { id: 'i-2', texto: 'Exemplo B', categoriaCorretaId: 'cat-2' },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'encontro-2',
    titulo: 'Encontro 2: Embeddings, Dados e Aprendizado de Máquina',
    descricao: 'Placeholder — pronto para receber as lições do PDF 2.',
    icone: 'layers',
    licoes: [],
  },
  {
    id: 'encontro-3',
    titulo: 'Encontro 3: Técnicas de Machine Learning',
    descricao: 'Placeholder — pronto para receber as lições do PDF 3.',
    icone: 'sliders',
    licoes: [],
  },
  {
    id: 'encontro-4',
    titulo: 'Encontro 4: Tipos de Inferência e Métricas',
    descricao: 'Placeholder — pronto para receber as lições do PDF 4.',
    icone: 'activity',
    licoes: [],
  },
  {
    id: 'encontro-5',
    titulo: 'Encontro 5: Avaliação de Modelos e Infraestrutura AWS',
    descricao: 'Placeholder — pronto para receber as lições do PDF 5.',
    icone: 'server',
    licoes: [],
  },
  {
    id: 'encontro-6',
    titulo: 'Encontro 6: Engenharia de Prompt e Alucinação',
    descricao: 'Placeholder — pronto para receber as lições do PDF 6.',
    icone: 'message',
    licoes: [],
  },
  {
    id: 'encontro-7',
    titulo: 'Encontro 7: Visão Computacional, NLP e Segurança',
    descricao: 'Placeholder — pronto para receber as lições do PDF 7.',
    icone: 'eye',
    licoes: [],
  },
  {
    id: 'encontro-8',
    titulo: 'Encontro 8: Serviços AWS para Linguagem e Áudio',
    descricao: 'Placeholder — pronto para receber as lições do PDF 8.',
    icone: 'mic',
    licoes: [],
  },
  {
    id: 'encontro-9',
    titulo: 'Encontro 9: Serviços de IA da AWS na Prática',
    descricao: 'Placeholder — pronto para receber as lições do PDF 9.',
    icone: 'grid',
    licoes: [],
  },
  {
    id: 'encontro-10',
    titulo: 'Encontro 10: Busca Corporativa com Kendra e MLOps',
    descricao: 'Placeholder — pronto para receber as lições do PDF 10.',
    icone: 'search',
    licoes: [],
  },
  {
    id: 'encontro-11',
    titulo: 'Encontro 11: Treinamento, Fine-Tuning e Hiperparâmetros',
    descricao: 'Placeholder — pronto para receber as lições do PDF 11.',
    icone: 'trending',
    licoes: [],
  },
  {
    id: 'encontro-12',
    titulo: 'Encontro 12: Arquiteturas e Práticas em Produção',
    descricao: 'Placeholder — pronto para receber as lições do PDF 12.',
    icone: 'cloud',
    licoes: [],
  },
  {
    id: 'encontro-13',
    titulo: 'Encontro 13: Amazon Bedrock e Modelos de Consumo',
    descricao: 'Placeholder — pronto para receber as lições do PDF 13 (Encontro 14).',
    icone: 'award',
    licoes: [],
  },
  {
    id: 'encontro-14',
    titulo: 'Encontro 14: IA Responsável, Viés e Explicabilidade',
    descricao: 'Placeholder — pronto para receber as lições do PDF 14 (Encontro 15).',
    icone: 'shield',
    licoes: [],
  },
  {
    id: 'encontro-15',
    titulo: 'Encontro 15: Segurança, Guardrails e Governança',
    descricao: 'Placeholder — pronto para receber as lições do PDF 15 (Encontro 17).',
    icone: 'lock',
    licoes: [],
  },
];

export function getModuloById(id: string | undefined): ModuloTrilha | undefined {
  return TRILHAS.find((m) => m.id === id);
}

export function getTotalLicoes(): number {
  return TRILHAS.reduce((acc, m) => acc + m.licoes.length, 0);
}
