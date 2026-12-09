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

export type BlocoConteudo =
  | BlocoTexto
  | BlocoDestaque
  | BlocoAnalogia
  | BlocoImagemPlaceholder
  | BlocoTabelaDados
  | BlocoExercicioVisual
  | BlocoDiagramaInterativo;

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
    descricao: 'Regressão, Classificação, Clustering, K-NN, XGBoost e K-means na prática.',
    icone: 'FiSliders',
    corDestaque: '#1E8E3E',
    totalLicoes: 0,
    licoes: [],
  },
  {
    id: 'encontro-4',
    titulo: 'Módulo 4: Inferência e Métricas',
    descricao: 'Modos de inferência no SageMaker e leitura de Precisão, Recall, F1 e AUC.',
    icone: 'FiActivity',
    corDestaque: '#7C3AED',
    totalLicoes: 0,
    licoes: [],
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
