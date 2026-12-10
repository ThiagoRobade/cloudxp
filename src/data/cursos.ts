import type { IsometricCena } from '../components/diagramas/IsometricDiagram';
import type {
  SimulacaoAresta,
  SimulacaoNo,
  SimulacaoPasso,
} from '../components/diagramas/LessonViewer';
import type { DragCategory, DragItem } from '../components/DragAndDrop/DragAndDrop';
import type {
  StepDiagramAresta,
  StepDiagramNo,
  StepDiagramPasso,
} from '../components/exercicios/StepDiagram';
import type { MatchPairItem } from '../components/MatchPairs/MatchPairs';
import type { QuestionData } from '../components/MultipleChoiceQuestion/MultipleChoiceQuestion';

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

export interface Encontro {
  id: string;
  titulo: string;
  descricao: string;
  icone: EncontroIcone;
  corDestaque: string;
  totalLicoes: number;
  licoes: Licao[];
}

export const encontros: Encontro[] = [
  {
    id: 'encontro-1',
    titulo: 'Módulo 1: Fundamentos de IA e ML',
    descricao:
      'Domine a hierarquia entre IA, ML, Deep Learning e IA Generativa, o funcionamento de redes neurais, os conceitos-chave de treino/inferência e a introdução aos LLMs.',
    icone: 'FiCpu',
    corDestaque: '#D97706',
    totalLicoes: 4,
    licoes: [
      {
        id: 'e1-licao-1',
        titulo: 'O Mapa da IA: de Machine Learning à IA Generativa',
        objetivo:
          'Ao final desta lição, você saberá diferenciar Inteligência Artificial, Machine Learning, Deep Learning e IA Generativa e identificar os 3 tipos de aprendizado de máquina.',
        xpRecompensa: 100,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'O que é Inteligência Artificial (IA)?',
            conteudo:
              'A Inteligência Artificial é o campo amplo da computação que cria sistemas capazes de realizar tarefas que exigiriam inteligência humana — como percepção, raciocínio, aprendizado, decisão e linguagem.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Hierarquia Conceitual: Da IA à IA Generativa',
            nos: [
              {
                id: 'ia',
                label: 'Inteligência Artificial',
                subtitulo: 'Campo amplo',
                position: { x: 0, y: 80 },
              },
              {
                id: 'ml',
                label: 'Machine Learning',
                subtitulo: 'Aprende padrões nos dados',
                position: { x: 240, y: 80 },
              },
              {
                id: 'dl',
                label: 'Deep Learning',
                subtitulo: 'Redes neurais profundas',
                position: { x: 480, y: 80 },
              },
              {
                id: 'genai',
                label: 'IA Generativa',
                subtitulo: 'Cria novos conteúdos',
                position: { x: 720, y: 80 },
              },
            ],
            arestas: [
              { id: 'e-ia-ml', source: 'ia', target: 'ml', label: 'contém' },
              { id: 'e-ml-dl', source: 'ml', target: 'dl', label: 'contém' },
              { id: 'e-dl-gen', source: 'dl', target: 'genai', label: 'base de' },
            ],
            passos: [
              {
                id: 'h-1',
                titulo: 'Inteligência Artificial (IA)',
                descricao:
                  'É o campo mais amplo: sistemas capazes de perceber, raciocinar, aprender, decidir e lidar com linguagem.',
                elementosVisiveis: ['ia'],
              },
              {
                id: 'h-2',
                titulo: 'Machine Learning (ML)',
                descricao:
                  'Subárea da IA onde algoritmos aprendem padrões estatísticos direto dos dados, sem regras fixas programadas manualmente.',
                elementosVisiveis: ['ia', 'ml', 'e-ia-ml'],
              },
              {
                id: 'h-3',
                titulo: 'Deep Learning (DL)',
                descricao:
                  'Ramo do ML baseado em redes neurais profundas com múltiplas camadas ocultas, ideal para imagens, áudio, vídeo e texto.',
                elementosVisiveis: ['ia', 'ml', 'e-ia-ml', 'dl', 'e-ml-dl'],
              },
              {
                id: 'h-4',
                titulo: 'IA Generativa',
                descricao:
                  'Apoiando-se em Deep Learning de grande escala, cria conteúdos inéditos: texto, imagem, áudio, vídeo e código.',
                elementosVisiveis: ['ia', 'ml', 'e-ia-ml', 'dl', 'e-ml-dl', 'genai', 'e-dl-gen'],
              },
            ],
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Na Prática: Como uma Aplicação de IA Responde ao Usuário',
            nos: [
              {
                id: 'usuario',
                label: 'Usuário',
                subtitulo: 'Envia pergunta ou imagem',
                position: { x: 20, y: 90 },
              },
              {
                id: 'api',
                label: 'API / Modelo de IA',
                subtitulo: 'Processa a requisição',
                position: { x: 280, y: 90 },
              },
              {
                id: 'banco',
                label: 'Banco de Dados',
                subtitulo: 'Fornece contexto e histórico',
                position: { x: 540, y: 90 },
              },
            ],
            arestas: [
              { id: 'e-u-api', source: 'usuario', target: 'api', label: '1. Pedido' },
              { id: 'e-api-db', source: 'api', target: 'banco', label: '2. Consulta' },
            ],
            passos: [
              {
                id: 'passo-1',
                titulo: 'Usuário faz o pedido',
                descricao:
                  'O usuário interage com a aplicação (por exemplo, enviando um texto ou uma imagem) iniciando o fluxo de inferência.',
                elementosVisiveis: ['usuario'],
              },
              {
                id: 'passo-2',
                titulo: 'API recebe e aciona o modelo',
                descricao:
                  'A API recebe o pedido do usuário e encaminha os dados para o modelo de IA processar e interpretar a solicitação.',
                elementosVisiveis: ['usuario', 'api', 'e-u-api'],
              },
              {
                id: 'passo-3',
                titulo: 'API consulta o Banco de Dados',
                descricao:
                  'Para enriquecer a resposta ou registrar o resultado, a API consulta o Banco de Dados antes de devolver a saída final ao usuário.',
                elementosVisiveis: ['usuario', 'api', 'e-u-api', 'banco', 'e-api-db'],
              },
            ],
          },
          {
            tipo: 'texto',
            titulo: 'Machine Learning (ML): aprender sem regras fixas',
            conteudo:
              'No Machine Learning, em vez de programar cada regra manualmente, o sistema descobre relações estatísticas nos dados. Quanto mais dados de qualidade ele recebe, melhor tende a ser o aprendizado para previsões, classificações e recomendações.',
          },
          {
            tipo: 'destaque',
            titulo: 'Os 3 tipos de Machine Learning',
            conteudo:
              'Supervisionada: aprende com exemplos rotulados (entrada e resposta correta). Não supervisionada: descobre padrões e agrupamentos sem rótulos. Por reforço: aprende por tentativa e erro recebendo recompensas e penalidades.',
          },
          {
            tipo: 'analogia',
            titulo: 'Por que o Deep Learning se chama "Deep" (Profundo)?',
            conteudo:
              'O termo "deep" refere-se ao número de camadas escondidas na rede neural: quanto mais camadas empilhadas, maior a capacidade de capturar padrões abstratos direto de dados brutos (imagens, áudio, vídeo e texto).',
          },
          {
            tipo: 'texto',
            titulo: 'IA Generativa: criar em vez de apenas classificar',
            conteudo:
              'Apoiando-se em modelos de Deep Learning de grande escala, a IA Generativa cria novos conteúdos (texto, imagens, áudio, vídeo, código e dados sintéticos), indo além da IA tradicional que apenas classifica, prevê ou identifica.',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Como os 4 conceitos se relacionam',
            colunas: ['Conceito', 'Foco', 'Característica principal'],
            linhas: [
              [
                'Inteligência Artificial',
                'Simular capacidades humanas',
                'Campo amplo que abrange ML, DL e mais',
              ],
              [
                'Machine Learning',
                'Aprender padrões a partir de dados',
                'Não depende de regras programadas manualmente',
              ],
              [
                'Deep Learning',
                'Representações complexas',
                'Usa redes neurais profundas com múltiplas camadas',
              ],
              [
                'IA Generativa',
                'Criar novo conteúdo',
                'Apoia-se em DL para gerar texto, imagem, áudio e código',
              ],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'drag_and_drop',
              titulo: 'Pratique: Classifique os tipos de Machine Learning',
              instrucao:
                'Arraste ou clique em cada descrição para colocá-la na abordagem correta de ML.',
              categorias: [
                { id: 'supervisionada', titulo: 'Supervisionada' },
                { id: 'nao-supervisionada', titulo: 'Não supervisionada' },
                { id: 'reforco', titulo: 'Por reforço' },
              ],
              itens: [
                {
                  id: 'ml-1',
                  texto: 'Aprende com entrada e resposta correta (dados rotulados)',
                  categoriaCorretaId: 'supervisionada',
                },
                {
                  id: 'ml-2',
                  texto: 'Descobre padrões e agrupamentos em dados sem rótulos',
                  categoriaCorretaId: 'nao-supervisionada',
                },
                {
                  id: 'ml-3',
                  texto: 'Aprende por tentativa e erro com recompensas e penalidades',
                  categoriaCorretaId: 'reforco',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'e1-licao-2',
        titulo: 'Por Dentro das Redes Neurais: Como a Máquina Aprende',
        objetivo:
          'Ao final desta lição, você compreenderá a estrutura em camadas de uma rede neural, o ciclo de 4 etapas do aprendizado e os 4 principais tipos de arquiteturas.',
        xpRecompensa: 120,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'O que é uma Rede Neural?',
            conteudo:
              'Inspirada no funcionamento do cérebro humano, a rede neural é a estrutura matemática que viabiliza o Deep Learning. Ela é formada por neurônios artificiais organizados em camadas: Entrada, Ocultas e Saída.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Estrutura Básica de uma Rede Neural',
            nos: [
              {
                id: 'entrada',
                label: 'Camada de Entrada',
                subtitulo: 'Recebe os dados brutos',
                position: { x: 20, y: 90 },
              },
              {
                id: 'oculta',
                label: 'Camadas Ocultas',
                subtitulo: 'Ajusta pesos e padrões',
                position: { x: 280, y: 90 },
              },
              {
                id: 'saida',
                label: 'Camada de Saída',
                subtitulo: 'Gera a previsão final',
                position: { x: 540, y: 90 },
              },
            ],
            arestas: [
              { id: 'e-in-hid', source: 'entrada', target: 'oculta', label: 'pesos' },
              { id: 'e-hid-out', source: 'oculta', target: 'saida', label: 'previsão' },
            ],
            passos: [
              {
                id: 'rn-1',
                titulo: 'Camada de Entrada',
                descricao:
                  'As entradas (pixels, palavras ou números) chegam pelos neurônios da primeira camada da rede.',
                elementosVisiveis: ['entrada'],
              },
              {
                id: 'rn-2',
                titulo: 'Camadas Ocultas e Pesos',
                descricao:
                  'A informação atravessa camadas intermediárias onde cada conexão possui um peso ajustável durante o treinamento.',
                elementosVisiveis: ['entrada', 'oculta', 'e-in-hid'],
              },
              {
                id: 'rn-3',
                titulo: 'Camada de Saída e Ajuste',
                descricao:
                  'A rede produz uma previsão, compara com o valor esperado e ajusta os pesos para reduzir o erro nas próximas rodadas.',
                elementosVisiveis: ['entrada', 'oculta', 'e-in-hid', 'saida', 'e-hid-out'],
              },
            ],
          },
          {
            tipo: 'destaque',
            titulo: 'O ciclo de aprendizado em 4 passos',
            conteudo:
              '1) Recebe os dados na primeira camada → 2) Faz uma previsão → 3) Compara com o esperado (calcula o erro) → 4) Ajusta os pesos das conexões. Esse ciclo se repete milhões de vezes até atingir boa precisão.',
          },
          {
            tipo: 'analogia',
            titulo: 'Pense nos pesos como botões de sintonia',
            conteudo:
              'Cada conexão entre neurônios tem um peso ajustável. A cada tentativa errada, a rede gira levemente esses botões para diminuir o erro na próxima rodada.',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Principais tipos de redes neurais',
            colunas: ['Arquitetura', 'Como funciona / Onde brilha'],
            linhas: [
              [
                'Redes Feedforward',
                'Informação flui em uma única direção, da entrada para a saída; base de muitos modelos.',
              ],
              [
                'Redes Convolucionais (CNN)',
                'Especializadas em imagens e dados com estrutura espacial.',
              ],
              [
                'Redes Recorrentes (RNN)',
                'Processam sequências, mantendo memória de elementos anteriores.',
              ],
              [
                'Transformers',
                'Arquitetura moderna que substituiu as RNNs para texto e linguagem natural.',
              ],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'match_pairs',
              titulo: 'Associe cada arquitetura de rede neural ao seu papel',
              pares: [
                {
                  id: 'rn-ff',
                  left: 'Feedforward',
                  right: 'Fluxo em direção única da entrada para a saída',
                },
                {
                  id: 'rn-cnn',
                  left: 'CNN (Convolucional)',
                  right: 'Especializada em imagens e dados espaciais',
                },
                {
                  id: 'rn-rnn',
                  left: 'RNN (Recorrente)',
                  right: 'Processa sequências mantendo memória anterior',
                },
                {
                  id: 'rn-tr',
                  left: 'Transformers',
                  right: 'Arquitetura moderna líder em texto e linguagem natural',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'e1-licao-3',
        titulo: 'Vocabulário Essencial: Modelo, Algoritmo, Treinamento e Inferência',
        objetivo:
          'Ao final desta lição, você dominará a diferença prática entre Algoritmo e Modelo e saberá distinguir Treinamento de Inferência em cenários reais de prova.',
        xpRecompensa: 150,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'O que é um Modelo?',
            conteudo:
              'O Modelo é o resultado matemático do processo de aprendizado sobre os dados. Ele transforma uma entrada em uma saída, guarda o conhecimento extraído do treino e pode ser salvo, distribuído e reutilizado.',
          },
          {
            tipo: 'analogia',
            titulo: 'Receita aprendida',
            conteudo:
              'Pense no Modelo como uma receita matemática que aprendeu a transformar ingredientes (entradas) em pratos prontos (saídas) depois de observar muitos exemplos.',
          },
          {
            tipo: 'destaque',
            titulo: 'Não confunda Algoritmo com Modelo',
            conteudo:
              'Algoritmo é o MÉTODO: o conjunto de passos lógicos para treinar e ajustar pesos (ex.: regressão, árvores de decisão, redes neurais). Modelo é o RESULTADO obtido depois de aplicar o algoritmo aos dados.',
          },
          {
            tipo: 'texto',
            titulo: 'Treinamento: a fase pesada antes do lançamento',
            conteudo:
              'No Treinamento, o algoritmo processa grandes volumes de dados de qualidade para ajustar o modelo. É a etapa que mais consome tempo (horas, dias ou semanas), energia e hardware especializado como GPUs — e acontece antes do modelo entrar em uso.',
          },
          {
            tipo: 'texto',
            titulo: 'Inferência: a IA em ação para o usuário final',
            conteudo:
              'A Inferência é a fase em que o modelo já treinado recebe novas entradas e produz previsões, classificações ou conteúdos, em tempo real ou em lote. Seu custo por chamada é menor que o treino, porém recorrente.',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Treinamento × Inferência',
            colunas: ['Pergunta', 'Treinamento', 'Inferência'],
            linhas: [
              ['Quando ocorre?', 'Antes do uso', 'Durante o uso'],
              ['Qual o custo?', 'Muito alto (GPUs e energia)', 'Mais baixo (porém recorrente)'],
              ['Qual a frequência?', 'Pontual (acontece uma vez)', 'Contínua (tempo real ou lote)'],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e1-l3-q1',
                prompt:
                  'Uma organização criou um sistema de visão computacional para monitoramento de segurança em tempo real e lançou o produto no mercado. Qual etapa do processo de IA é ativada quando o sistema analisa imagens das câmeras para reconhecer intrusos?',
                options: [
                  { id: 'a', text: 'Treinamento' },
                  { id: 'b', text: 'Inferência' },
                  { id: 'c', text: 'Implantação do modelo' },
                  { id: 'd', text: 'Correção de viés' },
                ],
                correctOptionId: 'b',
                explanation:
                  'Após o produto ser lançado, o uso contínuo do modelo já treinado para analisar novas imagens em tempo real caracteriza a etapa de Inferência.',
              },
            },
          },
        ],
      },
      {
        id: 'e1-licao-4',
        titulo: 'Apresentando os LLMs: Os Motores da Linguagem Natural',
        objetivo:
          'Ao final desta lição, você saberá o que significa LLM, qual arquitetura os sustenta e onde eles atuam nos produtos modernos de IA.',
        xpRecompensa: 130,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'O que são LLMs?',
            conteudo:
              'LLM é a sigla para Large Language Models — modelos de linguagem de grande escala. Eles são treinados em volumes massivos de texto para entender e gerar linguagem natural com fluência.',
          },
          {
            tipo: 'destaque',
            titulo: 'Onde os LLMs estão presentes hoje?',
            conteudo:
              'LLMs estão na base de assistentes virtuais, mecanismos de busca conversacionais e ferramentas de produtividade, sendo geralmente construídos sobre a arquitetura Transformer.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Como os LLMs Alimentam Produtos Modernos',
            nos: [
              {
                id: 'textos',
                label: 'Volumes Massivos de Texto',
                subtitulo: 'Base de treinamento',
                position: { x: 20, y: 90 },
              },
              {
                id: 'transformer',
                label: 'LLM (Transformer)',
                subtitulo: 'Entende e gera linguagem',
                position: { x: 290, y: 90 },
              },
              {
                id: 'apps',
                label: 'Assistentes e Buscas',
                subtitulo: 'Produtividade no dia a dia',
                position: { x: 560, y: 90 },
              },
            ],
            arestas: [
              { id: 'e-t-tr', source: 'textos', target: 'transformer', label: 'treina' },
              { id: 'e-tr-app', source: 'transformer', target: 'apps', label: 'alimenta' },
            ],
            passos: [
              {
                id: 'llm-1',
                titulo: 'Treinamento em larga escala',
                descricao:
                  'LLMs são treinados em volumes massivos de texto para aprender padrões profundos da linguagem natural.',
                elementosVisiveis: ['textos'],
              },
              {
                id: 'llm-2',
                titulo: 'Arquitetura Transformer',
                descricao:
                  'Com base na arquitetura Transformer, o modelo compreende contexto e gera respostas fluentes.',
                elementosVisiveis: ['textos', 'transformer', 'e-t-tr'],
              },
              {
                id: 'llm-3',
                titulo: 'Aplicações reais',
                descricao:
                  'Esses modelos sustentam assistentes virtuais, buscas conversacionais e ferramentas de produtividade.',
                elementosVisiveis: ['textos', 'transformer', 'e-t-tr', 'apps', 'e-tr-app'],
              },
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'flashcards',
              titulo: 'Flashcards de Revisão — Introdução aos LLMs',
              cards: [
                {
                  tag: 'Conceito',
                  frontTitle: 'O que significa LLM?',
                  frontSubtitle: 'Clique para revelar',
                  backTitle: 'Definição',
                  backContent:
                    'Large Language Model (Modelo de Linguagem de Grande Escala), treinado em volumes massivos de texto para compreender e gerar linguagem natural.',
                },
                {
                  tag: 'Arquitetura',
                  frontTitle: 'Qual arquitetura sustenta os LLMs?',
                  frontSubtitle: 'Clique para revelar',
                  backTitle: 'Base técnica',
                  backContent:
                    'A arquitetura Transformer, que substituiu as RNNs e permite processar linguagem natural com fluência em grande escala.',
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'encontro-2',
    titulo: 'Módulo 2: Embeddings, Dados e ML',
    descricao:
      'Domine embeddings de texto, imagem e multimodais, técnicas de processamento de texto, tipos de dados e bancos de dados vetoriais na AWS.',
    icone: 'FiLayers',
    corDestaque: '#1A73E8',
    totalLicoes: 4,
    licoes: [
      {
        id: 'e2-licao-1',
        titulo: 'Embeddings: Como Máquinas Medem Significado em Vetores',
        objetivo:
          'Ao final desta lição, você saberá o que são embeddings e diferenciará embeddings de texto, imagem, multimodais e geração multimodal.',
        xpRecompensa: 120,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'O que são embeddings?',
            conteudo:
              'Embeddings são representações numéricas de dados (texto, imagem ou áudio) em um espaço vetorial. Conceitos semelhantes ficam próximos uns dos outros, enquanto conceitos diferentes ficam distantes — formando a base de busca semântica, recomendação e RAG.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Espaço Vetorial: Vizinhanças de Significado',
            nos: [
              { id: 'gato', label: 'Gato', subtitulo: 'Grupo: Animais', position: { x: 30, y: 30 } },
              { id: 'cao', label: 'Cão', subtitulo: 'Grupo: Animais', position: { x: 230, y: 110 } },
              { id: 'carro', label: 'Carro', subtitulo: 'Grupo: Veículos', position: { x: 520, y: 30 } },
              { id: 'moto', label: 'Moto', subtitulo: 'Grupo: Veículos', position: { x: 520, y: 160 } },
            ],
            arestas: [
              { id: 'e-animais', source: 'gato', target: 'cao', label: 'próximos' },
              { id: 'e-veiculos', source: 'carro', target: 'moto', label: 'próximos' },
            ],
            passos: [
              {
                id: 'ev-1',
                titulo: 'Vizinhança de Animais',
                descricao:
                  'Conceitos semelhantes como "gato" e "cão" recebem vetores numéricos próximos no espaço vetorial.',
                elementosVisiveis: ['gato', 'cao', 'e-animais'],
              },
              {
                id: 'ev-2',
                titulo: 'Vizinhança de Veículos (distante)',
                descricao:
                  'Já conceitos de outra categoria, como "carro" e "moto", agrupam-se juntos, mas bem distantes dos animais.',
                elementosVisiveis: ['gato', 'cao', 'e-animais', 'carro', 'moto', 'e-veiculos'],
              },
            ],
          },
          {
            tipo: 'texto',
            titulo: 'Modelos de Embedding de Texto e de Imagem',
            conteudo:
              'O embedding de texto transforma frases (como "banco financeiro") em vetores com centenas de dimensões que capturam sinônimos e contexto. Já o embedding de imagem converte pixels, formas, cores e texturas em vetores para busca por similaridade visual.',
          },
          {
            tipo: 'analogia',
            titulo: 'Embedding Multimodal: um idioma em comum',
            conteudo:
              'O modelo de embedding multimodal coloca texto, imagem e áudio no mesmo espaço vetorial. Assim, a frase "praia ao pôr do sol" e uma foto real da praia geram números muito parecidos, permitindo buscas cruzadas.',
          },
          {
            tipo: 'destaque',
            titulo: 'Diferença-chave de prova',
            conteudo:
              'Embedding multimodal COMPARA conteúdos de modalidades diferentes no mesmo espaço. Geração multimodal CRIA conteúdos novos em outra modalidade (ex.: texto vira imagem, imagem vira descrição).',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Comparativo entre os 4 modelos (Página 9)',
            colunas: ['Modelo', 'O que faz', 'Aplicação típica'],
            linhas: [
              [
                'Embedding de Texto',
                'Converte palavras e frases em vetores de significado',
                'Busca semântica, classificação e RAG',
              ],
              [
                'Embedding de Imagem',
                'Converte imagens em vetores de características visuais',
                'Catálogos, moderação e busca visual',
              ],
              [
                'Embedding Multimodal',
                'Coloca texto e imagem no mesmo espaço vetorial',
                'Busca cruzada (texto ↔ imagem) e recomendação',
              ],
              [
                'Geração Multimodal',
                'Cria saída nova em uma modalidade a partir de outra',
                'Gerar imagens de texto ou legendar fotos',
              ],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'flashcards',
              titulo: 'Flashcards: Embedding Multimodal vs. Geração Multimodal',
              cards: [
                {
                  tag: 'Embedding Multimodal',
                  frontTitle: 'Qual o papel do Embedding Multimodal?',
                  frontSubtitle: 'Clique para virar',
                  backTitle: 'Comparar conteúdos',
                  backContent:
                    'Mapeia texto, imagem e áudio para o mesmo espaço vetorial para medir similaridade e fazer buscas cruzadas.',
                },
                {
                  tag: 'Geração Multimodal',
                  frontTitle: 'Qual o papel da Geração Multimodal?',
                  frontSubtitle: 'Clique para virar',
                  backTitle: 'Criar conteúdos novos',
                  backContent:
                    'Recebe uma modalidade e gera conteúdo novo em outra (ex.: transformar texto em imagem, áudio ou vídeo).',
                },
              ],
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e2-l1-q1',
                prompt:
                  'Uma equipe de e-commerce desenvolve um sistema de recomendação que precisa analisar simultaneamente descrições textuais e imagens dos produtos para sugerir itens mais precisos. Qual tipo de modelo é mais adequado?',
                options: [
                  { id: 'a', text: 'Modelo de incorporação de texto' },
                  { id: 'b', text: 'Modelo de geração multimodal' },
                  { id: 'c', text: 'Modelo de incorporação multimodal' },
                  { id: 'd', text: 'Modelo de geração de imagens' },
                ],
                correctOptionId: 'c',
                explanation:
                  'O modelo de incorporação (embedding) multimodal coloca texto e imagem no mesmo espaço vetorial, permitindo comparar e recomendar produtos com base nas duas modalidades.',
              },
            },
          },
        ],
      },
      {
        id: 'e2-licao-2',
        titulo: 'Processamento de Texto: Tokens, Janela de Contexto e Chunks',
        objetivo:
          'Ao final desta lição, você entenderá como o texto é quebrado em tokens, contado em técnicas clássicas e recortado em intervalos para caber na janela de contexto.',
        xpRecompensa: 130,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'Tokenização: a primeira etapa do NLP',
            conteudo:
              'Tokenização é o processo de quebrar o texto em unidades menores chamadas tokens (palavras, partes de palavras ou caracteres). Por exemplo, "O gato dorme na cama" vira 5 peças padronizadas prontas para virar vetores.',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Bag-of-words na prática: "o gato dorme na cama, o gato adora a casa"',
            colunas: ['Palavra', 'Frequência'],
            linhas: [
              ['gato', '2'],
              ['cama', '1'],
              ['dorme', '1'],
              ['casa', '1'],
            ],
          },
          {
            tipo: 'texto',
            titulo: 'Bag-of-words e Contagem de Frequência (TF-IDF)',
            conteudo:
              'O Bag-of-words transforma documentos em contagens de palavras, mas ignora a ordem e perde nuances de contexto. A contagem de frequência (base do TF-IDF) ajuda a destacar palavras frequentes (tema central) e palavras raras (muito informativas em buscas).',
          },
          {
            tipo: 'analogia',
            titulo: 'Janela de Contexto = Memória de curto prazo',
            conteudo:
              'Pense na janela de contexto como a memória de curto prazo do modelo: ela define o máximo de tokens (entrada do usuário + resposta gerada) que cabem de uma vez. Tokens excedentes são descartados ou truncados, e janelas maiores elevam o custo.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Documento Longo Fatiado em Intervalos (Chunks)',
            nos: [
              { id: 'doc', label: 'Documento Longo', subtitulo: 'Maior que a janela', position: { x: 20, y: 95 } },
              { id: 'c1', label: 'Intervalo 1 (Chunk)', subtitulo: 'Trecho indexado', position: { x: 290, y: 20 } },
              { id: 'c2', label: 'Intervalo 2 (Chunk)', subtitulo: 'Trecho indexado', position: { x: 290, y: 100 } },
              { id: 'c3', label: 'Intervalo 3 (Chunk)', subtitulo: 'Trecho indexado', position: { x: 290, y: 180 } },
              { id: 'rag', label: 'Janela de Contexto', subtitulo: 'Recebe só o relevante', position: { x: 560, y: 100 } },
            ],
            arestas: [
              { id: 'e-d-1', source: 'doc', target: 'c1' },
              { id: 'e-d-2', source: 'doc', target: 'c2' },
              { id: 'e-d-3', source: 'doc', target: 'c3' },
              { id: 'e-2-rag', source: 'c2', target: 'rag', label: 'RAG' },
            ],
            passos: [
              {
                id: 'ch-1',
                titulo: 'Documento maior que a janela',
                descricao:
                  'Quando um PDF ou manual é grande demais, ele não cabe inteiro de uma vez na janela de contexto do modelo.',
                elementosVisiveis: ['doc'],
              },
              {
                id: 'ch-2',
                titulo: 'Recorte em Intervalos (Chunks)',
                descricao:
                  'O texto é dividido em recortes menores com início e fim definidos para serem indexados separadamente.',
                elementosVisiveis: ['doc', 'c1', 'c2', 'c3', 'e-d-1', 'e-d-2', 'e-d-3'],
              },
              {
                id: 'ch-3',
                titulo: 'Recuperação para a Janela (RAG)',
                descricao:
                  'Na hora da pergunta, o sistema busca apenas o chunk mais relevante e envia para a janela de contexto — economizando tokens.',
                elementosVisiveis: ['doc', 'c1', 'c2', 'c3', 'e-d-1', 'e-d-2', 'e-d-3', 'rag', 'e-2-rag'],
              },
            ],
          },
          {
            tipo: 'destaque',
            titulo: 'Por que usar Intervalos (Chunks)?',
            conteudo:
              'Quando um documento é maior do que a janela de contexto, recortá-lo em intervalos com início e fim definidos permite indexar e buscar apenas os trechos relevantes — estratégia central em RAG e busca semântica.',
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e2-l2-q1',
                prompt:
                  'No Amazon Bedrock, qual fator define a quantidade máxima de informações que podem ser enviadas em um único prompt?',
                options: [
                  { id: 'a', text: 'Temperatura' },
                  { id: 'b', text: 'Tamanho do lote' },
                  { id: 'c', text: 'Janela de Contexto' },
                  { id: 'd', text: 'Tamanho do modelo' },
                ],
                correctOptionId: 'c',
                explanation:
                  'A Janela de Contexto determina o limite máximo de tokens (entrada + saída) que o modelo consegue processar em uma única requisição.',
              },
            },
          },
        ],
      },
      {
        id: 'e2-licao-3',
        titulo: 'Dados Estruturados vs. Não Estruturados na Era da IA',
        objetivo:
          'Ao final desta lição, você saberá distinguir dados estruturados e não estruturados e escolher onde guardar, como buscar e como modelar cada tipo.',
        xpRecompensa: 120,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'Dados Estruturados vs. Não Estruturados',
            conteudo:
              'Dados estruturados vivem em linhas e colunas com esquema fixo (planilhas e bancos relacionais), sendo fáceis de consultar com SQL e auditar. Já os não estruturados (texto livre, imagens, áudio, vídeo e e-mails) são a maioria dos dados gerados hoje e exigem embeddings para análise.',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Por que a natureza dos dados importa para IA (Página 18)',
            colunas: ['Dimensão', 'Dados Estruturados', 'Dados Não Estruturados'],
            linhas: [
              ['Onde guardar', 'Bancos relacionais', 'Data lakes e armazenamento de objetos'],
              ['Como buscar', 'Consultas SQL tradicionais', 'Busca semântica via embeddings'],
              ['Como modelar', 'Modelos clássicos de ML', 'Modelos de IA Generativa lidam muito bem'],
              ['Como processar', 'Limpeza mais simples', 'Pré-processamento mais sofisticado'],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'drag_and_drop',
              titulo: 'Pratique: Arraste cada exemplo para o tipo de dado correto',
              instrucao:
                'Classifique os itens abaixo entre Dados Estruturados e Dados Não Estruturados.',
              categorias: [
                { id: 'estruturados', titulo: 'Dados Estruturados' },
                { id: 'nao-estruturados', titulo: 'Dados Não Estruturados' },
              ],
              itens: [
                { id: 'td-1', texto: 'Planilha de vendas com colunas fixas', categoriaCorretaId: 'estruturados' },
                { id: 'td-2', texto: 'Tabela SQL de cadastro de clientes', categoriaCorretaId: 'estruturados' },
                { id: 'td-3', texto: 'Gravações de áudio e vídeos de treinamento', categoriaCorretaId: 'nao-estruturados' },
                { id: 'td-4', texto: 'E-mails livres e fotos de produtos', categoriaCorretaId: 'nao-estruturados' },
              ],
            },
          },
        ],
      },
      {
        id: 'e2-licao-4',
        titulo: 'Bancos de Dados de Vetores e Busca por Similaridade',
        objetivo:
          'Ao final desta lição, você compreenderá como bancos vetoriais indexam embeddings para busca por similaridade e qual o papel do Aurora PostgreSQL com pgvector.',
        xpRecompensa: 130,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'O que são Bancos de Dados de Vetores?',
            conteudo:
              'São bancos especializados em armazenar e indexar embeddings em grande volume. Diferentes dos bancos relacionais clássicos, eles comparam vetores por proximidade no espaço vetorial para retornar os itens mais similares a uma consulta.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Consulta por Similaridade no Banco Vetorial',
            nos: [
              { id: 'query', label: 'Consulta do Usuário', subtitulo: 'Convertida em vetor', position: { x: 20, y: 90 } },
              { id: 'pgv', label: 'Aurora PostgreSQL + pgvector', subtitulo: 'Calcula proximidade', position: { x: 280, y: 90 } },
              { id: 'res', label: 'Vetores Mais Próximos', subtitulo: 'Resultados similares', position: { x: 560, y: 90 } },
            ],
            arestas: [
              { id: 'e-q-pg', source: 'query', target: 'pgv', label: 'embedding' },
              { id: 'e-pg-r', source: 'pgv', target: 'res', label: 'similaridade' },
            ],
            passos: [
              {
                id: 'bv-1',
                titulo: 'Consulta vira vetor',
                descricao:
                  'A pergunta do usuário é transformada em um embedding numérico antes de ser pesquisada.',
                elementosVisiveis: ['query'],
              },
              {
                id: 'bv-2',
                titulo: 'Busca no Aurora PostgreSQL com pgvector',
                descricao:
                  'O banco vetorial compara a distância entre o vetor da consulta e os vetores indexados usando SQL.',
                elementosVisiveis: ['query', 'pgv', 'e-q-pg'],
              },
              {
                id: 'bv-3',
                titulo: 'Retorno dos vizinhos mais próximos',
                descricao:
                  'Apenas os documentos semanticamente mais próximos retornam — ignorando conteúdos irrelevantes.',
                elementosVisiveis: ['query', 'pgv', 'e-q-pg', 'res', 'e-pg-r'],
              },
            ],
          },
          {
            tipo: 'destaque',
            titulo: 'Na AWS: Amazon Aurora PostgreSQL com pgvector',
            conteudo:
              'A extensão pgvector adiciona suporte vetorial ao Aurora PostgreSQL, permitindo guardar embeddings em colunas, consultar por similaridade usando SQL e unir dados estruturados e vetores no mesmo banco gerenciado.',
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e2-l4-q1',
                prompt:
                  'Qual é a principal diferença entre uma consulta em um banco de dados de vetores e uma consulta tradicional em um banco relacional?',
                options: [
                  { id: 'a', text: 'Bancos vetoriais só aceitam planilhas CSV sem índices' },
                  {
                    id: 'b',
                    text: 'Bancos vetoriais comparam embeddings por proximidade no espaço vetorial para achar os itens mais similares',
                  },
                  { id: 'c', text: 'Bancos vetoriais não podem ser usados em pipelines de RAG' },
                  { id: 'd', text: 'Bancos vetoriais substituem o treinamento de redes neurais' },
                ],
                correctOptionId: 'b',
                explanation:
                  'Bancos de vetores indexam embeddings e executam buscas por similaridade medindo a proximidade entre vetores, sustentando busca semântica, recomendação e RAG.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'encontro-3',
    titulo: 'Módulo 3: Técnicas de Machine Learning',
    descricao:
      'Domine as três famílias de Machine Learning — Regressão, Classificação e Clustering — e algoritmos como Regressão Linear, Árvores de Decisão, K-NN, XGBoost e K-means.',
    icone: 'FiSliders',
    corDestaque: '#1E8E3E',
    totalLicoes: 4,
    licoes: [
      {
        id: 'e3-licao-1',
        titulo: 'O Mapa do ML: Três Perguntas que Resolvem Tudo',
        objetivo:
          'Ao final desta lição, você saberá o papel do Machine Learning na nuvem e identificará qual das três famílias (Regressão, Classificação ou Clustering) resolve cada problema.',
        xpRecompensa: 120,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'Aprendizado a partir de dados',
            conteudo:
              'Em vez de programar regras explícitas, o computador identifica padrões em dados históricos e aprende a tomar decisões — resolvendo problemas onde regras manuais seriam inviáveis.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Fluxo Conceitual do Machine Learning (Página 4)',
            nos: [
              {
                id: 'dados',
                label: 'Dados Históricos',
                subtitulo: 'Entrada de exemplos',
                position: { x: 20, y: 90 },
              },
              {
                id: 'modelo',
                label: 'Modelo de ML',
                subtitulo: 'Aprende os padrões',
                position: { x: 280, y: 90 },
              },
              {
                id: 'saida',
                label: 'Previsão / Decisão',
                subtitulo: 'Saída para novos casos',
                position: { x: 540, y: 90 },
              },
            ],
            arestas: [
              { id: 'e-d-m', source: 'dados', target: 'modelo', label: 'treina' },
              { id: 'e-m-s', source: 'modelo', target: 'saida', label: 'gera' },
            ],
            passos: [
              {
                id: 'ml-f1',
                titulo: 'Dados históricos (entrada)',
                descricao:
                  'Tudo começa com dados reais acumulados (vendas, cliques, imagens ou logs) que carregam os padrões do problema.',
                elementosVisiveis: ['dados'],
              },
              {
                id: 'ml-f2',
                titulo: 'Modelo de ML (aprendizado)',
                descricao:
                  'O modelo identifica relações estatísticas nos dados sem depender de regras escritas manualmente.',
                elementosVisiveis: ['dados', 'modelo', 'e-d-m'],
              },
              {
                id: 'ml-f3',
                titulo: 'Previsão / Decisão (saída)',
                descricao:
                  'Com o padrão aprendido, o modelo prevê valores, classifica categorias, agrupa perfis ou recomenda conteúdos.',
                elementosVisiveis: ['dados', 'modelo', 'e-d-m', 'saida', 'e-m-s'],
              },
            ],
          },
          {
            tipo: 'destaque',
            titulo: 'Machine Learning no contexto da nuvem (Página 5)',
            conteudo:
              'A nuvem traz três vantagens diretas: Escala sob demanda (recursos elásticos para treinar e executar), Serviços gerenciados (simplificam do treino à produção) e Acesso democratizado (APIs e serviços prontos para não-cientistas-de-dados).',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'As três grandes famílias de técnicas (Página 6)',
            colunas: ['Família', 'Pergunta que responde', 'O que faz', 'Técnicas'],
            linhas: [
              [
                'Regressão',
                'Quanto?',
                'Prevê um valor numérico contínuo (preço, temperatura, demanda)',
                'Regressão Linear, Árvores de Decisão',
              ],
              [
                'Classificação',
                'Qual categoria?',
                'Atribui uma classe ou rótulo a uma observação',
                'Binária, Multiclasse, K-NN, XGBoost',
              ],
              [
                'Clustering',
                'Quem se parece com quem?',
                'Encontra grupos naturais sem rótulos predefinidos',
                'K-means',
              ],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'match_pairs',
              titulo: 'Associe cada família de ML à pergunta que ela responde',
              pares: [
                {
                  id: 'fam-reg',
                  left: 'Regressão',
                  right: 'Quanto? (valor numérico contínuo)',
                },
                {
                  id: 'fam-cla',
                  left: 'Classificação',
                  right: 'Qual categoria? (classe ou rótulo)',
                },
                {
                  id: 'fam-clu',
                  left: 'Clustering',
                  right: 'Quem se parece com quem? (grupos sem rótulo)',
                },
              ],
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e3-l1-q1',
                prompt:
                  'Uma empresa de varejo deseja implementar um sistema de recomendação que analisa o histórico de compras e navegação dos clientes para sugerir produtos relevantes. Qual abordagem de ML é mais adequada?',
                options: [
                  { id: 'a', text: 'Aprendizado supervisionado com classificação binária' },
                  { id: 'b', text: 'Aprendizado por reforço com agentes autônomos' },
                  {
                    id: 'c',
                    text: 'Aprendizado não supervisionado com algoritmos de filtragem colaborativa',
                  },
                  { id: 'd', text: 'Análise de sentimento com processamento de texto' },
                ],
                correctOptionId: 'c',
                explanation:
                  'A filtragem colaborativa em aprendizado não supervisionado descobre padrões de similaridade entre usuários e compras sem precisar de rótulos manuais.',
              },
            },
          },
        ],
      },
      {
        id: 'e3-licao-2',
        titulo: 'Regressão: Prevendo Números com Retas e Árvores',
        objetivo:
          'Ao final desta lição, você entenderá como a Regressão Linear e as Árvores de Decisão preveem valores contínuos e quando escolher cada uma.',
        xpRecompensa: 130,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'O que é Regressão?',
            conteudo:
              'O objetivo da Regressão é prever um número, uma quantidade ou uma medida contínua — como preço de imóveis, demanda futura no varejo, tempo estimado de entrega ou consumo de energia.',
          },
          {
            tipo: 'analogia',
            titulo: 'Intuição da Regressão Linear: a reta que melhor resume os dados',
            conteudo:
              'Imagine prever o preço de um imóvel pela área em m². A Regressão Linear traça a reta que passa o mais próximo possível de todos os pontos: ela resume quanto cada metro quadrado adiciona, em média, ao valor.',
          },
          {
            tipo: 'texto',
            titulo: 'Árvores de Decisão: decisões por perguntas sucessivas',
            conteudo:
              'Enquanto a Regressão Linear captura relações retas e simples, a Árvore de Decisão faz perguntas sucessivas (nós) que abrem ramos de resposta até chegar às folhas com a previsão numérica — capturando regras condicionais e relações não-lineares.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Árvore de Decisão na Prática: Preço de Imóvel (Página 11)',
            nos: [
              {
                id: 'raiz',
                label: 'Área > 100m²?',
                subtitulo: 'Nó raiz (pergunta 1)',
                position: { x: 260, y: 10 },
              },
              {
                id: 'bairro',
                label: 'Bairro central?',
                subtitulo: 'Se Não (<= 100m²)',
                position: { x: 70, y: 120 },
              },
              {
                id: 'garagem',
                label: 'Tem garagem?',
                subtitulo: 'Se Sim (> 100m²)',
                position: { x: 450, y: 120 },
              },
              {
                id: 'folha-380',
                label: 'Folha: R$ 380k',
                subtitulo: 'Previsão final (Sim)',
                position: { x: 70, y: 230 },
              },
              {
                id: 'folha-700',
                label: 'Folha: R$ 700k',
                subtitulo: 'Previsão final (Sim)',
                position: { x: 450, y: 230 },
              },
            ],
            arestas: [
              { id: 'e-r-b', source: 'raiz', target: 'bairro', label: 'Não' },
              { id: 'e-r-g', source: 'raiz', target: 'garagem', label: 'Sim' },
              { id: 'e-b-f', source: 'bairro', target: 'folha-380', label: 'Sim' },
              { id: 'e-g-f', source: 'garagem', target: 'folha-700', label: 'Sim' },
            ],
            passos: [
              {
                id: 'arv-1',
                titulo: 'Nó raiz: primeira pergunta',
                descricao:
                  'A árvore começa avaliando uma variável principal: "Área > 100m²?". Cada ramo representa uma resposta possível.',
                elementosVisiveis: ['raiz'],
              },
              {
                id: 'arv-2',
                titulo: 'Ramos intermediários por condição',
                descricao:
                  'Dependendo da resposta, os dados seguem para novas perguntas mais específicas ("Bairro central?" ou "Tem garagem?").',
                elementosVisiveis: ['raiz', 'bairro', 'garagem', 'e-r-b', 'e-r-g'],
              },
              {
                id: 'arv-3',
                titulo: 'Folhas entregam a previsão numérica',
                descricao:
                  'Cada folha entrega a previsão final em número (como R$ 380k ou R$ 700k), tornando a decisão fácil de interpretar visualmente.',
                elementosVisiveis: [
                  'raiz',
                  'bairro',
                  'garagem',
                  'e-r-b',
                  'e-r-g',
                  'folha-380',
                  'folha-700',
                  'e-b-f',
                  'e-g-f',
                ],
              },
            ],
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Regressão Linear vs. Árvores de Decisão (Página 12)',
            colunas: ['Critério', 'Regressão Linear', 'Árvores de Decisão'],
            linhas: [
              ['Padrões que captura', 'Relações lineares simples', 'Relações não-lineares e por regras'],
              ['Interpretabilidade', 'Coeficientes e pesos fáceis de ler', 'Decisões visuais em forma de árvore'],
              ['Ponto de atenção', 'Menos eficaz em padrões condicionais complexos', 'Pode se ajustar demais (overfitting) se muito profunda'],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'flashcards',
              titulo: 'Flashcards: Regressão Linear vs. Árvore de Decisão',
              cards: [
                {
                  tag: 'Regressão Linear',
                  frontTitle: 'Quando a Regressão Linear funciona melhor?',
                  frontSubtitle: 'Clique para virar',
                  backTitle: 'Relação linear',
                  backContent:
                    'Quando a relação entre entrada e saída é aproximadamente linear; oferece treino rápido e coeficientes simples de interpretar.',
                },
                {
                  tag: 'Árvores de Decisão',
                  frontTitle: 'Qual o cuidado ao usar Árvores de Decisão?',
                  frontSubtitle: 'Clique para virar',
                  backTitle: 'Risco de profundidade',
                  backContent:
                    'Árvores capturam regras não-lineares, mas se ficarem profundas demais podem se ajustar em excesso aos dados de treino.',
                },
              ],
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e3-l2-q1',
                prompt:
                  'Uma empresa avalia modelos de Machine Learning para prever a demanda futura de seus produtos com base no histórico de vendas. Qual tipo de problema melhor descreve essa situação?',
                options: [
                  { id: 'a', text: 'Classificação' },
                  { id: 'b', text: 'Clustering' },
                  { id: 'c', text: 'Detecção de anomalias' },
                  { id: 'd', text: 'Regressão' },
                ],
                correctOptionId: 'd',
                explanation:
                  'Prever quantidades numéricas contínuas no futuro (como demanda ou volume de vendas) é um problema clássico de Regressão.',
              },
            },
          },
        ],
      },
      {
        id: 'e3-licao-3',
        titulo: 'Classificação: Limiar de Decisão, K-NN, XGBoost e Ranking',
        objetivo:
          'Ao final desta lição, você diferenciará classificação binária e multiclasse, entenderá o trade-off do limiar de decisão e dominará K-NN, XGBoost e Ranking.',
        xpRecompensa: 150,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'Binária vs. Multiclasse',
            conteudo:
              'A Classificação atribui categorias a partir de exemplos rotulados. Na Binária, há apenas 2 classes (ex.: Fraude / Não-fraude, Spam / Não-spam). Na Multiclasse, o modelo calcula a probabilidade de 3 ou mais classes e escolhe a maior (ex.: triagem de tickets financeiro, técnico ou comercial).',
          },
          {
            tipo: 'destaque',
            titulo: 'O Limiar (Intervalo) de Decisão na Classificação Binária',
            conteudo:
              'O limiar define a partir de qual probabilidade o modelo marca como positivo: limiar mais BAIXO = modelo mais sensível (gera mais alarmes falsos); limiar mais ALTO = modelo mais conservador (pode deixar passar casos importantes).',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Como funciona o K-NN (K-Nearest Neighbors) (Página 18)',
            nos: [
              {
                id: 'novo',
                label: 'Novo Ponto (?)',
                subtitulo: 'Sem rótulo ainda',
                position: { x: 20, y: 95 },
              },
              {
                id: 'vizinhos',
                label: 'Seleciona K Vizinhos',
                subtitulo: 'Menor distância aos rotulados',
                position: { x: 280, y: 95 },
              },
              {
                id: 'voto',
                label: 'Classe Mais Frequente',
                subtitulo: 'Ex.: maioria é Classe B',
                position: { x: 550, y: 95 },
              },
            ],
            arestas: [
              { id: 'e-n-v', source: 'novo', target: 'vizinhos', label: 'calcula distância' },
              { id: 'e-v-c', source: 'vizinhos', target: 'voto', label: 'votação' },
            ],
            passos: [
              {
                id: 'knn-1',
                titulo: 'Chega uma nova observação',
                descricao:
                  'O K-NN não faz um treinamento elaborado prévio: quando chega um novo ponto (?), ele mede a distância até os exemplos já rotulados.',
                elementosVisiveis: ['novo'],
              },
              {
                id: 'knn-2',
                titulo: 'Seleciona os K vizinhos mais próximos',
                descricao:
                  'Cuidado com o valor de K: K muito pequeno fica sensível a ruído; K muito grande perde sensibilidade local e tende à classe majoritária.',
                elementosVisiveis: ['novo', 'vizinhos', 'e-n-v'],
              },
              {
                id: 'knn-3',
                titulo: 'Atribui a classe vencedora',
                descricao:
                  'Com um K bem ajustado, o novo ponto recebe a classe mais frequente entre seus K vizinhos imediatos (embora fique lento em grandes volumes).',
                elementosVisiveis: ['novo', 'vizinhos', 'e-n-v', 'voto', 'e-v-c'],
              },
            ],
          },
          {
            tipo: 'analogia',
            titulo: 'XGBoost e Ranking: trabalho em equipe corrigindo erros',
            conteudo:
              'O XGBoost treina várias árvores em sequência: cada nova árvore foca exatamente nos erros cometidos pelas anteriores, entregando alta precisão em dados tabulares (classificação, regressão e até Ranking — ordenar itens por relevância em buscas e CRMs).',
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'drag_and_drop',
              titulo: 'Pratique: Classifique cada problema de negócios',
              instrucao:
                'Arraste ou clique em cada caso de uso para colocá-lo em Binária, Multiclasse ou Ranking.',
              categorias: [
                { id: 'binaria', titulo: 'Classificação Binária' },
                { id: 'multiclasse', titulo: 'Classificação Multiclasse' },
                { id: 'ranking', titulo: 'Ranking' },
              ],
              itens: [
                { id: 'cl-1', texto: 'Detectar se um e-mail é spam ou não-spam', categoriaCorretaId: 'binaria' },
                { id: 'cl-2', texto: 'Encaminhar ticket para financeiro, técnico ou comercial', categoriaCorretaId: 'multiclasse' },
                { id: 'cl-3', texto: 'Ordenar resultados de busca por relevância (#1, #2, #3)', categoriaCorretaId: 'ranking' },
              ],
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e3-l3-q1',
                prompt:
                  'Ao configurar um modelo K-NN, o analista escolhe um valor de K extremamente pequeno (como K = 1). Qual efeito colateral tende a ocorrer?',
                options: [
                  { id: 'a', text: 'O modelo se torna sensível a ruído e variações isoladas' },
                  { id: 'b', text: 'O modelo passa a prever sempre a classe majoritária global' },
                  { id: 'c', text: 'O algoritmo se transforma automaticamente em XGBoost' },
                  { id: 'd', text: 'O modelo deixa de calcular distâncias entre pontos' },
                ],
                correctOptionId: 'a',
                explanation:
                  'Um K muito pequeno deixa o K-NN vulnerável a ruídos locais; já um K muito grande faz perder sensibilidade local.',
              },
            },
          },
        ],
      },
      {
        id: 'e3-licao-4',
        titulo: 'Clustering e K-means: Encontrando Grupos Sem Rótulos',
        objetivo:
          'Ao final desta lição, você entenderá como o Clustering agrupa dados não rotulados, os 5 passos do K-means e como escolher entre Regressão, Classificação e Clustering.',
        xpRecompensa: 140,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'O que é Clustering?',
            conteudo:
              'Diferente de regressão e classificação, no Clustering não existe um valor-alvo nem rótulos prévios. O algoritmo descobre sozinho "quem se parece com quem", segmentando clientes, agrupando produtos ou detectando padrões anômalos em logs.',
          },
          {
            tipo: 'analogia',
            titulo: 'K-means e o papel dos Centróides',
            conteudo:
              'O K-means divide os dados em K grupos. Pense em cada centróide como o "ponto central" de uma mesa: cada observação senta junto ao centróide mais próximo, e você escolhe quantas mesas (K) deseja formar.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Os 5 Passos do Algoritmo K-means (Página 26)',
            nos: [
              { id: 'k1', label: '1. Definir K', subtitulo: 'Nº de grupos', position: { x: 0, y: 90 } },
              {
                id: 'k2',
                label: '2. Posições Iniciais',
                subtitulo: 'Centróides iniciais',
                position: { x: 210, y: 90 },
              },
              {
                id: 'k3',
                label: '3. Atribuir Pontos',
                subtitulo: 'Ao centróide mais próximo',
                position: { x: 430, y: 90 },
              },
              {
                id: 'k4',
                label: '4-5. Atualizar & Estabilizar',
                subtitulo: 'Recalcula até parar',
                position: { x: 660, y: 90 },
              },
            ],
            arestas: [
              { id: 'e-k1-k2', source: 'k1', target: 'k2' },
              { id: 'e-k2-k3', source: 'k2', target: 'k3' },
              { id: 'e-k3-k4', source: 'k3', target: 'k4', label: 'repete' },
            ],
            passos: [
              {
                id: 'km-1',
                titulo: 'Definir o valor de K',
                descricao:
                  'O analista escolhe quantos grupos (K) o algoritmo deve formar — uma decisão que influencia diretamente o resultado.',
                elementosVisiveis: ['k1'],
              },
              {
                id: 'km-2',
                titulo: 'Posicionar centróides e atribuir pontos',
                descricao:
                  'K centróides são colocados inicialmente nos dados, e cada observação é associada ao centróide mais próximo.',
                elementosVisiveis: ['k1', 'k2', 'k3', 'e-k1-k2', 'e-k2-k3'],
              },
              {
                id: 'km-3',
                titulo: 'Atualizar centróides até estabilizar',
                descricao:
                  'Cada centróide é recalculado para o centro do seu grupo atual, repetindo atribuição e atualização até os grupos não mudarem mais.',
                elementosVisiveis: ['k1', 'k2', 'k3', 'k4', 'e-k1-k2', 'e-k2-k3', 'e-k3-k4'],
              },
            ],
          },
          {
            tipo: 'destaque',
            titulo: 'Pontos de atenção do K-means (Página 27)',
            conteudo:
              'A escolha de K influencia muito o resultado, o algoritmo funciona melhor com grupos de formato regular, é sensível à escala das variáveis (prepare/normalize os dados antes) e os grupos descobertos precisam ser interpretados pelo analista.',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Como escolher a técnica adequada (Páginas 28 e 29)',
            colunas: ['Necessidade', 'Família', 'Tipo de aprendizado', 'Algoritmos'],
            linhas: [
              [
                'Prever valor numérico contínuo',
                'Regressão',
                'Supervisionado',
                'Linear (simples) ou Árvores (condicionais)',
              ],
              [
                'Atribuir uma categoria / rótulo',
                'Classificação',
                'Supervisionado',
                'K-NN (simples) ou XGBoost (alta precisão tabular)',
              ],
              [
                'Descobrir grupos sem rótulos',
                'Clustering',
                'Não-supervisionado',
                'K-means para segmentos naturais',
              ],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'match_pairs',
              titulo: 'Escolha rápida: ligue o objetivo à técnica ideal',
              pares: [
                {
                  id: 'esc-lin',
                  left: 'Relação numérica linear simples',
                  right: 'Regressão Linear',
                },
                {
                  id: 'esc-xgb',
                  left: 'Classificação tabular com alta precisão',
                  right: 'XGBoost',
                },
                {
                  id: 'esc-km',
                  left: 'Segmentar clientes sem rótulos prévios',
                  right: 'K-means (Clustering)',
                },
              ],
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e3-l4-q1',
                prompt:
                  'Qual cuidado essencial um analista deve tomar antes de executar o algoritmo K-means em variáveis com unidades muito diferentes (ex.: idade de 18–70 e salário de 1.000–30.000)?',
                options: [
                  { id: 'a', text: 'Preparar e ajustar a escala das variáveis, pois o K-means é sensível à escala' },
                  { id: 'b', text: 'Rotular manualmente todas as observações antes de rodar' },
                  { id: 'c', text: 'Trocar o K-means por Regressão Linear simples' },
                  { id: 'd', text: 'Definir K igual ao número total de registros' },
                ],
                correctOptionId: 'a',
                explanation:
                  'Como o K-means mede distâncias até os centróides, ele é sensível à escala das variáveis; além disso, funciona melhor com grupos regulares e requer interpretação dos grupos.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'encontro-4',
    titulo: 'Módulo 4: Inferência e Métricas',
    descricao:
      'Escolha entre inferência em Lote, Tempo Real, Assíncrona e Serverless no SageMaker e interprete Matriz de Confusão, Precisão, Recall, F1, AUC, MAE e ROI.',
    icone: 'FiActivity',
    corDestaque: '#7C3AED',
    totalLicoes: 2,
    licoes: [
      {
        id: 'e4-licao-1',
        titulo: 'Modos de Inferência na AWS: Velocidade, Volume e Custo',
        objetivo:
          'Ao final desta lição, você saberá escolher entre Inferência em Lote, Tempo Real, Assíncrona e SageMaker Serverless Inference para qualquer cenário de arquitetura.',
        xpRecompensa: 140,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'Inferência: servindo o modelo para gerar previsões',
            conteudo:
              'Inferência é o uso do modelo já treinado para gerar previsões a partir de novos dados. A escolha do modo (Lote, Tempo Real, Assíncrona ou Serverless) impacta diretamente latência, custo e arquitetura.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Fluxo dos Modos de Inferência (Páginas 5, 6 e 8)',
            nos: [
              {
                id: 'entrada',
                label: 'Dados / Requisição',
                subtitulo: 'Lote ou chamada individual',
                position: { x: 20, y: 100 },
              },
              {
                id: 'lote',
                label: 'Job em Lote (Batch)',
                subtitulo: 'Agendado · menor custo',
                position: { x: 280, y: 10 },
              },
              {
                id: 'rt',
                label: 'Endpoint Tempo Real',
                subtitulo: '24/7 · milissegundos',
                position: { x: 280, y: 100 },
              },
              {
                id: 'async',
                label: 'Fila + Worker Assíncrono',
                subtitulo: 'Payloads grandes · sem bloqueio',
                position: { x: 280, y: 190 },
              },
              {
                id: 'saida',
                label: 'Previsão Entregue',
                subtitulo: 'Arquivo, app ou notificação',
                position: { x: 560, y: 100 },
              },
            ],
            arestas: [
              { id: 'e-in-l', source: 'entrada', target: 'lote', label: 'GBs agendados' },
              { id: 'e-in-rt', source: 'entrada', target: 'rt', label: 'ms' },
              { id: 'e-in-a', source: 'entrada', target: 'async', label: 'enfileira' },
              { id: 'e-l-out', source: 'lote', target: 'saida' },
              { id: 'e-rt-out', source: 'rt', target: 'saida' },
              { id: 'e-a-out', source: 'async', target: 'saida' },
            ],
            passos: [
              {
                id: 'inf-1',
                titulo: 'Inferência em Lote (Batch)',
                descricao:
                  'Processa grandes volumes acumulados em janelas agendadas, grava em arquivo ou banco e aloca recursos só durante o job — gerando menor custo por previsão.',
                elementosVisiveis: ['entrada', 'lote', 'saida', 'e-in-l', 'e-l-out'],
              },
              {
                id: 'inf-2',
                titulo: 'Inferência em Tempo Real',
                descricao:
                  'Mantém um endpoint ativo 24/7 dimensionado para o pico, respondendo em milissegundos (~50 ms) para apps interativos e fraude online, com custo maior.',
                elementosVisiveis: ['entrada', 'rt', 'saida', 'e-in-rt', 'e-rt-out'],
              },
              {
                id: 'inf-3',
                titulo: 'Inferência Assíncrona',
                descricao:
                  'Enfileira a requisição em segundo plano sem bloquear o cliente. Ideal quando o payload é grande (ex.: até 1 GB) ou o processamento leva bastante tempo.',
                elementosVisiveis: ['entrada', 'async', 'saida', 'e-in-a', 'e-a-out'],
              },
            ],
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Inferência em Lote vs. Tempo Real (Página 7)',
            colunas: ['Critério', 'Inferência em Lote', 'Inferência em Tempo Real'],
            linhas: [
              ['Latência', 'Alta — minutos a horas', 'Baixa — milissegundos'],
              ['Volume', 'Grandes volumes acumulados', 'Requisições individuais'],
              ['Custo', 'Menor — recursos sob demanda', 'Maior — endpoint sempre ativo'],
              ['Disponibilidade', 'Job executado periodicamente', 'Endpoint contínuo'],
              ['Uso típico', 'Relatórios, scoring noturno', 'Apps interativos, fraude online'],
            ],
          },
          {
            tipo: 'analogia',
            titulo: 'SageMaker Serverless Inference: pague apenas quando usar (Páginas 9 e 10)',
            conteudo:
              'Na inferência Serverless, você não gerencia servidores: o endpoint inicializa e escala sozinho quando chegam requisições e tem custo zero quando ocioso. Atenção apenas ao possível cold start na primeira chamada em cargas críticas de latência.',
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e4-l1-q1',
                prompt:
                  'Uma organização de saúde precisa analisar históricos médicos arquivados com vários GB de tamanho, sem precisar acessar as previsões imediatamente. Qual opção do Amazon SageMaker atende a esses requisitos?',
                options: [
                  { id: 'a', text: 'Inferência em tempo real' },
                  { id: 'b', text: 'Inferência assíncrona' },
                  { id: 'c', text: 'Transformação em lote' },
                  { id: 'd', text: 'Inferência sem servidor' },
                ],
                correctOptionId: 'c',
                explanation:
                  'Grandes volumes acumulados sem necessidade de resposta imediata são o caso clássico de Transformação em lote (Batch), oferecendo o menor custo por previsão.',
              },
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e4-l1-q2',
                prompt:
                  'Uma instituição de ensino online processa arquivos de até 1 GB com tempo de execução de aproximadamente 1 hora por requisição e precisa entregar o resultado assim que ficar pronto sem bloquear o sistema. Qual opção do SageMaker é a ideal?',
                options: [
                  { id: 'a', text: 'Transformação em lote' },
                  { id: 'b', text: 'Inferência em tempo real' },
                  { id: 'c', text: 'Inferência assíncrona' },
                  { id: 'd', text: 'Inferência sem servidor' },
                ],
                correctOptionId: 'c',
                explanation:
                  'A Inferência assíncrona processa payloads grandes (até 1 GB) e execuções longas em segundo plano, notificando o cliente quando a previsão termina.',
              },
            },
          },
        ],
      },
      {
        id: 'e4-licao-2',
        titulo: 'Métricas de Performance: Da Matriz de Confusão ao ROI',
        objetivo:
          'Ao final desta lição, você saberá ler a Matriz de Confusão, escolher entre Acurácia, Precisão, Recall, F1 Score, AUC e MAE, e conectar métricas técnicas a ROI, custo e impacto.',
        xpRecompensa: 150,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'Cada métrica responde a uma pergunta diferente',
            conteudo:
              'Antes de ir para produção, o modelo precisa ser avaliado em três frentes: Classificação (acertou a classe?), Regressão (quanto se afasta do valor real?) e Negócio (gera ROI e impacto real?).',
          },
          {
            tipo: 'simulacao_visual',
            titulo: 'Simulação Imersiva: Matriz de Confusão na Prática',
            subtitulo:
              'Abra em tela cheia para ver os blocos 3D surgirem passo a passo com o terminal AWS simulado.',
            nos: [
              {
                id: 'modelo',
                label: 'Modelo de Classificação',
                subtitulo: 'Endpoint SageMaker',
                position: { x: 260, y: 120 },
                cor: 'laranja',
              },
              {
                id: 'prev-pos',
                label: 'Previsto Positivo',
                subtitulo: 'Classe = 1 (Fraude)',
                position: { x: 540, y: 30 },
                cor: 'azul',
              },
              {
                id: 'prev-neg',
                label: 'Previsto Negativo',
                subtitulo: 'Classe = 0 (Legítima)',
                position: { x: 540, y: 210 },
                cor: 'aws',
              },
              {
                id: 'real-pos',
                label: 'Real Positivo',
                subtitulo: 'Gabarito = 1',
                position: { x: 10, y: 30 },
                cor: 'azul',
              },
              {
                id: 'real-neg',
                label: 'Real Negativo',
                subtitulo: 'Gabarito = 0',
                position: { x: 10, y: 210 },
                cor: 'aws',
              },
              {
                id: 'vp',
                label: 'VP (Verdadeiro Positivo)',
                subtitulo: 'Real 1 · Previsto 1',
                position: { x: 830, y: -25 },
                cor: 'verde',
              },
              {
                id: 'fp',
                label: 'FP (Falso Positivo)',
                subtitulo: 'Real 0 · Previsto 1',
                position: { x: 830, y: 75 },
                cor: 'erro',
              },
              {
                id: 'fn',
                label: 'FN (Falso Negativo)',
                subtitulo: 'Real 1 · Previsto 0',
                position: { x: 830, y: 175 },
                cor: 'erro',
              },
              {
                id: 'vn',
                label: 'VN (Verdadeiro Negativo)',
                subtitulo: 'Real 0 · Previsto 0',
                position: { x: 830, y: 275 },
                cor: 'verde',
              },
            ],
            arestas: [
              { id: 'e-m-pp', source: 'modelo', target: 'prev-pos', label: 'prevê 1' },
              { id: 'e-m-pn', source: 'modelo', target: 'prev-neg', label: 'prevê 0' },
              { id: 'e-rp-m', source: 'real-pos', target: 'modelo', label: 'dado real 1' },
              { id: 'e-rn-m', source: 'real-neg', target: 'modelo', label: 'dado real 0' },
              { id: 'e-pp-vp', source: 'prev-pos', target: 'vp', label: 'acertou' },
              { id: 'e-pp-fp', source: 'prev-pos', target: 'fp', label: 'alarme falso' },
              { id: 'e-pn-fn', source: 'prev-neg', target: 'fn', label: 'deixou passar' },
              { id: 'e-pn-vn', source: 'prev-neg', target: 'vn', label: 'acertou' },
            ],
            passos: [
              {
                id: 'sim-p1',
                titulo: 'O modelo recebe um dado',
                textoExplicativo:
                  'O modelo de classificação implantado no Amazon SageMaker recebe uma nova transação para avaliar se existe fraude.',
                nosVisiveis: ['modelo'],
                arestasVisiveis: [],
                comandoTerminal:
                  'aws sagemaker-runtime invoke-endpoint --endpoint-name fraud-detector-prod --body \'{"valor": 4890.00}\' out.json',
                saidaTerminal: 'HTTP 200 OK · Endpoint ativo (~18 ms)',
              },
              {
                id: 'sim-p2',
                titulo: 'O modelo emite uma previsão binária',
                textoExplicativo:
                  'A partir do limiar de decisão, o modelo classifica o evento em uma de duas saídas: Previsto Positivo (alerta) ou Previsto Negativo (normal).',
                nosVisiveis: ['modelo', 'prev-pos', 'prev-neg'],
                arestasVisiveis: ['e-m-pp', 'e-m-pn'],
                comandoTerminal: 'cat out.json',
                saidaTerminal: '{"probabilidade_fraude": 0.87, "classe_prevista": "POSITIVO"}',
              },
              {
                id: 'sim-p3',
                titulo: 'Cruzamento Real × Previsto forma a Matriz de Confusão',
                textoExplicativo:
                  'Comparando o valor real (Real Positivo e Real Negativo) com as previsões, obtemos os 4 quadrantes: VP e VN (acertos), FP (alarme falso) e FN (fraude real não detectada).',
                nosVisiveis: [
                  'real-pos',
                  'real-neg',
                  'modelo',
                  'prev-pos',
                  'prev-neg',
                  'vp',
                  'fp',
                  'fn',
                  'vn',
                ],
                arestasVisiveis: [
                  'e-rp-m',
                  'e-rn-m',
                  'e-m-pp',
                  'e-m-pn',
                  'e-pp-vp',
                  'e-pp-fp',
                  'e-pn-fn',
                  'e-pn-vn',
                ],
                comandoTerminal:
                  'aws sagemaker describe-model-quality-job-definition --job-definition-name matriz-confusao-eval',
                saidaTerminal: 'VP: 92 | FP: 4 | FN: 8 | VN: 896 → Precisão: 95.8% · Recall: 92.0%',
              },
            ],
          },
          {
            tipo: 'diagrama_passo_a_passo',
            titulo: 'Matriz de Confusão, Precisão e Recall — Passo a Passo',
            cenas: [
              {
                id: 'mc-cena-1',
                titulo: 'As saídas do Modelo de Classificação',
                descricao:
                  'Todo classificador binário recebe um dado e decide entre duas saídas: Previsto Positivo (ex.: fraude/doença) ou Previsto Negativo (normal).',
                nos: [
                  {
                    id: 'modelo',
                    label: 'Modelo de Classificação',
                    subtitulo: 'Decisão binária',
                    position: { x: 40, y: 115 },
                    variante: 'laranja',
                    destaque: true,
                  },
                  {
                    id: 'prev-pos',
                    label: 'Previsto Positivo',
                    subtitulo: 'Alerta disparado',
                    position: { x: 340, y: 40 },
                    variante: 'azul',
                    destaque: true,
                  },
                  {
                    id: 'prev-neg',
                    label: 'Previsto Negativo',
                    subtitulo: 'Sem alerta',
                    position: { x: 340, y: 190 },
                    variante: 'padrao',
                    destaque: true,
                  },
                ],
                arestas: [
                  { id: 'e-m-pp', source: 'modelo', target: 'prev-pos', label: 'Positivo', destaque: true },
                  { id: 'e-m-pn', source: 'modelo', target: 'prev-neg', label: 'Negativo', destaque: true },
                ],
              },
              {
                id: 'mc-cena-2',
                titulo: 'Cruzando Real × Previsto: a Matriz de Confusão',
                descricao:
                  'Ao comparar a realidade (Real Positivo e Real Negativo) com a previsão do modelo, nascem os 4 quadrantes: VP e VN (acertos), FP (alarme falso) e FN (caso real que passou batido).',
                nos: [
                  {
                    id: 'real-pos',
                    label: 'Real Positivo',
                    subtitulo: 'Caso verdadeiro',
                    position: { x: 10, y: 55 },
                    variante: 'azul',
                    destaque: false,
                  },
                  {
                    id: 'real-neg',
                    label: 'Real Negativo',
                    subtitulo: 'Caso normal',
                    position: { x: 10, y: 205 },
                    variante: 'padrao',
                    destaque: false,
                  },
                  {
                    id: 'vp',
                    label: 'VP — Verdadeiro Positivo',
                    subtitulo: 'Real Pos · Previsto Pos',
                    position: { x: 265, y: 15 },
                    variante: 'verde',
                    destaque: true,
                  },
                  {
                    id: 'fn',
                    label: 'FN — Falso Negativo',
                    subtitulo: 'Real Pos · Previsto Neg',
                    position: { x: 265, y: 105 },
                    variante: 'erro',
                    destaque: true,
                  },
                  {
                    id: 'fp',
                    label: 'FP — Falso Positivo',
                    subtitulo: 'Real Neg · Previsto Pos',
                    position: { x: 265, y: 195 },
                    variante: 'erro',
                    destaque: true,
                  },
                  {
                    id: 'vn',
                    label: 'VN — Verdadeiro Negativo',
                    subtitulo: 'Real Neg · Previsto Neg',
                    position: { x: 265, y: 285 },
                    variante: 'verde',
                    destaque: true,
                  },
                ],
                arestas: [
                  { id: 'e-rp-vp', source: 'real-pos', target: 'vp', label: 'acertou', destaque: true },
                  { id: 'e-rp-fn', source: 'real-pos', target: 'fn', label: 'errou', destaque: true },
                  { id: 'e-rn-fp', source: 'real-neg', target: 'fp', label: 'alarme falso', destaque: true },
                  { id: 'e-rn-vn', source: 'real-neg', target: 'vn', label: 'acertou', destaque: true },
                ],
              },
              {
                id: 'mc-cena-3',
                titulo: 'Precisão e Recall nascem direto da Matriz',
                descricao:
                  'A Precisão usa VP e FP para medir quantos alertas eram reais (reduz falsos positivos). O Recall usa VP e FN para medir quantos casos reais o modelo capturou (reduz falsos negativos).',
                nos: [
                  {
                    id: 'vp',
                    label: 'VP — Verdadeiro Positivo',
                    subtitulo: 'Acertos positivos',
                    position: { x: 20, y: 115 },
                    variante: 'verde',
                    destaque: false,
                  },
                  {
                    id: 'fp',
                    label: 'FP — Falso Positivo',
                    subtitulo: 'Alarmes falsos',
                    position: { x: 20, y: 20 },
                    variante: 'erro',
                    destaque: false,
                  },
                  {
                    id: 'fn',
                    label: 'FN — Falso Negativo',
                    subtitulo: 'Casos perdidos',
                    position: { x: 20, y: 210 },
                    variante: 'erro',
                    destaque: false,
                  },
                  {
                    id: 'precisao',
                    label: 'Precisão = VP ÷ (VP + FP)',
                    subtitulo: 'Foco: reduzir Falsos Positivos',
                    position: { x: 340, y: 55 },
                    variante: 'laranja',
                    destaque: true,
                  },
                  {
                    id: 'recall',
                    label: 'Recall = VP ÷ (VP + FN)',
                    subtitulo: 'Foco: reduzir Falsos Negativos',
                    position: { x: 340, y: 185 },
                    variante: 'azul',
                    destaque: true,
                  },
                ],
                arestas: [
                  { id: 'e-vp-pr', source: 'vp', target: 'precisao', destaque: true },
                  { id: 'e-fp-pr', source: 'fp', target: 'precisao', destaque: true },
                  { id: 'e-vp-rc', source: 'vp', target: 'recall', destaque: true },
                  { id: 'e-fn-rc', source: 'fn', target: 'recall', destaque: true },
                ],
              },
            ],
          },
          {
            tipo: 'destaque',
            titulo: 'Acurácia, Precisão e Recall — cuidado com classes desbalanceadas!',
            conteudo:
              'Acurácia = (VP + VN) ÷ total (pode enganar em dados desbalanceados). Precisão = VP ÷ (VP + FP): foca em reduzir falsos positivos (ex.: não bloquear cliente legítimo como fraude). Recall = VP ÷ (VP + FN): foca em reduzir falsos negativos (ex.: não deixar passar doença ou fraude real).',
          },
          {
            tipo: 'analogia',
            titulo: 'F1 Score, AUC e MAE em uma frase',
            conteudo:
              'F1 Score é a média harmônica entre Precisão e Recall (ótimo em dados desbalanceados). AUC varia de ≈ 0,50 (aleatório) a 0,90–1,00 (excelente), avaliando vários limiares. Já na regressão, MAE responde na mesma unidade: "em média, quanto a previsão se afasta do real".',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Métricas de Negócio: valor além da matemática (Página 20)',
            colunas: ['Métrica de Negócio', 'O que avalia'],
            linhas: [
              ['ROI (Retorno sobre Investimento)', 'Compara o ganho gerado pelo modelo com o custo de desenvolvê-lo e operá-lo'],
              ['Custo (Operação e Infraestrutura)', 'Considera custo de inferência, treinamento, armazenamento e manutenção'],
              ['Impacto (Efeito real no negócio)', 'Mede mudança em indicadores como receita, conversão, churn ou eficiência'],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'drag_and_drop',
              titulo: 'Pratique: Associe cada métrica ao seu objetivo principal',
              instrucao:
                'Arraste ou clique em cada caso de uso para colocá-lo na métrica correta.',
              categorias: [
                { id: 'precisao', titulo: 'Precisão' },
                { id: 'recall', titulo: 'Recall (Sensibilidade)' },
                { id: 'mae', titulo: 'MAE (Mean Absolute Error)' },
              ],
              itens: [
                {
                  id: 'm-1',
                  texto: 'Reduzir falsos positivos (evitar marcar compra legítima como fraude)',
                  categoriaCorretaId: 'precisao',
                },
                {
                  id: 'm-2',
                  texto: 'Reduzir falsos negativos (não deixar passar um caso real de doença)',
                  categoriaCorretaId: 'recall',
                },
                {
                  id: 'm-3',
                  texto: 'Medir erro médio na mesma unidade em regressão (preço, demanda)',
                  categoriaCorretaId: 'mae',
                },
              ],
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'flashcards',
              titulo: 'Flashcards: F1 Score, AUC e Métricas de Negócio',
              cards: [
                {
                  tag: 'Classificação',
                  frontTitle: 'Quando usar o F1 Score em vez da Acurácia?',
                  frontSubtitle: 'Clique para virar',
                  backTitle: 'Dados desbalanceados',
                  backContent:
                    'Quando as classes são desbalanceadas, a Acurácia engana. O F1 Score combina Precisão e Recall pela média harmônica e penaliza desequilíbrios.',
                },
                {
                  tag: 'AUC',
                  frontTitle: 'O que significam AUC ≈ 0,50 e AUC entre 0,90 e 1,00?',
                  frontSubtitle: 'Clique para virar',
                  backTitle: 'Separação entre classes',
                  backContent:
                    'AUC ≈ 0,50 indica desempenho semelhante ao acaso (aleatório); valores entre 0,90 e 1,00 indicam excelente separação entre classes independente de um limiar único.',
                },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'encontro-5',
    titulo: 'Módulo 5: Avaliação e Infraestrutura AWS',
    descricao: 'MSE, RMSE, R², gráficos PDP e instâncias EC2 Trainium e Inferentia.',
    icone: 'FiServer',
    corDestaque: '#D97706',
    totalLicoes: 0,
    licoes: [],
  },
  {
    id: 'encontro-6',
    titulo: 'Módulo 6: Engenharia de Prompt e Alucinação',
    descricao: 'Zero-shot, Few-shot, Chain-of-Thought, ReAct e mitigação de alucinações.',
    icone: 'FiMessageSquare',
    corDestaque: '#1A73E8',
    totalLicoes: 0,
    licoes: [],
  },
  {
    id: 'encontro-7',
    titulo: 'Módulo 7: Visão Computacional e Credenciais',
    descricao: 'GANs, Amazon Rekognition, Custom Labels e boas práticas de IAM.',
    icone: 'FiEye',
    corDestaque: '#1E8E3E',
    totalLicoes: 0,
    licoes: [],
  },
  {
    id: 'encontro-8',
    titulo: 'Módulo 8: Linguagem e Áudio na AWS',
    descricao: 'Comprehend, Comprehend Medical, HealthScribe, Polly e Transcribe.',
    icone: 'FiMic',
    corDestaque: '#7C3AED',
    totalLicoes: 0,
    licoes: [],
  },
  {
    id: 'encontro-9',
    titulo: 'Módulo 9: Serviços de IA na Prática',
    descricao: 'Textract, Translate, Personalize, Fraud Detector, Lex, Amazon Q e OpenSearch.',
    icone: 'FiGrid',
    corDestaque: '#D97706',
    totalLicoes: 0,
    licoes: [],
  },
  {
    id: 'encontro-10',
    titulo: 'Módulo 10: Amazon Kendra e MLOps',
    descricao: 'Busca corporativa, ciclo de vida de ML, Data Wrangler, Feature Store e Model Monitor.',
    icone: 'FiSearch',
    corDestaque: '#1A73E8',
    totalLicoes: 0,
    licoes: [],
  },
  {
    id: 'encontro-11',
    titulo: 'Módulo 11: Treinamento e Hiperparâmetros',
    descricao: 'Data Augmentation, LoRA/PEFT, RLHF, Temperatura, Overfitting e Early Stopping.',
    icone: 'FiTrendingUp',
    corDestaque: '#1E8E3E',
    totalLicoes: 0,
    licoes: [],
  },
  {
    id: 'encontro-12',
    titulo: 'Módulo 12: Arquiteturas de IA em Produção',
    descricao: 'Padrões de integração, escala e otimização de cargas de trabalho na nuvem.',
    icone: 'FiCloud',
    corDestaque: '#7C3AED',
    totalLicoes: 0,
    licoes: [],
  },
  {
    id: 'encontro-13',
    titulo: 'Módulo 13: Amazon Bedrock e Consumo',
    descricao: 'Dívida técnica, Knowledge Bases, Agents, Sob Demanda, Batch e Provisionada.',
    icone: 'FiAward',
    corDestaque: '#D97706',
    totalLicoes: 0,
    licoes: [],
  },
  {
    id: 'encontro-14',
    titulo: 'Módulo 14: IA Responsável e Explicabilidade',
    descricao: 'Vieses, SHAP, LIME, Amazon A2I, SageMaker Clarify e Model Cards.',
    icone: 'FiShield',
    corDestaque: '#1A73E8',
    totalLicoes: 0,
    licoes: [],
  },
  {
    id: 'encontro-15',
    titulo: 'Módulo 15: Segurança, Guardrails e Governança',
    descricao: 'Prompt Injection, Jailbreak, Guardrails, CloudTrail, PrivateLink e AWS Artifact.',
    icone: 'FiLock',
    corDestaque: '#D93025',
    totalLicoes: 0,
    licoes: [],
  },
];

export function getEncontroById(id: string | undefined): Encontro | undefined {
  return encontros.find((e) => e.id === id);
}
