export type ConteudoTipo = 'conceito' | 'analogia' | 'exemplo_visual' | 'resumo' | 'imagem';

export interface ConteudoBloco {
  tipo: ConteudoTipo;
  texto: string;
  urlImagem?: string;
}

export interface ModuleCheckpoint {
  pergunta: string;
  opcoes: string[];
  respostaCorreta: number;
  explicacao: string;
}

export interface ModuleItem {
  id: string;
  titulo: string;
  objetivo: string;
  conteudo: ConteudoBloco[];
  resumo: string[];
  checkpoint: ModuleCheckpoint;
}

export const MODULES: ModuleItem[] = [
  {
    id: 'modulo-1-fundamentos-ia',
    titulo: 'Módulo 1: Fundamentos de IA, ML, DL e IA Generativa',
    objetivo:
      'Compreender a hierarquia entre Inteligência Artificial, Machine Learning, Deep Learning e IA Generativa, além do funcionamento básico de redes neurais, LLMs, SLMs e embeddings.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'Inteligência Artificial (IA) é o campo amplo de sistemas inteligentes. Dentro dela está o Machine Learning (ML), onde algoritmos aprendem padrões direto dos dados sem regras fixas.',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o diagrama da hierarquia: IA → Machine Learning → Deep Learning → IA Generativa.',
      },
      {
        tipo: 'analogia',
        texto:
          'Pense no Treinamento como estudar meses para uma prova usando muitos livros (alto custo com GPUs). A Inferência é o dia da prova: usar o que já aprendeu para responder rápido.',
      },
      {
        tipo: 'conceito',
        texto:
          'O ML se divide em 3 tipos: Supervisionado (com rótulos), Não Supervisionado (descobre padrões sem rótulos) e Por Reforço (aprende por tentativa e erro com recompensas).',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'Rede Neural em 4 passos: 1) Recebe dados → 2) Faz previsão → 3) Compara com o valor real → 4) Ajusta pesos. CNN foca em imagens; RNN em sequências; Transformer em linguagem.',
      },
      {
        tipo: 'conceito',
        texto:
          'LLMs têm bilhões de parâmetros e preveem o próximo token, mas podem alucinar e têm data de corte. Já os SLMs são menores, mais baratos e rodam em borda com baixa latência e privacidade.',
      },
      {
        tipo: 'resumo',
        texto:
          'Transformers (2017) trouxeram atenção seletiva e paralelismo. Embeddings transformam palavras em vetores: "rei" e "rainha" ficam próximos, longe de "carro".',
      },
    ],
    resumo: [
      'Hierarquia: IA > Machine Learning > Deep Learning > IA Generativa.',
      'ML Supervisionado usa rótulos; Não supervisionado descobre padrões; Reforço usa recompensas.',
      'Treinamento exige alto poder computacional (GPUs) e ocorre antes da Inferência, que é o uso contínuo em produção.',
      'Transformers usam atenção seletiva e processamento paralelo; Embeddings medem proximidade semântica.',
      'SLMs são menores, mais baratos e ideais para borda, privacidade e baixa latência.',
    ],
    checkpoint: {
      pergunta:
        'Uma empresa lançou um sistema de visão computacional que analisa imagens de câmeras em tempo real após o modelo já ter sido treinado. Qual etapa está ocorrendo?',
      opcoes: [
        'Pré-treinamento contínuo',
        'Inferência',
        'Aprendizado por reforço',
        'Tokenização de entrada',
      ],
      respostaCorreta: 1,
      explicacao:
        'A inferência ocorre durante o uso do modelo já treinado em produção para gerar previsões em tempo real ou em lote.',
    },
  },
  {
    id: 'modulo-2-embeddings-dados',
    titulo: 'Módulo 2: Embeddings, Dados e Aprendizado de Máquina',
    objetivo:
      'Entender modelos de embeddings, processamento de texto, janela de contexto, armazenamento vetorial, serviços de rotulagem e modalidades avançadas de ML.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'Embeddings transformam texto ou imagem em vetores numéricos. Embeddings multimodais colocam texto e imagem no mesmo espaço vetorial para buscas cruzadas.',
      },
      {
        tipo: 'analogia',
        texto:
          'A Janela de Contexto funciona como a memória de curto prazo do modelo: ela limita a soma de tokens (entrada + saída) em um único prompt. Textos longos são cortados em chunks (base de RAG).',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o diagrama de chunking de PDFs e busca vetorial com Amazon Aurora PostgreSQL (pgvector).',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'Estruturados (tabelas SQL) vs. Não estruturados (áudio, vídeo, texto em data lakes). Com Aurora PostgreSQL + pgvector, você guarda vetores e faz consultas SQL no mesmo banco.',
      },
      {
        tipo: 'conceito',
        texto:
          'Para rotular dados: SageMaker Ground Truth une humanos e automação; Mechanical Turk oferece força de trabalho humana sob demanda paga por tarefa.',
      },
      {
        tipo: 'resumo',
        texto:
          'Aprendizado por transferência reaproveita modelos prontos sem começar do zero. Aprendizado federado treina de forma distribuída sem mover os dados locais.',
      },
    ],
    resumo: [
      'Embedding multimodal compara texto e imagem no mesmo espaço vetorial.',
      'Tokens são as unidades básicas de entrada e saída dos modelos de linguagem.',
      'Janela de contexto define o limite de tokens por interação; chunks permitem lidar com textos longos.',
      'Aurora PostgreSQL com pgvector une consultas SQL e busca vetorial.',
      'Aprendizado por transferência reaproveita modelos prontos; aprendizado federado preserva privacidade sem centralizar dados.',
    ],
    checkpoint: {
      pergunta:
        'Qual recurso do Amazon Bedrock define a quantidade máxima de texto que um usuário pode enviar e receber em um único prompt?',
      opcoes: [
        'Taxa de aprendizado',
        'Janela de contexto',
        'Camada oculta',
        'Matriz de confusão',
      ],
      respostaCorreta: 1,
      explicacao:
        'A janela de contexto atua como a memória de curto prazo do modelo e limita o total de tokens entre entrada e saída em um único prompt.',
    },
  },
  {
    id: 'modulo-3-tecnicas-ml',
    titulo: 'Módulo 3: Técnicas de Machine Learning',
    objetivo:
      'Diferenciar problemas de regressão, classificação e clustering, conhecendo seus principais algoritmos e comportamentos.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'As 3 famílias clássicas respondem perguntas simples: Regressão ("Quanto?"), Classificação ("Qual categoria?") e Clustering ("Quem se parece com quem?").',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o comparativo visual entre reta de Regressão Linear, Árvore de Decisão e grupos do K-means.',
      },
      {
        tipo: 'analogia',
        texto:
          'No classificador binário, o limiar de decisão é como o detector de fumaça: limiar baixo dispara fácil (mais alarmes falsos); limiar alto é mais conservador.',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'K-NN olha os K vizinhos mais próximos (K pequeno sofre com ruído; K grande perde foco local). XGBoost empilha árvores onde cada nova árvore corrige os erros da anterior.',
      },
      {
        tipo: 'resumo',
        texto:
          'K-means agrupa dados sem rótulos em K centróides até estabilizar — sempre normalize a escala dos dados antes de escolher o valor de K.',
      },
    ],
    resumo: [
      'Regressão prevê valores numéricos contínuos ("Quanto?").',
      'Classificação prevê categorias ("Qual categoria?"); limiar baixo gera mais falsos positivos.',
      'XGBoost usa árvores sequenciais corrigindo erros anteriores e se destaca em dados tabulares.',
      'K-means agrupa dados não rotulados em K centróides até a estabilização.',
    ],
    checkpoint: {
      pergunta:
        'Uma rede varejista deseja prever a quantidade exata de vendas futuras de cada produto com base no histórico mensal. Qual técnica de ML é mais adequada?',
      opcoes: ['Clustering com K-means', 'Classificação binária', 'Regressão', 'Tokenização'],
      respostaCorreta: 2,
      explicacao:
        'Prever valores numéricos contínuos como demanda ou quantidade de vendas futuras é um problema clássico de regressão.',
    },
  },
  {
    id: 'modulo-4-inferencia-metricas',
    titulo: 'Módulo 4: Tipos de Inferência e Métricas de Performance',
    objetivo:
      'Escolher o modo de inferência ideal para cada carga de trabalho e interpretar corretamente métricas de classificação, regressão e negócio.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'Escolha a inferência pelo ritmo do seu app: Tempo Real (milissegundos), Lote/Batch (grandes volumes sem pressa), Assíncrona (arquivos grandes/demorados) ou Serverless (tráfego intermitente sem custo ocioso).',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o fluxograma de decisão dos 4 modos de inferência do Amazon SageMaker.',
      },
      {
        tipo: 'analogia',
        texto:
          'Precisão evita alarmes falsos (reduz Falsos Positivos). Recall evita deixar passar um caso grave (reduz Falsos Negativos). O F1 Score equilibra os dois.',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'Acurácia engana quando 99% dos casos são normais. Prefira F1 Score e AUC (0,5 = chute aleatório; 1,0 = excelente). Para regressão, MAE mede o erro na mesma unidade original.',
      },
      {
        tipo: 'resumo',
        texto:
          'Nunca olhe só métricas técnicas: combine Matriz de Confusão, F1 e AUC com métricas de negócio como ROI, custo e impacto operacional.',
      },
    ],
    resumo: [
      'Tempo real: milissegundos; Lote: grandes volumes sem urgência; Assíncrona: arquivos grandes e processamento longo; Serverless: tráfego intermitente sem custo ocioso.',
      'Precisão evita falsos positivos; Recall evita falsos negativos.',
      'F1 Score equilibra Precisão e Recall em datasets desbalanceados.',
      'AUC vai de 0,5 (aleatório) a 1,0 (excelente).',
    ],
    checkpoint: {
      pergunta:
        'Um hospital precisa processar diariamente históricos médicos de vários gigabytes para análise, sem necessidade de resposta imediata. Qual modo de inferência é mais indicado?',
      opcoes: [
        'Inferência em tempo real',
        'Transformação em lote (Batch)',
        'Inferência Serverless com cold start',
        'Fine-tuning contínuo',
      ],
      respostaCorreta: 1,
      explicacao:
        'Grandes volumes de dados sem exigência de baixa latência imediata são o cenário ideal para transformação em lote (Batch Transform), reduzindo custos.',
    },
  },
  {
    id: 'modulo-5-avaliacao-infraestrutura',
    titulo: 'Módulo 5: Avaliação de Modelos e Infraestrutura AWS',
    objetivo:
      'Interpretar métricas de regressão (MSE, RMSE, R²), usar gráficos de dependência parcial para explicabilidade e escolher instâncias EC2 Trainium e Inferentia.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'Na regressão, o MSE eleva o erro ao quadrado (muito sensível a outliers). O RMSE tira a raiz do MSE e devolve o erro na mesma unidade original — ideal para relatórios.',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'Escala do R²: 1 = ajuste perfeito | 0 = igual a chutar a média | menor que 0 = pior que a média. Sempre analise o R² junto com o RMSE.',
      },
      {
        tipo: 'conceito',
        texto:
          'Gráficos de Dependência Parcial (PDPs) aumentam a transparência mostrando o efeito médio de uma única variável nas previsões do modelo.',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o comparativo entre instâncias AWS EC2 Trainium (Trn) para treino e Inferentia (Inf) para produção.',
      },
      {
        tipo: 'resumo',
        texto:
          'Guarde pelo nome: EC2 Trainium (Trn) = Treinamento em larga escala com eficiência energética. EC2 Inferentia (Inf) = Inferência em produção com baixa latência.',
      },
    ],
    resumo: [
      'RMSE devolve o erro na unidade original e facilita a leitura em relatórios; MSE amplifica outliers.',
      'R² = 1 é perfeito, 0 iguala a média e < 0 é pior que a média.',
      'PDPs (Partial Dependence Plots) explicam o impacto médio de uma feature nas previsões.',
      'EC2 Trainium (Trn) = treinamento; EC2 Inferentia (Inf) = inferência.',
    ],
    checkpoint: {
      pergunta:
        'Uma empresa deseja treinar seu próprio LLM em larga escala na AWS buscando eficiência de custo e redução de impacto ambiental. Qual família de instâncias EC2 deve escolher?',
      opcoes: ['EC2 série Inf', 'EC2 série Trn', 'Amazon Polly', 'Amazon Kendra'],
      respostaCorreta: 1,
      explicacao:
        'As instâncias Amazon EC2 da família Trainium (série Trn) são projetadas especificamente para treinamento de modelos de grande escala com eficiência energética.',
    },
  },
  {
    id: 'modulo-6-prompt-alucinacao',
    titulo: 'Módulo 6: Engenharia de Prompt, Alucinação e Valor da IA',
    objetivo:
      'Identificar quando usar ou evitar IA, aplicar técnicas de engenharia de prompt e mitigar alucinações em modelos generativos.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'Use IA quando há grande volume de dados, escala e ROI claro. Evite IA se uma regra fixa resolve o problema, faltam dados de qualidade ou há risco crítico sem revisão humana.',
      },
      {
        tipo: 'analogia',
        texto:
          'Engenharia de Prompt é como passar um briefing claro a um estagiário: Zero-shot não dá exemplos; One-shot dá 1; Few-shot mostra poucos exemplos rotulados do padrão esperado.',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'Chain-of-Thought pede "pense passo a passo". Encadeamento quebra em etapas (Extrair → Resumir → Traduzir). ReAct repete ciclos de Pensar → Agir → Observar.',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o diagrama do ciclo ReAct (Pensar → Agir → Observar) e encadeamento de prompts.',
      },
      {
        tipo: 'resumo',
        texto:
          'Alucinação é uma resposta convincente, porém inventada. Mitigue fornecendo contexto confiável, prompts específicos, padrão ReAct e revisão humana.',
      },
    ],
    resumo: [
      'Evite IA se regras determinísticas resolvem o problema ou se faltam dados de qualidade.',
      'Few-shot fornece exemplos no prompt; Chain-of-Thought estimula raciocínio passo a passo.',
      'Encadeamento de prompts separa tarefas complexas em etapas menores.',
      'Alucinações são reduzidas com contexto confiável, instruções claras e revisão humana.',
    ],
    checkpoint: {
      pergunta:
        'Um time precisa classificar o tom de mensagens de clientes no Amazon Bedrock e decide incluir cinco exemplos de mensagens com seus respectivos rótulos dentro do próprio prompt. Qual técnica foi aplicada?',
      opcoes: ['Zero-shot', 'Few-shot', 'Aprendizado por reforço', 'Transformação em lote'],
      respostaCorreta: 1,
      explicacao:
        'Fornecer alguns exemplos rotulados diretamente no prompt para orientar o formato e a classificação da resposta caracteriza o prompting Few-shot.',
    },
  },
  {
    id: 'modulo-7-visao-seguranca',
    titulo: 'Módulo 7: Visão Computacional, NLP e Credenciais AWS',
    objetivo:
      'Conhecer os subcampos da IA, aplicações de GANs e visão computacional com Amazon Rekognition e boas práticas de distribuição de credenciais.',
    conteudo: [
      {
        tipo: 'analogia',
        texto:
          'Uma GAN coloca dois rivais em treino: o Gerador cria imagens falsas cada vez melhores, enquanto o Discriminador tenta flagrá-las — ótimo para gerar dados sintéticos realistas.',
      },
      {
        tipo: 'conceito',
        texto:
          'O Amazon Rekognition oferece visão computacional pronta via API (objetos, rostos, moderação, texto e vídeo). Para defeitos ou itens próprios do negócio, use Rekognition Custom Labels.',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o diagrama do fluxo do Rekognition Custom Labels (Coletar → Rotular → Treinar → Avaliar → Publicar).',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'Análise de Sentimento em NLP segue 4 passos: Pré-processamento → Classificação (positivo, negativo ou neutro) → Saída → Agregação.',
      },
      {
        tipo: 'resumo',
        texto:
          'Credenciais AWS seguras: menor privilégio, IAM Roles temporárias, MFA, rotação periódica e revogação rápida — nunca salve chaves fixas no código.',
      },
    ],
    resumo: [
      'GANs combinam Gerador e Discriminador em competição para gerar dados realistas.',
      'Amazon Rekognition entrega visão computacional pronta via API; Custom Labels treina rótulos próprios.',
      'Detecção de objetos localiza e identifica elementos em imagens sem classificação manual prévia.',
      'Credenciais AWS exigem menor privilégio, IAM Roles temporárias, MFA e zero chaves no código.',
    ],
    checkpoint: {
      pergunta:
        'Uma empresa usa imagens de drones para localizar e identificar automaticamente espécies de animais em áreas florestais, sem classificação manual prévia. Qual recurso de visão computacional atende melhor a esse caso?',
      opcoes: [
        'Detecção de objetos',
        'Análise de sentimento',
        'Regressão linear',
        'Amazon Translate',
      ],
      respostaCorreta: 0,
      explicacao:
        'A detecção de objetos identifica e localiza múltiplos itens específicos dentro de uma imagem ou vídeo automaticamente.',
    },
  },
  {
    id: 'modulo-8-linguagem-audio',
    titulo: 'Módulo 8: Serviços de IA da AWS para Linguagem e Áudio',
    objetivo:
      'Aplicar Amazon Comprehend, Comprehend Medical, AWS HealthScribe, Amazon Polly e Amazon Transcribe em fluxos de texto e voz.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'Amazon Comprehend lê textos e extrai sentimentos, entidades, frases-chave e tópicos recorrentes automaticamente, sem precisar treinar modelos do zero.',
      },
      {
        tipo: 'conceito',
        texto:
          'Na saúde, o Comprehend Medical extrai condições (ICD-10, SNOMED CT), medicamentos (RxNorm) e dados sensíveis (PHI). Já o AWS HealthScribe transcreve consultas em inglês e gera notas clínicas.',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o diagrama do pipeline de voz: Áudio → Amazon Transcribe → Amazon Comprehend → Amazon Polly.',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'Amazon Transcribe converte fala em texto (com falantes e timestamps). Amazon Polly faz o inverso: converte texto em fala realista (MP3, OGG, PCM) com motores Standard ou Neural.',
      },
      {
        tipo: 'resumo',
        texto:
          'Memorize a direção: Transcribe = Áudio → Texto | Comprehend = Entende o Texto | Polly = Texto → Voz.',
      },
    ],
    resumo: [
      'Amazon Comprehend extrai sentimentos, entidades, tópicos e frases-chave de textos.',
      'Comprehend Medical identifica termos médicos e PHI; AWS HealthScribe gera notas clínicas de consultas.',
      'Amazon Transcribe converte áudio em texto; Amazon Polly converte texto em voz (MP3, OGG, PCM).',
    ],
    checkpoint: {
      pergunta:
        'Uma equipe de atendimento recebe centenas de avaliações escritas por dia e quer descobrir automaticamente os temas recorrentes e o sentimento geral dos clientes. Qual serviço AWS deve usar?',
      opcoes: [
        'Amazon Polly',
        'Amazon Comprehend',
        'Amazon Rekognition',
        'Amazon EC2 Inferentia',
      ],
      respostaCorreta: 1,
      explicacao:
        'O Amazon Comprehend analisa grandes volumes de texto para identificar temas recorrentes, frases-chave, entidades e sentimentos.',
    },
  },
  {
    id: 'modulo-9-servicos-praticos',
    titulo: 'Módulo 9: Serviços de IA da AWS na Prática',
    objetivo:
      'Selecionar serviços gerenciados da AWS para documentos, tradução, recomendação, fraude, chatbots, busca vetorial e assistentes generativos.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'Amazon Textract lê PDFs e imagens extraindo tabelas, manuscritos e formulários chave-valor. Amazon Translate faz tradução neural (tempo real ou lote S3) com terminologia personalizada.',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'Amazon Personalize recomenda itens (User-Personalization, Similar-Items). Amazon Fraud Detector pontua risco de transações em tempo real combinando ML e regras de negócio.',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o mapa visual dos serviços práticos: Textract, Personalize, Fraud Detector, Lex, Amazon Q e OpenSearch.',
      },
      {
        tipo: 'conceito',
        texto:
          'Amazon Q Developer gera código, testes e rastreia licenças open source na IDE. Amazon Q em QuickSight responde perguntas sobre dashboards em linguagem natural.',
      },
      {
        tipo: 'resumo',
        texto:
          'Amazon Lex cria chatbots (intenções e slots). No Bedrock, Titan atende texto/embeddings/imagens e Nova é multimodal (Micro, Lite, Pro). OpenSearch combina busca vetorial e RAG.',
      },
    ],
    resumo: [
      'Textract extrai texto, tabelas e formulários (chave-valor) de documentos e imagens.',
      'Personalize cria recomendações; Fraud Detector detecta fraudes e anomalias em tempo real.',
      'Lex constrói bots; Q Developer apoia programação e verificação de licenças open source.',
      'OpenSearch Service suporta busca vetorial, semântica e por palavra-chave para RAG.',
    ],
    checkpoint: {
      pergunta:
        'Uma seguradora precisa extrair automaticamente campos chave-valor e tabelas de milhares de formulários enviados em PDF. Qual serviço AWS é o mais indicado?',
      opcoes: [
        'Amazon Translate',
        'Amazon Textract',
        'Amazon Polly',
        'Amazon Personalize',
      ],
      respostaCorreta: 1,
      explicacao:
        'O Amazon Textract é especializado em extrair texto, tabelas e pares chave-valor de formulários em PDF e imagens.',
    },
  },
  {
    id: 'modulo-10-kendra-mlops',
    titulo: 'Módulo 10: Amazon Kendra e MLOps',
    objetivo:
      'Aplicar busca corporativa inteligente com Amazon Kendra e gerenciar o ciclo de vida completo de MLOps com ferramentas do SageMaker.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'Amazon Kendra é a busca corporativa em linguagem natural com mais de 40 conectores prontos que respeita automaticamente as permissões de acesso de cada usuário.',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o diagrama do pipeline MLOps: Coleta → Preparação (60%–80%) → Treinamento → Avaliação → Implantação → Model Monitor.',
      },
      {
        tipo: 'analogia',
        texto:
          'Preparar dados é como cozinhar: lavar, cortar e temperar os ingredientes consome de 60% a 80% do tempo antes de colocar o prato no forno (treinamento).',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'Análise Exploratória (EDA) usa Pandas/Seaborn. SageMaker Data Wrangler traz +300 transformações visuais; Feature Store garante os mesmos atributos no treino e na inferência.',
      },
      {
        tipo: 'resumo',
        texto:
          'Depois do deploy, o SageMaker Model Monitor compara os dados reais contra uma linha de base (baseline) para alertar sobre data drift e queda de precisão.',
      },
    ],
    resumo: [
      'Amazon Kendra oferece busca corporativa em linguagem natural com mais de 40 conectores e controle de permissões.',
      'A preparação de dados consome entre 60% e 80% do tempo de um projeto de ML.',
      'SageMaker Data Wrangler acelera transformações; Feature Store garante consistência treino-inferência.',
      'SageMaker Model Monitor detecta data drift e queda de desempenho após a implantação.',
    ],
    checkpoint: {
      pergunta:
        'Após colocar um modelo em produção, a equipe percebe que a precisão caiu devido a mudanças no perfil dos dados recebidos ao longo dos meses. Qual serviço deve monitorar esse problema?',
      opcoes: [
        'Amazon SageMaker Ground Truth',
        'Amazon SageMaker Model Monitor',
        'Amazon Textract',
        'Amazon Mechanical Turk',
      ],
      respostaCorreta: 1,
      explicacao:
        'O Amazon SageMaker Model Monitor acompanha modelos em produção contra um baseline para detectar desvios nos dados (data drift) e degradação da qualidade.',
    },
  },
  {
    id: 'modulo-11-treinamento-ajuste',
    titulo: 'Módulo 11: Treinamento, Ajuste Fino e Hiperparâmetros',
    objetivo:
      'Dominar preparação de dados, aumento de dados, estratégias de adaptação de modelos e configuração de hiperparâmetros de treino e inferência.',
    conteudo: [
      {
        tipo: 'exemplo_visual',
        texto:
          'Data Augmentation equilibra dados: SMOTE (tabular), rotação/recorte (imagem), sinônimos/paráfrases (texto) e ruído/tom (áudio). Benchmarks públicos (ImageNet, GLUE, MMLU, COCO, LibriSpeech) avaliam modelos com menos esforço.',
      },
      {
        tipo: 'conceito',
        texto:
          'Para adaptar modelos: Pré-treino continuado usa textos não rotulados do domínio; LoRA e PEFT barateiam o fine-tuning; RLHF alinha respostas com feedback humano.',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o gráfico da curva de erro mostrando Underfitting (poucas épocas), ponto ótimo (Early Stopping) e Overfitting.',
      },
      {
        tipo: 'analogia',
        texto:
          'Temperatura na inferência funciona como um botão de criatividade: baixa = respostas uniformes e seguras; alta = respostas mais criativas e variadas. Top-k e Top-p limitam os tokens candidatos.',
      },
      {
        tipo: 'resumo',
        texto:
          'Poucas épocas geram underfitting; épocas demais geram overfitting — previna com early stopping, dropout, regularização e data augmentation.',
      },
    ],
    resumo: [
      'Data Augmentation corrige classes desbalanceadas (como SMOTE em dados tabulares).',
      'Datasets de benchmark (ImageNet, GLUE, MMLU, COCO, LibriSpeech) agilizam avaliação de desempenho e vieses.',
      'Pré-treino continuado usa dados não rotulados do domínio; LoRA e PEFT reduzem custo de fine-tuning.',
      'Diminuir a temperatura gera respostas mais consistentes e uniformes; early stopping evita overfitting.',
    ],
    checkpoint: {
      pergunta:
        'Uma loja virtual quer que as descrições geradas por um LLM fiquem mais uniformes, previsíveis e menos criativas. Qual ajuste de hiperparâmetro de inferência deve ser feito?',
      opcoes: [
        'Aumentar o número de épocas',
        'Diminuir a temperatura',
        'Aplicar SMOTE nos prompts',
        'Aumentar a janela de contexto',
      ],
      respostaCorreta: 1,
      explicacao:
        'Reduzir a temperatura concentra a escolha nos tokens mais prováveis, deixando as respostas mais determinísticas e uniformes.',
    },
  },
  {
    id: 'modulo-12-bedrock-consumo',
    titulo: 'Módulo 12: Amazon Bedrock, Consumo e Dívida Técnica',
    objetivo:
      'Avaliar dívida técnica em ML, utilizar os recursos do Amazon Bedrock e escolher entre modelos de cobrança sob demanda, lote e capacidade provisionada.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'A dívida técnica em ML (estratégica, acidental ou por evolução) acumula atalhos no código, nos dados e nos modelos, cobrando juros de manutenção depois.',
      },
      {
        tipo: 'conceito',
        texto:
          'O Amazon Bedrock reúne modelos como Claude, Llama, Titan e Nova em um só serviço gerenciado, com Guardrails, Agents, Knowledge Bases e Playground (que também consome tokens).',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria a tabela comparativa de cobrança do Amazon Bedrock: Sob Demanda vs. Lote (~50% menor) vs. Capacidade Provisionada.',
      },
      {
        tipo: 'analogia',
        texto:
          'Sob Demanda é pagar por corrida de táxi (por token). Capacidade Provisionada é alugar um carro mensalmente: você paga mesmo parado, mas tem disponibilidade e latência garantidas.',
      },
      {
        tipo: 'resumo',
        texto:
          'Inferência em lote (Batch) custa ~50% menos para tarefas sem urgência. Capacidade Provisionada é obrigatória para executar modelos customizados por fine-tuning.',
      },
    ],
    resumo: [
      'Dívida técnica em ML abrange código, dados e modelos (estratégica, acidental ou por evolução).',
      'Amazon Bedrock reúne múltiplos modelos, Agents, Knowledge Bases, Guardrails e Playground.',
      'Sob demanda cobra por tokens; Batch economiza ~50% em lotes sem urgência.',
      'Capacidade Provisionada exige compromisso, cobra mesmo ociosa, garante latência estável e é obrigatória para modelos customizados.',
    ],
    checkpoint: {
      pergunta:
        'Uma empresa realizou fine-tuning em um modelo no Amazon Bedrock e precisa executá-lo em produção com latência estável e previsível. Qual modalidade de consumo é exigida?',
      opcoes: [
        'Sob demanda (On-Demand)',
        'Capacidade Provisionada (Provisioned Throughput)',
        'Somente Playground',
        'Inferência Serverless gratuita',
      ],
      respostaCorreta: 1,
      explicacao:
        'Modelos customizados no Amazon Bedrock exigem Capacidade Provisionada, que também entrega latência estável mediante reserva de unidades de modelo.',
    },
  },
  {
    id: 'modulo-13-ia-responsavel',
    titulo: 'Módulo 13: IA Responsável, Viés e Explicabilidade',
    objetivo:
      'Reconhecer os pilares de IA Responsável, identificar tipos de viés e aplicar ferramentas como Amazon SageMaker Clarify, Model Cards e Amazon A2I.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'IA Responsável apoia-se em Imparcialidade, Inclusão, Robustez, Segurança, Veracidade, Explicabilidade e Transparência, sempre com design centrado no ser humano.',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'Tipos de viés: Amostragem (dados não representam todos), Medição (erro na coleta), Observador e Confirmação. Para baixa confiança, o Amazon A2I aciona revisão humana (HITL).',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o diagrama separando SageMaker Clarify (pré/pós-treino) e SageMaker Model Monitor (produção).',
      },
      {
        tipo: 'analogia',
        texto:
          'SageMaker Model Cards funcionam como a "bula" oficial do modelo: registram para que ele serve, suas métricas, riscos e limitações para governança.',
      },
      {
        tipo: 'resumo',
        texto:
          'SHAP e LIME explicam quais atributos pesaram na decisão. Na AWS, o SageMaker Clarify detecta viés e gera explicações no desenvolvimento.',
      },
    ],
    resumo: [
      'Vieses de amostragem, medição, observador e confirmação distorcem previsões.',
      'SHAP e LIME apoiam a explicabilidade; Amazon A2I implementa revisão humana (HITL).',
      'SageMaker Clarify detecta viés e explica modelos no desenvolvimento (pré e pós-treino).',
      'SageMaker Model Cards centralizam a documentação de governança, limitações e métricas.',
    ],
    checkpoint: {
      pergunta:
        'Um time precisa avaliar se um dataset possui desequilíbrio antes de treinar o modelo e entender quais variáveis mais pesam nas previsões após o treino. Qual ferramenta AWS deve utilizar?',
      opcoes: [
        'Amazon SageMaker Clarify',
        'Amazon Polly',
        'Amazon Lex',
        'Amazon Fraud Detector',
      ],
      respostaCorreta: 0,
      explicacao:
        'O Amazon SageMaker Clarify analisa vieses nos dados antes do treino e fornece explicabilidade das previsões após o treinamento.',
    },
  },
  {
    id: 'modulo-14-seguranca-governanca',
    titulo: 'Módulo 14: Segurança, Guardrails, Privacidade e Governança',
    objetivo:
      'Diferenciar Safety de Security, proteger modelos contra ataques de prompt, configurar logs e isolamento de rede e alinhar sistemas a frameworks de governança.',
    conteudo: [
      {
        tipo: 'conceito',
        texto:
          'Safety evita danos não intencionais (toxicidade, alucinação). Security defende contra ataques maliciosos (envenenamento de dados, roubo de modelo, inferência de membros) usando KMS e TLS.',
      },
      {
        tipo: 'analogia',
        texto:
          'Prompt Injection tenta "injetar" novas ordens no texto (direta ou escondida num documento); Jailbreak tenta burlar as regras éticas. Bedrock Guardrails age como um filtro de entrada/saída, mascarando PII e checando grounding.',
      },
      {
        tipo: 'imagem',
        texto: 'Aqui entraria o diagrama de arquitetura segura no Bedrock com VPC PrivateLink, KMS, Guardrails, CloudTrail e S3 Lifecycle.',
      },
      {
        tipo: 'exemplo_visual',
        texto:
          'Auditoria em dupla: AWS CloudTrail registra QUEM chamou a API. O Logging de invocação do Bedrock (desligado por padrão) grava O CONTEÚDO dos prompts e respostas no S3 ou CloudWatch.',
      },
      {
        tipo: 'resumo',
        texto:
          'Use IAM Roles com menor privilégio, PrivateLink para rede isolada, políticas de ciclo de vida no S3 e AWS Artifact para relatórios alinhados a NIST AI RMF, ISO/IEC 42001 e EU AI Act.',
      },
    ],
    resumo: [
      'Prompt injection manipula instruções (direta ou indiretamente); Jailbreak tenta burlar restrições.',
      'Bedrock Guardrails filtra entrada/saída, protege PII e valida grounding.',
      'Logging de invocação (desligado por padrão) salva prompts/respostas; CloudTrail audita chamadas de API.',
      'PrivateLink isola tráfego de rede; AWS Artifact fornece relatórios de conformidade.',
    ],
    checkpoint: {
      pergunta:
        'Uma empresa precisa auditar quem chamou a API do Amazon Bedrock e, separadamente, armazenar os textos completos de prompts e respostas no S3 para análise. Quais recursos devem ser configurados?',
      opcoes: [
        'Amazon Kendra e Amazon Translate',
        'AWS CloudTrail e Logging de invocação de modelo no Bedrock',
        'Amazon Rekognition e Amazon Polly',
        'SageMaker Ground Truth e Mechanical Turk',
      ],
      respostaCorreta: 1,
      explicacao:
        'O AWS CloudTrail registra quem realizou chamadas de API, enquanto o Logging de invocação de modelo (desligado por padrão) grava prompts e respostas no S3 ou CloudWatch.',
    },
  },
];
