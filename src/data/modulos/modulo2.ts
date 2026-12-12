import type { Encontro } from './types';

export const modulo2: Encontro = {
  id: 'encontro-2',
  titulo: 'Módulo 2: Embeddings, Dados e ML',
  descricao:
    'Domine Amazon Titan Embeddings (texto e multimodal), estratégias oficiais de chunking no Bedrock Knowledge Bases, rotulagem com SageMaker Ground Truth e bancos vetoriais (OpenSearch Serverless, Aurora pgvector e índices HNSW).',
  icone: 'FiLayers',
  corDestaque: '#1A73E8',
  totalLicoes: 6,
  licoes: [
    {
      id: 'e2-licao-1',
      titulo: 'Embeddings Vetoriais e Espaço Latente Multimodal na AWS',
      objetivo:
        'Ao final desta lição, você saberá explicar como modelos de embedding convertem textos e imagens em vetores densos, calcular similaridade por cosseno e dimensionar vetores com o Amazon Titan Embeddings.',
      xpRecompensa: 140,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'O que são Embeddings e Por Que a Busca por Palavra-Chave Falha',
          conteudo:
            'Motores tradicionais de busca lexical comparam strings exatas: se o cliente pesquisa "notebook travando" e o artigo técnico usa "laptop com congelamento de sistema", a busca literal falha por falta de termos idênticos. Embeddings resolvem esse abismo convertendo palavras, frases, documentos ou imagens em vetores numéricos densos (arrays de números reais como [0.14, -0.82, 0.39, ...]) em um espaço multidimensional contínuo onde conceitos com significados próximos ficam geometricamente vizinhos.',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Mapa do Módulo 2: O Caminho do Dado até o Modelo',
          descricaoDiagrama:
            'Slide oficial do Encontro 2 (pág. 2) mostrando o pipeline ponta a ponta: Dados → Pré-processamento → Embedding → Banco Vetorial → Aprendizado.',
          urlImagem: 'slides/m2/slide-2.jpg',
        },
        {
          tipo: 'analogia',
          titulo: 'Bibliotecário × Escritor: Embedding Compara, Geração Cria',
          conteudo:
            'O modelo de Embedding é o bibliotecário experiente que encontra rapidamente o livro mais parecido com o que você pediu. A Geração Multimodal (como o Amazon Nova Canvas) é o escritor que escreve um livro ou cria uma ilustração inédita. Regra de ouro na prova: quer achar ou recomendar? Embedding. Quer criar conteúdo novo? Geração.',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Embeddings vs. Geração Multimodal na Prática',
          descricaoDiagrama:
            'Slide oficial do Encontro 2 (pág. 3) contrastando Embedding de texto, imagem e multimodal com Geração multimodal.',
          urlImagem: 'slides/m2/slide-3.jpg',
        },
        {
          tipo: 'destaque',
          titulo: 'Detalhe Oficial AWS: Amazon Titan Text Embeddings V2 e Dimensionalidade',
          conteudo:
            'No Amazon Bedrock, o modelo Amazon Titan Text Embeddings V2 aceita entradas de até 8.192 tokens e permite escolher dimensões flexíveis de saída: 1.024 (máxima precisão semântica), 512 ou 256 dimensões (reduzindo o consumo de memória e custo do banco vetorial em até 75% mantendo ~97%–99% da acurácia), além de suportar vetores binários quantizados.',
        },
        {
          tipo: 'texto',
          titulo: 'Métricas Geométricas de Similaridade: Cosseno, Produto Escalar e Distância L2',
          conteudo:
            'Para descobrir quais trechos da base corporativa respondem à dúvida do usuário, a consulta também é convertida em vetor pelo MESMO modelo de embedding usado na indexação. Em seguida, calcula-se a proximidade matemática — tipicamente via Similaridade de Cosseno (mede o ângulo entre dois vetores, variando de -1 a +1, imune ao tamanho do parágrafo), Produto Escalar (Dot Product, ultrarrápido quando os vetores já estão normalizados) ou Distância Euclidiana (L2).',
        },
        {
          tipo: 'diagrama_interativo',
          titulo: 'Espaço Vetorial Semântico e Multimodal no Amazon Bedrock',
          nos: [
            {
              id: 'input-txt',
              label: 'Consulta em Texto',
              subtitulo: '"tênis vermelho de corrida"',
              position: { x: 10, y: 30 },
            },
            {
              id: 'input-img',
              label: 'Catálogo de Fotos (S3)',
              subtitulo: 'Imagens JPG sem tags manuais',
              position: { x: 10, y: 155 },
            },
            {
              id: 'titan-mm',
              label: 'Titan Multimodal Embeddings',
              subtitulo: 'Espaço vetorial compartilhado (1.024 dims)',
              position: { x: 305, y: 90 },
            },
            {
              id: 'cosine',
              label: 'Ranking por Cosseno',
              subtitulo: 'Retorna fotos mais próximas (cos θ ≈ 0.94)',
              position: { x: 625, y: 90 },
            },
          ],
          arestas: [
            { id: 'em-1', source: 'input-txt', target: 'titan-mm', label: 'vetor texto' },
            { id: 'em-2', source: 'input-img', target: 'titan-mm', label: 'vetor imagem' },
            { id: 'em-3', source: 'titan-mm', target: 'cosine', label: 'k-NN / ANN' },
          ],
          passos: [
            {
              id: 'emp-1',
              titulo: '1. Indexação Multimodal do Catálogo',
              descricao:
                'O Amazon Titan Multimodal Embeddings converte cada foto de produto do Amazon S3 em um vetor de até 1.024 dimensões, mesmo que a foto não possua descrição cadastrada.',
              elementosVisiveis: ['input-img', 'titan-mm', 'em-2'],
            },
            {
              id: 'emp-2',
              titulo: '2. Vetorização da Busca no Mesmo Espaço Latente',
              descricao:
                'Quando o cliente digita "tênis vermelho de corrida" (ou envia uma foto de referência), a entrada é projetada nas mesmas coordenadas geométricas.',
              elementosVisiveis: ['input-txt', 'input-img', 'titan-mm', 'em-1', 'em-2'],
            },
            {
              id: 'emp-3',
              titulo: '3. Recuperação Semântica Cruzada (Cross-Modal Search)',
              descricao:
                'O motor calcula a Similaridade de Cosseno entre o vetor da frase e os vetores das fotos, recuperando instantaneamente os produtos visualmente compatíveis.',
              elementosVisiveis: ['input-txt', 'input-img', 'titan-mm', 'cosine', 'em-1', 'em-2', 'em-3'],
            },
          ],
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Modelos de Embedding vs. Modelos Geradores Multimodais na AWS',
          colunas: ['Capacidade', 'Embeddings Multimodais (ex.: Titan Multimodal / Cohere Embed)', 'Geração Multimodal (ex.: Nova Canvas / Nova Reel / Claude Vision)'],
          linhas: [
            ['Saída produzida', 'Vetor numérico de tamanho fixo (ex.: 256 a 1.024 floats)', 'Novo artefato gerado (texto explicativo, imagem PNG ou vídeo MP4)'],
            ['Objetivo arquitetural', 'Busca semântica, recomendação visual, deduplicação e clustering', 'Criação de mídia inédita, descrição de gráficos ou leitura visual de telas'],
            ['Regra crítica de operação', 'Exige usar exatamente o MESMO modelo e dimensão na indexação e na busca', 'Pode ser trocado a qualquer momento sem reindexar o banco vetorial'],
          ],
        },
        {
          tipo: 'analogia',
          titulo: 'Coordenadas de GPS do Significado',
          conteudo:
            'Pense em um embedding como coordenadas de latitude e longitude em um mapa do conhecimento: "Reembolso", "Estorno" e "Devolução do pagamento" têm grafias totalmente diferentes, mas recebem coordenadas quase idênticas no mesmo quarteirão semântico.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'flashcards',
            titulo: 'Exercício 1: Flashcards — Engenharia de Embeddings na Prática',
            cards: [
              {
                tag: 'Armadilha de Prova',
                frontTitle: 'Posso indexar documentos com Cohere Embed (1.024d) e consultar com Titan Embeddings (1.024d)?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'NÃO — Espaços Latentes Incompatíveis',
                backContent:
                  'Mesmo que dois modelos tenham 1.024 dimensões, cada modelo aprende seu próprio sistema de coordenadas. Trocar o modelo de embedding exige reindexar todos os documentos.',
              },
              {
                tag: 'Otimização de Custo',
                frontTitle: 'Qual vantagem prática de reduzir o Titan Text Embeddings V2 de 1.024 para 256 dimensões?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Até 75% de Economia de Armazenamento e RAM',
                backContent:
                  'Vetores 4x menores ocupam muito menos memória RAM nos índices HNSW do banco vetorial e aceleram o cálculo de similaridade com perda mínima de precisão.',
              },
              {
                tag: 'Geometria',
                frontTitle: 'O que indica uma Similaridade de Cosseno próxima de 1.0 versus próxima de 0?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Alinhamento Semântico vs. Ortogonalidade',
                backContent:
                  'Próximo de 1.0 significa que os vetores apontam quase na mesma direção (alta equivalência semântica); próximo de 0 indica assuntos sem relação (ortogonais).',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 2: Associe o Serviço/Modelo ao Caso de Uso Semântico',
            pares: [
              {
                id: 'emb-p1',
                left: 'Amazon Titan Text Embeddings V2',
                right: 'Vetorizar artigos em português para RAG com dimensões ajustáveis (256, 512 ou 1.024)',
              },
              {
                id: 'emb-p2',
                left: 'Amazon Titan Multimodal Embeddings',
                right: 'Permitir que usuários encontrem móveis no e-commerce pesquisando por texto ou foto de referência',
              },
              {
                id: 'emb-p3',
                left: 'Similaridade de Cosseno',
                right: 'Comparar o ângulo entre dois vetores independentemente do comprimento do texto original',
              },
              {
                id: 'emb-p4',
                left: 'Amazon Nova Canvas',
                right: 'Gerar uma nova imagem publicitária a partir de uma descrição textual (não gera vetor de busca)',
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
                'Uma plataforma de moda possui 5 milhões de fotos de roupas no Amazon S3 sem etiquetas descritivas completas e quer permitir que clientes digitem frases como "vestido floral leve para praia" e recebam as fotos mais compatíveis. Qual arquitetura resolve o problema com menor esforço operacional?',
              options: [
                {
                  id: 'a',
                  text: 'Gerar vetores das fotos e das buscas de texto com o Amazon Titan Multimodal Embeddings e consultar por similaridade em um banco vetorial',
                },
                {
                  id: 'b',
                  text: 'Executar consultas SQL LIKE "%floral%" diretamente sobre os bytes binários das imagens JPG',
                },
                {
                  id: 'c',
                  text: 'Usar Bag-of-Words esparso para contar pixels vermelhos e verdes em cada foto',
                },
                {
                  id: 'd',
                  text: 'Treinar um modelo de regressão linear simples para prever o nome do arquivo da foto',
                },
              ],
              correctOptionId: 'a',
              explanation:
                'O Amazon Titan Multimodal Embeddings mapeia imagens e textos para o mesmo espaço vetorial multimodal, viabilizando busca texto-para-imagem e imagem-para-imagem sem depender de tags manuais.',
            },
          },
        },
      ],
    },
    {
      id: 'e2-licao-2',
      titulo: 'Processamento de Texto, Janela de Contexto e Estratégias de Chunking',
      objetivo:
        'Ao final desta lição, você saberá contrastar Bag-of-Words/TF-IDF com embeddings contextuais, gerenciar limites de Context Window e escolher entre Chunking Fixo, Hierárquico e Semântico no Amazon Bedrock Knowledge Bases.',
      xpRecompensa: 145,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Da Contagem Lexical (Bag-of-Words e TF-IDF) aos Vetores Contextuais',
          conteudo:
            'Antes dos Transformers, pipelines de NLP usavam representações esparsas: o Bag-of-Words contava a frequência bruta de cada palavra ignorando completamente a ordem ("o cão mordeu o homem" e "o homem mordeu o cão" geram exatamente o mesmo vetor!). O TF-IDF evoluiu ao penalizar palavras comuns ("de", "que") e destacar termos raros no corpus, sendo útil até hoje em busca híbrida (BM25), mas ainda incapaz de diferenciar polissemia — como a palavra "manga" (fruta) vs. "manga" (camisa).',
        },
        {
          tipo: 'analogia',
          titulo: 'O Pão Fatiado: Tokens, Janela de Contexto e Chunking',
          conteudo:
            'O modelo consome texto fatia por fatia (tokens). A janela de contexto é o tamanho do prato disponível. Se o pão inteiro (um manual de 500 páginas) não cabe no prato, você fatia em pedaços bem delimitados (chunking) e serve apenas as fatias relevantes para a pergunta.',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Processamento de Texto: Token, Bag-of-Words, Janela de Contexto e Chunking',
          descricaoDiagrama:
            'Slide oficial do Encontro 2 (pág. 4) ilustrando os fundamentos de pré-processamento textual e a analogia do pão fatiado.',
          urlImagem: 'slides/m2/slide-4.jpg',
        },
        {
          tipo: 'destaque',
          titulo: 'Janela de Contexto (Context Window) e o Fenômeno "Lost in the Middle"',
          conteudo:
            'A Janela de Contexto é o orçamento máximo de tokens (soma de System Prompt + documentos recuperados + pergunta do usuário + resposta gerada) que um FM processa em uma única chamada. Mesmo em modelos com janelas de 128k a 1 milhão de tokens, despejar PDFs inteiros encarece cada requisição, eleva a latência (Time-To-First-Token) e dilui a atenção em informações irrelevantes — tornando o fatiamento inteligente (Chunking) indispensável em arquiteturas RAG.',
        },
        {
          tipo: 'texto',
          titulo: 'As 4 Estratégias Oficiais de Chunking no Amazon Bedrock Knowledge Bases',
          conteudo:
            'Ao ingerir documentos do Amazon S3 no Amazon Bedrock Knowledge Bases, a qualidade da recuperação depende de como o texto é fatiado antes de gerar os embeddings. Chunks curtos demais perdem o contexto da frase; chunks longos demais misturam vários assuntos no mesmo vetor e prejudicam a precisão da busca.',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Estratégias Nativas de Chunking no Amazon Bedrock Knowledge Bases',
          colunas: ['Estratégia no Bedrock', 'Como Funciona Tecnicamente', 'Melhor Cenário de Uso'],
          linhas: [
            ['Fixed-size Chunking (Tamanho Fixo + Overlap)', 'Divide por limite fixo de tokens (ex.: 300 tokens) com sobreposição (ex.: 20% overlap) nas bordas', 'Padrão rápido e econômico para textos homogêneos, FAQs e artigos corridos'],
            ['Hierarchical Chunking (Pai + Filho)', 'Indexa chunks filhos pequenos para busca precisa, mas entrega ao LLM o chunk pai maior ao redor', 'Manuais técnicos extensos e contratos jurídicos onde a frase exata exige o capítulo de contexto'],
            ['Semantic Chunking (Semântico)', 'Calcula embeddings entre sentenças adjacentes e corta somente onde o assunto muda', 'Documentos densos com tópicos variados de tamanhos irregulares (custo maior na ingestão)'],
            ['No Chunking (Sem Divisão)', 'Cada arquivo no S3 vira um único documento/vetor inteiro', 'Arquivos curtos e atômicos, pequenos trechos de código ou fichas já pré-fatiadas'],
          ],
        },
        {
          tipo: 'analogia',
          titulo: 'Por Que o Overlap (Sobreposição) Evita Respostas Cortadas ao Meio',
          conteudo:
            'Imagine cortar uma receita exatamente entre "Desligue o fogo após 40 minutos" (bloco 1) e "caso contrário a calda queima" (bloco 2). Configurar 15% a 20% de overlap repete as frases de fronteira nos dois blocos adjacentes, garantindo que nenhuma regra condicional seja mutilada na divisão.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 1: Selecione a Estratégia de Chunking do Bedrock Knowledge Bases',
            instrucao:
              'Arraste cada cenário arquitetural para a estratégia oficial de chunking mais indicada.',
            categorias: [
              { id: 'fixo', titulo: 'Fixed-size + Overlap' },
              { id: 'hierarquico', titulo: 'Hierarchical (Pai / Filho)' },
              { id: 'semantico', titulo: 'Semantic Chunking' },
              { id: 'sem-chunk', titulo: 'No Chunking' },
            ],
            itens: [
              {
                id: 'ch-1',
                texto: 'Bucket S3 contendo 4.000 fichas JSON curtas (120 tokens cada), onde cada arquivo já representa um único produto completo',
                categoriaCorretaId: 'sem-chunk',
              },
              {
                id: 'ch-2',
                texto: 'Regulamentos bancários longos que exigem alta precisão na cláusula buscada, mas precisam enviar a seção pai inteira ao LLM',
                categoriaCorretaId: 'hierarquico',
              },
              {
                id: 'ch-3',
                texto: 'Transcrições de reuniões onde os temas mudam abruptamente em parágrafos de tamanhos imprevisíveis',
                categoriaCorretaId: 'semantico',
              },
              {
                id: 'ch-4',
                texto: 'Base uniforme de artigos de blog onde se busca ingestão rápida e previsível com 20% de sobreposição nas bordas',
                categoriaCorretaId: 'fixo',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'flashcards',
            titulo: 'Exercício 2: Flashcards — Representações Clássicas vs. Modernas',
            cards: [
              {
                tag: 'NLP Clássico',
                frontTitle: 'Qual vantagem o TF-IDF / BM25 ainda mantém em buscas híbridas modernas?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Correspondência Exata de Códigos e Siglas Raras',
                backContent:
                  'Para códigos exatos de peças, números de erro ("ERR-9042") ou CPFs/SKUs, a busca lexical por termos raros (BM25/TF-IDF) complementa perfeitamente a busca vetorial semântica.',
              },
              {
                tag: 'Janela de Contexto',
                frontTitle: 'O que ocorre quando Entrada + Max Tokens de Saída ultrapassa a Context Window do modelo no Bedrock?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Erro de Validação ou Truncamento',
                backContent:
                  'A API InvokeModel/Converse rejeita a chamada com ValidationException por excesso de tokens (ou exige truncar o histórico/documentos enviados).',
              },
              {
                tag: 'Embeddings Contextuais',
                frontTitle: 'Como um Transformer diferencia "banco de praça" de "banco central"?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Vetores Dinâmicos Dependentes do Contexto',
                backContent:
                  'Diferente do Bag-of-Words estático, o Self-Attention gera vetores contextuais distintos para a mesma palavra conforme as palavras vizinhas na sentença.',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e2-l2-q1',
              prompt:
                'Uma equipe construiu um assistente RAG no Amazon Bedrock Knowledge Bases sobre apólices de seguro. Os testes mostram que chunks pequenos (150 tokens) localizam a frase exata com alta precisão, mas o LLM erra a resposta final porque faltam as exceções descritas nos parágrafos vizinhos da mesma cláusula. Qual configuração nativa resolve esse dilema?',
              options: [
                {
                  id: 'a',
                  text: 'Habilitar Hierarchical Chunking, buscando nos chunks filhos pequenos e retornando o chunk pai maior para o prompt do LLM',
                },
                {
                  id: 'b',
                  text: 'Reduzir o overlap para 0% e diminuir os chunks para 20 tokens',
                },
                {
                  id: 'c',
                  text: 'Substituir os embeddings vetoriais por Bag-of-Words sem ordem de palavras',
                },
                {
                  id: 'd',
                  text: 'Aumentar a Temperature do LLM para 1.0 para que ele deduza as exceções omitidas',
                },
              ],
              correctOptionId: 'a',
              explanation:
                'O Hierarchical Chunking organiza os dados em duas camadas: chunks filhos granulares maximizam a precisão da busca vetorial, enquanto o chunk pai correspondente fornece contexto amplo e completo para o LLM gerar uma resposta fiel.',
            },
          },
        },
      ],
    },
    {
      id: 'e2-licao-3',
      titulo: 'Tipos de Dados, SageMaker Ground Truth e Aprendizado Distribuído',
      objetivo:
        'Ao final desta lição, você saberá arquitetar pipelines para dados estruturados, semiestruturados e não estruturados, reduzir custos de rotulagem com SageMaker Ground Truth e aplicar Transfer e Federated Learning.',
      xpRecompensa: 145,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'A Tríade de Dados na Nuvem AWS: Estruturados, Semiestruturados e Não Estruturados',
          conteudo:
            'Em projetos corporativos de IA, menos de 20% das informações residem em tabelas relacionais limpas. Dados Estruturados seguem esquemas rígidos de linhas e colunas (Amazon RDS, Aurora, Redshift — ideais para SQL e ML tabular como XGBoost). Dados Semiestruturados utilizam formatos autodescritivos flexíveis como JSON, Parquet, Avro e logs (Amazon DynamoDB e Data Lakes no Amazon S3 consultados via Athena). Já os Dados Não Estruturados — PDFs, e-mails, áudios de call center, radiografias e vídeos no Amazon S3 — são o combustível primário de Deep Learning e Foundation Models.',
        },
        {
          tipo: 'analogia',
          titulo: 'Armário Etiquetado × Caixa de Fotos Antigas',
          conteudo:
            'Dados estruturados são um armário com gavetas etiquetadas (fácil de consultar com SQL). Dados não estruturados são uma caixa de fotos antigas, cartas e gravações misturadas — exigem S3, embeddings ou modelos de Deep Learning para extrair sentido.',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Tipos de Dados na AWS: Estruturados, Semiestruturados e Não Estruturados',
          descricaoDiagrama:
            'Slide oficial do Encontro 2 (pág. 5) mapeando os tipos de dados para os serviços AWS correspondentes.',
          urlImagem: 'slides/m2/slide-5.jpg',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Mapeamento de Dados e Armazenamento na AWS para Cargas de IA',
          colunas: ['Categoria de Dado', 'Exemplos Reais', 'Serviços AWS de Armazenamento', 'Técnica Principal de IA'],
          linhas: [
            ['Estruturado', 'Transações financeiras, ERP, inventário SQL', 'Amazon RDS, Aurora, Amazon Redshift', 'Regressão, Classificação Tabular (XGBoost / Random Forest)'],
            ['Semiestruturado', 'Eventos clickstream JSON, catálogos Parquet', 'Amazon S3 (Data Lake), Amazon DynamoDB', 'Feature Engineering com AWS Glue / SageMaker Data Wrangler'],
            ['Não Estruturado', 'Contratos PDF, áudios WAV, imagens DICOM, vídeos', 'Amazon S3 + Índices em Bancos Vetoriais', 'Foundation Models (Bedrock), Embeddings, Rekognition, Textract'],
          ],
        },
        {
          tipo: 'texto',
          titulo: 'Rotulagem Inteligente em Escala: Amazon SageMaker Ground Truth',
          conteudo:
            'Quando precisamos de aprendizado supervisionado ou fine-tuning, obter milhares de exemplos rotulados de alta qualidade é caro e demorado. O Amazon SageMaker Ground Truth gerencia fluxos de anotação (bounding boxes em imagens, segmentação semântica, classificação de texto e RLHF) oferecendo três opções de força de trabalho: pública global 24/7 via Amazon Mechanical Turk (apenas para dados não confidenciais), equipes internas privadas (dados sensíveis/PII) ou fornecedores terceirizados certificados do AWS Marketplace.',
        },
        {
          tipo: 'analogia',
          titulo: 'A Gráfica e o Mutirão (Ground Truth × Mechanical Turk) + 5 Formas de Estudar',
          conteudo:
            'O SageMaker Ground Truth é a gráfica que organiza o fluxo, controla a qualidade e automatiza parte do trabalho com aprendizado ativo; o Mechanical Turk é o mutirão de pessoas que executa tarefas simples sob demanda; e o Amazon A2I faz a revisão humana de previsões já em produção. Quanto aos 5 tipos de aprendizado, pense em estudar com gabarito (Supervisionado), sozinho (Não Supervisionado), errando e acertando (Reforço/RLHF), em grupo sem tirar os dados do local (Federado) ou reaproveitando o que já sabe — de violão para guitarra (Transferência).',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Rotulagem de Dados: Ground Truth, Mechanical Turk e Amazon A2I',
          descricaoDiagrama:
            'Slide oficial do Encontro 2 (pág. 7) detalhando o papel de cada serviço de rotulagem e revisão humana na AWS.',
          urlImagem: 'slides/m2/slide-7.jpg',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Os Cinco Tipos de Aprendizado na Certificação AIF-C01',
          descricaoDiagrama:
            'Slide oficial do Encontro 2 (pág. 8) sintetizando Supervisionado, Não Supervisionado, Reforço/RLHF, Federado e Transferência.',
          urlImagem: 'slides/m2/slide-8.jpg',
        },
        {
          tipo: 'destaque',
          titulo: 'Como o Automated Data Labeling Corta até 70% do Custo no Ground Truth',
          conteudo:
            'O recurso de Rotulagem Automática (Automated Data Labeling) do SageMaker Ground Truth utiliza Active Learning: humanos rotulam um primeiro lote pequeno; o Ground Truth treina internamente um modelo auxiliar que rotula sozinho os exemplos fáceis de alta confiança e envia para os revisores humanos APENAS os exemplos ambíguos de baixa confiança — reduzindo tempo e custo em até 70%!',
        },
        {
          tipo: 'texto',
          titulo: 'Transfer Learning vs. Federated Learning: Dados Escassos e Privacidade Regulatória',
          conteudo:
            'Duas estratégias avançadas caem com frequência na prova AWS: no Transfer Learning (Aprendizado por Transferência), aproveitamos os pesos de um modelo já pré-treinado em milhões de exemplos genéricos e ajustamos apenas as camadas finais com poucas centenas de amostras do nosso domínio específico. Já no Federated Learning (Aprendizado Federado), múltiplos participantes (como hospitais ou smartphones) treinam cópias locais do modelo em seus próprios servidores e enviam apenas gradientes/atualizações matemáticas agregadas a um coordenador central — mantendo dados brutos sensíveis (PHI/PII) 100% dentro da origem.',
        },
        {
          tipo: 'analogia',
          titulo: 'Aprender Espanhol Sabendo Português vs. Estudo Multicêntrico sem Trocar Prontuários',
          conteudo:
            'Transfer Learning é como aprender espanhol já dominando português: você reaproveita 90% da estrutura linguística em vez de começar do alfabeto. Federated Learning é como dez hospitais compartilharem apenas as conclusões estatísticas de um estudo clínico, sem que nenhum prontuário de paciente jamais saia do cofre de cada hospital.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 1: Escolha a Força de Trabalho Correta no SageMaker Ground Truth',
            instrucao:
              'Classifique cada projeto de anotação na opção de workforce mais adequada quanto a custo, escala e conformidade.',
            categorias: [
              { id: 'mturk', titulo: 'Amazon Mechanical Turk (Público)' },
              { id: 'privado', titulo: 'Private Workforce (Equipe Interna)' },
              { id: 'vendor', titulo: 'Vendor Workforce (Especialistas AWS Marketplace)' },
            ],
            itens: [
              {
                id: 'gt-1',
                texto: 'Rotular 100 mil fotos públicas de placas de trânsito urbanas sem qualquer dado pessoal ou segredo industrial',
                categoriaCorretaId: 'mturk',
              },
              {
                id: 'gt-2',
                texto: 'Anotar prontuários internos confidenciais protegidos por sigilo bancário/LGPD que não podem sair da organização',
                categoriaCorretaId: 'privado',
              },
              {
                id: 'gt-3',
                texto: 'Contratar empresa terceirizada certificada com radiologistas sob SLA contratual para segmentar tomografias complexas',
                categoriaCorretaId: 'vendor',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 2: Estratégias de Dados e Treinamento Eficiente',
            pares: [
              {
                id: 'dt-1',
                left: 'Ground Truth Automated Labeling',
                right: 'Usa Active Learning para enviar aos humanos apenas amostras difíceis de baixa confiança',
              },
              {
                id: 'dt-2',
                left: 'Transfer Learning',
                right: 'Reutiliza representações de um modelo pré-treinado para convergir rápido com poucos dados locais',
              },
              {
                id: 'dt-3',
                left: 'Federated Learning',
                right: 'Compartilha apenas atualizações de pesos/gradientes entre nós remotos sem centralizar dados brutos',
              },
              {
                id: 'dt-4',
                left: 'Amazon S3 Data Lake',
                right: 'Repositório altamente durável para armazenar petabytes de dados não estruturados e semiestruturados',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e2-l3-q1',
              prompt:
                'Uma startup de inspeção industrial possui 250 mil imagens não rotuladas de isoladores elétricos no Amazon S3 e orçamento limitado para anotação humana. Qual recurso da AWS permite rotular esse dataset reduzindo em até 70% o volume de imagens revisadas manualmente sem sacrificar a qualidade?',
              options: [
                {
                  id: 'a',
                  text: 'Amazon SageMaker Ground Truth com Automated Data Labeling (Active Learning) habilitado',
                },
                {
                  id: 'b',
                  text: 'Amazon Aurora PostgreSQL com extensão pgvector',
                },
                {
                  id: 'c',
                  text: 'Executar consultas SQL no Amazon Redshift sobre os arquivos PNG',
                },
                {
                  id: 'd',
                  text: 'Amazon Polly com síntese neural de fala',
                },
              ],
              correctOptionId: 'a',
              explanation:
                'O Automated Data Labeling do SageMaker Ground Truth aplica aprendizado ativo para treinar um modelo iterativo enquanto humanos rotulam uma fração inicial, automatizando os itens de alta confiança.',
            },
          },
        },
      ],
    },
    {
      id: 'e2-licao-4',
      titulo: 'Bancos de Dados Vetoriais na AWS e Índices ANN (HNSW)',
      objetivo:
        'Ao final desta lição, você saberá como índices Approximate Nearest Neighbor (HNSW) aceleram buscas em milhões de vetores e quando escolher entre OpenSearch Serverless, Aurora pgvector, MemoryDB e Neptune Analytics.',
      xpRecompensa: 150,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Por Que Bancos Vetoriais Usam Índices ANN (HNSW) em Vez de Busca Exata?',
          conteudo:
            'Comparar o vetor de uma pergunta contra 50 mil vetores por força bruta (Exact k-NN) leva poucos milissegundos. Porém, em bases corporativas com 50 milhões de chunks de 1.024 dimensões, calcular a distância exata contra cada linha causaria segundos de lentidão. Bancos vetoriais resolvem isso construindo índices Approximate Nearest Neighbor (ANN) — especialmente grafos multicamadas HNSW (Hierarchical Navigable Small World) ou partições IVFFlat — que navegam diretamente para a vizinhança semântica em poucos milissegundos com recall superior a 98%–99%.',
        },
        {
          tipo: 'analogia',
          titulo: 'GPS de Restaurantes: Nome Exato vs. Proximidade Semântica',
          conteudo:
            'Um banco relacional tradicional procura pelo nome exato do restaurante ("Trattoria Bella"). Um banco vetorial funciona como um GPS semântico: ele calcula quais registros estão mais próximos da sua intenção atual no mapa multidimensional.',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Bancos de Dados Vetoriais na AWS: pgvector, OpenSearch e Bedrock Knowledge Bases',
          descricaoDiagrama:
            'Slide oficial do Encontro 2 (pág. 6) comparando Aurora/RDS PostgreSQL + pgvector, OpenSearch Service e Amazon Bedrock Knowledge Bases.',
          urlImagem: 'slides/m2/slide-6.jpg',
        },
        {
          tipo: 'diagrama_passo_a_passo',
          titulo: 'Fluxo Completo de RAG com Banco Vetorial no Amazon Bedrock Knowledge Bases',
          cenas: [
            {
              id: 'rag-c1',
              titulo: 'Cena 1: Pipeline Offline de Ingestão e Indexação HNSW',
              descricao:
                'Documentos brutos no Amazon S3 são divididos em chunks, convertidos em vetores pelo Titan Text Embeddings V2 e gravados com metadados em um índice HNSW.',
              nos: [
                {
                  id: 's3',
                  label: 'Amazon S3',
                  subtitulo: 'PDFs, DOCX, HTML, Markdown',
                  position: { x: 10, y: 100 },
                  variante: 'laranja',
                  destaque: true,
                },
                {
                  id: 'chunk-emb',
                  label: 'Chunking + Titan Embeddings',
                  subtitulo: 'Vetores de 1.024 dimensões',
                  position: { x: 270, y: 100 },
                  variante: 'azul',
                  destaque: true,
                },
                {
                  id: 'vdb',
                  label: 'Vector Store (Índice HNSW)',
                  subtitulo: 'OpenSearch Serverless / Aurora pgvector',
                  position: { x: 565, y: 100 },
                  variante: 'verde',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'r1', source: 's3', target: 'chunk-emb', label: 'Sync job', destaque: true },
                { id: 'r2', source: 'chunk-emb', target: 'vdb', label: 'vetor + metadados', destaque: true },
              ],
            },
            {
              id: 'rag-c2',
              titulo: 'Cena 2: Consulta Semântica + Filtro de Metadados em Tempo Real',
              descricao:
                'A pergunta do usuário vira um vetor de consulta e recupera os Top-K chunks mais próximos filtrados por permissão ou departamento.',
              nos: [
                {
                  id: 'user-q',
                  label: 'Pergunta do Usuário',
                  subtitulo: 'Convertida em vetor de consulta',
                  position: { x: 20, y: 100 },
                  variante: 'azul',
                  destaque: true,
                },
                {
                  id: 'vdb',
                  label: 'Busca ANN + Filtro Metadados',
                  subtitulo: 'Ex.: departamento = "RH" · Top-5',
                  position: { x: 300, y: 100 },
                  variante: 'laranja',
                  destaque: true,
                },
                {
                  id: 'topk',
                  label: 'Top-K Chunks Relevantes',
                  subtitulo: 'Trechos reais com citação de fonte',
                  position: { x: 590, y: 100 },
                  variante: 'verde',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'r3', source: 'user-q', target: 'vdb', label: 'cos θ', destaque: true },
                { id: 'r4', source: 'vdb', target: 'topk', label: 'evidências', destaque: true },
              ],
            },
            {
              id: 'rag-c3',
              titulo: 'Cena 3: Geração Fundamentada (RetrieveAndGenerate)',
              descricao:
                'O Bedrock injeta os Top-K trechos recuperados no prompt do LLM (Claude / Nova), gerando uma resposta fundamentada com citações rastreáveis ao arquivo S3 original.',
              nos: [
                {
                  id: 'aug-prompt',
                  label: 'Prompt Aumentado',
                  subtitulo: 'Pergunta + Top-K Chunks',
                  position: { x: 20, y: 100 },
                  variante: 'azul',
                  destaque: false,
                },
                {
                  id: 'llm',
                  label: 'LLM no Amazon Bedrock',
                  subtitulo: 'Claude Sonnet / Amazon Nova Pro',
                  position: { x: 300, y: 100 },
                  variante: 'laranja',
                  destaque: true,
                },
                {
                  id: 'resp',
                  label: 'Resposta + Citações S3',
                  subtitulo: 'Sem alucinação · auditável',
                  position: { x: 585, y: 100 },
                  variante: 'verde',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'r5', source: 'aug-prompt', target: 'llm', label: 'contexto', destaque: true },
                { id: 'r6', source: 'llm', target: 'resp', label: 'fundamentado', destaque: true },
              ],
            },
          ],
        },
        {
          tipo: 'texto',
          titulo: 'Como Escolher o Vector Store Ideal na AWS em Questões de Arquitetura',
          conteudo:
            'A AWS não impõe um único banco vetorial — cada serviço otimiza um trade-off distinto de latência, custo, governança relacional ou busca híbrida. Entender qual serviço selecionar conforme os requisitos do enunciado é decisivo na certificação AWS.',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Comparativo Oficial de Vector Stores na AWS para RAG e Busca Semântica',
          colunas: ['Serviço AWS', 'Diferencial Técnico Principal', 'Quando Escolher na Prova'],
          linhas: [
            ['Amazon OpenSearch Serverless (Vector Engine)', 'Serverless (escala em OCUs), combina busca lexical BM25 + vetorial HNSW (Hybrid Search)', 'Padrão turnkey do Bedrock Knowledge Bases para RAG corporativo em grande escala sem gerenciar clusters'],
            ['Amazon Aurora PostgreSQL (pgvector)', 'Extensão pgvector com índice HNSW dentro de um banco relacional transacional ACID', 'A equipe já opera PostgreSQL/SQL e precisa fazer JOIN transacional entre tabelas relacionais e vetores'],
            ['Amazon MemoryDB (Vector Search)', 'Armazenamento em memória compatível com Redis/Valkey com durabilidade Multi-AZ', 'Requisitos extremos de latência em microssegundos/sub-milissegundos e altíssimo throughput'],
            ['Amazon Neptune Analytics (GraphRAG)', 'Combina busca vetorial com travessia de grafos de conhecimento (entidades e relacionamentos)', 'Perguntas multi-hop que exigem conectar relações complexas entre múltiplos documentos (GraphRAG)'],
          ],
        },
        {
          tipo: 'destaque',
          titulo: 'Busca Híbrida (Hybrid Search) no Amazon OpenSearch Service',
          conteudo:
            'No Amazon Bedrock Knowledge Bases com OpenSearch Serverless, você pode ativar Hybrid Search: o motor executa simultaneamente a busca semântica por embeddings (capturando intenção e sinônimos) e a busca textual BM25 (capturando nomes próprios, números de contrato e códigos de produto exatos), fundindo os rankings para máxima precisão.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 1: Selecione o Banco Vetorial da AWS para Cada Arquitetura',
            pares: [
              {
                id: 'vs-1',
                left: 'Amazon OpenSearch Serverless',
                right: 'Vector store serverless nativo do Bedrock com suporte a Hybrid Search (BM25 + vetores)',
              },
              {
                id: 'vs-2',
                left: 'Amazon Aurora PostgreSQL + pgvector',
                right: 'Unificar consultas SQL relacionais ACID e similaridade vetorial no mesmo banco existente',
              },
              {
                id: 'vs-3',
                left: 'Amazon Neptune Analytics',
                right: 'Implementar GraphRAG combinando similaridade de embeddings com relações entre entidades em grafo',
              },
              {
                id: 'vs-4',
                left: 'Amazon MemoryDB',
                right: 'Busca vetorial in-memory com latência abaixo de milissegundo para cache semântico em tempo real',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 2: Exact k-NN vs. Índice ANN (HNSW)',
            instrucao:
              'Classifique as características técnicas entre busca exata por força bruta e busca aproximada indexada.',
            categorias: [
              { id: 'knn-exato', titulo: 'Exact k-NN (Força Bruta)' },
              { id: 'ann-hnsw', titulo: 'ANN com Grafo HNSW' },
            ],
            itens: [
              {
                id: 'kn-1',
                texto: 'Compara o vetor de consulta contra 100% dos vetores armazenados; inviável em dezenas de milhões de registros em tempo real',
                categoriaCorretaId: 'knn-exato',
              },
              {
                id: 'kn-2',
                texto: 'Navega por camadas hierárquicas de grafos entregando latência de poucos milissegundos em larga escala',
                categoriaCorretaId: 'ann-hnsw',
              },
              {
                id: 'kn-3',
                texto: 'Aceita um pequeno trade-off controlado de recall (~99%) em troca de ganhos massivos de velocidade e throughput',
                categoriaCorretaId: 'ann-hnsw',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e2-l4-q1',
              prompt:
                'Um portal de autoatendimento técnico usa Amazon Bedrock Knowledge Bases. Os usuários costumam misturar descrições conceituais ("o inversor desarma sob calor") com códigos alfanuméricos exatos de peças ("SKU-INV-8840B"). Apenas a busca vetorial pura às vezes troca o código final "8840B" por "8840A". Qual configuração resolve o problema com maior precisão?',
              options: [
                {
                  id: 'a',
                  text: 'Utilizar Amazon OpenSearch Serverless com Hybrid Search habilitado, combinando busca semântica vetorial e busca lexical por palavra-chave (BM25)',
                },
                {
                  id: 'b',
                  text: 'Desativar todos os embeddings e usar apenas expressões regulares no cliente front-end',
                },
                {
                  id: 'c',
                  text: 'Reduzir a dimensão dos vetores para 2 dimensões para eliminar códigos alfanuméricos',
                },
                {
                  id: 'd',
                  text: 'Aumentar a Temperature do modelo gerador para 1.0',
                },
              ],
              correctOptionId: 'a',
              explanation:
                'A Busca Híbrida (Hybrid Search) no Amazon OpenSearch Serverless une o melhor dos dois mundos: embeddings capturam o contexto semântico ("desarma sob calor") enquanto o algoritmo lexical BM25 pontua com exatidão o código "SKU-INV-8840B".',
            },
          },
        },
      ],
    },
    {
      id: 'e2-licao-5',
      titulo: 'A Bússola da Prova: Palavras-chave de Embeddings, Dados e Aprendizado',
      objetivo:
        'Ao final desta lição, você identificará de imediato os gatilhos de enunciado do Módulo 2 para escolher o serviço AWS ou a técnica de dados exata sem hesitar.',
      xpRecompensa: 160,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Mapeando Pistas do Enunciado para Serviços e Técnicas AWS',
          conteudo:
            'Nas questões sobre preparação de dados, embeddings e rotulagem, pequenas expressões como "já usa PostgreSQL", "não pode compartilhar dados" ou "gerar imagem a partir de texto" definem a resposta correta de forma inequívoca. Revise as três tabelas oficiais do Encontro 2 abaixo.',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Tabela 1 — Embeddings e Processamento de Texto',
          colunas: ['Se o enunciado diz...', 'Pense em...'],
          linhas: [
            ['"comparar", "buscar parecidos", "similaridade"', 'Embedding'],
            ['"texto e imagem juntos" + recomendar', 'Embedding multimodal'],
            ['"gerar imagem a partir de texto", "descrever foto"', 'Geração multimodal'],
            ['"unidade básica de entrada e saída"', 'Token'],
            ['"quantidade máxima de informação no prompt"', 'Janela de contexto'],
            ['"documento grande demais", "dividir em partes"', 'Chunking'],
            ['"contar palavras", "ignora a ordem"', 'Bag-of-words'],
          ],
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Tabela 2 — Tipos de Dados, Vetores e Rotulagem',
          colunas: ['Se o enunciado diz...', 'Pense em...'],
          linhas: [
            ['"planilha", "linhas e colunas", "SQL"', 'Dados estruturados'],
            ['"e-mails, PDFs, áudios, imagens"', 'Dados não estruturados'],
            ['"vizinhos mais próximos", "guardar embeddings"', 'Banco vetorial'],
            ['"já usa PostgreSQL" + vetores', 'Aurora PostgreSQL + pgvector'],
            ['"rotular", "serviço gerenciado", "aprendizado ativo"', 'SageMaker Ground Truth'],
            ['"força de trabalho humana sob demanda"', 'Amazon Mechanical Turk'],
            ['"revisão humana de previsões"', 'Amazon A2I (Augmented AI)'],
          ],
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Tabela 3 — Paradigmas de Aprendizado',
          colunas: ['Se o enunciado diz...', 'Pense em...'],
          linhas: [
            ['"dados rotulados", "prever"', 'Aprendizado Supervisionado'],
            ['"não rotulados", "agrupar", "segmentar"', 'Aprendizado Não Supervisionado'],
            ['"recompensa", "tentativa e erro"', 'Aprendizado por Reforço'],
            ['"feedback humano", "avaliações dos usuários"', 'RLHF'],
            ['"privacidade", "dados não saem do local"', 'Aprendizado Federado'],
            ['"reaproveitar modelo", "não começar do zero"', 'Aprendizado por Transferência'],
          ],
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 1: Conecte o Gatilho de Prova à Solução Correta',
            pares: [
              { id: 'e2kw-1', left: '"Já usa Aurora PostgreSQL e quer guardar vetores"', right: 'Extensão pgvector' },
              { id: 'e2kw-2', left: '"Dados privados não podem sair dos hospitais"', right: 'Aprendizado Federado' },
              { id: 'e2kw-3', left: '"Revisão humana de previsões com baixa confiança em produção"', right: 'Amazon A2I' },
              { id: 'e2kw-4', left: '"Criar ilustração de capa a partir da sinopse"', right: 'Geração Multimodal' },
            ],
          },
        },
      ],
    },
    {
      id: 'e2-licao-6',
      titulo: 'As 6 Pegadinhas que mais derrubam sobre Embeddings e Dados',
      objetivo:
        'Ao final desta lição, você reconhecerá as 6 confusões mais exploradas pela banca AWS nos tópicos de embeddings, tokens, rotulagem e aprendizado distribuído.',
      xpRecompensa: 140,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Neutralize os Distratores Mais Frequentes do Encontro 2',
          conteudo:
            'A prova AIF-C01 costuma trocar pares de conceitos próximos (como Embedding vs. Geração Multimodal ou Federado vs. Transferência). Leia cada alerta abaixo com atenção.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 1: Embedding multimodal compara; geração multimodal cria',
          conteudo:
            'Se o objetivo é buscar fotos parecidas a partir de texto (ou vice-versa), use Embedding Multimodal (ex.: Titan Multimodal Embeddings). Se o objetivo é criar uma nova imagem a partir de texto, use Geração Multimodal (ex.: Nova Canvas).',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 2: Token não é vetor, não é prompt e não são os pesos do modelo',
          conteudo:
            'Token é apenas a unidade básica de texto (palavra ou subpalavra) na entrada e saída do modelo — usada para medir custo e limite da janela de contexto.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 3: Temperatura controla criatividade, não o tamanho do prompt',
          conteudo:
            'Quando um documento não cabe no prompt, aumentar a temperatura não resolve nada! O problema é limite de Janela de Contexto, resolvido com Chunking + RAG.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 4: Épocas não reaproveitam modelo: apenas continuam treinando',
          conteudo:
            'Adaptar um modelo já treinado para um novo domínio com poucos dados é Aprendizado por Transferência (Transfer Learning), não simplesmente aumentar o número de épocas.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 5: Ground Truth organiza a rotulagem; Mechanical Turk executa',
          conteudo:
            'SageMaker Ground Truth é o serviço gerenciado completo (com aprendizado ativo e suporte a equipes privadas). Amazon Mechanical Turk é apenas a força de trabalho pública sob demanda — inadequada para dados confidenciais.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 6: Federado protege privacidade; Transferência reaproveita conhecimento',
          conteudo:
            'Não confunda os dois: Aprendizado Federado treina onde os dados residem sem movê-los; Aprendizado por Transferência reutiliza pesos de um modelo pronto em uma nova tarefa.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'flashcards',
            titulo: 'Exercício 1: Flashcards Anti-Pegadinha do Módulo 2',
            cards: [
              {
                tag: 'Pegadinha',
                frontTitle: 'Aumentar a Temperature permite enviar um PDF de 500 páginas no prompt?',
                backTitle: 'Não! Temperature só afeta aleatoriedade',
                backContent:
                  'Temperature ajusta a distribuição de probabilidade na escolha do próximo token. Documentos maiores que a janela de contexto exigem Chunking + busca vetorial (RAG).',
              },
              {
                tag: 'Serviços AWS',
                frontTitle: 'Quando escolher SageMaker Ground Truth em vez de Mechanical Turk puro?',
                backTitle: 'Quando precisa de workflow gerenciado, dados sensíveis ou rotulagem automática',
                backContent:
                  'O Ground Truth oferece aprendizado ativo (reduzindo custos de anotação) e permite usar equipes privadas internas para dados regulados (como exames médicos).',
              },
            ],
          },
        },
      ],
    },
  ],
  simulado: [
    {
      id: 'e2-s1',
      cenario:
        'Uma empresa jurídica está configurando um pipeline RAG no Amazon Bedrock usando o Amazon Titan Text Embeddings V2 para 40 milhões de parágrafos e deseja reduzir em cerca de 50% a 75% o consumo de memória RAM do índice vetorial com perda mínima de qualidade semântica.',
      pergunta: 'Qual recurso nativo do Amazon Titan Text Embeddings V2 permite atingir diretamente essa otimização?',
      alternativas: [
        'Reduzir a dimensionalidade configurável dos vetores de saída de 1.024 para 512 ou 256 dimensões',
        'Trocar o modelo de embedding a cada consulta sem reindexar os vetores antigos',
        'Converter todos os contratos PDF em tabelas CSV sem texto',
        'Substituir a Similaridade de Cosseno por ordenação alfabética SQL',
      ],
      correta: 0,
      explicacao:
        'O Amazon Titan Text Embeddings V2 suporta redução nativa de dimensionalidade (1.024, 512 ou 256 dimensões) e quantização binária, diminuindo drasticamente o custo de armazenamento vetorial mantendo altíssima precisão.',
    },
    {
      id: 'e2-s2',
      cenario:
        'Uma varejista de decoração deseja que clientes tirem uma foto da sala de estar no aplicativo e encontrem instantaneamente luminárias e tapetes do catálogo que combinem visualmente ou respondam a filtros descritivos em texto.',
      pergunta: 'Qual modelo no Amazon Bedrock projeta imagens e textos no mesmo espaço vetorial para viabilizar essa busca?',
      alternativas: [
        'Amazon Titan Multimodal Embeddings',
        'Amazon Transcribe Medical',
        'Algoritmo TF-IDF esparso puro',
        'Amazon Forecast',
      ],
      correta: 0,
      explicacao:
        'O Amazon Titan Multimodal Embeddings converte imagens e textos curtos em vetores dentro do mesmo espaço semântico compartilhado, permitindo busca imagem-para-imagem e texto-para-imagem.',
    },
    {
      id: 'e2-s3',
      cenario:
        'Um engenheiro atualizou o modelo de embedding de um sistema RAG em produção (trocando de um modelo de 1.536 dimensões para outro fornecedor de 1.024 dimensões), mas manteve os vetores antigos já gravados no banco vetorial sem reprocessar os documentos.',
      pergunta: 'Qual será o impacto imediato nas buscas de similaridade após essa mudança parcial?',
      alternativas: [
        'As consultas falharão por incompatibilidade dimensional ou retornarão resultados sem sentido, pois modelos diferentes usam espaços latentes distintos',
        'O banco vetorial converterá automaticamente o significado semântico entre modelos sem perda',
        'A latência cairá a zero porque os vetores antigos deixam de ser lidos',
        'O LLM passará a ignorar o banco vetorial e treinará seus próprios pesos em tempo real',
      ],
      correta: 0,
      explicacao:
        'Em arquiteturas vetoriais, indexação e consulta DEVEM usar exatamente o mesmo modelo e dimensão de embedding; trocar o modelo exige reindexar o corpus documental.',
    },
    {
      id: 'e2-s4',
      cenario:
        'Um sistema legado de triagem usa Bag-of-Words para transformar mensagens de clientes em vetores de contagem de palavras, classificando erroneamente frases como "Não estou feliz com o atraso" como positivas por conter a palavra "feliz".',
      pergunta: 'Qual limitação fundamental do Bag-of-Words explica essa falha?',
      alternativas: [
        'Ele ignora a ordem sequencial das palavras e as relações contextuais de negação entre termos vizinhos',
        'Ele exige aceleradores AWS Trainium para contar palavras em documentos curtos',
        'Ele só funciona em arquivos de áudio e imagem',
        'Ele trunca qualquer frase acima de 5 caracteres',
      ],
      correta: 0,
      explicacao:
        'O Bag-of-Words trata o documento como um saco desordenado de frequências isoladas, perdendo ordem sintática, negações ("não estou feliz") e contexto semântico.',
    },
    {
      id: 'e2-s5',
      cenario:
        'Ao configurar o Amazon Bedrock Knowledge Bases para ingerir manuais de engenharia de 400 páginas, o arquiteto precisa buscar trechos granulares com alta precisão vetorial, mas entregar ao LLM a seção completa ao redor do trecho encontrado.',
      pergunta: 'Qual estratégia nativa de divisão de documentos (chunking) do Bedrock Knowledge Bases atende exatamente a esse padrão?',
      alternativas: [
        'Hierarchical Chunking (chunks pai e filho)',
        'No Chunking (um único vetor por manual de 400 páginas)',
        'Chunking fixo de 15 tokens com 0% de overlap',
        'Exclusão de metadados e truncamento aleatório',
      ],
      correta: 0,
      explicacao:
        'O Hierarchical Chunking cria dois níveis: chunks filhos menores otimizados para matching semântico preciso na busca e chunks pais maiores entregues ao LLM para preservar o contexto integral.',
    },
    {
      id: 'e2-s6',
      cenario:
        'Em um pipeline RAG com Fixed-size Chunking de 400 tokens, os usuários relatam que regras condicionais posicionadas exatamente na transição entre o final de um bloco e o início do próximo são frequentemente respondidas pela metade.',
      pergunta: 'Qual ajuste de configuração corrige essa perda de informação nas fronteiras dos chunks?',
      alternativas: [
        'Configurar uma porcentagem de sobreposição (chunk overlap, ex.: 15% a 20%) entre chunks consecutivos',
        'Remover todos os sinais de pontuação antes da tokenização',
        'Trocar a busca semântica por geração aleatória de imagens',
        'Diminuir o Max Tokens de saída do LLM para 10 tokens',
      ],
      correta: 0,
      explicacao:
        'O Chunk Overlap repete uma faixa controlada de tokens entre o fim de um chunk e o começo do seguinte, preservando a continuidade semântica de ideias que cruzam a borda do corte.',
    },
    {
      id: 'e2-s7',
      cenario:
        'Uma fintech já armazena dados cadastrais e limites transacionais de clientes no Amazon Aurora PostgreSQL e deseja adicionar busca semântica por embeddings fazendo JOIN direto em SQL com permissões por cliente na mesma transação ACID.',
      pergunta: 'Qual abordagem na AWS oferece a integração mais simples e consistente sem introduzir um segundo banco externo?',
      alternativas: [
        'Habilitar a extensão pgvector com índice HNSW no próprio Amazon Aurora PostgreSQL',
        'Migrar todas as tabelas financeiras relacionais para o Amazon Mechanical Turk',
        'Armazenar os embeddings em fitas de arquivo morto no S3 Glacier Deep Archive',
        'Executar varredura manual em arquivos TXT locais a cada requisição',
      ],
      correta: 0,
      explicacao:
        'O Amazon Aurora PostgreSQL suporta nativamente a extensão pgvector (incluindo índices HNSW), permitindo combinar filtros relacionais SQL, transações ACID e similaridade vetorial na mesma engine.',
    },
    {
      id: 'e2-s8',
      cenario:
        'Uma empresa precisa rotular 500 mil imagens de peças automotivas para treinar um detector de defeitos no SageMaker, mas quer minimizar o custo com anotadores humanos fazendo com que apenas imagens difíceis ou incertas passem por revisão manual.',
      pergunta: 'Qual funcionalidade da AWS automatiza esse fluxo com Active Learning?',
      alternativas: [
        'Amazon SageMaker Ground Truth com Automated Data Labeling',
        'Amazon OpenSearch Serverless Hybrid Search',
        'AWS CloudTrail Insights',
        'Amazon Titan Text Lite On-Demand',
      ],
      correta: 0,
      explicacao:
        'O Automated Data Labeling do SageMaker Ground Truth usa Active Learning para rotular automaticamente exemplos de alta confiança e direcionar aos humanos apenas casos de baixa confiança, economizando até 70%.',
    },
    {
      id: 'e2-s9',
      cenario:
        'Um consórcio internacional de bancos deseja aprimorar um modelo conjunto de detecção de lavagem de dinheiro, mas leis rigorosas de soberania de dados proíbem que transações brutas de clientes cruzem fronteiras ou saiam da conta local de cada banco.',
      pergunta: 'Qual técnica de Machine Learning permite treinar o modelo colaborativo compartilhando apenas gradientes/atualizações matemáticas?',
      alternativas: [
        'Aprendizado Federado (Federated Learning)',
        'Rotulagem pública via Amazon Mechanical Turk',
        'Bag-of-Words centralizado em bucket público',
        'Exact k-NN sem criptografia',
      ],
      correta: 0,
      explicacao:
        'No Aprendizado Federado, cada instituição treina localmente sobre seus dados privados e transmite apenas atualizações agregadas de parâmetros, preservando privacidade e conformidade regulatória.',
    },
    {
      id: 'e2-s10',
      cenario:
        'Uma base de conhecimento no Amazon Bedrock combina manuais conceituais com milhares de códigos exatos de erro de hardware (como "E-7741-X"). A equipe quer que o vector store escale automaticamente sem gerenciar servidores e combine busca semântica com correspondência exata de termos.',
      pergunta: 'Qual opção de armazenamento e modo de consulta atendem a esses dois requisitos?',
      alternativas: [
        'Amazon OpenSearch Serverless com Hybrid Search (busca vetorial HNSW + busca lexical BM25)',
        'Tabelas CSV estáticas sem índice consultadas linha a linha',
        'Apenas distância euclidiana sobre arquivos de áudio bruto',
        'Amazon SageMaker Spot Training sem banco de dados',
      ],
      correta: 0,
      explicacao:
        'O Amazon OpenSearch Serverless oferece coleção Vector Search totalmente gerenciada e suporta Hybrid Search no Bedrock Knowledge Bases, unindo similaridade semântica ANN (HNSW) e precisão lexical (BM25).',
    },
    {
      id: 'e2-s11',
      cenario:
        'Uma loja on-line quer que o cliente digite "tênis vermelho de corrida" e veja as fotos dos produtos mais parecidos do catálogo.',
      pergunta: 'Qual tipo de modelo atende melhor a esse caso de uso?',
      alternativas: [
        'Embedding de texto',
        'Geração multimodal',
        'Embedding multimodal',
        'Geração de imagens',
      ],
      correta: 2,
      explicacao:
        'Por quê: texto precisa ser comparado diretamente com fotos no mesmo espaço vetorial. Palavra-chave: "digite" + "fotos parecidas".',
    },
    {
      id: 'e2-s12',
      cenario:
        'Um chatbot de RH precisa responder perguntas com base em uma política corporativa de 500 páginas que não cabe na janela de contexto do modelo.',
      pergunta: 'O que resolve esse problema de forma eficiente?',
      alternativas: [
        'Dividir em trechos (chunking) e buscar só os relevantes',
        'Aumentar a temperatura do modelo',
        'Converter o manual inteiro em bag-of-words',
        'Aumentar o número de épocas de treinamento',
      ],
      correta: 0,
      explicacao:
        'Por quê: dividir o documento em chunks e recuperar apenas os trechos relevantes evita estourar a janela de contexto. Palavra-chave: "não cabe na janela".',
    },
    {
      id: 'e2-s13',
      cenario:
        'Uma editora quer criar automaticamente uma ilustração inédita de capa para cada livro a partir da sinopse escrita pelo autor.',
      pergunta: 'Qual tipo de modelo deve ser utilizado?',
      alternativas: [
        'Embedding de texto',
        'Embedding de imagem',
        'Embedding multimodal',
        'Geração multimodal',
      ],
      correta: 3,
      explicacao:
        'Por quê: o objetivo é criar uma nova imagem a partir de texto, não buscar imagens existentes. Palavra-chave: "criar ilustração".',
    },
    {
      id: 'e2-s14',
      cenario:
        'Uma empresa já usa Amazon Aurora PostgreSQL em produção e quer armazenar embeddings e buscar por similaridade sem adotar outro banco de dados.',
      pergunta: 'Qual solução atende diretamente a esse requisito?',
      alternativas: [
        'Amazon Redshift',
        'Aurora PostgreSQL com pgvector',
        'Amazon S3 Glacier',
        'DynamoDB com índice secundário',
      ],
      correta: 1,
      explicacao:
        'Por quê: pgvector é a extensão que adiciona armazenamento e busca vetorial diretamente ao PostgreSQL. Palavra-chave: "já usa Aurora PostgreSQL".',
    },
    {
      id: 'e2-s15',
      cenario:
        'Uma startup possui 200 mil raios-X sem rótulo e precisa de um serviço gerenciado com rotulagem automática para reduzir o custo de anotação.',
      pergunta: 'Qual serviço da AWS deve ser escolhido?',
      alternativas: [
        'Mechanical Turk, sem outro serviço',
        'Amazon SageMaker Ground Truth',
        'Amazon A2I',
        'Amazon Rekognition',
      ],
      correta: 1,
      explicacao:
        'Por quê: o SageMaker Ground Truth oferece rotulagem gerenciada com aprendizado ativo (rotulagem automática). Palavra-chave: "gerenciado", "automática".',
    },
    {
      id: 'e2-s16',
      cenario:
        'Uma rede de lojas tem cinco anos de histórico de vendas e quer prever o valor total de vendas do próximo mês.',
      pergunta: 'Qual abordagem de Machine Learning corresponde a esse problema?',
      alternativas: [
        'Não supervisionado, agrupamento',
        'Aprendizado por reforço',
        'Aprendizado federado',
        'Supervisionado, regressão',
      ],
      correta: 3,
      explicacao:
        'Por quê: há histórico com resposta conhecida e a saída desejada é um valor numérico contínuo. Palavra-chave: "prever o valor".',
    },
    {
      id: 'e2-s17',
      cenario:
        'Cinco bancos desejam treinar juntos um modelo de detecção de fraudes, mas nenhum deles pode compartilhar dados de clientes com os demais.',
      pergunta: 'Qual abordagem de treinamento resolve essa restrição de privacidade?',
      alternativas: [
        'Aprendizado federado',
        'Aprendizado por transferência',
        'Aprendizado não supervisionado',
        'RLHF',
      ],
      correta: 0,
      explicacao:
        'Por quê: o aprendizado federado treina o modelo onde os dados já residem, sem transferir registros privados. Palavra-chave: "não pode compartilhar".',
    },
    {
      id: 'e2-s18',
      cenario:
        'Um analista quer identificar os termos que melhor caracterizam cada um de 1.000 contratos, dando menos peso às palavras comuns presentes em quase todos os documentos.',
      pergunta: 'Qual técnica de processamento de texto realiza exatamente esse cálculo?',
      alternativas: [
        'Bag-of-words simples',
        'Aumentar a janela de contexto',
        'TF-IDF',
        'Embedding multimodal',
      ],
      correta: 2,
      explicacao:
        'Por quê: TF-IDF atribui peso maior a termos distintivos e penaliza palavras frequentes em quase todos os documentos. Palavra-chave: "menos peso a palavras comuns".',
    },
    {
      id: 'e2-s19',
      cenario:
        'Uma equipe precisa de muitas pessoas, sob demanda, para classificar rapidamente 50 mil frases simples e não sensíveis.',
      pergunta: 'Qual serviço da AWS fornece essa força de trabalho humana sob demanda?',
      alternativas: [
        'Amazon Comprehend',
        'Amazon A2I',
        'Amazon Textract',
        'Amazon Mechanical Turk',
      ],
      correta: 3,
      explicacao:
        'Por quê: o Mechanical Turk conecta tarefas simples e não sensíveis a trabalhadores humanos sob demanda. Palavra-chave: "muitas pessoas, sob demanda".',
    },
    {
      id: 'e2-s20',
      cenario:
        'Usuários avaliam cada resposta de um chatbot com polegar para cima ou para baixo, e a empresa quer usar esse feedback para melhorar o alinhamento das respostas.',
      pergunta: 'Qual técnica utiliza essas avaliações humanas como sinal de recompensa?',
      alternativas: [
        'RLHF (Reinforcement Learning from Human Feedback)',
        'Aprendizado supervisionado com conjunto fixo',
        'Aprendizado não supervisionado',
        'Aprendizado por transferência',
      ],
      correta: 0,
      explicacao:
        'Por quê: no RLHF, a função de recompensa é treinada a partir de avaliações e preferências humanas. Palavra-chave: "polegar para cima ou baixo".',
    },
    {
      id: 'e2-s21',
      cenario:
        'Registros de configuração armazenados em JSON possuem campos nomeados, mas cada registro pode apresentar um conjunto diferente de chaves.',
      pergunta: 'Como esse tipo de dado é classificado?',
      alternativas: [
        'Estruturado',
        'Não estruturado',
        'Semiestruturado',
        'Série temporal',
      ],
      correta: 2,
      explicacao:
        'Por quê: dados semiestruturados (como JSON e XML) têm campos nomeados, porém sem esquema tabular rígido. Palavra-chave: "JSON", "campos diferentes".',
    },
    {
      id: 'e2-s22',
      cenario:
        'Um hospital já possui um modelo treinado para raio-X de tórax e quer adaptá-lo para tomografias usando poucos exemplos, sem treinar do zero.',
      pergunta: 'Qual abordagem de Machine Learning deve ser aplicada?',
      alternativas: [
        'Aprendizado federado',
        'Aprendizado por transferência',
        'Aprendizado não supervisionado',
        'Aumentar o número de épocas',
      ],
      correta: 1,
      explicacao:
        'Por quê: o aprendizado por transferência reaproveita representações de um modelo já treinado em uma tarefa relacionada. Palavra-chave: "adaptar", "sem treinar do zero".',
    },
  ],
};
