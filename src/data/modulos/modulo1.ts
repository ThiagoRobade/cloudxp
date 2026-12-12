import type { Encontro } from './types';

export const modulo1: Encontro = {
  id: 'encontro-1',
  titulo: 'Módulo 1: Fundamentos de IA e ML',
  descricao:
    'Domine a hierarquia da IA e as 3 camadas da pilha de IA da AWS, redes neurais profundas, treino vs. inferência com AWS Trainium/Inferentia e a arquitetura Transformer por trás de LLMs e SLMs no Amazon Bedrock.',
  icone: 'FiCpu',
  corDestaque: '#D97706',
  totalLicoes: 6,
  licoes: [
    {
      id: 'e1-licao-1',
      titulo: 'O Mapa da IA e as 3 Camadas da Pilha de IA na AWS',
      objetivo:
        'Ao final desta lição, você saberá diferenciar IA, Machine Learning, Deep Learning e IA Generativa, selecionar o paradigma de aprendizado ideal e mapear casos de uso para as 3 camadas de serviços de IA da AWS.',
      xpRecompensa: 140,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'A Hierarquia da Inteligência Artificial',
          conteudo:
            'Inteligência Artificial (IA) é a disciplina guarda-chuva da ciência da computação dedicada a construir sistemas que simulam capacidades cognitivas humanas — como raciocínio lógico, percepção visual, compreensão de linguagem e tomada de decisão. Sistemas clássicos de IA simbólica seguiam regras determinísticas ("se X, então Y"), mas falhavam diante de dados complexos do mundo real como voz, imagens médicas ou texto ambíguo.',
        },
        {
          tipo: 'texto',
          titulo: 'De Machine Learning aos Modelos Fundacionais (Foundation Models)',
          conteudo:
            'O Machine Learning (ML) substitui regras escritas à mão por algoritmos estatísticos que aprendem padrões a partir de dados históricos. Dentro do ML, o Deep Learning utiliza redes neurais artificiais com múltiplas camadas ocultas para extrair representações hierárquicas sem engenharia manual de atributos. No núcleo mais recente, a IA Generativa utiliza Foundation Models (FMs) pré-treinados em escala massiva de dados não rotulados (aprendizado autossupersionado) capazes de gerar texto, código, imagens, áudio e vídeo inéditos.',
        },
        {
          tipo: 'analogia',
          titulo: 'As Bonecas Russas (Matrioskas) da IA',
          conteudo:
            'Pense em 4 bonecas uma dentro da outra: a maior é a IA (ex.: filtro de spam por regras); dentro dela está o ML (ex.: prever cancelamento de clientes); dentro do ML está o Deep Learning (ex.: reconhecimento facial); e no centro está a IA Generativa (ex.: resumir um contrato com um LLM). Atenção à regra de ouro: toda IA Generativa é Deep Learning, ML e IA — mas o contrário não vale! Um sistema só de regras é IA, mas não é ML.',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Diagrama das Bonecas Russas: IA > ML > Deep Learning > IA Generativa',
          descricaoDiagrama:
            'Hierarquia concêntrica do Encontro 1 (pág. 2): IA > Machine Learning > Deep Learning > IA Generativa, com exemplos práticos em cada nível.',
          urlImagem: 'slides/m1/slide-2.jpg',
        },
        {
          tipo: 'analogia',
          titulo: 'A Analogia da Cozinha: Regras vs. ML vs. DL vs. IA Generativa',
          conteudo:
            'Na cozinha: IA por Regras segue o livro de receitas passo a passo sem improvisar; Machine Learning aprende provando pratos para estimar o ponto certo; Deep Learning descobre sozinho quais ingredientes realmente importam no sabor; e a IA Generativa inventa um prato totalmente inédito combinando o que aprendeu.',
        },
        {
          tipo: 'diagrama_interativo',
          titulo: 'Hierarquia Conceitual e Mapeamento para Serviços AWS',
          nos: [
            {
              id: 'ia',
              label: 'Inteligência Artificial',
              subtitulo: 'Regras + Sistemas Cognitivos',
              position: { x: 10, y: 85 },
            },
            {
              id: 'ml',
              label: 'Machine Learning',
              subtitulo: 'SageMaker AI · XGBoost / K-Means',
              position: { x: 240, y: 85 },
            },
            {
              id: 'dl',
              label: 'Deep Learning',
              subtitulo: 'Redes Profundas · Rekognition / Transcribe',
              position: { x: 480, y: 85 },
            },
            {
              id: 'genai',
              label: 'IA Generativa (FMs)',
              subtitulo: 'Amazon Bedrock · Nova / Claude / Llama',
              position: { x: 730, y: 85 },
            },
          ],
          arestas: [
            { id: 'e-ia-ml', source: 'ia', target: 'ml', label: 'aprende com dados' },
            { id: 'e-ml-dl', source: 'ml', target: 'dl', label: 'múltiplas camadas' },
            { id: 'e-dl-gen', source: 'dl', target: 'genai', label: 'Transformers + FMs' },
          ],
          passos: [
            {
              id: 'p1',
              titulo: '1. Inteligência Artificial (Campo Amplo)',
              descricao:
                'Abrange qualquer sistema que imita comportamento inteligente — desde motores de regras determinísticas até agentes autônomos modernos.',
              elementosVisiveis: ['ia'],
            },
            {
              id: 'p2',
              titulo: '2. Machine Learning Tradicional (Dados Tabulares)',
              descricao:
                'Modelos como Regressão Linear, Random Forest e XGBoost no Amazon SageMaker AI aprendem padrões estatísticos para prever números (preço) ou classes (fraude).',
              elementosVisiveis: ['ia', 'ml', 'e-ia-ml'],
            },
            {
              id: 'p3',
              titulo: '3. Deep Learning (Percepção em Dados Não Estruturados)',
              descricao:
                'Redes neurais com dezenas de camadas processam pixels, ondas sonoras e texto bruto — base de serviços gerenciados da AWS como Amazon Rekognition e Amazon Transcribe.',
              elementosVisiveis: ['ia', 'ml', 'dl', 'e-ia-ml', 'e-ml-dl'],
            },
            {
              id: 'p4',
              titulo: '4. IA Generativa e Foundation Models (Amazon Bedrock)',
              descricao:
                'Modelos fundacionais com bilhões de parâmetros pré-treinados em corpus massivos realizam múltiplas tarefas (resumo, código, RAG, agentes) via API serverless no Amazon Bedrock.',
              elementosVisiveis: ['ia', 'ml', 'dl', 'genai', 'e-ia-ml', 'e-ml-dl', 'e-dl-gen'],
            },
          ],
        },
        {
          tipo: 'destaque',
          titulo: 'Arquitetura Oficial: As 3 Camadas da Pilha de IA Generativa e ML da AWS',
          conteudo:
            'Na documentação oficial da AWS, as soluções dividem-se em 3 camadas: (1) Infraestrutura para Treino e Inferência de FMs (Amazon SageMaker AI, instâncias EC2 P5/G5, chips AWS Trainium e AWS Inferentia) para times que constroem modelos do zero; (2) Ferramentas para Construir com FMs (Amazon Bedrock — API serverless para FMs líderes, Knowledge Bases, Guardrails e Agents); e (3) Aplicações Prontas Impulsionadas por IA (Amazon Q Business, Amazon Q Developer e serviços de IA pré-treinados como Rekognition, Textract e Comprehend) que não exigem experiência em ML.',
        },
        {
          tipo: 'texto',
          titulo: 'Os 4 Paradigmas de Aprendizado em Exames de Certificação AWS',
          conteudo:
            'Além da tríade clássica — Supervisionado (dados rotulados com par entrada/alvo), Não Supervisionado (dados sem rótulo para agrupamento e detecção de anomalias) e Por Reforço (agente que maximiza recompensa acumulada por tentativa e erro) — os Foundation Models introduzem o Aprendizado Autossupersionado (Self-Supervised Learning) no pré-treinamento: o próprio texto bruto fornece o rótulo oculto ao mascarar ou prever o próximo token, eliminando a rotulagem humana manual de trilhões de palavras.',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Tabela Visual: Os 3 Tipos de Aprendizado de Máquina (+ Autossupersionado)',
          descricaoDiagrama:
            'Comparativo visual do Encontro 1 (pág. 4): Supervisionado, Não Supervisionado, Por Reforço e Autossupersionado.',
          urlImagem: 'slides/m1/slide-4.jpg',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Comparativo Técnico: Modelos Tradicionais de ML vs. Foundation Models (FMs)',
          colunas: ['Dimensão', 'Modelo de ML Tradicional', 'Foundation Model (IA Generativa)'],
          linhas: [
            ['Escopo da tarefa', 'Especialista em 1 tarefa única (ex.: prever churn)', 'Adaptável a centenas de tarefas (resumo, Q&A, código, extração)'],
            ['Dados de treino inicial', 'Dataset específico e rotulado (milhares a milhões de linhas)', 'Corpus massivo e não rotulado (bilhões/trilhões de tokens via self-supervised)'],
            ['Adaptação a novo caso', 'Exige novo ciclo completo de coleta de rótulos e retreino', 'Adapta-se via Prompt Engineering, RAG ou Fine-tuning leve (PEFT/LoRA)'],
            ['Serviço AWS principal', 'Amazon SageMaker AI (algoritmos built-in como XGBoost)', 'Amazon Bedrock (API serverless multi-modelo)'],
          ],
        },
        {
          tipo: 'analogia',
          titulo: 'Ferramenta Cirúrgica vs. Canivete Suíço Industrial',
          conteudo:
            'Um modelo clássico de ML no SageMaker é como uma chave de torque calibrada para um único parafuso: extremamente rápida, barata e precisa para dados tabulares. Um Foundation Model no Amazon Bedrock é uma estação multifuncional programável: sem trocar o motor, basta mudar a instrução (prompt) ou acoplar um manual da empresa (RAG) para executar tarefas totalmente novas.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 1: Classifique o Paradigma de Aprendizado',
            instrucao:
              'Arraste cada cenário real de arquitetura na AWS para o paradigma de aprendizado de máquina correspondente.',
            categorias: [
              { id: 'supervisionado', titulo: 'Supervisionado' },
              { id: 'nao-supervisionado', titulo: 'Não Supervisionado' },
              { id: 'autossupervisionado', titulo: 'Autossupersionado (Pré-treino FM)' },
              { id: 'reforco', titulo: 'Por Reforço (RL / RLHF)' },
            ],
            itens: [
              {
                id: 'm1-l1-i1',
                texto: 'Prever inadimplência usando 500 mil contratos históricos já marcados como "pagou" ou "inadimplente"',
                categoriaCorretaId: 'supervisionado',
              },
              {
                id: 'm1-l1-i2',
                texto: 'Segmentar clientes de e-commerce em perfis de consumo sem categorias pré-existentes',
                categoriaCorretaId: 'nao-supervisionado',
              },
              {
                id: 'm1-l1-i3',
                texto: 'Pré-treinar um LLM para prever o próximo token oculto em trilhões de frases brutas da web',
                categoriaCorretaId: 'autossupervisionado',
              },
              {
                id: 'm1-l1-i4',
                texto: 'Treinar um modelo de corrida no AWS DeepRacer recebendo pontuação positiva ao manter-se na pista',
                categoriaCorretaId: 'reforco',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 2: Associe a Camada da AWS ao Requisito de Negócio',
            pares: [
              {
                id: 'stack-1',
                left: 'Amazon Bedrock',
                right: 'Consumir Foundation Models prontos (Claude, Nova, Llama) via API serverless sem gerenciar GPUs',
              },
              {
                id: 'stack-2',
                left: 'Amazon SageMaker AI',
                right: 'Construir, treinar e controlar infraestrutura completa de modelos tabulares ou FMs customizados',
              },
              {
                id: 'stack-3',
                left: 'Serviços de IA Pré-treinados (Rekognition / Textract)',
                right: 'Adicionar visão computacional ou OCR via chamadas de API prontas sem equipe de ciência de dados',
              },
              {
                id: 'stack-4',
                left: 'Amazon Q Developer',
                right: 'Assistente pronto de IA generativa para escrever código, revisar segurança e operar recursos AWS',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e1-l1-q1',
              prompt:
                'Uma startup jurídica com apenas 2 desenvolvedores back-end precisa lançar em duas semanas um recurso que resume contratos em PDF, responde perguntas abertas e extrai cláusulas de risco, sem gerenciar clusters de GPU nem treinar modelos do zero. Qual abordagem na AWS é a mais adequada?',
              options: [
                {
                  id: 'a',
                  text: 'Provisionar instâncias EC2 P5 com GPUs NVIDIA H100 e pré-treinar um LLM próprio do zero',
                },
                {
                  id: 'b',
                  text: 'Utilizar um Foundation Model pré-treinado via API serverless no Amazon Bedrock combinado com prompts estruturados',
                },
                {
                  id: 'c',
                  text: 'Treinar três algoritmos K-Means separados no Amazon SageMaker AI para gerar os resumos',
                },
                {
                  id: 'd',
                  text: 'Codificar expressões regulares determinísticas no AWS Lambda para resumir os contratos',
                },
              ],
              correctOptionId: 'b',
              explanation:
                'O Amazon Bedrock oferece acesso serverless sob demanda a Foundation Models capazes de executar múltiplas tarefas de linguagem (resumo, Q&A e extração) sem provisionar infraestrutura nem exigir equipe dedicada de ML.',
            },
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 4: Hierarquia das Bonecas Russas (IA > ML > DL > GenAI)',
            instrucao:
              'Arraste cada caso de uso real para a "boneca russa" mais específica que o representa corretamente.',
            categorias: [
              { id: 'ia-regras', titulo: 'IA por Regras (IA, mas não ML)' },
              { id: 'ml-classico', titulo: 'Machine Learning Clássico' },
              { id: 'dl', titulo: 'Deep Learning (Percepção)' },
              { id: 'genai', titulo: 'IA Generativa (Criação Inédita)' },
            ],
            itens: [
              {
                id: 'br-1',
                texto: 'Filtro de spam baseado exclusivamente em lista fixa de palavras proibidas ("se contém X, bloqueie")',
                categoriaCorretaId: 'ia-regras',
              },
              {
                id: 'br-2',
                texto: 'Prever cancelamento de clientes (churn) analisando histórico tabular de faturas',
                categoriaCorretaId: 'ml-classico',
              },
              {
                id: 'br-3',
                texto: 'Reconhecimento facial em câmeras de segurança usando camadas profundas de visão',
                categoriaCorretaId: 'dl',
              },
              {
                id: 'br-4',
                texto: 'Resumir um contrato jurídico longo e redigir resposta inédita usando um LLM',
                categoriaCorretaId: 'genai',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e1-l1-q2',
              prompt:
                'Sobre os 3 Tipos Clássicos de Aprendizado (Supervisionado, Não Supervisionado e Por Reforço), uma equipe precisa descobrir grupos naturais de comportamento entre 2 milhões de usuários sem possuir nenhum rótulo prévio de categoria. Qual tipo de aprendizado deve ser utilizado?',
              options: [
                { id: 'a', text: 'Aprendizado Supervisionado (como estudar com gabarito)' },
                { id: 'b', text: 'Aprendizado Não Supervisionado (agrupar o que é parecido sem rótulos)' },
                { id: 'c', text: 'Aprendizado por Reforço (ganhar pontos e perder pontos por tentativa e erro)' },
                { id: 'd', text: 'Sistema determinístico baseado apenas em regras fixas' },
              ],
              correctOptionId: 'b',
              explanation:
                'Quando não há rótulos nem gabarito prévio e o objetivo é descobrir grupos ou padrões ocultos nos dados, usa-se Aprendizado Não Supervisionado — como organizar uma gaveta juntando peças parecidas.',
            },
          },
        },
      ],
    },
    {
      id: 'e1-licao-2',
      titulo: 'Por Dentro das Redes Neurais: Pesos, Gradientes e Arquiteturas',
      objetivo:
        'Ao final desta lição, você compreenderá como neurônios artificiais calculam ativações e ajustam pesos via backpropagation, e saberá escolher entre MLP, CNN, RNN, Modelos de Difusão e GANs.',
      xpRecompensa: 145,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Anatomia Matemática de um Neurônio Artificial',
          conteudo:
            'Cada neurônio artificial recebe um vetor de entradas numéricas (x₁, x₂, ..., xₙ), multiplica cada entrada por um peso sináptico ajustável (w₁, w₂, ..., wₙ), soma um termo de viés (bias, b) e aplica uma função de ativação não linear — como ReLU em camadas ocultas, Sigmoid para probabilidades binárias ou Softmax para distribuição de probabilidade entre múltiplas classes ou tokens.',
        },
        {
          tipo: 'analogia',
          titulo: 'A Mesa de Som com Milhões de Botões',
          conteudo:
            'Imagine uma rede neural profunda como uma mesa de som gigantesca com milhões de botões giratórios (os pesos sinápticos). A cada teste de treinamento, o algoritmo mede o erro da música e gira levemente os botões certos até o som final sair limpo e afinado.',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Tabela Comparativa de Arquiteturas de Redes Neurais (Feedforward, CNN, RNN, Transformer)',
          descricaoDiagrama:
            'Comparativo oficial do Encontro 1 (pág. 5): Feedforward, CNN, RNN e Transformer, com as colunas "Melhor para" e "Para lembrar".',
          urlImagem: 'slides/m1/slide-5.jpg',
        },
        {
          tipo: 'destaque',
          titulo: 'Por que Funções de Ativação Não Lineares são Obrigatórias?',
          conteudo:
            'Sem uma função de ativação não linear (como ReLU ou GELU), empilhar 100 camadas ocultas seria matematicamente equivalente a uma única regressão linear! A não linearidade permite que camadas profundas curvem o espaço de decisão para reconhecer bordas, rostos, entonação de voz e nuances gramaticais.',
        },
        {
          tipo: 'texto',
          titulo: 'Forward Pass, Loss Function e Backpropagation',
          conteudo:
            'O aprendizado de uma rede neural ocorre em ciclos repetidos (épocas): (1) no Forward Pass, os dados atravessam da camada de entrada até a saída gerando uma previsão; (2) a Função de Perda (Loss Function, como Cross-Entropy ou MSE) mede a distância numérica entre a previsão e o valor real; (3) no Backpropagation, o algoritmo calcula o gradiente do erro de trás para frente e o otimizador (como SGD ou AdamW) atualiza os pesos na direção que reduz a perda, controlado pela taxa de aprendizado (Learning Rate).',
        },
        {
          tipo: 'diagrama_passo_a_passo',
          titulo: 'Ciclo de Aprendizado de uma Rede Neural Profunda',
          cenas: [
            {
              id: 'rn-c1',
              titulo: 'Passo 1: Forward Pass (Propagação Direta)',
              descricao:
                'Os atributos de entrada atravessam as camadas ocultas multiplicados pelos pesos atuais (W) e funções não lineares (ReLU/GELU) até produzir a previsão inicial.',
              nos: [
                {
                  id: 'in',
                  label: 'Camada de Entrada',
                  subtitulo: 'Features / Pixels / Tokens',
                  position: { x: 10, y: 100 },
                  variante: 'azul',
                  destaque: true,
                },
                {
                  id: 'hid',
                  label: 'Camadas Ocultas (W · x + b)',
                  subtitulo: 'Ativação não linear ReLU / GELU',
                  position: { x: 270, y: 100 },
                  variante: 'laranja',
                  destaque: true,
                },
                {
                  id: 'out',
                  label: 'Camada de Saída',
                  subtitulo: 'Softmax / Previsão ŷ',
                  position: { x: 560, y: 100 },
                  variante: 'verde',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'a1', source: 'in', target: 'hid', label: 'pesos W', destaque: true },
                { id: 'a2', source: 'hid', target: 'out', label: 'ativações', destaque: true },
              ],
            },
            {
              id: 'rn-c2',
              titulo: 'Passo 2: Cálculo da Perda (Loss Function)',
              descricao:
                'A previsão ŷ é comparada ao rótulo verdadeiro y. Se o modelo previu 0.20 para uma transação fraudulenta real (1.0), a Loss resulta alta.',
              nos: [
                {
                  id: 'out',
                  label: 'Previsão ŷ = 0.20',
                  subtitulo: 'Saída atual da rede',
                  position: { x: 40, y: 50 },
                  variante: 'padrao',
                  destaque: false,
                },
                {
                  id: 'real',
                  label: 'Valor Real y = 1.00',
                  subtitulo: 'Ground Truth',
                  position: { x: 40, y: 180 },
                  variante: 'azul',
                  destaque: true,
                },
                {
                  id: 'loss',
                  label: 'Loss Function (Erro Alto)',
                  subtitulo: 'Cross-Entropy / MSE',
                  position: { x: 350, y: 115 },
                  variante: 'erro',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'l1', source: 'out', target: 'loss', label: 'compara', destaque: true },
                { id: 'l2', source: 'real', target: 'loss', label: 'gabarito', destaque: true },
              ],
            },
            {
              id: 'rn-c3',
              titulo: 'Passo 3: Backpropagation e Descida do Gradiente',
              descricao:
                'O erro retorna da saída para as camadas anteriores calculando gradientes parciais; o otimizador AdamW ajusta os pesos usando a Learning Rate para errar menos na próxima iteração.',
              nos: [
                {
                  id: 'loss',
                  label: 'Gradiente da Loss (∇L)',
                  subtitulo: 'Derivadas parciais',
                  position: { x: 520, y: 110 },
                  variante: 'erro',
                  destaque: false,
                },
                {
                  id: 'opt',
                  label: 'Otimizador (AdamW / SGD)',
                  subtitulo: 'Learning Rate η',
                  position: { x: 260, y: 110 },
                  variante: 'laranja',
                  destaque: true,
                },
                {
                  id: 'pesos',
                  label: 'Pesos Atualizados (W_novo)',
                  subtitulo: 'Menor erro na próxima época',
                  position: { x: 10, y: 110 },
                  variante: 'verde',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'b1', source: 'loss', target: 'opt', label: 'backprop', destaque: true },
                { id: 'b2', source: 'opt', target: 'pesos', label: 'W - η·∇L', destaque: true },
              ],
            },
          ],
        },
        {
          tipo: 'texto',
          titulo: 'Arquiteturas Especializadas de Deep Learning na Prática',
          conteudo:
            'Diferentes estruturas de dados exigem topologias específicas de rede neural. Enquanto redes Feedforward (MLP) processam colunas tabulares independentes, imagens possuem correlação espacial entre pixels vizinhos, séries temporais possuem ordem cronológica e a geração moderna de imagens de alta fidelidade depende de processos iterativos de remoção de ruído.',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Guia de Arquiteturas de Redes Neurais para a Prova AWS',
          colunas: ['Arquitetura', 'Mecanismo Principal', 'Caso de Uso Típico na AWS'],
          linhas: [
            ['Feedforward / MLP', 'Fluxo unidirecional denso sem memória', 'Classificação e regressão sobre dados tabulares estruturados'],
            ['CNN (Convolucional)', 'Filtros/kernels espaciais detectam bordas, texturas e objetos', 'Inspeção visual, OCR e detecção facial (base do Amazon Rekognition)'],
            ['RNN / LSTM', 'Estado oculto recorrente passo a passo (sofre com sequências muito longas)', 'Séries temporais curtas e sensores IoT sequenciais'],
            ['GAN (Rede Adversarial)', 'Gerador cria amostras sintéticas vs. Discriminador que tenta detectar falsificações', 'Geração rápida de dados sintéticos e transferência de estilo visual'],
            ['Modelos de Difusão', 'Adicionam ruído gaussiano no treino e aprendem a remover o ruído guiados por texto', 'Geração de imagens fotorrealistas (Amazon Nova Canvas / Stability AI no Bedrock)'],
          ],
        },
        {
          tipo: 'analogia',
          titulo: 'GAN vs. Modelo de Difusão na Criação de Imagens',
          conteudo:
            'Uma GAN funciona como um duelo entre um falsificador de arte (Gerador) e um perito policial (Discriminador): um força o outro a evoluir. Já um Modelo de Difusão trabalha como um escultor diante de um bloco de mármore cheio de granulação (ruído puro): a cada etapa guiada pelo prompt de texto, ele remove o excesso até revelar a imagem nítida.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'flashcards',
            titulo: 'Exercício 1: Flashcards — Mecânica Interna de Deep Learning',
            cards: [
              {
                tag: 'Treinamento',
                frontTitle: 'O que acontece se a Learning Rate (taxa de aprendizado) for alta demais?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Divergência do Gradiente',
                backContent:
                  'Os passos de atualização dos pesos ultrapassam o ponto mínimo da função de perda (overshooting), fazendo o erro oscilar ou explodir em vez de convergir.',
              },
              {
                tag: 'Visão Computacional',
                frontTitle: 'Por que CNNs superam redes MLP densas em imagens de alta resolução?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Filtros Convolucionais Compartilhados',
                backContent:
                  'As CNNs preservam a vizinhança espacial 2D dos pixels e reutilizam pequenos filtros (kernels) pela imagem inteira, reduzindo drasticamente o número de parâmetros.',
              },
              {
                tag: 'IA Generativa Visual',
                frontTitle: 'Como um Modelo de Difusão gera uma imagem a partir de um prompt no Amazon Bedrock?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Denoising Iterativo Condicionado por Texto',
                backContent:
                  'Ele parte de um tensor de ruído aleatório puro e remove progressivamente o ruído passo a passo, guiado pelos embeddings semânticos do prompt.',
              },
              {
                tag: 'Limitação Histórica',
                frontTitle: 'Qual limitação das RNNs motivou a criação da arquitetura Transformer?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Processamento Sequencial e Esquecimento',
                backContent:
                  'RNNs processam token por token em fila (impedindo paralelismo massivo em GPUs) e sofrem perda de contexto distante devido ao desaparecimento do gradiente (vanishing gradient).',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 2: Conecte cada Topologia Neural ao seu Domínio Ideal',
            pares: [
              {
                id: 'arch-1',
                left: 'CNN (Rede Neural Convolucional)',
                right: 'Detecção de defeitos superficiais em chapas metálicas na linha de montagem',
              },
              {
                id: 'arch-2',
                left: 'GAN (Gerador + Discriminador)',
                right: 'Treinamento adversarial competitivo para sintetizar amostras realistas',
              },
              {
                id: 'arch-3',
                left: 'Modelo de Difusão Latente',
                right: 'Criação e edição (inpainting/outpainting) de imagens comerciais por prompt de texto',
              },
              {
                id: 'arch-4',
                left: 'Feedforward (MLP)',
                right: 'Estimativa de score de risco a partir de 25 colunas numéricas independentes',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e1-l2-q1',
              prompt:
                'Uma agência de publicidade utiliza o Amazon Nova Canvas no Amazon Bedrock para criar ilustrações inéditas de produtos a partir de descrições textuais detalhadas. Qual família de arquitetura de Deep Learning sustenta esse processo de geração de imagens a partir de ruído?',
              options: [
                { id: 'a', text: 'Árvores de Decisão com Gradient Boosting (XGBoost)' },
                { id: 'b', text: 'Modelos de Difusão (Diffusion Models)' },
                { id: 'c', text: 'Redes Recorrentes Unidirecionais (RNN)' },
                { id: 'd', text: 'Agrupamento K-Means de pixels' },
              ],
              correctOptionId: 'b',
              explanation:
                'Modelos modernos de geração de imagens por texto no Amazon Bedrock (como Amazon Nova Canvas, Titan Image Generator e Stability AI) baseiam-se em Modelos de Difusão, que refinam ruído aleatório até formar uma imagem coerente com o prompt.',
            },
          },
        },
      ],
    },
    {
      id: 'e1-licao-3',
      titulo: 'Algoritmo vs. Modelo e Silício Dedicado AWS (Trainium e Inferentia)',
      objetivo:
        'Ao final desta lição, você distinguirá algoritmo de artefato de modelo e saberá otimizar custo e performance separando cargas de Treinamento (AWS Trainium / GPUs) e Inferência (AWS Inferentia).',
      xpRecompensa: 145,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Algoritmo vs. Artefato de Modelo no Amazon SageMaker AI',
          conteudo:
            'No vocabulário arquitetural da AWS, Algoritmo e Modelo são entidades distintas: o algoritmo é o código matemático e o procedimento de otimização (por exemplo, a implementação de XGBoost ou PyTorch executada em um contêiner Docker). Quando você executa um Training Job no Amazon SageMaker AI apontando esse algoritmo para dados no Amazon S3, o resultado gravado ao final é o Artefato do Modelo (model.tar.gz) — um pacote contendo os pesos aprendidos pronto para ser implantado em produção.',
        },
        {
          tipo: 'analogia',
          titulo: 'Receita Culinária vs. Bolo Assado e Embalado',
          conteudo:
            'O algoritmo é a receita detalhada com tempo de forno e proporções; os dados no Amazon S3 são os ingredientes; o Training Job é o forno industrial em alta potência; e o modelo final (model.tar.gz) é o bolo pronto que vai para a vitrine (endpoint de inferência) servir milhares de clientes rapidamente.',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Cards Conceituais: Algoritmo, Treinamento, Modelo e Inferência',
          descricaoDiagrama:
            'Fluxo visual do Encontro 1 (pág. 6): Algoritmo (como você estuda) → Treinamento (o semestre) → Modelo (o conhecimento que ficou) → Inferência (a prova — pesos não mudam).',
          urlImagem: 'slides/m1/slide-6.jpg',
        },
        {
          tipo: 'texto',
          titulo: 'Assimetria Econômica entre Treinamento e Inferência em Escala',
          conteudo:
            'Embora o pré-treinamento de um grande modelo chame atenção pelo uso intensivo de clusters com centenas de aceleradores durante dias ou semanas, ele ocorre de maneira episódica. Já a inferência executa milhões ou bilhões de vezes ao longo de toda a vida útil da aplicação — representando frequentemente até 80%–90% do custo operacional total (TCO) de cargas de IA em produção.',
        },
        {
          tipo: 'destaque',
          titulo: 'Silício Proprietário da AWS: AWS Trainium vs. AWS Inferentia',
          conteudo:
            'Para reduzir custos em relação a GPUs genéricas, a AWS projetou aceleradores dedicados com o AWS Neuron SDK: (1) Instâncias EC2 Trn1/Trn2 com chips AWS Trainium são otimizadas para treinamento e fine-tuning distribuído de modelos de Deep Learning e FMs, entregando até 50% de economia no custo de treino; (2) Instâncias EC2 Inf2 com chips AWS Inferentia2 são projetadas especificamente para inferência em escala de LLMs e modelos de visão, oferecendo alto throughput e custo por inferência significativamente menor.',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Comparativo Arquitetural: Etapa de Treinamento vs. Etapa de Inferência na AWS',
          colunas: ['Critério Técnico', 'Treinamento / Fine-tuning', 'Inferência em Produção'],
          linhas: [
            ['Operação matemática', 'Forward pass + Loss + Backpropagation + atualização de pesos', 'Apenas Forward pass (pesos congelados, frequentemente quantizados em FP16/INT8)'],
            ['Frequência de execução', 'Pontual ou periódica (quando há retreino por drift de dados)', 'Contínua (24/7 em tempo real ou janelas diárias em lote)'],
            ['Aceleradores AWS recomendados', 'EC2 Trn1/Trn2 (AWS Trainium) ou EC2 P5/P4d (GPUs NVIDIA)', 'EC2 Inf2 (AWS Inferentia2), EC2 G5/G6 ou endpoints gerenciados SageMaker/Bedrock'],
            ['Estratégia de economia', 'SageMaker Managed Spot Training (até 90% de desconto com checkpoints no S3)', 'Auto Scaling de endpoints, Inferentia2, quantização ou Serverless Inference'],
          ],
        },
        {
          tipo: 'diagrama_interativo',
          titulo: 'Fluxo Fim a Fim no Amazon SageMaker AI: Do S3 ao Endpoint Inferentia',
          nos: [
            {
              id: 's3-raw',
              label: 'Amazon S3 (Datasets)',
              subtitulo: 'Dados de treino e validação',
              position: { x: 10, y: 85 },
            },
            {
              id: 'train-job',
              label: 'SageMaker Training Job',
              subtitulo: 'Cluster efêmero (Trainium / GPU)',
              position: { x: 250, y: 85 },
            },
            {
              id: 's3-artifact',
              label: 'Artefato model.tar.gz',
              subtitulo: 'Pesos salvos no S3 + Model Registry',
              position: { x: 510, y: 85 },
            },
            {
              id: 'endpoint',
              label: 'Endpoint de Inferência',
              subtitulo: 'Instâncias Inf2 (AWS Inferentia)',
              position: { x: 760, y: 85 },
            },
          ],
          arestas: [
            { id: 'st-1', source: 's3-raw', target: 'train-job', label: 'stream de dados' },
            { id: 'st-2', source: 'train-job', target: 's3-artifact', label: 'grava pesos' },
            { id: 'st-3', source: 's3-artifact', target: 'endpoint', label: 'deploy' },
          ],
          passos: [
            {
              id: 'stp-1',
              titulo: '1. Ingestão desacoplada a partir do Amazon S3',
              descricao:
                'Os dados históricos residem de forma durável e barata no Amazon S3. O SageMaker provisiona o cluster computacional apenas no instante em que o job começa.',
              elementosVisiveis: ['s3-raw', 'train-job', 'st-1'],
            },
            {
              id: 'stp-2',
              titulo: '2. Desligamento automático e persistência do artefato',
              descricao:
                'Assim que as épocas convergem, o SageMaker salva o arquivo model.tar.gz no S3, registra a versão no Model Registry e encerra 100% das instâncias de treino — evitando cobrança ociosa.',
              elementosVisiveis: ['s3-raw', 'train-job', 's3-artifact', 'st-1', 'st-2'],
            },
            {
              id: 'stp-3',
              titulo: '3. Implantação otimizada para Inferência',
              descricao:
                'O artefato aprovado é carregado em instâncias otimizadas para leitura rápida (como AWS Inferentia2), atendendo aplicações clientes com baixa latência e menor custo por chamada.',
              elementosVisiveis: ['s3-artifact', 'endpoint', 'st-3'],
            },
          ],
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 1: Separe Cargas de Treinamento e de Inferência',
            instrucao:
              'Classifique cada recurso ou técnica na fase correta do ciclo de vida do modelo na AWS.',
            categorias: [
              { id: 'treino', titulo: 'Fase de Treinamento' },
              { id: 'inferencia', titulo: 'Fase de Inferência' },
            ],
            itens: [
              {
                id: 'ti-1',
                texto: 'Instâncias Amazon EC2 Trn1 equipadas com chips AWS Trainium',
                categoriaCorretaId: 'treino',
              },
              {
                id: 'ti-2',
                texto: 'SageMaker Managed Spot Training com salvamento periódico de checkpoints no Amazon S3',
                categoriaCorretaId: 'treino',
              },
              {
                id: 'ti-3',
                texto: 'Instâncias Amazon EC2 Inf2 equipadas com aceleradores AWS Inferentia2',
                categoriaCorretaId: 'inferencia',
              },
              {
                id: 'ti-4',
                texto: 'Execução exclusiva do Forward Pass com pesos congelados para responder clientes em milissegundos',
                categoriaCorretaId: 'inferencia',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'flashcards',
            titulo: 'Exercício 2: Flashcards — Vocabulário Essencial de Treino na AWS',
            cards: [
              {
                tag: 'Hiperparâmetro',
                frontTitle: 'O que é uma Época (Epoch) versus Batch Size?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Passagem Completa vs. Subconjunto de Iteração',
                backContent:
                  'Uma Época ocorre quando todo o conjunto de treino passou pela rede uma vez. O Batch Size é o número de amostras processadas juntas na memória da GPU/Trainium antes de atualizar os pesos.',
              },
              {
                tag: 'FinOps em ML',
                frontTitle: 'Como o SageMaker Managed Spot Training reduz até 90% do custo de treino?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Capacidade EC2 Ociosa + Checkpoints no S3',
                backContent:
                  'Ele usa capacidade computacional excedente da AWS com grande desconto; caso a instância seja interrompida, o SageMaker retoma o treino a partir do último checkpoint salvo no Amazon S3.',
              },
              {
                tag: 'Artefato',
                frontTitle: 'O que fica armazenado dentro do arquivo model.tar.gz gerado pelo SageMaker?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Pesos Aprendidos e Metadados de Inferência',
                backContent:
                  'Contém os tensores de pesos/parâmetros finais ajustados durante o treino e arquivos auxiliares de configuração necessários para carregar o modelo no contêiner de inferência.',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e1-l3-q1',
              prompt:
                'Uma fintech já concluiu o ajuste fino de um modelo de linguagem de 7 bilhões de parâmetros e agora precisa servi-lo para milhões de consultas diárias no Amazon SageMaker AI com o menor custo por previsão e baixa latência. Qual família de aceleradores projetada pela AWS é especificamente otimizada para essa etapa?',
              options: [
                { id: 'a', text: 'AWS Trainium (instâncias trn1)' },
                { id: 'b', text: 'AWS Inferentia2 (instâncias inf2)' },
                { id: 'c', text: 'SageMaker Managed Spot Training' },
                { id: 'd', text: 'Amazon Athena Serverless SQL' },
              ],
              correctOptionId: 'b',
              explanation:
                'Enquanto o AWS Trainium é dedicado ao treinamento e fine-tuning, o AWS Inferentia2 (instâncias EC2 Inf2 / ml.inf2 no SageMaker) foi projetado especificamente pela AWS para entregar alta performance por watt e menor custo por inferência em produção.',
            },
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'flashcards',
            titulo: 'Exercício 4: Treinamento vs. Inferência (Estudar vs. Fazer a Prova)',
            cards: [
              {
                tag: 'Treinamento',
                frontTitle: 'Na analogia da faculdade, o que representa o Treinamento (O Semestre)?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Estudar para a prova — Pesos em ajuste contínuo',
                backContent:
                  'Durante o treinamento (o semestre), o modelo erra, compara com o gabarito e ajusta seus pesos a cada iteração. É caro e demorado, mas acontece antes de ir para produção.',
              },
              {
                tag: 'Inferência',
                frontTitle: 'O que acontece com os pesos durante a Inferência (Fazer a Prova)?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Pesos Congelados — Ninguém estuda durante a prova!',
                backContent:
                  'Na inferência, o modelo já treinado recebe dados inéditos e responde rapidamente. Os pesos NÃO mudam durante a inferência (a menos que haja um ciclo posterior de retreino).',
              },
              {
                tag: 'Algoritmo vs. Modelo',
                frontTitle: 'Qual a diferença entre Algoritmo e Modelo?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Método de estudo vs. Conhecimento consolidado',
                backContent:
                  'O algoritmo é o método (como você estuda, ex.: XGBoost). O modelo é o artefato resultante após treinar nos dados (o conhecimento que ficou guardado nos pesos).',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'e1-licao-4',
      titulo: 'Transformers, Atenção Seletiva, LLMs e SLMs no Amazon Bedrock',
      objetivo:
        'Ao final desta lição, você dominará o funcionamento de tokens, Self-Attention e geração autorregressiva nos Transformers, e saberá escolher tecnicamente entre LLMs de fronteira e SLMs enxutos.',
      xpRecompensa: 150,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'A Revolução Transformer (2017): Paralelismo e Self-Attention',
          conteudo:
            'Introduzida no artigo "Attention Is All You Need", a arquitetura Transformer eliminou a leitura estritamente sequencial das antigas RNNs. Em vez de processar palavra por palavra em fila, o Transformer converte todos os tokens de entrada em vetores (embeddings) somados a uma codificação posicional (Positional Encoding) e calcula simultaneamente em paralelo, via matrizes Query, Key e Value, o mecanismo de Autoatenção (Self-Attention).',
        },
        {
          tipo: 'analogia',
          titulo: 'A RNN lê com lanterna; o Transformer acende a luz da sala',
          conteudo:
            'Uma RNN lê a frase palavra por palavra com uma lanterna estreita, correndo o risco de esquecer o início de um parágrafo longo. Já o Transformer acende a luz da sala inteira de uma vez: todos os tokens enxergam todos os outros ao mesmo tempo via Self-Attention. E o que são os Embeddings? Pense na ficha de um vinho, com notas numéricas de doçura, acidez e corpo — palavras com significados parecidos ficam próximas nesse espaço numérico.',
        },
        {
          tipo: 'analogia',
          titulo: 'Autocompletar de Biblioteca (LLM) e Caminhão vs. Moto (LLM vs. SLM)',
          conteudo:
            'Um LLM é como o autocompletar do celular treinado em uma biblioteca inteira. Ao escolher o tamanho, lembre-se: o LLM é o caminhão de carga pesada (raciocínio complexo e múltiplas tarefas), enquanto o SLM é a moto de entrega rápida (menor custo, menor latência e ideal para rodar até sem internet na borda).',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Comparativo Visual: LLMs vs. SLMs (Caminhão vs. Moto de Entrega)',
          descricaoDiagrama:
            'Slide oficial do Encontro 1 (pág. 7) contrastando Large Language Models e Small Language Models em capacidade, latência e custo.',
          urlImagem: 'slides/m1/slide-7.jpg',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Transformers, Self-Attention e Embeddings na Prática',
          descricaoDiagrama:
            'Slide oficial do Encontro 1 (pág. 8) detalhando o paralelismo do Transformer ("acende a luz da sala") e vetores de significado (Embeddings).',
          urlImagem: 'slides/m1/slide-8.jpg',
        },
        {
          tipo: 'destaque',
          titulo: 'Como o Self-Attention Resolve Ambiguidades Semânticas e Cobrança por Tokens',
          conteudo:
            'Na frase "O banco bloqueou o cartão porque ele detectou risco", o Self-Attention atribui peso alto entre "ele" e "banco" (e não "cartão"), capturando dependências de longa distância independentemente de quantas palavras existam no meio. No Amazon Bedrock, tanto o processamento quanto a tarifação On-Demand são medidos em tokens (subpalavras: em média, 1.000 tokens equivalem a cerca de 750 palavras).',
        },
        {
          tipo: 'texto',
          titulo: 'Geração Autorregressiva: Prevendo um Token por Vez',
          conteudo:
            'LLMs gerativos modernos (arquitetura Decoder-only, como Anthropic Claude, Meta Llama e Amazon Nova) são máquinas probabilísticas autorregressivas: dado o prompt e os tokens já emitidos, a camada final Softmax atribui uma probabilidade a cada token do vocabulário. O modelo amostra o próximo token, anexa-o à sequência e repete o ciclo até gerar um token especial de parada (EOS) ou atingir o limite de Max Tokens.',
        },
        {
          tipo: 'diagrama_interativo',
          titulo: 'Pipeline Interno de um Transformer Decoder-Only no Amazon Bedrock',
          nos: [
            {
              id: 'prompt',
              label: '1. Tokenizador (BPE)',
              subtitulo: 'Quebra texto em IDs de subpalavras',
              position: { x: 10, y: 85 },
            },
            {
              id: 'emb',
              label: '2. Embeddings + Posição',
              subtitulo: 'Vetores densos + ordem na frase',
              position: { x: 255, y: 85 },
            },
            {
              id: 'att',
              label: '3. Blocos Self-Attention',
              subtitulo: 'Pondera contexto global em paralelo',
              position: { x: 515, y: 85 },
            },
            {
              id: 'prob',
              label: '4. Softmax Autorregressivo',
              subtitulo: 'Prevê próximo token e retroalimenta',
              position: { x: 775, y: 85 },
            },
          ],
          arestas: [
            { id: 'tr-1', source: 'prompt', target: 'emb', label: 'IDs' },
            { id: 'tr-2', source: 'emb', target: 'att', label: 'tensores' },
            { id: 'tr-3', source: 'att', target: 'prob', label: 'logits' },
          ],
          passos: [
            {
              id: 'trp-1',
              titulo: 'Tokenização e Codificação Posicional',
              descricao:
                'O prompt é fatiado em tokens numéricos e convertido em embeddings somados à posição de cada token, pois o Transformer lê tudo em paralelo e precisa saber a ordem das palavras.',
              elementosVisiveis: ['prompt', 'emb', 'tr-1'],
            },
            {
              id: 'trp-2',
              titulo: 'Múltiplas Cabeças de Atenção (Multi-Head Self-Attention)',
              descricao:
                'Cada camada calcula quais tokens anteriores são mais relevantes para interpretar o significado exato de cada termo no contexto atual.',
              elementosVisiveis: ['prompt', 'emb', 'att', 'tr-1', 'tr-2'],
            },
            {
              id: 'trp-3',
              titulo: 'Amostragem Probabilística do Próximo Token',
              descricao:
                'A rede projeta uma distribuição de probabilidade sobre todo o vocabulário, escolhe o próximo token (modulada por Temperature e Top-P) e repete até concluir a resposta.',
              elementosVisiveis: ['prompt', 'emb', 'att', 'prob', 'tr-1', 'tr-2', 'tr-3'],
            },
          ],
        },
        {
          tipo: 'texto',
          titulo: 'LLMs vs. SLMs e Destilação de Modelos (Model Distillation)',
          conteudo:
            'Nem toda carga corporativa exige um modelo de fronteira com centenas de bilhões de parâmetros. Small Language Models (SLMs — como Amazon Nova Micro, Claude Haiku, Llama 3 8B ou Mistral 7B) possuem de poucas centenas de milhões a ~8 bilhões de parâmetros. No Amazon Bedrock, o recurso de Model Distillation permite inclusive usar um LLM grande ("Professor", ex.: Nova Premier ou Claude Sonnet) para gerar respostas sintéticas de alta qualidade e treinar automaticamente um SLM ("Aluno", ex.: Nova Micro) até 500% mais rápido e até 75% mais barato para uma tarefa específica!',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Matriz de Decisão Arquitetural: LLMs vs. SLMs no Amazon Bedrock',
          colunas: ['Fator de Decisão', 'LLM (Large Language Model)', 'SLM (Small Language Model)'],
          linhas: [
            ['Escala de parâmetros', 'Dezenas a centenas de bilhões de parâmetros', 'Milhões a poucos bilhões de parâmetros (ex.: 1B a 8B)'],
            ['Pontos fortes', 'Raciocínio complexo multi-etapas, síntese ambígua e agentes avançados', 'Latência ultrabaixa, alto throughput, custo por token reduzido e execução em borda'],
            ['Casos de uso ideais', 'Análise jurídica complexa, arquitetura de software, raciocínio científico', 'Classificação de tickets, extração de JSON, roteamento de intenção e dispositivos locais'],
            ['Exemplos no Bedrock', 'Anthropic Claude Sonnet/Opus, Amazon Nova Pro/Premier, Llama 70B/405B', 'Amazon Nova Micro, Claude Haiku, Meta Llama 8B, Mistral 7B'],
          ],
        },
        {
          tipo: 'analogia',
          titulo: 'Consultor Sênior Multidisciplinar vs. Especialista Ágil de Triagem',
          conteudo:
            'Usar um LLM gigante para apenas classificar se um e-mail é "Elogio" ou "Cancelamento" é como contratar uma banca inteira de desembargadores para carimbar correspondência: funciona, mas custa caro e demora mais. Um SLM faz a triagem em milissegundos por uma fração do centavo — reservando o LLM maior apenas para os casos complexos.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 1: Escolha entre LLM de Fronteira e SLM Compacto',
            instrucao:
              'Arraste cada carga de trabalho real para a categoria de modelo mais eficiente em custo e latência.',
            categorias: [
              { id: 'llm', titulo: 'LLM (Alta Capacidade de Raciocínio)' },
              { id: 'slm', titulo: 'SLM (Baixa Latência e Custo Enxuto)' },
            ],
            itens: [
              {
                id: 'ls-1',
                texto: 'Classificar 2 milhões de mensagens de chat por dia em 5 intenções fixas com tempo de resposta < 150 ms',
                categoriaCorretaId: 'slm',
              },
              {
                id: 'ls-2',
                texto: 'Executar assistente offline diretamente em dispositivo embarcado de borda com memória restrita',
                categoriaCorretaId: 'slm',
              },
              {
                id: 'ls-3',
                texto: 'Cruzar pareceres regulatórios contraditórios de 80 páginas e redigir estratégia jurídica multi-etapas',
                categoriaCorretaId: 'llm',
              },
              {
                id: 'ls-4',
                texto: 'Agente autônomo que planeja hipóteses de diagnóstico raiz combinando logs, métricas e código-fonte',
                categoriaCorretaId: 'llm',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 2: Conceitos Internos da Arquitetura Transformer',
            pares: [
              {
                id: 'tf-1',
                left: 'Tokenizador',
                right: 'Segmenta palavras e pontuações em subpalavras numéricas que determinam custo e janela de contexto',
              },
              {
                id: 'tf-2',
                left: 'Self-Attention (Autoatenção)',
                right: 'Calcula pesos de relevância entre todos os tokens da sequência simultaneamente em paralelo',
              },
              {
                id: 'tf-3',
                left: 'Positional Encoding',
                right: 'Injeta informação sobre a ordem das palavras nos embeddings já que a leitura não é sequencial',
              },
              {
                id: 'tf-4',
                left: 'Bedrock Model Distillation',
                right: 'Transfere conhecimento de um LLM "Professor" para um SLM "Aluno" rápido e econômico',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e1-l4-q1',
              prompt:
                'Uma plataforma de atendimento utiliza um LLM de grande porte no Amazon Bedrock para extrair campos padronizados (CPF, número do pedido e motivo) de e-mails simples, mas deseja cortar o custo de tokens em 70% e reduzir a latência pela metade mantendo alta precisão nessa tarefa específica. Qual recurso nativo do Amazon Bedrock automatiza essa otimização?',
              options: [
                {
                  id: 'a',
                  text: 'Amazon Bedrock Model Distillation, transferindo o comportamento do modelo grande (Professor) para um modelo menor e mais rápido (Aluno)',
                },
                {
                  id: 'b',
                  text: 'Substituir o Transformer por uma Rede Recorrente (RNN) sem mecanismo de atenção',
                },
                {
                  id: 'c',
                  text: 'Aumentar a Temperature para 1.0 no modelo grande para reduzir a contagem de tokens de entrada',
                },
                {
                  id: 'd',
                  text: 'Desativar o tokenizador do modelo para enviar texto binário sem embeddings',
                },
              ],
              correctOptionId: 'a',
              explanation:
                'O Amazon Bedrock Model Distillation gera respostas sintéticas a partir de um modelo Professor de alta capacidade para ajustar um modelo Aluno menor (SLM) da mesma família, reduzindo drasticamente custo e latência em tarefas focadas.',
            },
          },
        },
      ],
    },
    {
      id: 'e1-licao-5',
      titulo: 'A Bússola da Prova: Palavras-chave que entregam a resposta',
      objetivo:
        'Ao final desta lição, você reconhecerá imediatamente os gatilhos de texto ("Se o enunciado diz... pense em...") das provas AIF-C01 para eliminar distratores com segurança.',
      xpRecompensa: 160,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Como Ler Cenários da Certificação AWS AIF-C01',
          conteudo:
            'As questões de cenário da AWS seguem um padrão claro: cada problema traz palavras-chave que apontam diretamente para o paradigma de aprendizado, a arquitetura neural ou a etapa do ciclo de ML correta. Memorize os três mapas de gatilhos abaixo para ganhar velocidade e precisão na prova.',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Tabela 1 — Fundamentos e Tipos de Aprendizado (Pág. 9)',
          colunas: ['Se o enunciado diz...', 'Pense em...'],
          linhas: [
            ['Regras fixas, lista de palavras, fórmula determinística', 'IA baseada em regras (NÃO é ML)'],
            ['Aprende a partir de exemplos históricos / dados rotulados', 'Aprendizado Supervisionado'],
            ['Prever um valor numérico (preço, demanda, temperatura)', 'Regressão (Supervisionado)'],
            ['Escolher uma categoria (fraude/não fraude, spam, classe)', 'Classificação (Supervisionado)'],
            ['Descobrir grupos naturais sem rótulos prévios', 'Aprendizado Não Supervisionado (Clustering)'],
            ['Aprender por tentativa e erro com recompensas e penalidades', 'Aprendizado por Reforço'],
            ['Pré-treino usando o próprio texto para prever o próximo token', 'Aprendizado Autossupersionado'],
            ['Criar texto, imagem, áudio ou código novo sob demanda', 'IA Generativa / Foundation Model'],
          ],
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Tabela 2 — Arquiteturas e Redes Neurais (Pág. 10)',
          colunas: ['Se o enunciado diz...', 'Pense em...'],
          linhas: [
            ['Dados em tabela / planilha (colunas numéricas e categóricas)', 'ML Clássico ou Rede Feedforward (MLP)'],
            ['Imagens, fotos, vídeos, raio-X, detecção visual', 'CNN (Rede Neural Convolucional)'],
            ['Sequência passo a passo, séries temporais simples', 'RNN (Rede Neural Recorrente)'],
            ['Processar texto longo em paralelo com contexto distante', 'Transformer (Self-Attention)'],
            ['Representar significado semântico em vetor numérico', 'Embeddings'],
            ['Buscar por sentido/similaridade (não por palavra exata)', 'Busca Semântica com Embeddings'],
            ['Gerar imagens inéditas refinando ruído aleatório', 'Modelos de Difusão'],
            ['Dois modelos competindo (Gerador vs. Discriminador)', 'GAN (Rede Adversarial Generativa)'],
          ],
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Tabela 3 — Treinamento, Inferência e Tamanho de Modelo (Pág. 11)',
          colunas: ['Se o enunciado diz...', 'Pense em...'],
          linhas: [
            ['Código/método matemático antes de receber dados', 'Algoritmo'],
            ['Artefato salvo com pesos prontos após rodar nos dados', 'Modelo (ex.: model.tar.gz)'],
            ['Ajustar pesos com dados históricos usando alta computação', 'Treinamento'],
            ['Usar modelo já treinado em produção (pesos congelados)', 'Inferência'],
            ['Raciocínio complexo, múltiplas tarefas e corpus amplo', 'LLM (Large Language Model)'],
            ['Baixa latência, menor custo, dispositivo de borda / offline', 'SLM (Small Language Model)'],
            ['Modelo pré-treinado em larga escala adaptável a várias tarefas', 'Foundation Model (FM)'],
          ],
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'flashcards',
            titulo: 'Exercício 1: Flashcards — Gatilhos Rápidos de Prova',
            cards: [
              {
                tag: 'Gatilho 1',
                frontTitle: 'Enunciado diz: "regras fixas" ou "fórmula exata sem histórico". O que marcar?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'IA por Regras / Sistema Determinístico (NÃO é ML)',
                backContent:
                  'Se não há aprendizado a partir de dados, não é Machine Learning — mesmo que automatize uma decisão inteligente.',
              },
              {
                tag: 'Gatilho 2',
                frontTitle: 'Enunciado diz: "modelo já treinado" respondendo usuários em produção. O que é?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Inferência (Pesos Congelados)',
                backContent:
                  'Durante a inferência, os pesos não se alteram. Não confunda implantação (subir o endpoint) com inferência (executar a previsão).',
              },
              {
                tag: 'Gatilho 3',
                frontTitle: 'Enunciado diz: "sem internet / dispositivo de borda / menor custo". Qual modelo?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'SLM (Small Language Model)',
                backContent:
                  'Modelos compactos (como a moto de entrega) entregam menor latência, menor custo por token e cabem em ambientes com recursos limitados.',
              },
              {
                tag: 'Gatilho 4',
                frontTitle: 'Enunciado diz: "buscar por significado / similaridade" em vez de palavra exata.',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Embeddings (Representação Vetorial)',
                backContent:
                  'Embeddings convertem texto ou mídia em vetores numéricos onde conceitos semanticamente próximos ficam vizinhos no espaço vetorial.',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 2: Conecte o Gatilho do Enunciado à Resposta Certa',
            pares: [
              {
                id: 'kw-1',
                left: '"Descobrir grupos naturais sem rótulos prévios"',
                right: 'Aprendizado Não Supervisionado',
              },
              {
                id: 'kw-2',
                left: '"Ganha pontos ao acertar e perde pontos ao errar"',
                right: 'Aprendizado por Reforço',
              },
              {
                id: 'kw-3',
                left: '"Analisar fotos de peças ou radiografias médicas"',
                right: 'CNN (Rede Neural Convolucional)',
              },
              {
                id: 'kw-4',
                left: '"Pré-treinado em escala e adaptável a várias tarefas"',
                right: 'Foundation Model (FM)',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'e1-licao-6',
      titulo: 'As 5 Pegadinhas que mais derrubam na AIF-C01',
      objetivo:
        'Ao final desta lição, você identificará e evitará as 5 armadilhas conceituais clássicas cobradas nas questões de cenário do Encontro 1.',
      xpRecompensa: 140,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Atenção Redobrada aos Distratores da Prova',
          conteudo:
            'Mesmo quem domina a teoria perde pontos na certificação quando cai em falsas equivalências. Revise cada um dos 5 alertas abaixo antes de encarar o simulado do módulo.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 1: "Toda IA é ML" é FALSO',
          conteudo:
            'Sistemas baseados exclusivamente em regras fixas ("se atraso > 30 dias, bloquear") fazem parte da Inteligência Artificial clássica, mas NÃO são Machine Learning, pois não aprendem padrões a partir de dados. Lembre-se das Bonecas Russas: todo ML é IA, mas nem toda IA é ML.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 2: Implantação ≠ Inferência',
          conteudo:
            'Implantar (deploy) um modelo é colocá-lo disponível em um servidor ou endpoint; inferência é o ato de o modelo já implantado receber novos dados de entrada e gerar uma previsão ou resposta.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 3: Algoritmo é o método; Modelo é o resultado',
          conteudo:
            'Você NÃO implanta um "algoritmo vazio" para responder clientes finais — você executa o algoritmo sobre dados durante o treinamento e implanta o MODELO resultante (o conjunto de pesos aprendidos, como model.tar.gz).',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 4: Modelo menor (SLM) não é sempre pior',
          conteudo:
            'Na arquitetura AWS, escolher o maior LLM possível para tarefas simples (como classificar intenções ou extrair campos) desperdiça orçamento e aumenta a latência. Um SLM bem escolhido ou destilado é frequentemente a resposta mais arquiteturalmente correta.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 5: Dimensão do Embedding ≠ Número de Camadas da Rede',
          conteudo:
            'A dimensão de um embedding (ex.: 1.024 ou 1.536 números) mede o tamanho do vetor que representa o significado de um token ou texto — NÃO tem relação direta com a quantidade de camadas ocultas da rede neural.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e1-l6-q1',
              prompt:
                'Um analista afirma: "Como nosso novo sistema de aprovação de crédito usa 40 regras fixas escritas em código (if/else) sem treinar em dados históricos, ele é um exemplo de Machine Learning clássico". Essa afirmação está correta?',
              options: [
                {
                  id: 'a',
                  text: 'Sim, pois qualquer código complexo de tomada de decisão é Machine Learning',
                },
                {
                  id: 'b',
                  text: 'Não: regras determinísticas fixas são IA simbólica/baseada em regras, mas não são Machine Learning',
                },
                {
                  id: 'c',
                  text: 'Sim, desde que as 40 regras rodem dentro do Amazon SageMaker AI',
                },
                {
                  id: 'd',
                  text: 'Não, porque regras fixas pertencem exclusivamente ao Deep Learning',
                },
              ],
              correctOptionId: 'b',
              explanation:
                'Pegadinha clássica: nem toda IA é ML. Sistemas baseados apenas em regras fixas sem aprendizado por dados não são Machine Learning.',
            },
          },
        },
      ],
    },
  ],
  simulado: [
    {
      id: 'e1-s1',
      cenario:
        'Uma empresa de varejo sem equipe própria de cientistas de dados deseja lançar rapidamente um assistente capaz de resumir avaliações de produtos, responder dúvidas em linguagem natural e redigir descrições comerciais sem gerenciar servidores ou GPUs.',
      pergunta: 'Qual serviço da camada intermediária da pilha de IA da AWS atende diretamente a esse cenário?',
      alternativas: [
        'Amazon Bedrock consumindo Foundation Models via API serverless',
        'Instâncias Amazon EC2 Trn1 gerenciadas manualmente com Kubernetes',
        'Amazon SageMaker Managed Spot Training com algoritmo K-Means',
        'AWS DeepRacer com aprendizado por reforço',
      ],
      correta: 0,
      explicacao:
        'O Amazon Bedrock pertence à camada de ferramentas para construir com Foundation Models via API totalmente gerenciada (serverless), ideal para múltiplas tarefas generativas sem provisionar infraestrutura nem treinar do zero.',
    },
    {
      id: 'e1-s2',
      cenario:
        'Durante a fase inicial de criação de um grande modelo de linguagem (LLM), bilhões de documentos públicos sem rótulos humanos são utilizados para que a rede aprenda gramática, fatos e raciocínio prevendo tokens ocultos ou subsequentes.',
      pergunta: 'Como é denominado tecnicamente esse paradigma de aprendizado utilizado no pré-treinamento de Foundation Models?',
      alternativas: [
        'Aprendizado supervisionado tabular clássico',
        'Aprendizado autossupersionado (Self-Supervised Learning)',
        'Agrupamento hierárquico K-Means',
        'Regressão logística binária',
      ],
      correta: 1,
      explicacao:
        'O pré-treinamento de Foundation Models utiliza Aprendizado Autossupersionado (Self-Supervised Learning), extraindo sinais supervisores automaticamente do próprio texto não rotulado (previsão do próximo token ou tokens mascarados).',
    },
    {
      id: 'e1-s3',
      cenario:
        'Uma seguradora possui uma tabela histórica com 2 milhões de sinistros encerrados, contendo 30 colunas numéricas e uma coluna final auditada indicando se houve fraude (1) ou não (0), e deseja treinar um classificador para novos sinistros.',
      pergunta: 'Qual paradigma de Machine Learning descreve esse treinamento com pares conhecidos de entrada e saída?',
      alternativas: [
        'Aprendizado não supervisionado',
        'Aprendizado por reforço contínuo',
        'Aprendizado supervisionado',
        'Modelo de difusão latente',
      ],
      correta: 2,
      explicacao:
        'Quando o conjunto de treinamento possui rótulos conhecidos (Ground Truth: fraude = 1 ou 0) associados às variáveis de entrada, trata-se de Aprendizado Supervisionado.',
    },
    {
      id: 'e1-s4',
      cenario:
        'Uma indústria automotiva treina um controlador de robótica industrial em um simulador onde cada montagem concluída sem colisão soma +10 pontos e cada desvio de trajetória aplica -5 pontos, ajustando a política de ação ao longo de milhares de episódios.',
      pergunta: 'Qual paradigma de aprendizado de máquina está sendo aplicado?',
      alternativas: [
        'Aprendizado supervisionado por regressão',
        'Aprendizado por reforço (Reinforcement Learning)',
        'Redução de dimensionalidade PCA',
        'Tokenização subpalavra BPE',
      ],
      correta: 1,
      explicacao:
        'No Aprendizado por Reforço, um agente interage com um ambiente dinâmico tomando ações e aprendendo uma política ótima por tentativa e erro a partir de sinais de recompensa e penalidade.',
    },
    {
      id: 'e1-s5',
      cenario:
        'Ao projetar uma rede neural profunda, um engenheiro removeu acidentalmente todas as funções de ativação ReLU e GELU das camadas ocultas, deixando apenas multiplicações matriciais e somas de bias.',
      pergunta: 'Qual é a consequência matemática direta dessa alteração sobre a capacidade da rede?',
      alternativas: [
        'A rede colapsa em uma transformação puramente linear, perdendo a capacidade de modelar padrões não lineares complexos',
        'A rede passa a operar automaticamente como um Modelo de Difusão para imagens',
        'O custo de inferência aumenta exponencialmente devido ao excesso de não linearidade',
        'O algoritmo deixa de precisar de função de perda (Loss Function) durante o treino',
      ],
      correta: 0,
      explicacao:
        'Funções de ativação não lineares (como ReLU e GELU) são indispensáveis para que múltiplas camadas ocultas aprendam fronteiras complexas; sem elas, qualquer composição de camadas lineares equivale a uma única transformação linear.',
    },
    {
      id: 'e1-s6',
      cenario:
        'Uma empresa de agrotecnologia precisa classificar pragas em folhas de soja a partir de fotografias capturadas por drones, explorando padrões espaciais locais como bordas, manchas e texturas.',
      pergunta: 'Qual arquitetura de rede neural profunda é classicamente especializada no processamento de grades espaciais de pixels?',
      alternativas: [
        'Rede Neural Recorrente (RNN)',
        'Rede Neural Convolucional (CNN)',
        'Regressão Linear Simples',
        'Bag-of-Words esparso',
      ],
      correta: 1,
      explicacao:
        'As Redes Neurais Convolucionais (CNNs) aplicam filtros espaciais (kernels) sobre imagens 2D/3D para capturar características visuais hierárquicas com compartilhamento de pesos.',
    },
    {
      id: 'e1-s7',
      cenario:
        'Uma startup de mídia está treinando do zero um modelo generativo proprietário de grande porte na AWS e busca reduzir em até 50% o custo computacional dos jobs de treinamento distribuído em relação a instâncias tradicionais baseadas apenas em GPUs.',
      pergunta: 'Qual acelerador de silício dedicado da AWS foi projetado especificamente para cargas de treinamento de Deep Learning e Foundation Models?',
      alternativas: [
        'AWS Inferentia2 (instâncias Inf2)',
        'AWS Trainium (instâncias Trn1 / Trn2)',
        'AWS Graviton para bancos relacionais',
        'Amazon S3 Glacier Deep Archive',
      ],
      correta: 1,
      explicacao:
        'Os chips AWS Trainium (instâncias EC2 Trn1/Trn2 e ml.trn1 no SageMaker) são projetados pela AWS especificamente para treinamento e fine-tuning de alto desempenho com melhor relação custo-performance.',
    },
    {
      id: 'e1-s8',
      cenario:
        'Após concluir o treinamento no Amazon SageMaker AI, o cluster computacional foi encerrado automaticamente e um arquivo compactado model.tar.gz foi persistido em um bucket do Amazon S3 antes da criação do endpoint de produção.',
      pergunta: 'O que esse arquivo model.tar.gz representa na arquitetura do ciclo de vida de ML?',
      alternativas: [
        'O conjunto bruto de dados não rotulados ainda sem processamento',
        'O artefato do modelo contendo os parâmetros/pesos aprendidos prontos para inferência',
        'Apenas os logs de faturamento do AWS CloudTrail',
        'Um script SQL para limpeza de colunas nulas no Amazon Redshift',
      ],
      correta: 1,
      explicacao:
        'O algoritmo executa durante o job de treino; o resultado persistido no Amazon S3 (model.tar.gz) é o artefato do modelo com os pesos ajustados que serão carregados no contêiner de inferência.',
    },
    {
      id: 'e1-s9',
      cenario:
        'Um arquiteto explica à diretoria por que modelos baseados em Transformer escalaram para janelas de centenas de milhares de tokens no Amazon Bedrock, superando as antigas Redes Recorrentes (RNNs).',
      pergunta: 'Qual combinação técnica permitiu esse salto na arquitetura Transformer?',
      alternativas: [
        'Mecanismo de Autoatenção (Self-Attention) com processamento paralelo de tokens e codificação posicional',
        'Leitura estritamente sequencial palavra por palavra sem vetores de embedding',
        'Substituição de pesos numéricos por árvores de decisão manuais',
        'Treinamento exclusivo por tentativa e erro sem corpus textual',
      ],
      correta: 0,
      explicacao:
        'O Transformer processa todos os tokens de entrada em paralelo usando Positional Encoding e Self-Attention, capturando relações de longo alcance sem o gargalo sequencial das RNNs.',
    },
    {
      id: 'e1-s10',
      cenario:
        'Uma operadora de telecomunicações precisa implantar um modelo de linguagem para rotear chamadas simples de URA com latência abaixo de 120 ms, baixíssimo custo por milhão de tokens e possibilidade futura de execução em infraestrutura de borda.',
      pergunta: 'Por que um Small Language Model (SLM), eventualmente otimizado via Bedrock Model Distillation, é mais indicado que um LLM de centenas de bilhões de parâmetros?',
      alternativas: [
        'Porque SLMs possuem menos parâmetros, entregando menor latência, menor custo de inferência e alta eficiência em tarefas focadas',
        'Porque SLMs não utilizam tokenização nem redes neurais para processar texto',
        'Porque LLMs grandes são incapazes de classificar intenções de texto em português',
        'Porque SLMs exigem obrigatoriamente clusters de treinamento ativos durante cada chamada do cliente',
      ],
      correta: 0,
      explicacao:
        'SLMs (como Amazon Nova Micro ou modelos destilados de poucos bilhões de parâmetros) reduzem drasticamente latência, consumo de memória e custo por token, mantendo excelente precisão em tarefas bem delimitadas.',
    },
    {
      id: 'e1-s11',
      cenario:
        'Uma operadora de saúde quer usar o histórico de atendimentos dos últimos 5 anos para estimar quanto tempo cada paciente ficará internado ao dar entrada no hospital.',
      pergunta: 'Qual abordagem de Machine Learning melhor descreve esse problema?',
      alternativas: [
        'Aprendizado por reforço, pois o sistema aprende por tentativa e erro',
        'Aprendizado supervisionado de regressão, pois há histórico rotulado e a saída é um número',
        'Aprendizado não supervisionado, pois os dados não possuem alvo conhecido',
        'Sistema baseado em regras determinísticas sem necessidade de dados históricos',
      ],
      correta: 1,
      explicacao:
        'Por quê: o sistema aprende com histórico rotulado (tempo real de internação passado) para prever um valor numérico contínuo. Palavra-chave: "histórico", "estimar quanto".',
    },
    {
      id: 'e1-s12',
      cenario:
        'Uma plataforma de streaming quer descobrir automaticamente grupos de usuários com gostos parecidos, sem definir categorias antecipadamente.',
      pergunta: 'Que tipo de aprendizado atende a essa necessidade?',
      alternativas: [
        'Aprendizado supervisionado de classificação binária',
        'Aprendizado autossupersionado para geração de vídeo',
        'Aprendizado por reforço com recompensa financeira',
        'Aprendizado não supervisionado (clustering)',
      ],
      correta: 3,
      explicacao:
        'Por quê: não há rótulos ou categorias definidas antes da análise; o objetivo é agrupar usuários semelhantes naturalmente. Palavra-chave: "descobrir grupos".',
    },
    {
      id: 'e1-s13',
      cenario:
        'Um robô de armazém aprende a desviar de obstáculos: ganha pontos quando chega ao destino sem colidir e perde pontos quando bate em uma prateleira.',
      pergunta: 'Qual paradigma de aprendizado está sendo aplicado?',
      alternativas: [
        'Aprendizado supervisionado por regressão linear',
        'Aprendizado não supervisionado por agrupamento',
        'Aprendizado por reforço (Reinforcement Learning)',
        'Sistema especialista baseado em regras fixas',
      ],
      correta: 2,
      explicacao:
        'Por quê: um agente interage com o ambiente recebendo recompensas positivas e penalidades por tentativa e erro. Palavra-chave: "ganha pontos", "perde pontos".',
    },
    {
      id: 'e1-s14',
      cenario:
        'Um escritório de advocacia utiliza um modelo já treinado em produção para analisar e resumir cada novo contrato enviado pelos clientes em tempo real.',
      pergunta: 'Qual etapa do ciclo de vida do modelo está acontecendo no momento em que o contrato é resumido?',
      alternativas: [
        'Inferência — o modelo já treinado gera respostas com seus pesos congelados',
        'Pré-treinamento autossupersionado em larga escala',
        'Backpropagation com atualização contínua dos pesos',
        'Seleção de algoritmo antes da coleta de dados',
      ],
      correta: 0,
      explicacao:
        'Por quê: o modelo já está treinado e recebe dados inéditos (cada novo contrato) para gerar saída sem alterar os pesos. Palavra-chave: "já treinado", "cada contrato".',
    },
    {
      id: 'e1-s15',
      cenario:
        'Após executar um treinamento no Amazon SageMaker com um algoritmo de classificação, a equipe de engenharia gera um arquivo contendo os pesos aprendidos para publicar em produção.',
      pergunta: 'Como é chamado esse resultado final que será implantado no endpoint?',
      alternativas: [
        'Hiperparâmetro de taxa de aprendizado',
        'Função de ativação ReLU',
        'Modelo (artefato com os pesos aprendidos)',
        'Corpus de pré-treinamento bruto',
      ],
      correta: 2,
      explicacao:
        'Por quê: o algoritmo é o método aplicado durante o treino; o resultado salvo com os pesos prontos para implantar é o Modelo. Palavra-chave: "resultado", "implantar".',
    },
    {
      id: 'e1-s16',
      cenario:
        'Uma empresa precisa rodar um assistente de texto em tablets de campo que operam frequentemente sem acesso à internet e com orçamento de computação bastante restrito.',
      pergunta: 'Entre um LLM de centenas de bilhões de parâmetros e um SLM, qual escolha é mais adequada?',
      alternativas: [
        'Um LLM gigante na nuvem acessado apenas por chamadas síncronas',
        'Substituir o assistente por um modelo K-Means de clustering',
        'Um modelo de Difusão Latente para gerar imagens offline',
        'Um Small Language Model (SLM), otimizado para menor custo e execução local/borda',
      ],
      correta: 3,
      explicacao:
        'Por quê: SLMs têm menos parâmetros, consomem pouca memória e oferecem menor custo e viabilidade para operar offline em dispositivos de borda. Palavra-chave: "sem internet", "menor custo".',
    },
    {
      id: 'e1-s17',
      cenario:
        'Uma equipe precisa resumir relatórios médicos longos em que palavras do início do documento influenciam diretamente a interpretação de termos no último parágrafo.',
      pergunta: 'Por que a arquitetura Transformer supera uma RNN tradicional nesse cenário?',
      alternativas: [
        'Porque o Transformer usa Self-Attention para relacionar todas as palavras em paralelo, preservando contexto distante',
        'Porque o Transformer lê uma palavra de cada vez sem usar embeddings',
        'Porque o Transformer elimina completamente o uso de redes neurais e pesos',
        'Porque o Transformer só aceita tabelas numéricas em colunas fixas',
      ],
      correta: 0,
      explicacao:
        'Por quê: o mecanismo de Self-Attention conecta tokens distantes simultaneamente ("acende a luz da sala"), evitando o esquecimento sequencial das RNNs. Palavra-chave: "relação entre palavras".',
    },
    {
      id: 'e1-s18',
      cenario:
        'Um portal de suporte técnico quer que o buscador encontre artigos relevantes mesmo quando o cliente digita "meu aparelho não liga" e o artigo oficial usa "falha na inicialização elétrica".',
      pergunta: 'Qual conceito permite comparar o significado entre frases diferentes em vez de depender da palavra exata?',
      alternativas: [
        'Regressão logística binária',
        'Filtro determinístico por regex',
        'Embeddings (vetores numéricos de significado semântico)',
        'Aprendizado por reforço em tempo real',
      ],
      correta: 2,
      explicacao:
        'Por quê: Embeddings representam o significado de textos em vetores numéricos, permitindo buscar por proximidade/similaridade semântica. Palavra-chave: "significado", "similaridade".',
    },
    {
      id: 'e1-s19',
      cenario:
        'Durante testes internos, um chatbot baseado em LLM inventou com total convicção um número de lei trabalhista que nunca existiu.',
      pergunta: 'Qual fenômeno típico de modelos generativos ocorreu nessa resposta?',
      alternativas: [
        'Alucinação (Hallucination)',
        'Overfitting de regressão linear',
        'Desaparecimento de gradiente em CNN',
        'Falha de tokenização numérica de tabelas',
      ],
      correta: 0,
      explicacao:
        'Por quê: alucinação ocorre quando o modelo generativo produz uma afirmação plausível e confiante, porém factualmente falsa ou inexistente. Palavra-chave: "com confiança", "não existe".',
    },
    {
      id: 'e1-s20',
      cenario:
        'Uma empresa quer automatizar o cálculo exato do imposto devido usando uma fórmula fixa definida em lei, sem margem para erro estatístico ou aprendizado por exemplos.',
      pergunta: 'Qual é a solução mais indicada para esse requisito?',
      alternativas: [
        'Treinar uma rede neural profunda (Deep Learning) no Amazon SageMaker',
        'Consultar um Large Language Model (LLM) no Amazon Bedrock a cada nota fiscal',
        'Aplicar um algoritmo de clustering não supervisionado',
        'Implementar código tradicional com regras determinísticas (sem ML)',
      ],
      correta: 3,
      explicacao:
        'Por quê: quando existe uma fórmula fixa e o resultado precisa ser 100% exato e determinístico, não se deve usar ML nem IA Generativa — código tradicional por regras resolve melhor. Palavra-chave: "fórmula fixa", "exato".',
    },
    {
      id: 'e1-s21',
      cenario:
        'Uma organização deseja adotar um único modelo base pré-treinado em escala massiva que possa ser adaptado rapidamente para resumir textos, responder perguntas e extrair entidades.',
      pergunta: 'Que tipo de modelo atende a essa descrição?',
      alternativas: [
        'Um classificador binário XGBoost treinado do zero para cada tarefa',
        'Um Foundation Model (FM)',
        'Uma CNN exclusiva para detecção de bordas em imagens',
        'Um motor de regras estáticas if/else',
      ],
      correta: 1,
      explicacao:
        'Por quê: Foundation Models são pré-treinados em grandes volumes de dados e servem como base versátil para múltiplas tarefas distintas. Palavra-chave: "pré-treinado", "várias tarefas".',
    },
    {
      id: 'e1-s22',
      cenario:
        'Uma indústria instala câmeras na esteira para fotografar placas eletrônicas e identificar automaticamente soldas defeituosas em imagens.',
      pergunta: 'Qual arquitetura de rede neural foi projetada especialmente para esse tipo de dado visual?',
      alternativas: [
        'Rede Neural Recorrente (RNN) unidimensional',
        'Rede Neural Convolucional (CNN)',
        'Agrupamento K-Means de texto',
        'Regressão Linear simples',
      ],
      correta: 1,
      explicacao:
        'Por quê: CNNs (Redes Neurais Convolucionais) utilizam filtros espaciais otimizados para extrair padrões em imagens e dados visuais. Palavra-chave: "fotografa", "imagens".',
    },
  ],
};
