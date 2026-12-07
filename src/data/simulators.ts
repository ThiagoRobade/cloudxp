import type { QuestionData } from '../components/MultipleChoiceQuestion/MultipleChoiceQuestion';

export interface SimulatorQuestion {
  id: string;
  cenario: string;
  pergunta: string;
  alternativas: [string, string, string, string];
  respostaCorreta: 0 | 1 | 2 | 3;
  explicacao: string;
}

export interface SimulatorSet {
  id: string;
  titulo: string;
  descricao: string;
  tempoLimiteMinutos: number;
  questoes: SimulatorQuestion[];
}

const OPTION_IDS = ['a', 'b', 'c', 'd'] as const;

export function toQuestionData(question: SimulatorQuestion): QuestionData {
  return {
    id: question.id,
    prompt: `${question.cenario}\n\n${question.pergunta}`,
    options: question.alternativas.map((text, index) => ({
      id: OPTION_IDS[index],
      text,
    })),
    correctOptionId: OPTION_IDS[question.respostaCorreta],
    explanation: question.explicacao,
  };
}

export function toSimulatorQuestions(questions: SimulatorQuestion[]): QuestionData[] {
  return questions.map(toQuestionData);
}

export const SIMULADO_1_QUESTOES: SimulatorQuestion[] = [
  {
    id: 's1-q1',
    cenario:
      'Uma empresa lançou um sistema de visão computacional que analisa transmissões de câmeras em tempo real após o modelo já ter sido treinado e implantado.',
    pergunta: 'Qual etapa do ciclo de Machine Learning está ocorrendo durante essa análise contínua?',
    alternativas: [
      'Pré-treinamento em lote',
      'Inferência',
      'Ajuste de hiperparâmetros',
      'Tokenização de entrada',
    ],
    respostaCorreta: 1,
    explicacao:
      'A inferência acontece durante o uso do modelo já treinado em produção para gerar previsões em tempo real ou em lote.',
  },
  {
    id: 's1-q2',
    cenario:
      'Um laboratório recebeu um grande conjunto de dados genéticos sem nenhum rótulo ou classificação prévia e deseja descobrir agrupamentos naturais nos registros.',
    pergunta: 'Qual abordagem de Machine Learning é a mais indicada?',
    alternativas: [
      
      'Aprendizagem supervisionada',
      'Aprendizagem não supervisionada',
      'Aprendizado por reforço',
      'Regressão linear simples',
    ],
    respostaCorreta: 1,
    explicacao:
      'O aprendizado não supervisionado identifica padrões e agrupamentos diretamente em dados não rotulados.',
  },
  {
    id: 's1-q3',
    cenario:
      'Um aplicativo educacional ajusta suas dicas automaticamente após receber feedback positivo ou negativo dos alunos ao final de cada interação.',
    pergunta: 'Qual paradigma de aprendizado de máquina representa esse comportamento?',
    alternativas: [
      
      'Aprendizado por reforço com recompensas',
      'Bag-of-words',
      'Clustering K-means',
      'Aprendizado federado',
    ],
    respostaCorreta: 0,
    explicacao:
      'No aprendizado por reforço, o sistema aprende por tentativa e erro recebendo recompensas e penalidades após suas ações.',
  },
  {
    id: 's1-q4',
    cenario:
      'Uma equipe precisa adaptar um modelo de visão computacional já existente para reconhecer peças industriais específicas, sem treinar uma rede neural do zero.',
    pergunta: 'Qual técnica permite reaproveitar o conhecimento do modelo pré-treinado?',
    alternativas: [
      
      'K-NN com K elevado',
      'Transformação em lote',
      'Tokenização subpalavra',
      'Aprendizado por transferência',
    ],
    respostaCorreta: 3,
    explicacao:
      'O aprendizado por transferência reaproveita representações aprendidas em um modelo pré-treinado para acelerar a adaptação a uma nova tarefa.',
  },
  {
    id: 's1-q5',
    cenario:
      'Ao testar prompts no Amazon Bedrock, um desenvolvedor percebe que há um limite máximo para o total de texto enviado e gerado em uma única chamada.',
    pergunta: 'Como é chamado esse limite de memória de curto prazo do modelo?',
    alternativas: [
      
      'Taxa de aprendizado',
      'Camada oculta',
      'Janela de contexto',
      'Limiar de decisão',
    ],
    respostaCorreta: 2,
    explicacao:
      'A janela de contexto define a quantidade máxima de tokens (entrada mais saída) que o modelo processa em uma única requisição.',
  },
  {
    id: 's1-q6',
    cenario:
      'Um marketplace deseja recomendar produtos comparando simultaneamente a descrição textual e a foto do item no mesmo espaço vetorial.',
    pergunta: 'Qual tipo de modelo deve ser utilizado para gerar essas representações?',
    alternativas: [
      
      'Modelo de regressão linear',
      'Modelo de embedding multimodal',
      'Filtro de Bag-of-words',
      'Árvore de decisão binária',
    ],
    respostaCorreta: 1,
    explicacao:
      'Um modelo de embedding multimodal mapeia texto e imagem para o mesmo espaço vetorial, permitindo comparação direta entre modalidades.',
  },
  {
    id: 's1-q7',
    cenario:
      'Durante uma aula introdutória sobre LLMs, um aluno pergunta o que são as unidades básicas nas quais o texto é quebrado antes de entrar e sair do modelo.',
    pergunta: 'Qual é a definição correta de tokens?',
    alternativas: [
      
      'Unidades básicas de entrada e saída, como palavras, subpalavras ou unidades linguísticas',
      'Camadas ocultas de uma rede neural convolucional',
      'Registros armazenados exclusivamente em tabelas SQL',
      'Métricas de erro quadrático usadas em regressão',
    ],
    respostaCorreta: 0,
    explicacao:
      'Tokens são as unidades básicas de entrada e saída de modelos de linguagem, correspondendo a palavras, subpalavras ou unidades linguísticas.',
  },
  {
    id: 's1-q8',
    cenario:
      'Uma startup de e-commerce quer gerar descrições criativas de produtos rapidamente sem investir no treinamento de um modelo próprio.',
    pergunta: 'Qual é a abordagem mais prática para atender a esse requisito?',
    alternativas: [
      
      'Treinar uma rede neural do zero em dados não rotulados',
      'Aplicar K-means para agrupar os títulos',
      'Configurar Amazon Fraud Detector em tempo real',
      'Usar um LLM pré-treinado via API com prompts estruturados',
    ],
    respostaCorreta: 3,
    explicacao:
      'Consumir um LLM pré-treinado via API com prompts estruturados entrega textos criativos rapidamente sem custo de treinamento customizado.',
  },
  {
    id: 's1-q9',
    cenario:
      'Uma rede varejista precisa prever a quantidade exata de unidades vendidas de cada item no próximo trimestre usando séries históricas.',
    pergunta: 'Qual família de algoritmos de Machine Learning resolve esse problema?',
    alternativas: [
      'Clustering',
      'Classificação binária',
      'Regressão',
      'Detecção de objetos',
    ],
    respostaCorreta: 2,
    explicacao:
      'Prever valores numéricos contínuos, como demanda ou volume futuro de vendas, é uma tarefa de regressão ("Quanto?").',
  },
  {
    id: 's1-q10',
    cenario:
      'Um hospital precisa processar diariamente vários gigabytes de históricos médicos armazenados, sem necessidade de resposta imediata para o usuário.',
    pergunta: 'Qual opção de inferência da AWS oferece menor custo por previsão para esse caso?',
    alternativas: [
      
      'Inferência em tempo real contínua',
      'Transformação em lote (Batch Transform)',
      'Endpoint Serverless síncrono',
      'Playground do Amazon Bedrock',
    ],
    respostaCorreta: 1,
    explicacao:
      'A transformação em lote processa grandes volumes de forma agendada sem exigir baixa latência imediata, reduzindo o custo por previsão.',
  },
  {
    id: 's1-q11',
    cenario:
      'Uma plataforma de mídia recebe arquivos de vídeo de até 1 GB que levam cerca de uma hora para serem processados em segundo plano.',
    pergunta: 'Qual modo de inferência do Amazon SageMaker é adequado para cargas com payloads grandes e longo tempo de processamento?',
    alternativas: [
      
      'Inferência assíncrona',
      'Inferência em tempo real de baixa latência',
      'Inferência Serverless síncrona',
      'Regressão logística em borda',
    ],
    respostaCorreta: 0,
    explicacao:
      'A inferência assíncrona processa requisições em segundo plano e suporta payloads grandes e tempos longos de execução.',
  },
  {
    id: 's1-q12',
    cenario:
      'Uma empresa de IA planeja treinar um LLM próprio em larga escala na AWS buscando reduzir custos e impacto ambiental.',
    pergunta: 'Qual família de instâncias Amazon EC2 foi projetada especificamente para esse treinamento?',
    alternativas: [
      
      'EC2 série Inf (Inferentia)',
      'Amazon Polly Neural',
      'Amazon Comprehend Medical',
      'EC2 série Trn (Trainium)',
    ],
    respostaCorreta: 3,
    explicacao:
      'As instâncias Amazon EC2 da série Trainium (Trn) são otimizadas para treinamento em larga escala com eficiência energética e menor custo.',
  },
  {
    id: 's1-q13',
    cenario:
      'Para um relatório de auditoria e transparência, os cientistas de dados precisam mostrar o efeito médio de cada variável nas previsões de um modelo tabular.',
    pergunta: 'Qual ferramenta visual de explicabilidade atende a essa necessidade?',
    alternativas: [
      
      'Bag-of-words',
      'Matrizes de tokenização',
      'Gráficos de Dependência Parcial (PDPs)',
      'Endpoints VPC PrivateLink',
    ],
    respostaCorreta: 2,
    explicacao:
      'Os Gráficos de Dependência Parcial (PDPs) demonstram o impacto médio de uma variável sobre as previsões do modelo.',
  },
  {
    id: 's1-q14',
    cenario:
      'Um assistente baseado em LLM gerou recomendações de tratamentos que pareciam bem escritas e convincentes, mas não tinham embasamento médico real.',
    pergunta: 'Como esse fenômeno é classificado na IA Generativa?',
    alternativas: [
      'Overfitting',
      'Alucinação',
      'Data drift',
      'Cold start',
    ],
    respostaCorreta: 1,
    explicacao:
      'Alucinação é quando o modelo gera respostas plausíveis na forma, porém factualmente incorretas ou inventadas.',
  },
  {
    id: 's1-q15',
    cenario:
      'Para classificar o tom de mensagens no Amazon Bedrock, um engenheiro inclui cinco exemplos de mensagens já rotuladas dentro do prompt enviado ao modelo.',
    pergunta: 'Qual técnica de engenharia de prompt foi utilizada?',
    alternativas: [
      'Few-shot',
      'Zero-shot',
      'RLHF',
      'Pré-treino continuado',
    ],
    respostaCorreta: 0,
    explicacao:
      'Fornecer alguns exemplos rotulados diretamente no prompt caracteriza a técnica Few-shot.',
  },
  {
    id: 's1-q16',
    cenario:
      'Uma equipe ambiental usa imagens capturadas por drones para localizar e identificar automaticamente espécies de animais sem classificação manual prévia.',
    pergunta: 'Qual tarefa de visão computacional resolve esse problema?',
    alternativas: [
      
      'Análise de sentimento',
      'Tradução neural',
      'Regressão com RMSE',
      'Detecção de objetos',
    ],
    respostaCorreta: 3,
    explicacao:
      'A detecção de objetos localiza e identifica elementos específicos dentro de imagens automaticamente.',
  },
  {
    id: 's1-q17',
    cenario:
      'Uma equipe de atendimento ao cliente recebe centenas de avaliações escritas diariamente e deseja extrair automaticamente os temas recorrentes e sentimentos.',
    pergunta: 'Qual serviço gerenciado da AWS deve ser utilizado?',
    alternativas: [
      
      'Amazon Polly',
      'Amazon Textract',
      'Amazon Comprehend',
      'Amazon Fraud Detector',
    ],
    respostaCorreta: 2,
    explicacao:
      'O Amazon Comprehend realiza análise de texto para identificar temas recorrentes, frases-chave, entidades e sentimentos.',
  },
  {
    id: 's1-q18',
    cenario:
      'Um banco precisa extrair automaticamente pares chave-valor e tabelas de milhares de formulários enviados em PDF pelos clientes.',
    pergunta: 'Qual serviço AWS é especializado nessa tarefa?',
    alternativas: [
      
      'Amazon Transcribe',
      'Amazon Textract',
      'Amazon Translate',
      'Amazon Personalize',
    ],
    respostaCorreta: 1,
    explicacao:
      'O Amazon Textract extrai texto, tabelas e formulários chave-valor a partir de PDFs e imagens.',
  },
  {
    id: 's1-q19',
    cenario:
      'Meses após o lançamento de um modelo em produção, a equipe nota queda na precisão porque o perfil dos dados recebidos mudou em relação ao treino.',
    pergunta: 'Qual serviço AWS detecta esse desvio de dados (data drift) contra uma linha de base?',
    alternativas: [
      
      'Amazon SageMaker Model Monitor',
      'Amazon SageMaker Ground Truth',
      'Amazon Mechanical Turk',
      'Amazon Lex',
    ],
    respostaCorreta: 0,
    explicacao:
      'O Amazon SageMaker Model Monitor monitora modelos em produção comparando os dados recebidos ao baseline para detectar drift e degradação.',
  },
  {
    id: 's1-q20',
    cenario:
      'Uma equipe de e-commerce quer que as descrições geradas por um LLM no Bedrock sejam mais uniformes e previsíveis, reduzindo variações criativas.',
    pergunta: 'Qual ajuste de hiperparâmetro de inferência atende a esse objetivo?',
    alternativas: [
      
      'Aumentar o número de épocas de treino',
      'Aplicar SMOTE nos dados tabulares',
      'Aumentar o valor de Top-k ao máximo',
      'Diminuir a temperatura',
    ],
    respostaCorreta: 3,
    explicacao:
      'Diminuir a temperatura torna a escolha dos próximos tokens mais determinística, gerando respostas mais uniformes.',
  },
];

export const SIMULADO_2_QUESTOES: SimulatorQuestion[] = [
  {
    id: 's2-q1',
    cenario:
      'Um arquiteto de soluções precisa explicar à diretoria a diferença entre modelos de linguagem grandes (LLMs) e modelos pequenos (SLMs) para rodar em dispositivos locais de borda.',
    pergunta: 'Por que os SLMs são mais indicados para esse cenário de borda e privacidade?',
    alternativas: [
      
      'Possuem trilhões de parâmetros e exigem clusters de GPUs na nuvem',
      'Pesquisam na internet em tempo real sem depender de dados locais',
      'Têm milhões a poucos bilhões de parâmetros, são rápidos, baratos e rodam em hardware limitado',
      'Eliminam completamente a necessidade de tokenização na entrada',
    ],
    respostaCorreta: 2,
    explicacao:
      'SLMs possuem de milhões a poucos bilhões de parâmetros, oferecendo baixa latência, menor custo, maior privacidade e execução em hardware limitado ou local.',
  },
  {
    id: 's2-q2',
    cenario:
      'Uma equipe está comparando arquiteturas de redes neurais para processar sequências longas de linguagem natural com paralelismo eficiente.',
    pergunta: 'Qual característica principal diferencia os Transformers (2017) das redes RNN tradicionais?',
    alternativas: [
      
      'Uso exclusivo de regressão linear em camada única',
      'Atenção seletiva que pondera tokens anteriores com processamento em paralelo',
      'Ignorar a ordem das palavras usando Bag-of-words',
      'Ausência total de embeddings numéricos',
    ],
    respostaCorreta: 1,
    explicacao:
      'Transformers utilizam mecanismo de atenção seletiva para ponderar tokens anteriores e processam sequências em paralelo usando embeddings.',
  },
  {
    id: 's2-q3',
    cenario:
      'Um sistema de busca semântica representa palavras como vetores numéricos e verifica que "rei", "rainha" e "trono" ficam próximos entre si e distantes de "carro".',
    pergunta: 'Qual conceito fundamenta essa organização espacial dos significados?',
    alternativas: [
      'Embeddings',
      'Overfitting',
      'Matriz de confusão',
      'Cold start',
    ],
    respostaCorreta: 0,
    explicacao:
      'Embeddings transformam conceitos em vetores numéricos em que significados semelhantes ficam próximos no espaço vetorial.',
  },
  {
    id: 's2-q4',
    cenario:
      'Uma empresa já utiliza um banco relacional na AWS e precisa armazenar vetores de embeddings para busca semântica junto com suas tabelas SQL existentes.',
    pergunta: 'Qual solução da AWS atende diretamente a essa necessidade?',
    alternativas: [
      
      'Amazon Polly com motor Neural',
      'Amazon Transcribe com timestamps',
      'Amazon Mechanical Turk',
      'Amazon Aurora PostgreSQL com extensão pgvector',
    ],
    respostaCorreta: 3,
    explicacao:
      'O Amazon Aurora PostgreSQL com a extensão pgvector permite armazenar e consultar vetores junto a dados relacionais SQL.',
  },
  {
    id: 's2-q5',
    cenario:
      'Um projeto de visão computacional precisa rotular milhares de imagens combinando força de trabalho humana sob demanda paga por tarefa individual.',
    pergunta: 'Qual serviço da AWS oferece uma força de trabalho humana sob demanda baseada em tarefas de inteligência humana?',
    alternativas: [
      
      'Amazon Kendra',
      'Amazon Fraud Detector',
      'Amazon Mechanical Turk',
      'Amazon EC2 Trainium',
    ],
    respostaCorreta: 2,
    explicacao:
      'O Amazon Mechanical Turk disponibiliza força de trabalho humana sob demanda para tarefas individuais (human intelligence tasks) pagas por tarefa.',
  },
  {
    id: 's2-q6',
    cenario:
      'Vários hospitais querem treinar um modelo colaborativo sem transferir os dados sensíveis dos pacientes para fora de seus servidores locais.',
    pergunta: 'Qual abordagem de Machine Learning preserva a privacidade ao treinar de forma distribuída sem mover os dados?',
    alternativas: [
      
      'Transformação em lote',
      'Aprendizado federado',
      'Clustering K-means centralizado',
      'Pré-treino do zero em data lake público',
    ],
    respostaCorreta: 1,
    explicacao:
      'O aprendizado federado realiza treinamento distribuído sem centralizar ou mover os dados locais, preservando a privacidade.',
  },
  {
    id: 's2-q7',
    cenario:
      'Um analista precisa consultar guias internos longos em PDF que excedem a janela de contexto de um LLM, preparando os textos para busca e recuperação (RAG).',
    pergunta: 'Qual técnica de preparação de texto divide documentos grandes em recortes menores para caber na janela de contexto?',
    alternativas: [
      
      'Divisão em intervalos (chunks)',
      'Aumento de temperatura',
      'Aplicação de Early Stopping',
      'Uso de Amazon Polly PCM',
    ],
    respostaCorreta: 0,
    explicacao:
      'Dividir documentos em intervalos (chunks) permite que trechos relevantes caibam na janela de contexto, sendo a base de arquiteturas RAG.',
  },
  {
    id: 's2-q8',
    cenario:
      'Um modelo de classificação binária para detecção de falhas industriais foi ajustado com um limiar de decisão muito baixo.',
    pergunta: 'Qual é o efeito esperado ao reduzir o limiar de decisão nesse classificador?',
    alternativas: [
      
      'O modelo fica mais conservador e ignora a maioria das falhas reais',
      'O problema deixa de ser classificação e vira regressão linear',
      'O modelo passa a prever exatamente três classes simultaneamente',
      'O modelo fica mais sensível e tende a gerar mais alarmes falsos (falsos positivos)',
    ],
    respostaCorreta: 3,
    explicacao:
      'Um limiar baixo torna o classificador binário mais sensível, aumentando a detecção positiva ao custo de mais alarmes falsos.',
  },
  {
    id: 's2-q9',
    cenario:
      'Um cientista de dados está usando o algoritmo K-NN e escolhe um valor de K muito pequeno (por exemplo, K = 1) em um dataset com ruído.',
    pergunta: 'Qual problema esse valor muito pequeno de K costuma provocar?',
    alternativas: [
      
      'Perda total de sensibilidade local por excesso de suavização',
      'Obrigatoriedade de usar instâncias EC2 Inferentia',
      'Alta sensibilidade a ruídos nos dados locais',
      'Eliminação da necessidade de escala nas variáveis',
    ],
    respostaCorreta: 2,
    explicacao:
      'No K-NN, um K pequeno deixa o modelo sensível a ruídos; já um K grande demais perde sensibilidade local.',
  },
  {
    id: 's2-q10',
    cenario:
      'Uma equipe precisa treinar um modelo de alta precisão para dados tabulares e também ranquear resultados, construindo árvores em sequência em que cada árvore corrige os erros da anterior.',
    pergunta: 'Qual algoritmo apresenta exatamente esse comportamento?',
    alternativas: [
      'K-means',
      'XGBoost',
      'Bag-of-words',
      'PCA linear',
    ],
    respostaCorreta: 1,
    explicacao:
      'O XGBoost treina árvores sequenciais em que cada nova árvore corrige os erros das anteriores, destacando-se em dados tabulares e ranking.',
  },
  {
    id: 's2-q11',
    cenario:
      'Uma empresa quer segmentar clientes sem rótulos prévios em K grupos com base em centróides, atualizados iterativamente até estabilizar.',
    pergunta: 'Qual algoritmo de clustering realiza esse processo e qual cuidado ele exige?',
    alternativas: [
      
      'K-means, que é sensível à escala dos dados e à escolha de K',
      'Regressão Linear, que exige variável alvo contínua',
      'XGBoost, que depende de rótulos supervisionados',
      'CNN, que exige imagens bidimensionais',
    ],
    respostaCorreta: 0,
    explicacao:
      'O K-means agrupa dados não rotulados em K centróides iterativamente e é sensível à escala das variáveis e à escolha de K.',
  },
  {
    id: 's2-q12',
    cenario:
      'Uma plataforma de streaming quer recomendar filmes usando o histórico de compras e visualizações dos usuários para identificar padrões de similaridade.',
    pergunta: 'Qual técnica de ML é indicada para esse sistema de recomendação?',
    alternativas: [
      
      'Regressão linear simples sem histórico',
      'Detecção de objetos com Rekognition',
      'Transcrição com Amazon Transcribe',
      'Aprendizado não supervisionado com filtragem colaborativa',
    ],
    respostaCorreta: 3,
    explicacao:
      'A filtragem colaborativa em aprendizado não supervisionado descobre padrões no histórico de interações para recomendar itens.',
  },
  {
    id: 's2-q13',
    cenario:
      'Uma transportadora deseja otimizar rotas de entrega continuamente com base no feedback real de tempo e custo obtido após cada trajeto.',
    pergunta: 'Qual tipo de aprendizado de máquina se ajusta melhor a esse ciclo contínuo?',
    alternativas: [
      
      'Aprendizado supervisionado estático',
      'Bag-of-words',
      'Aprendizado por reforço',
      'Classificação multiclasse com K-NN',
    ],
    respostaCorreta: 2,
    explicacao:
      'O aprendizado por reforço aprende políticas ótimas a partir de feedback contínuo de recompensas e penalidades.',
  },
  {
    id: 's2-q14',
    cenario:
      'Uma API de modelo recebe picos intermitentes de tráfego com longos períodos ociosos e a equipe não quer pagar por instâncias ativas quando não há requisições.',
    pergunta: 'Qual opção de inferência do Amazon SageMaker atende a esse perfil de custo?',
    alternativas: [
      
      'Endpoint em tempo real dedicado 24/7',
      'SageMaker Serverless Inference',
      'Capacidade Provisionada de 6 meses',
      'Transformação em lote agendada',
    ],
    respostaCorreta: 1,
    explicacao:
      'O SageMaker Serverless Inference escala automaticamente e não cobra por tempo ocioso, sendo ideal para tráfego intermitente, apesar de possível cold start.',
  },
  {
    id: 's2-q15',
    cenario:
      'Um modelo de detecção de fraudes opera em uma base altamente desbalanceada (99% legítimas e 1% fraudes). A equipe busca uma única métrica que equilibre Precisão e Recall.',
    pergunta: 'Qual métrica de classificação deve ser priorizada?',
    alternativas: [
      'F1 Score',
      'Acurácia simples',
      'R²',
      'MSE',
    ],
    respostaCorreta: 0,
    explicacao:
      'O F1 Score é a média harmônica entre Precisão e Recall, sendo indicado para conjuntos desbalanceados em que a acurácia pode enganar.',
  },
  {
    id: 's2-q16',
    cenario:
      'Em um sistema de triagem médica, deixar passar um caso positivo real (falso negativo) traz risco grave ao paciente.',
    pergunta: 'Qual métrica deve ser maximizada para reduzir especificamente os falsos negativos?',
    alternativas: [
      
      'Precisão = VP / (VP + FP)',
      'MSE',
      'RMSE',
      'Recall = VP / (VP + FN)',
    ],
    respostaCorreta: 3,
    explicacao:
      'O Recall mede a proporção de positivos reais identificados corretamente e foca em reduzir falsos negativos.',
  },
  {
    id: 's2-q17',
    cenario:
      'Um analista avalia um modelo de classificação binária pela curva ROC e encontra um valor de AUC igual a 0,5.',
    pergunta: 'O que indica um valor de AUC igual a 0,5?',
    alternativas: [
      
      'Classificação perfeita sem nenhum erro',
      'Modelo de regressão sem outliers',
      'Desempenho equivalente a uma escolha aleatória',
      'Ausência de janela de contexto',
    ],
    respostaCorreta: 2,
    explicacao:
      'A métrica AUC varia de 0,5 (desempenho aleatório) até 1,0 (desempenho excelente).',
  },
  {
    id: 's2-q18',
    cenario:
      'Ao apresentar o erro de previsão de preços de imóveis para executivos, o cientista de dados prefere uma métrica na mesma unidade monetária original, penalizando erros grandes.',
    pergunta: 'Qual métrica de regressão devolve o erro na mesma unidade original a partir da raiz do erro quadrático médio?',
    alternativas: [
      'MSE',
      'RMSE',
      'R²',
      'F1 Score',
    ],
    respostaCorreta: 1,
    explicacao:
      'O RMSE é a raiz quadrada do MSE, retornando o erro na mesma unidade original da variável prevista, ao contrário do MSE que fica ao quadrado.',
  },
  {
    id: 's2-q19',
    cenario:
      'Um modelo de regressão obteve R² negativo na validação.',
    pergunta: 'Como interpretar um valor de R² menor que zero?',
    alternativas: [
      
      'O desempenho do modelo está pior do que prever sempre a média dos dados',
      'O modelo atingiu ajuste perfeito nos dados de teste',
      'O modelo está pronto para substituir a métrica RMSE isoladamente',
      'O modelo convergiu para classificação binária perfeita',
    ],
    respostaCorreta: 0,
    explicacao:
      'No coeficiente R², 1 é perfeito, 0 equivale a prever sempre a média e valores menores que 0 indicam desempenho pior que a média.',
  },
  {
    id: 's2-q20',
    cenario:
      'Uma aplicação de IA já treinada precisa rodar inferência em produção com baixa latência e menor custo por previsão na infraestrutura EC2.',
    pergunta: 'Qual família de instâncias Amazon EC2 foi projetada para inferência em produção?',
    alternativas: [
      
      'Amazon EC2 série Trainium (Trn)',
      'Amazon Kendra',
      'Amazon Mechanical Turk',
      'Amazon EC2 série Inferentia (Inf)',
    ],
    respostaCorreta: 3,
    explicacao:
      'As instâncias Amazon EC2 série Inferentia (Inf) são otimizadas para inferência em produção com baixa latência e menor custo.',
  },
  {
    id: 's2-q21',
    cenario:
      'Um gestor solicita um projeto de IA Generativa apenas para calcular o imposto fixo de notas fiscais usando alíquotas determinísticas definidas em lei.',
    pergunta: 'Por que NÃO se deve usar IA nesse caso?',
    alternativas: [
      
      'Porque a IA só funciona com arquivos de vídeo e áudio',
      'Porque modelos generativos não aceitam números em prompts',
      'Porque regras fixas bem definidas resolvem o problema de forma determinística e com melhor custo-benefício',
      'Porque o Amazon Bedrock exige instâncias Trainium para somas simples',
    ],
    respostaCorreta: 2,
    explicacao:
      'Não se recomenda usar IA quando uma regra fixa bem definida resolve o problema, quando há baixo ROI ou dados insuficientes.',
  },
  {
    id: 's2-q22',
    cenario:
      'Um engenheiro precisa que um LLM resolva problemas lógicos complexos e peça ao modelo para "pensar passo a passo" antes de responder.',
    pergunta: 'Qual técnica de engenharia de prompt está sendo aplicada?',
    alternativas: [
      
      'Zero-shot simples',
      'Chain-of-Thought (Cadeia de Pensamento)',
      'Bag-of-words',
      'Data Augmentation SMOTE',
    ],
    respostaCorreta: 1,
    explicacao:
      'A técnica Chain-of-Thought estimula o modelo a explicitar etapas intermediárias ("pense passo a passo") para melhorar o raciocínio.',
  },
  {
    id: 's2-q23',
    cenario:
      'Um fluxo automatizado processa contratos em quatro prompts sequenciais: Extrair cláusulas -> Resumir pontos -> Traduzir para inglês -> Formatar em JSON.',
    pergunta: 'Como essa estratégia de engenharia de prompt é chamada?',
    alternativas: [
      
      'Encadeamento de prompts (Prompt Chaining)',
      'Aprendizado federado',
      'Quantização de pesos',
      'Classificação multiclasse',
    ],
    respostaCorreta: 0,
    explicacao:
      'O encadeamento de prompts divide uma tarefa complexa em etapas sequenciais menores, passando a saída de uma etapa para a próxima.',
  },
  {
    id: 's2-q24',
    cenario:
      'Um agente de IA alterna ciclos de Pensar, Agir (consultar ferramenta externa) e Observar o resultado antes de formular a resposta final.',
    pergunta: 'Qual padrão de raciocínio e ação esse agente implementa?',
    alternativas: [
      'Zero-shot',
      'K-means',
      'TF-IDF',
      'ReAct',
    ],
    respostaCorreta: 3,
    explicacao:
      'O padrão ReAct combina ciclos de Pensar, Agir e Observar para reduzir alucinações e integrar ações externas.',
  },
  {
    id: 's2-q25',
    cenario:
      'Uma empresa precisa moderar conteúdo impróprio e detectar rostos em vídeos enviados por usuários sem construir modelos próprios de visão computacional.',
    pergunta: 'Qual serviço gerenciado da AWS oferece esses recursos prontos via API?',
    alternativas: [
      
      'Amazon Translate',
      'Amazon Comprehend',
      'Amazon Rekognition',
      'Amazon Polly',
    ],
    respostaCorreta: 2,
    explicacao:
      'O Amazon Rekognition fornece análise de imagens e vídeos via API para objetos, rostos, emoções, moderação e texto.',
  },
  {
    id: 's2-q26',
    cenario:
      'Uma fábrica precisa identificar defeitos exclusivos de suas peças próprias em fotos, que não existem em modelos genéricos de visão computacional.',
    pergunta: 'Qual recurso permite coletar, rotular, treinar, avaliar e publicar um modelo visual customizado sem gerenciar infraestrutura?',
    alternativas: [
      
      'Amazon Polly Standard',
      'Amazon Rekognition Custom Labels',
      'Amazon Transcribe',
      'Amazon Fraud Detector',
    ],
    respostaCorreta: 1,
    explicacao:
      'O Amazon Rekognition Custom Labels permite treinar modelos personalizados para detectar rótulos específicos do negócio.',
  },
  {
    id: 's2-q27',
    cenario:
      'Uma equipe de segurança revisa como os desenvolvedores acessam APIs de IA da AWS a partir de aplicações em produção.',
    pergunta: 'Qual prática segue as recomendações de segurança de credenciais da AWS?',
    alternativas: [
      
      'Usar IAM Roles com menor privilégio, credenciais temporárias e MFA, sem chaves fixas no código',
      'Compartilhar uma única chave de acesso raiz em um arquivo público do repositório',
      'Desativar rotação de credenciais para evitar interrupções',
      'Conceder permissão administrativa total a todos os usuários de teste',
    ],
    respostaCorreta: 0,
    explicacao:
      'A distribuição segura de credenciais exige menor privilégio, credenciais temporárias via IAM Roles, MFA, rastreabilidade e rotação periódica.',
  },
  {
    id: 's2-q28',
    cenario:
      'Um hospital precisa extrair condições clínicas (ICD-10, SNOMED CT), medicamentos (RxNorm) e informações de saúde protegidas (PHI) de prontuários em texto livre.',
    pergunta: 'Qual serviço AWS foi desenvolvido especificamente para esse processamento clínico?',
    alternativas: [
      
      'Amazon Personalize',
      'Amazon Kendra',
      'Amazon Lex',
      'Amazon Comprehend Medical',
    ],
    respostaCorreta: 3,
    explicacao:
      'O Amazon Comprehend Medical extrai entidades médicas padronizadas (ICD-10, SNOMED CT, RxNorm) e identifica PHI para apoiar conformidade LGPD/HIPAA.',
  },
  {
    id: 's2-q29',
    cenario:
      'Uma central de atendimento quer converter gravações de chamadas em texto com identificação de falantes e depois transformar respostas em áudio MP3 natural.',
    pergunta: 'Quais serviços AWS atendem respectivamente às etapas de fala-para-texto e texto-para-fala?',
    alternativas: [
      
      'Amazon Polly e Amazon Textract',
      'Amazon Comprehend e Amazon Rekognition',
      'Amazon Transcribe e Amazon Polly',
      'Amazon Translate e Amazon Kendra',
    ],
    respostaCorreta: 2,
    explicacao:
      'O Amazon Transcribe realiza fala-para-texto (com identificação de falantes) e o Amazon Polly converte texto em áudio (MP3, OGG, PCM).',
  },
  {
    id: 's2-q30',
    cenario:
      'Um e-commerce internacional precisa traduzir catálogos armazenados no S3 em lote respeitando nomes próprios e termos específicos da marca.',
    pergunta: 'Qual serviço AWS oferece tradução neural em lote com suporte a terminologia personalizada?',
    alternativas: [
      
      'Amazon Transcribe',
      'Amazon Translate',
      'Amazon Comprehend',
      'Amazon Fraud Detector',
    ],
    respostaCorreta: 1,
    explicacao:
      'O Amazon Translate realiza tradução neural em tempo real ou lote via S3 e suporta terminologia personalizada.',
  },
  {
    id: 's2-q31',
    cenario:
      'Um portal de streaming deseja gerar recomendações personalizadas de itens usando receitas prontas como User-Personalization e Similar-Items.',
    pergunta: 'Qual serviço gerenciado da AWS implementa essas receitas?',
    alternativas: [
      
      'Amazon Personalize',
      'Amazon Textract',
      'Amazon Lex',
      'Amazon Q Developer',
    ],
    respostaCorreta: 0,
    explicacao:
      'O Amazon Personalize gera recomendações personalizadas por filtragem colaborativa ou por conteúdo usando receitas como User-Personalization e Similar-Items.',
  },
  {
    id: 's2-q32',
    cenario:
      'Uma fintech quer detectar atividades incomuns e atribuir pontuação de risco a transações de pagamento em tempo real combinando ML e regras de negócio.',
    pergunta: 'Qual serviço AWS é indicado para essa detecção de anomalias e fraudes?',
    alternativas: [
      
      'Amazon Polly',
      'AWS HealthScribe',
      'Amazon SageMaker Ground Truth',
      'Amazon Fraud Detector',
    ],
    respostaCorreta: 3,
    explicacao:
      'O Amazon Fraud Detector combina Machine Learning e regras de negócio para detectar anomalias e pontuar risco em tempo real.',
  },
  {
    id: 's2-q33',
    cenario:
      'Desenvolvedores desejam um assistente integrado à IDE para gerar trechos de código, criar testes, refatorar e rastrear referências e licenças open source.',
    pergunta: 'Qual ferramenta da AWS oferece esses recursos?',
    alternativas: [
      
      'Amazon Q em QuickSight',
      'Amazon Rekognition Custom Labels',
      'Amazon Q Developer',
      'Amazon Kendra',
    ],
    respostaCorreta: 2,
    explicacao:
      'O Amazon Q Developer auxilia na criação e refatoração de código em IDEs/CLI e rastreia referências e licenças open source.',
  },
  {
    id: 's2-q34',
    cenario:
      'Uma empresa quer construir um chatbot de voz e texto usando a tecnologia da Alexa baseada em intenções e slots, integrado à transcrição e análise de sentimento.',
    pergunta: 'Qual combinação de serviços AWS compõe essa arquitetura?',
    alternativas: [
      
      'Amazon Polly + Amazon Textract + Amazon Kendra',
      'Amazon Lex + Amazon Transcribe + Amazon Comprehend',
      'Amazon Personalize + Amazon Translate + EC2 Trainium',
      'Amazon Fraud Detector + Aurora pgvector + Mechanical Turk',
    ],
    respostaCorreta: 1,
    explicacao:
      'Amazon Lex cria o chatbot (intenções/slots), Amazon Transcribe transcreve áudio e Amazon Comprehend analisa o sentimento.',
  },
  {
    id: 's2-q35',
    cenario:
      'Uma organização precisa de busca corporativa em linguagem natural conectada a mais de 40 fontes internas, respeitando automaticamente as permissões de cada funcionário.',
    pergunta: 'Qual serviço AWS foi projetado para essa pesquisa empresarial?',
    alternativas: [
      
      'Amazon Kendra',
      'Amazon OpenSearch Service sem conectores',
      'Amazon Rekognition',
      'Amazon Polly',
    ],
    respostaCorreta: 0,
    explicacao:
      'O Amazon Kendra oferece busca corporativa em linguagem natural com mais de 40 conectores nativos e respeito às permissões de acesso.',
  },
  {
    id: 's2-q36',
    cenario:
      'Durante o planejamento de um projeto de ML, o gerente pergunta qual etapa do pipeline costuma consumir a maior parcela do tempo da equipe (60% a 80%).',
    pergunta: 'Qual fase do pipeline de ML demanda tipicamente de 60% a 80% do esforço?',
    alternativas: [
      
      'Implantação do endpoint',
      'Inferência em lote',
      'Configuração de CloudTrail',
      'Preparação de dados',
    ],
    respostaCorreta: 3,
    explicacao:
      'No pipeline de ML (Coleta -> Preparação -> Treinamento -> Avaliação -> Implantação), a preparação de dados consome de 60% a 80% do tempo.',
  },
  {
    id: 's2-q37',
    cenario:
      'Uma equipe precisa garantir que os mesmos atributos calculados no treinamento estejam disponíveis de forma consistente tanto offline quanto online na inferência.',
    pergunta: 'Qual recurso do Amazon SageMaker resolve esse requisito?',
    alternativas: [
      
      'Amazon SageMaker Ground Truth',
      'Amazon Translate',
      'Amazon SageMaker Feature Store',
      'AWS Artifact',
    ],
    respostaCorreta: 2,
    explicacao:
      'O Amazon SageMaker Feature Store armazena atributos em modos online e offline garantindo consistência entre treino e inferência.',
  },
  {
    id: 's2-q38',
    cenario:
      'Em um dataset tabular com classe minoritária sub-representada, o modelo ignora exemplos raros durante o treinamento.',
    pergunta: 'Qual técnica de aumento de dados é indicada para equilibrar dados tabulares?',
    alternativas: [
      
      'Rotação e recorte de imagem',
      'SMOTE',
      'Variação de tom de áudio',
      'Diminuição da temperatura de inferência',
    ],
    respostaCorreta: 1,
    explicacao:
      'SMOTE gera exemplos sintéticos para classes minoritárias em dados tabulares desbalanceados.',
  },
  {
    id: 's2-q39',
    cenario:
      'Um time quer avaliar desempenho e potenciais vieses de um modelo de linguagem com o menor esforço possível antes de criar testes próprios.',
    pergunta: 'O que a equipe deve utilizar inicialmente?',
    alternativas: [
      
      'Datasets de benchmark públicos (como GLUE e MMLU)',
      'Treinamento completo do zero em dados privados',
      'Amazon Mechanical Turk para criar um dataset inédito',
      'Capacidade Provisionada de 6 meses',
    ],
    respostaCorreta: 0,
    explicacao:
      'Datasets de benchmark públicos (como ImageNet, GLUE, MMLU, COCO e LibriSpeech) permitem avaliar modelos e vieses com menor esforço.',
  },
  {
    id: 's2-q40',
    cenario:
      'Uma empresa quer adaptar um modelo base já treinado usando um grande volume de textos não rotulados do seu setor jurídico para melhorar o desempenho ao longo do tempo.',
    pergunta: 'Qual estratégia de treinamento utiliza dados não rotulados do domínio para especializar o modelo?',
    alternativas: [
      
      'Prompting Zero-shot',
      'Inferência assíncrona',
      'Clustering K-means',
      'Pré-treino continuado',
    ],
    respostaCorreta: 3,
    explicacao:
      'O pré-treino continuado alimenta o modelo com dados não rotulados específicos do domínio para melhorar seu desempenho no setor.',
  },
];

export const SIMULADO_3_QUESTOES: SimulatorQuestion[] = [
  {
    id: 's3-q1',
    cenario:
      'Durante o treinamento de uma rede neural, a equipe observa que o erro nos dados de treino cai quase a zero, mas o erro nos dados de validação começa a subir.',
    pergunta: 'Qual problema está ocorrendo e qual técnica ajuda a interromper o treino no momento ideal?',
    alternativas: [
      
      'Underfitting; aumentar o tamanho do batch',
      'Data drift; usar Amazon Mechanical Turk',
      'Overfitting; aplicar early stopping',
      'Alucinação; reduzir a janela de contexto',
    ],
    respostaCorreta: 2,
    explicacao:
      'Quando o modelo memoriza o treino e piora na validação ocorre overfitting; o early stopping interrompe o treinamento antes da degradação.',
  },
  {
    id: 's3-q2',
    cenario:
      'Um time precisa ajustar um LLM de código aberto com orçamento limitado de GPU, evitando atualizar todos os bilhões de parâmetros do modelo.',
    pergunta: 'Quais técnicas de fine-tuning eficiente permitem adaptar o modelo com menor custo computacional?',
    alternativas: [
      
      'Bag-of-words e TF-IDF',
      'LoRA e PEFT',
      'Regressão linear e K-means',
      'Batch Transform e Serverless Inference',
    ],
    respostaCorreta: 1,
    explicacao:
      'LoRA e PEFT são técnicas de ajuste fino eficiente em parâmetros que reduzem drasticamente o custo de memória e computação.',
  },
  {
    id: 's3-q3',
    cenario:
      'Após ajustar um LLM em instruções, a equipe quer alinhar o estilo e a segurança das respostas com preferências reais avaliadas por humanos.',
    pergunta: 'Qual técnica realiza esse alinhamento a partir de feedback humano?',
    alternativas: [
      
      'RLHF (Aprendizado por Reforço com Feedback Humano)',
      'Clustering K-means',
      'Tokenização por subpalavras',
      'Extração chave-valor no Textract',
    ],
    respostaCorreta: 0,
    explicacao:
      'O RLHF utiliza avaliações humanas como sinal de recompensa para alinhar o comportamento do modelo às preferências esperadas.',
  },
  {
    id: 's3-q4',
    cenario:
      'Um engenheiro testa um modelo antes de colocá-lo em produção e percebe que o modelo treinou por poucas épocas, apresentando baixo desempenho tanto no treino quanto na validação.',
    pergunta: 'Qual fenômeno explica esse resultado e qual ajuste inicial pode melhorar a precisão?',
    alternativas: [
      
      'Overfitting; remover dados de treino',
      'Cold start; usar CloudTrail',
      'Prompt injection; ativar Guardrails',
      'Underfitting; aumentar o número de épocas',
    ],
    respostaCorreta: 3,
    explicacao:
      'Poucas épocas levam a underfitting (modelo simples ou pouco treinado); aumentar o número de épocas permite aprender melhor os padrões.',
  },
  {
    id: 's3-q5',
    cenario:
      'Uma aplicação de geração de texto no Amazon Bedrock precisa controlar quantos tokens mais prováveis ou qual probabilidade acumulada entra no sorteio de cada palavra.',
    pergunta: 'Quais hiperparâmetros de inferência controlam respectivamente o número fixo de candidatos e o corte por probabilidade acumulada?',
    alternativas: [
      
      'Épocas e Batch Size',
      'MSE e RMSE',
      'Top-k e Top-p',
      'SHAP e LIME',
    ],
    respostaCorreta: 2,
    explicacao:
      'Top-k limita os k tokens mais prováveis, enquanto Top-p seleciona o menor conjunto cuja probabilidade acumulada atinge o limite p.',
  },
  {
    id: 's3-q6',
    cenario:
      'Um time precisa avaliar um modelo de visão computacional no reconhecimento de objetos cotidianos comparando-o a um padrão público consolidado.',
    pergunta: 'Qual dataset de benchmark é referência para tarefas de classificação e visão computacional com objetos?',
    alternativas: [
      
      'GLUE',
      'COCO ou ImageNet',
      'LibriSpeech',
      'MMLU',
    ],
    respostaCorreta: 1,
    explicacao:
      'ImageNet e COCO são benchmarks amplamente usados em visão computacional, enquanto GLUE/MMLU focam linguagem e LibriSpeech foca fala.',
  },
  {
    id: 's3-q7',
    cenario:
      'Um projeto de ML sofreu acúmulo de scripts improvisados, dados sem versionamento e modelos antigos mantidos por pressa de entrega inicial.',
    pergunta: 'Como esse acúmulo de compromissos técnicos em código, dados e modelos é classificado?',
    alternativas: [
      
      'Dívida técnica em ML',
      'Aprendizado por transferência',
      'Janela de contexto',
      'Data augmentation',
    ],
    respostaCorreta: 0,
    explicacao:
      'A dívida técnica em ML (estratégica, acidental ou por evolução) manifesta-se no código, nos dados e nos modelos.',
  },
  {
    id: 's3-q8',
    cenario:
      'Um desenvolvedor faz dezenas de testes interativos no Playground do Amazon Bedrock para validar prompts antes de escrever o código da aplicação.',
    pergunta: 'Como funciona a cobrança ao utilizar o Playground do Amazon Bedrock?',
    alternativas: [
      
      'É totalmente gratuito para qualquer modelo base',
      'Cobra apenas se o usuário exportar o prompt para o S3',
      'Exige compra prévia de instâncias EC2 Trainium',
      'Consome tokens e gera cobrança normalmente conforme o modelo utilizado',
    ],
    respostaCorreta: 3,
    explicacao:
      'O Playground do Amazon Bedrock realiza invocações reais aos modelos, consumindo tokens e gerando custos equivalentes ao uso via API.',
  },
  {
    id: 's3-q9',
    cenario:
      'Uma empresa executa uma rotina noturna para resumir milhões de documentos acumulados durante o dia, sem necessidade de resposta imediata ao usuário.',
    pergunta: 'Qual opção de consumo do Amazon Bedrock reduz o custo em aproximadamente 50% para esse volume sem urgência?',
    alternativas: [
      
      'Capacidade Provisionada de 6 meses',
      'Endpoint Priority em tempo real',
      'Inferência em lote (Batch)',
      'Playground manual',
    ],
    respostaCorreta: 2,
    explicacao:
      'A inferência em lote (Batch) no Amazon Bedrock é cerca de 50% mais barata que o consumo sob demanda em tempo real para tarefas sem urgência.',
  },
  {
    id: 's3-q10',
    cenario:
      'Uma instituição financeira realizou fine-tuning em um modelo no Amazon Bedrock e precisa colocá-lo em produção com garantia de latência estável.',
    pergunta: 'Qual modelo de consumo é obrigatório para executar modelos customizados no Bedrock?',
    alternativas: [
      
      'Sob Demanda (On-Demand)',
      'Capacidade Provisionada (Provisioned Throughput)',
      'Batch Flex',
      'SageMaker Serverless gratuito',
    ],
    respostaCorreta: 1,
    explicacao:
      'Modelos customizados por fine-tuning no Amazon Bedrock exigem Capacidade Provisionada, que reserva unidades de modelo com latência estável.',
  },
  {
    id: 's3-q11',
    cenario:
      'Um gerente financeiro questiona se a Capacidade Provisionada no Amazon Bedrock deixa de cobrar durante a madrugada quando não há requisições.',
    pergunta: 'Qual afirmação descreve corretamente a cobrança da Capacidade Provisionada?',
    alternativas: [
      
      'Cobra o valor fixo das unidades de modelo reservadas mesmo sem uso',
      'Cobra apenas pelos tokens efetivamente processados',
      'É gratuita nos fins de semana para modelos Titan',
      'Converte-se automaticamente em Batch após 1 hora ociosa',
    ],
    respostaCorreta: 0,
    explicacao:
      'A Capacidade Provisionada reserva unidades de modelo (em compromissos de 1 ou 6 meses, ou por hora em modelos base) e cobra mesmo sem uso.',
  },
  {
    id: 's3-q12',
    cenario:
      'Uma equipe precisa conectar um modelo no Amazon Bedrock a documentos internos da empresa para responder perguntas com base atualizada e rastreável.',
    pergunta: 'Qual recurso nativo do Amazon Bedrock implementa essa base de conhecimento para RAG?',
    alternativas: [
      
      'Amazon Polly Neural',
      'AWS CloudTrail',
      'Amazon Mechanical Turk',
      'Amazon Bedrock Knowledge Bases',
    ],
    respostaCorreta: 3,
    explicacao:
      'O Amazon Bedrock Knowledge Bases conecta modelos fundacionais a fontes de dados corporativas para recuperação aumentada por geração (RAG).',
  },
  {
    id: 's3-q13',
    cenario:
      'Um assistente no Bedrock precisa não apenas responder texto, mas também planejar etapas e executar ações em APIs corporativas via funções.',
    pergunta: 'Qual recurso do Amazon Bedrock orquestra esse fluxo autônomo de tarefas?',
    alternativas: [
      
      'Amazon Textract Queries',
      'Amazon Translate Active',
      'Amazon Bedrock Agents',
      'SageMaker Model Cards',
    ],
    respostaCorreta: 2,
    explicacao:
      'O Amazon Bedrock Agents permite que modelos planejem etapas e acionem APIs e fontes de dados para concluir tarefas automaticamente.',
  },
  {
    id: 's3-q14',
    cenario:
      'Uma equipe coletou dados de treinamento apenas de usuários jovens de grandes capitais para um modelo de crédito que será aplicado em todo o país.',
    pergunta: 'Qual tipo de viés foi introduzido no conjunto de dados?',
    alternativas: [
      
      'Viés de medição por sensor defeituoso',
      'Viés de amostragem',
      'Overfitting por early stopping',
      'Cold start de inferência',
    ],
    respostaCorreta: 1,
    explicacao:
      'O viés de amostragem ocorre quando a amostra coletada não representa adequadamente a diversidade da população real.',
  },
  {
    id: 's3-q15',
    cenario:
      'Um pesquisador interpreta apenas as previsões do modelo que confirmam sua hipótese prévia, descartando evidências contrárias durante a validação.',
    pergunta: 'Qual viés humano está influenciando essa avaliação?',
    alternativas: [
      
      'Viés de confirmação',
      'Viés de hardware',
      'Data drift',
      'Erro de tokenização',
    ],
    respostaCorreta: 0,
    explicacao:
      'O viés de confirmação ocorre quando o avaliador favorece informações que confirmam suas crenças prévias.',
  },
  {
    id: 's3-q16',
    cenario:
      'Um banco usa um modelo de aprovação de empréstimos e precisa explicar, para cada cliente individualmente, quais atributos mais influenciaram a decisão.',
    pergunta: 'Quais técnicas populares de explicabilidade fornecem atribuição de importância das variáveis?',
    alternativas: [
      
      'SMOTE e K-means',
      'Top-k e Top-p',
      'TLS e KMS',
      'SHAP e LIME',
    ],
    respostaCorreta: 3,
    explicacao:
      'SHAP e LIME são técnicas de explicabilidade usadas para quantificar a contribuição de cada variável nas previsões de um modelo.',
  },
  {
    id: 's3-q17',
    cenario:
      'Um sistema automatizado de análise de sinistros encaminha casos com baixa pontuação de confiança para revisão por analistas humanos antes da decisão final.',
    pergunta: 'Qual serviço da AWS implementa fluxos de revisão humana (Human-in-the-Loop)?',
    alternativas: [
      
      'Amazon Polly',
      'Amazon Fraud Detector',
      'Amazon Augmented AI (Amazon A2I)',
      'Amazon OpenSearch Service',
    ],
    respostaCorreta: 2,
    explicacao:
      'O Amazon Augmented AI (Amazon A2I) facilita a criação de fluxos Human-in-the-Loop (HITL) para revisão humana quando a confiança é baixa.',
  },
  {
    id: 's3-q18',
    cenario:
      'Uma equipe de ciência de dados está em fase de desenvolvimento e quer detectar desequilíbrios antes do treino e gerar explicações após o treinamento.',
    pergunta: 'Qual ferramenta do SageMaker atua especificamente no desenvolvimento (pré-treino e pós-treino) para viés e explicabilidade?',
    alternativas: [
      
      'Amazon SageMaker Model Monitor',
      'Amazon SageMaker Clarify',
      'Amazon Kendra',
      'AWS Artifact',
    ],
    respostaCorreta: 1,
    explicacao:
      'O Amazon SageMaker Clarify atua no desenvolvimento (pré e pós-treino) para detectar vieses e explicar previsões, enquanto o Model Monitor atua em produção.',
  },
  {
    id: 's3-q19',
    cenario:
      'Para atender a auditorias de governança, a empresa precisa manter um registro centralizado com finalidade, métricas, limitações e uso pretendido de cada modelo.',
    pergunta: 'Qual recurso do Amazon SageMaker padroniza essa documentação?',
    alternativas: [
      
      'Amazon SageMaker Model Cards',
      'Amazon SageMaker Data Wrangler',
      'Amazon Bedrock Playground',
      'Amazon Comprehend Medical',
    ],
    respostaCorreta: 0,
    explicacao:
      'Os Amazon SageMaker Model Cards documentam finalidade, métricas, riscos e limitações de modelos em um formato estruturado de governança.',
  },
  {
    id: 's3-q20',
    cenario:
      'Um time de segurança diferencia ações para evitar falhas não intencionais (como toxicidade e alucinação) de defesas contra ataques maliciosos (como roubo de modelo e envenenamento de dados).',
    pergunta: 'Como esses dois conceitos são respectivamente denominados na disciplina de IA?',
    alternativas: [
      
      'Overfitting e Underfitting',
      'Regressão e Classificação',
      'Batch e On-Demand',
      'Safety (danos não intencionais) e Security (ataques maliciosos)',
    ],
    respostaCorreta: 3,
    explicacao:
      'Safety trata de prevenir danos não intencionais do sistema de IA, enquanto Security protege contra ameaças e ataques maliciosos intencionais.',
  },
  {
    id: 's3-q21',
    cenario:
      'Um atacante insere instruções ocultas dentro de uma página web ou documento PDF que será resumido por um LLM, fazendo o modelo vazar informações do sistema.',
    pergunta: 'Qual tipo de ataque está sendo explorado nesse cenário?',
    alternativas: [
      
      'Jailbreak físico em GPU',
      'Viés de amostragem',
      'Prompt injection indireta',
      'Erro de arredondamento de RMSE',
    ],
    respostaCorreta: 2,
    explicacao:
      'A prompt injection indireta ocorre quando instruções maliciosas estão escondidas em dados externos lidos pelo modelo (ao contrário da direta, digitada pelo usuário).',
  },
  {
    id: 's3-q22',
    cenario:
      'Um usuário envia prompts elaborados com dramatizações fictícias tentando convencer um assistente a ignorar suas restrições éticas e políticas de conteúdo.',
    pergunta: 'Como esse ataque que busca contornar as regras de segurança do modelo é chamado?',
    alternativas: [
      'Data augmentation',
      'Jailbreak',
      'Fine-tuning LoRA',
      'Feature Store',
    ],
    respostaCorreta: 1,
    explicacao:
      'Jailbreak consiste em tentar contornar as barreiras e restrições de segurança impostas ao comportamento de um modelo.',
  },
  {
    id: 's3-q23',
    cenario:
      'Uma empresa quer bloquear tópicos proibidos na entrada e saída de um chatbot no Bedrock, mascarar dados pessoais (PII) e validar se a resposta está fundamentada na fonte.',
    pergunta: 'Qual recurso do Amazon Bedrock centraliza essas proteções?',
    alternativas: [
      
      'Amazon Bedrock Guardrails',
      'Amazon Transcribe',
      'Amazon Mechanical Turk',
      'Amazon EC2 Inferentia',
    ],
    respostaCorreta: 0,
    explicacao:
      'O Amazon Bedrock Guardrails filtra entradas e saídas, mascara PII e verifica fundamentação (grounding) para evitar alucinações e conteúdo impróprio.',
  },
  {
    id: 's3-q24',
    cenario:
      'Um relatório contém CPF e e-mail completo em uma tabela, enquanto outra tabela traz apenas CEP, data de nascimento e cargo que juntos identificam uma pessoa.',
    pergunta: 'Como esses dois tipos de dados pessoais são classificados?',
    alternativas: [
      
      'Dados estruturados e embeddings multimodais',
      'Safety e Security',
      'Tokens de entrada e saída',
      'PII direta (CPF/e-mail) e PII indireta (combinação identificadora)',
    ],
    respostaCorreta: 3,
    explicacao:
      'PII direta identifica o indivíduo sozinha (CPF, nome, e-mail), enquanto PII indireta permite a identificação ao combinar atributos.',
  },
  {
    id: 's3-q25',
    cenario:
      'Uma equipe habilitou o AWS CloudTrail e assumiu que todos os textos completos de prompts e respostas do Amazon Bedrock já estão sendo gravados automaticamente no S3.',
    pergunta: 'Por que essa premissa está incorreta e o que precisa ser feito?',
    alternativas: [
      
      'O CloudTrail grava apenas áudios do Amazon Polly',
      'Prompts e respostas só podem ser salvos usando Amazon Kendra',
      'O CloudTrail registra quem chamou a API; o logging de invocação de modelos vem desligado por padrão e deve ser ativado para gravar prompts/respostas no S3 ou CloudWatch',
      'O logging de invocação só funciona com Capacidade Provisionada de 6 meses',
    ],
    respostaCorreta: 2,
    explicacao:
      'O CloudTrail audita chamadas de API, enquanto o Logging de invocação no Bedrock (desligado por padrão) armazena o conteúdo de prompts e respostas no S3 ou CloudWatch.',
  },
  {
    id: 's3-q26',
    cenario:
      'Uma instituição regulada exige que o tráfego da VPC até o Amazon Bedrock não passe pela internet pública e que os dados em repouso sejam criptografados com chaves gerenciadas.',
    pergunta: 'Quais serviços AWS garantem respectivamente o isolamento de rede privado e a criptografia das chaves?',
    alternativas: [
      
      'Amazon Translate e Amazon Lex',
      'AWS PrivateLink (VPC Endpoints) e AWS KMS',
      'Amazon Polly e SageMaker Ground Truth',
      'Amazon QuickSight e Mechanical Turk',
    ],
    respostaCorreta: 1,
    explicacao:
      'O AWS PrivateLink mantém o tráfego privado via VPC Endpoints sem expor à internet pública, e o AWS KMS gerencia chaves de criptografia em repouso.',
  },
  {
    id: 's3-q27',
    cenario:
      'Os logs de invocação de modelos salvos em um bucket S3 acumulam terabytes rapidamente e precisam ser arquivados ou expirados automaticamente após o prazo legal.',
    pergunta: 'Qual recurso do Amazon S3 automatiza essa transição e remoção de logs antigos?',
    alternativas: [
      
      'Políticas de ciclo de vida do S3 (S3 Lifecycle)',
      'Amazon Bedrock Playground',
      'Amazon Rekognition Custom Labels',
      'Top-p sampling',
    ],
    respostaCorreta: 0,
    explicacao:
      'Políticas de ciclo de vida do S3 automatizam a transição de classes de armazenamento e expiração de objetos como logs de invocação.',
  },
  {
    id: 's3-q28',
    cenario:
      'Um time de conformidade precisa baixar relatórios oficiais de auditoria e certificações de segurança da AWS antes de aprovar uma solução de IA em produção.',
    pergunta: 'Qual portal da AWS disponibiliza esses relatórios e acordos de conformidade sob demanda?',
    alternativas: [
      
      'AWS HealthScribe',
      'Amazon SageMaker Data Wrangler',
      'Amazon Personalize',
      'AWS Artifact',
    ],
    respostaCorreta: 3,
    explicacao:
      'O AWS Artifact fornece acesso sob demanda a relatórios de conformidade e certificações de segurança da AWS.',
  },
  {
    id: 's3-q29',
    cenario:
      'A diretoria de governança quer alinhar o programa de IA da empresa a padrões internacionais reconhecidos de gestão de risco e sistemas de gestão de IA.',
    pergunta: 'Quais frameworks e normas de governança de IA são referências para esse alinhamento?',
    alternativas: [
      
      'Bag-of-words, TF-IDF e SMOTE',
      'K-NN, K-means e XGBoost',
      'NIST AI RMF, ISO/IEC 42001, EU AI Act e AWS Well-Architected Framework',
      'MP3, OGG e PCM',
    ],
    respostaCorreta: 2,
    explicacao:
      'NIST AI RMF, ISO/IEC 42001, EU AI Act e o AWS Well-Architected Framework orientam governança, gestão de risco e boas práticas em IA.',
  },
  {
    id: 's3-q30',
    cenario:
      'Uma clínica médica nos Estados Unidos quer transcrever consultas médico-paciente automaticamente e gerar notas clínicas estruturadas, mantendo revisão médica posterior.',
    pergunta: 'Qual serviço específico da AWS atende a esse caso de uso clínico?',
    alternativas: [
      
      'Amazon Fraud Detector',
      'AWS HealthScribe',
      'Amazon Q Developer',
      'Amazon Kendra',
    ],
    respostaCorreta: 1,
    explicacao:
      'O AWS HealthScribe transcreve consultas e gera notas clínicas estruturadas (focado em inglês), exigindo revisão clínica do profissional.',
  },
  {
    id: 's3-q31',
    cenario:
      'Uma equipe de engenharia precisa de modelos multimodais no Amazon Bedrock capazes de processar texto, imagem e vídeo com opções graduadas de tamanho (Micro, Lite e Pro).',
    pergunta: 'Qual família de modelos da AWS oferece essas variantes multimodais?',
    alternativas: [
      
      'Amazon Nova',
      'Amazon Polly',
      'Amazon Comprehend',
      'Amazon Lex',
    ],
    respostaCorreta: 0,
    explicacao:
      'A família Amazon Nova disponibiliza modelos multimodais (Micro, Lite e Pro) para processar texto, imagem e vídeo no Amazon Bedrock.',
  },
  {
    id: 's3-q32',
    cenario:
      'Uma empresa quer montar uma solução de busca combinando pesquisa por palavra-chave, busca semântica vetorial e painéis visuais de logs para alimentar um fluxo de RAG.',
    pergunta: 'Qual serviço AWS oferece busca vetorial, semântica e por palavra-chave com dashboards integrados?',
    alternativas: [
      
      'Amazon Textract',
      'Amazon Translate',
      'Amazon Mechanical Turk',
      'Amazon OpenSearch Service',
    ],
    respostaCorreta: 3,
    explicacao:
      'O Amazon OpenSearch Service suporta busca por palavra-chave, semântica e vetorial, além de análise de logs e OpenSearch Dashboards para RAG.',
  },
  {
    id: 's3-q33',
    cenario:
      'Analistas de negócios querem fazer perguntas em linguagem natural sobre seus painéis executivos de BI e gerar visualizações rapidamente sem escrever SQL complexo.',
    pergunta: 'Qual recurso da família Amazon Q atende a esse cenário de BI?',
    alternativas: [
      
      'Amazon Q Developer',
      'Amazon Rekognition',
      'Amazon Q em QuickSight',
      'AWS HealthScribe',
    ],
    respostaCorreta: 2,
    explicacao:
      'O Amazon Q em QuickSight permite explorar dashboards e criar análises de dados utilizando linguagem natural.',
  },
  {
    id: 's3-q34',
    cenario:
      'Uma empresa precisa rotular um grande conjunto de dados combinando automação de machine learning com revisores humanos em um fluxo gerenciado dentro do ecossistema SageMaker.',
    pergunta: 'Qual serviço gerenciado realiza essa rotulagem híbrida?',
    alternativas: [
      
      'Amazon SageMaker Model Monitor',
      'Amazon SageMaker Ground Truth',
      'Amazon SageMaker Feature Store',
      'Amazon Comprehend Medical',
    ],
    respostaCorreta: 1,
    explicacao:
      'O Amazon SageMaker Ground Truth é o serviço gerenciado que combina rotuladores humanos e automação para criar datasets rotulados.',
  },
  {
    id: 's3-q35',
    cenario:
      'Um analista de dados quer aplicar mais de 300 transformações visuais e limpar dados rapidamente antes de iniciar o treinamento no SageMaker.',
    pergunta: 'Qual ferramenta visual do SageMaker acelera essa preparação de dados?',
    alternativas: [
      
      'Amazon SageMaker Data Wrangler',
      'Amazon SageMaker Clarify',
      'Amazon Bedrock Guardrails',
      'AWS CloudTrail',
    ],
    respostaCorreta: 0,
    explicacao:
      'O Amazon SageMaker Data Wrangler oferece mais de 300 transformações visuais para acelerar a preparação e análise exploratória de dados.',
  },
  {
    id: 's3-q36',
    cenario:
      'Antes de treinar qualquer modelo, o cientista de dados usa Pandas, Matplotlib e Seaborn para inspecionar distribuições, valores ausentes e outliers.',
    pergunta: 'Como é chamada essa etapa fundamental anterior à modelagem?',
    alternativas: [
      
      'Inferência assíncrona',
      'Aprendizado por reforço',
      'Provisioned Throughput',
      'Análise Exploratória de Dados (EDA)',
    ],
    respostaCorreta: 3,
    explicacao:
      'A Análise Exploratória de Dados (EDA) investiga a estrutura, qualidade e padrões dos dados antes da escolha e treino do modelo.',
  },
  {
    id: 's3-q37',
    cenario:
      'Um time de pesquisa treina duas redes neurais em competição: um Gerador que cria amostras sintéticas e um Discriminador que tenta distinguir dados reais dos gerados.',
    pergunta: 'Qual arquitetura generativa funciona por meio dessa competição?',
    alternativas: [
      
      'CNN clássica',
      'Regressão logística',
      'GAN (Rede Adversarial Generativa)',
      'Árvore de decisão',
    ],
    respostaCorreta: 2,
    explicacao:
      'Nas GANs, Gerador e Discriminador competem entre si, produzindo dados sintéticos realistas úteis para data augmentation e restauração.',
  },
  {
    id: 's3-q38',
    cenario:
      'Uma empresa de mídia precisa gerar legendas em múltiplos idiomas e também produzir resumos escritos a partir de vídeos enviados pelos criadores.',
    pergunta: 'Qual capacidade da IA Generativa torna esse fluxo possível?',
    alternativas: [
      
      'Executar apenas regressão linear sobre dados tabulares',
      'Processar diferentes modalidades e produzir saídas variadas em texto e idioma',
      'Substituir o armazenamento em nuvem por tabelas SQL',
      'Limitar a saída exclusivamente a vetores K-means',
    ],
    respostaCorreta: 1,
    explicacao:
      'A IA Generativa consegue processar diferentes modalidades de entrada e gerar saídas variadas, como traduções, legendas e resumos.',
  },
  {
    id: 's3-q39',
    cenario:
      'Uma equipe precisa enviar um arquivo PDF de guia técnico para consulta pontual no Amazon Bedrock com o menor custo de infraestrutura possível, sem montar bancos vetoriais complexos.',
    pergunta: 'Qual abordagem simples atende a essa consulta pontual dentro do limite da janela de contexto?',
    alternativas: [
      
      'Adicionar o conteúdo do PDF diretamente como contexto no prompt',
      'Treinar um LLM do zero em instâncias Trainium',
      'Contratar Capacidade Provisionada por 6 meses',
      'Usar Amazon Fraud Detector no documento',
    ],
    respostaCorreta: 0,
    explicacao:
      'Para consultas pontuais e econômicas em guias que cabem na janela de contexto, anexar o conteúdo do PDF diretamente como contexto no prompt evita infraestrutura extra.',
  },
  {
    id: 's3-q40',
    cenario:
      'Uma equipe de atendimento quer que as respostas de um modelo no Amazon Bedrock sejam curtas e sempre escritas em um idioma específico.',
    pergunta: 'Qual é a ação mais direta e econômica para obter esse comportamento?',
    alternativas: [
      
      'Realizar pré-treino continuado por várias semanas',
      'Trocar para Amazon Mechanical Turk',
      'Configurar AWS PrivateLink',
      'Ajustar o prompt especificando o idioma e o limite de tamanho',
    ],
    respostaCorreta: 3,
    explicacao:
      'Ajustar o prompt com instruções explícitas de idioma e concisão resolve requisitos de estilo sem custo de retreinamento.',
  },
  {
    id: 's3-q41',
    cenario:
      'Um engenheiro precisa aumentar a variedade de imagens de treino sem coletar novas fotos, aplicando rotações e recortes nas imagens existentes.',
    pergunta: 'Qual técnica de preparação de dados está sendo aplicada?',
    alternativas: [
      
      'Tokenização TF-IDF',
      'Inferência em tempo real',
      'Data Augmentation para imagens',
      'Rastreamento via CloudTrail',
    ],
    respostaCorreta: 2,
    explicacao:
      'Rotação e recorte são técnicas clássicas de Data Augmentation para ampliar conjuntos de dados visuais.',
  },
  {
    id: 's3-q42',
    cenario:
      'Para treinar um classificador de texto com poucos exemplos, o cientista cria variações das frases usando sinônimos e paráfrases.',
    pergunta: 'Qual modalidade de Data Augmentation foi utilizada?',
    alternativas: [
      
      'SMOTE tabular',
      'Data Augmentation para texto',
      'Variação de tom de áudio',
      'Segmentação semântica',
    ],
    respostaCorreta: 1,
    explicacao:
      'O uso de sinônimos e paráfrases realiza Data Augmentation em dados textuais.',
  },
  {
    id: 's3-q43',
    cenario:
      'Um time de áudio adiciona leves variações de ruído de fundo e alterações de tom às gravações para tornar um modelo de voz mais robusto.',
    pergunta: 'Qual técnica de preparação foi empregada nessas gravações?',
    alternativas: [
      
      'Data Augmentation para áudio',
      'Bag-of-words',
      'Clustering K-means',
      'Model Cards',
    ],
    respostaCorreta: 0,
    explicacao:
      'Inserir ruído controlado e variar o tom são técnicas de Data Augmentation aplicadas a dados de áudio.',
  },
  {
    id: 's3-q44',
    cenario:
      'Um sistema de visão computacional usa redes neurais especializadas em dados espaciais e grades de pixels para classificar radiografias.',
    pergunta: 'Qual tipo de rede neural é mais adequado para processar imagens e dados espaciais?',
    alternativas: [
      
      'Regressão Linear simples',
      'K-means',
      'Bag-of-words',
      'CNN (Rede Neural Convolucional)',
    ],
    respostaCorreta: 3,
    explicacao:
      'CNNs (Redes Neurais Convolucionais) são projetadas para capturar padrões espaciais em imagens.',
  },
  {
    id: 's3-q45',
    cenario:
      'Um estudante revisa os quatro passos básicos do ciclo de aprendizado de uma rede neural supervisionada.',
    pergunta: 'Qual sequência descreve corretamente esse ciclo de atualização dos pesos?',
    alternativas: [
      
      'Ajusta pesos -> descarta dados -> publica endpoint -> mede ROI',
      'Cria tokens -> aplica K-means -> gera áudio -> salva no S3',
      'Recebe dados -> faz previsão -> compara com o esperado -> ajusta pesos',
      'Ativa CloudTrail -> configura KMS -> reduz temperatura -> executa batch',
    ],
    respostaCorreta: 2,
    explicacao:
      'A rede neural recebe dados, gera uma previsão, compara com o valor esperado (erro) e ajusta os pesos para reduzir esse erro.',
  },
  {
    id: 's3-q46',
    cenario:
      'Um modelo de regressão linear e uma árvore de decisão são comparados em um problema com relações claramente não lineares entre variáveis.',
    pergunta: 'Qual vantagem a árvore de decisão oferece nesse cenário e qual risco deve ser vigiado?',
    alternativas: [
      
      'Não precisa de dados de entrada, mas exige GPUs Trainium',
      'Captura relações não lineares por nós e ramos, mas árvores muito profundas correm risco de sobreajuste (overfitting)',
      'Substitui qualquer LLM em geração de texto criativo',
      'Elimina completamente a necessidade de métricas como RMSE',
    ],
    respostaCorreta: 1,
    explicacao:
      'Árvores de decisão capturam padrões não lineares usando nós, ramos e folhas, porém profundidade excessiva causa overfitting.',
  },
  {
    id: 's3-q47',
    cenario:
      'Um modelo de classificação de spam precisa evitar ao máximo marcar e-mails legítimos importantes como spam (falso positivo).',
    pergunta: 'Qual métrica avalia diretamente a taxa de acerto entre os casos previstos como positivos?',
    alternativas: [
      
      'Precisão = VP / (VP + FP)',
      'Recall = VP / (VP + FN)',
      'MAE',
      'R²',
    ],
    respostaCorreta: 0,
    explicacao:
      'A Precisão mede quantos dos itens classificados como positivos realmente são positivos, sendo ideal quando falsos positivos têm alto custo.',
  },
  {
    id: 's3-q48',
    cenario:
      'Na avaliação de um modelo de regressão, a base de teste contém alguns valores extremos (outliers) que distorcem fortemente a métrica calculada.',
    pergunta: 'Por que o MSE é mais afetado por outliers do que o MAE?',
    alternativas: [
      
      'Porque o MSE só funciona em classificação binária',
      'Porque o MAE ignora completamente os valores previstos',
      'Porque o MSE varia sempre entre 0,5 e 1,0',
      'Porque o MSE eleva cada erro ao quadrado, amplificando erros grandes, enquanto o MAE mede o erro absoluto médio',
    ],
    respostaCorreta: 3,
    explicacao:
      'Ao elevar o erro (Previsto - Real) ao quadrado, o MSE penaliza muito mais desvios extremos e fica na unidade ao quadrado.',
  },
  {
    id: 's3-q49',
    cenario:
      'Um modelo de reconhecimento de voz precisa ser avaliado em inglês usando um conjunto de áudio e transcrições amplamente reconhecido na comunidade.',
    pergunta: 'Qual dataset de benchmark público é referência para reconhecimento automático de fala?',
    alternativas: [
      'ImageNet',
      'GLUE',
      'LibriSpeech',
      'COCO',
    ],
    respostaCorreta: 2,
    explicacao:
      'O LibriSpeech é o dataset de benchmark voltado a áudio e reconhecimento de fala.',
  },
  {
    id: 's3-q50',
    cenario:
      'Um desenvolvedor quer testar uma nova família de modelos de texto e embeddings da própria AWS dentro do Amazon Bedrock.',
    pergunta: 'Qual família de modelos nativos da AWS atende texto, embeddings e geração de imagens no Bedrock?',
    alternativas: [
      
      'Amazon Polly',
      'Amazon Titan',
      'Amazon Transcribe',
      'Amazon Kendra',
    ],
    respostaCorreta: 1,
    explicacao:
      'Os modelos Amazon Titan oferecem capacidades para texto, embeddings e imagens diretamente no Amazon Bedrock.',
  },
  {
    id: 's3-q51',
    cenario:
      'Uma equipe está escolhendo entre três opções de busca de hiperparâmetros de treinamento: testar todas as combinações, sortear combinações ou usar resultados anteriores para guiar o próximo teste.',
    pergunta: 'Quais são respectivamente essas três estratégias de otimização de hiperparâmetros?',
    alternativas: [
      
      'Busca em grade (Grid), busca aleatória (Random) e busca Bayesiana',
      'Zero-shot, One-shot e Few-shot',
      'Supervisionada, Não supervisionada e Por reforço',
      'Batch, Tempo Real e Serverless',
    ],
    respostaCorreta: 0,
    explicacao:
      'Grid Search testa todas as combinações da grade, Random Search sorteia combinações e a busca Bayesiana usa histórico anterior para escolher os próximos testes.',
  },
  {
    id: 's3-q52',
    cenario:
      'Uma empresa percebe que um modelo de linguagem responde com informações desatualizadas sobre eventos recentes posteriores ao lançamento do modelo.',
    pergunta: 'Qual limitação inerente dos LLMs explica esse comportamento?',
    alternativas: [
      
      'Excesso de camadas convolucionais',
      'Uso de Amazon Aurora pgvector',
      'Aplicação de early stopping durante a inferência',
      'Data de corte do treinamento e ausência de pesquisa nativa em tempo real na internet',
    ],
    respostaCorreta: 3,
    explicacao:
      'LLMs têm uma data de corte do treinamento e não pesquisam na internet em tempo real por conta própria sem ferramentas externas/RAG.',
  },
  {
    id: 's3-q53',
    cenario:
      'Um aplicativo de notícias precisa analisar o sentimento de comentários (positivo, negativo ou neutro) em um pipeline estruturado.',
    pergunta: 'Qual sequência representa o fluxo típico de análise de sentimento em NLP?',
    alternativas: [
      
      'Treinamento em GPU -> KMS -> PrivateLink -> Polly',
      'Tokenização -> regressão linear -> K-means -> A2I',
      'Pré-processamento -> classificação -> saída -> agregação',
      'Batch Transform -> SMOTE -> CloudTrail -> Artifact',
    ],
    respostaCorreta: 2,
    explicacao:
      'O fluxo de análise de sentimento segue pré-processamento do texto, classificação da polaridade, geração da saída e agregação dos resultados.',
  },
  {
    id: 's3-q54',
    cenario:
      'Em uma arquitetura de áudio e texto na AWS, ligações gravadas são transcritas, analisadas quanto ao sentimento e respondidas em voz sintética.',
    pergunta: 'Qual é a ordem correta dos serviços nesse pipeline?',
    alternativas: [
      
      'Áudio -> Amazon Polly -> Amazon Textract -> Amazon Transcribe',
      'Áudio -> Amazon Transcribe -> Amazon Comprehend -> Amazon Polly',
      'Áudio -> Amazon Comprehend -> Amazon Translate -> Amazon Kendra',
      'Áudio -> Amazon Rekognition -> Amazon Lex -> Amazon Fraud Detector',
    ],
    respostaCorreta: 1,
    explicacao:
      'O pipeline encadeia Amazon Transcribe (áudio para texto), Amazon Comprehend (análise do texto) e Amazon Polly (texto para voz).',
  },
  {
    id: 's3-q55',
    cenario:
      'Um time de auditoria detectou que um instrumento de coleta registrou sistematicamente valores distorcidos para um grupo específico de usuários antes mesmo do treino.',
    pergunta: 'Qual tipo de viés decorre dessa falha na coleta ou medição dos dados?',
    alternativas: [
      
      'Viés de medição',
      'Viés de confirmação',
      'Alucinação generativa',
      'Cold start serverless',
    ],
    respostaCorreta: 0,
    explicacao:
      'O viés de medição ocorre quando há falhas ou distorções sistemáticas na forma como os dados são medidos ou coletados.',
  },
  {
    id: 's3-q56',
    cenario:
      'Um invasor consulta repetidamente um modelo em produção para descobrir se o registro de um determinado paciente fez parte do conjunto de treinamento original.',
    pergunta: 'Como é chamado esse ataque de segurança contra modelos de ML?',
    alternativas: [
      
      'Prompt chaining',
      'Transfer learning',
      'Data augmentation',
      'Inferência de membros (Membership Inference)',
    ],
    respostaCorreta: 3,
    explicacao:
      'Ataques de inferência de membros tentam deduzir se um registro específico esteve presente nos dados de treinamento do modelo.',
  },
  {
    id: 's3-q57',
    cenario:
      'Durante o treinamento colaborativo, um agente malicioso injeta amostras adulteradas nos dados de treino para corromper as futuras previsões do modelo.',
    pergunta: 'Qual ameaça de Security está ocorrendo nesse caso?',
    alternativas: [
      
      'Viés do observador',
      'Underfitting por poucas épocas',
      'Envenenamento de dados (Data Poisoning)',
      'PII indireta',
    ],
    respostaCorreta: 2,
    explicacao:
      'O envenenamento de dados consiste em inserir dados adulterados no treinamento para degradar ou manipular o comportamento do modelo.',
  },
  {
    id: 's3-q58',
    cenario:
      'Uma empresa europeia e global precisa garantir que seus prompts e dados enviados ao Amazon Bedrock não saiam das regiões autorizadas pela legislação local.',
    pergunta: 'Qual preocupação de governança e privacidade trata da localização geográfica onde os dados são processados e armazenados?',
    alternativas: [
      
      'Janela de contexto',
      'Residência de dados',
      'Regularização L2',
      'Top-k sampling',
    ],
    respostaCorreta: 1,
    explicacao:
      'A residência de dados define em quais regiões geográficas os dados e logs podem ser armazenados e processados para atender requisitos legais.',
  },
  {
    id: 's3-q59',
    cenario:
      'Uma equipe de segurança revisa as permissões de uma aplicação que invoca modelos no Amazon Bedrock e encontra políticas amplas permitindo acesso a todos os serviços da conta.',
    pergunta: 'Qual prática de IAM deve ser aplicada para reduzir a superfície de risco?',
    alternativas: [
      
      'Criar uma IAM Role personalizada aplicando o princípio do menor privilégio',
      'Substituir a Role por credenciais do usuário raiz no código',
      'Desabilitar TLS em trânsito para ganhar latência',
      'Remover todos os logs do CloudTrail',
    ],
    respostaCorreta: 0,
    explicacao:
      'Deve-se configurar uma IAM Role personalizada com o princípio do menor privilégio, liberando apenas as ações e modelos necessários.',
  },
  {
    id: 's3-q60',
    cenario:
      'Um arquiteto resume as quatro macroetapas do ciclo de vida de Machine Learning para alinhar os times de produto, dados e operações.',
    pergunta: 'Qual sequência representa corretamente as quatro macroetapas do ciclo de vida de ML?',
    alternativas: [
      
      'Tokenizar -> Traduzir -> Rotular -> Expirar',
      'Aumentar -> Comprimir -> Criptografar -> Apagar',
      'Zero-shot -> Few-shot -> ReAct -> Jailbreak',
      'Definir -> Desenvolver -> Implantar -> Monitorar',
    ],
    respostaCorreta: 3,
    explicacao:
      'O ciclo de vida de Machine Learning segue as quatro macroetapas: Definir, Desenvolver, Implantar e Monitorar.',
  },
];

export const SIMULATORS: SimulatorSet[] = [
  {
    id: 'simulado-1',
    titulo: 'Simulado 1 — Fundamentos e Prática Essencial',
    descricao:
      '20 questões baseadas nos slides oficiais cobrindo fundamentos de IA, embeddings, inferência, métricas, engenharia de prompt e serviços AWS.',
    tempoLimiteMinutos: 30,
    questoes: SIMULADO_1_QUESTOES,
  },
  {
    id: 'simulado-2',
    titulo: 'Simulado 2 — Serviços AWS, Técnicas de ML e MLOps',
    descricao:
      '40 questões de cenários práticos sobre algoritmos de ML, avaliação de modelos, serviços gerenciados de linguagem, visão, busca e MLOps.',
    tempoLimiteMinutos: 60,
    questoes: SIMULADO_2_QUESTOES,
  },
  {
    id: 'simulado-3',
    titulo: 'Simulado 3 — Exame Completo (Bedrock, IA Responsável e Segurança)',
    descricao:
      '60 questões completas cobrindo todo o conteúdo dos encontros, incluindo fine-tuning, consumo no Bedrock, viés, explicabilidade, guardrails e governança.',
    tempoLimiteMinutos: 90,
    questoes: SIMULADO_3_QUESTOES,
  },
];
