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
  teoria: string[];
  resumo: string[];
  checkpoint: ModuleCheckpoint;
}

export const MODULES: ModuleItem[] = [
  {
    id: 'modulo-1-fundamentos-ia',
    titulo: 'Módulo 1: Fundamentos de IA, ML, DL e IA Generativa',
    objetivo:
      'Compreender a hierarquia entre Inteligência Artificial, Machine Learning, Deep Learning e IA Generativa, além do funcionamento básico de redes neurais, LLMs, SLMs e embeddings.',
    teoria: [
      'A Inteligência Artificial (IA) é o campo amplo que engloba sistemas capazes de realizar tarefas que normalmente exigem inteligência humana. Dentro dela está o Machine Learning (ML), em que algoritmos aprendem padrões a partir de dados sem programação explícita de cada regra.',
      'O aprendizado de máquina divide-se em três abordagens principais: aprendizado supervisionado (com exemplos rotulados), aprendizado não supervisionado (encontra padrões sem rótulos) e aprendizado por reforço (aprende por tentativa e erro usando recompensas e penalidades).',
      'O Deep Learning (DL) é um subconjunto do ML baseado em redes neurais profundas com múltiplas camadas ocultas, muito eficaz para imagens, áudio, vídeo e texto. Já a IA Generativa cria conteúdo novo, como textos, imagens, áudio, vídeo, código e dados sintéticos.',
      'Uma rede neural possui camada de entrada, camadas ocultas e camada de saída com pesos ajustáveis. Seu ciclo de aprendizado ocorre em quatro etapas: recebe dados, faz uma previsão, compara com o valor esperado e ajusta os pesos para reduzir o erro. Entre os tipos estão redes Feedforward, CNNs (imagens/dados espaciais), RNNs (sequências) e Transformers (linguagem natural).',
      'Cinco conceitos centrais conectam a prática: Modelo (a receita aprendida), Algoritmo (o método usado, como regressão, árvores ou redes neurais), Treinamento (etapa pontual de alto custo com GPUs e dados massivos), Inferência (uso contínuo do modelo após o treino, em tempo real ou lote) e LLMs.',
      'Modelos de Linguagem Grandes (LLMs) têm bilhões de parâmetros treinados em trilhões de tokens, preveem o próximo token e não pesquisam na internet em tempo real por conta própria. Suas limitações incluem alucinação, data de corte do treinamento, custo e riscos de privacidade/viés. Modelos Pequenos (SLMs) têm de milhões a poucos bilhões de parâmetros, são rápidos, baratos e ideais para tarefas focadas, baixa latência, privacidade e hardware limitado ou local.',
      'A arquitetura Transformer (2017) trouxe atenção seletiva (pondera a relevância de tokens anteriores) e processamento paralelo. Embeddings representam conceitos como vetores numéricos: significados semelhantes ficam próximos no espaço vetorial (por exemplo, rei, rainha e trono próximos entre si e distantes de carro).',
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
    teoria: [
      'Modelos de embedding transformam entradas em vetores numéricos. Existem embeddings de texto, de imagem e embeddings multimodais, que colocam texto e imagem no mesmo espaço vetorial para permitir comparações e buscas entre modalidades. Já a geração multimodal produz conteúdo novo em outra modalidade.',
      'No processamento de texto, o conteúdo passa por tokenização (quebra em palavras, subpalavras ou unidades linguísticas). Técnicas clássicas incluem Bag-of-words (ignora a ordem das palavras) e contagem de frequência (TF-IDF).',
      'A janela de contexto é a memória de curto prazo do modelo, limitando a soma de tokens de entrada e saída em uma única requisição. Para documentos maiores que a janela, divide-se o texto em intervalos (chunks), base da técnica de RAG.',
      'Dados estruturados seguem formato tabular e usam bancos relacionais com SQL. Dados não estruturados (textos, áudios, imagens e vídeos) costumam ficar em data lakes ou armazenamento de objetos e utilizam busca semântica por embeddings. O Amazon Aurora PostgreSQL com extensão pgvector permite armazenar vetores e consultar dados SQL juntos.',
      'Para rotular dados supervisionados, a AWS oferece o Amazon SageMaker Ground Truth (serviço gerenciado que combina rotuladores humanos e automação) e o Amazon Mechanical Turk (força de trabalho humana sob demanda paga por tarefa, chamada de human intelligence tasks).',
      'Além dos três tipos clássicos de ML, há o aprendizado federado (treina de forma distribuída sem mover os dados locais, preservando privacidade) e o aprendizado por transferência (reaproveita conhecimento de um modelo pré-treinado para nova tarefa sem começar do zero).',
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
    teoria: [
      'As tarefas clássicas de Machine Learning agrupam-se em três famílias principais: Regressão (responde "Quanto?", prevendo valores numéricos contínuos), Classificação (responde "Qual categoria?") e Clustering (responde "Quem se parece com quem?", agrupando sem rótulos).',
      'Na Regressão, a Regressão Linear busca a reta que minimiza o erro entre previsão e valor real. Já as Árvores de Decisão usam nós (perguntas), ramos e folhas, capturando relações não lineares, embora árvores muito profundas corram risco de sobreajuste.',
      'Na Classificação binária (duas classes), o limiar de decisão controla a sensibilidade: um limiar baixo torna o modelo mais sensível (mais alarmes falsos) e um limiar alto o torna mais conservador. Na classificação multiclasse (três ou mais classes), escolhe-se a classe com maior probabilidade.',
      'O algoritmo K-NN classifica um ponto observando seus K vizinhos mais próximos: um K pequeno fica sensível a ruídos, enquanto um K grande perde sensibilidade local. O XGBoost constrói árvores em sequência em que cada nova árvore corrige os erros das anteriores, oferecendo alta precisão em dados tabulares e também sendo aplicado em problemas de Ranking.',
      'No Clustering, o algoritmo K-means cria K grupos baseados em centróides. O processo segue cinco passos: definir K, escolher posições iniciais, atribuir pontos ao centróide mais próximo, atualizar centróides e repetir até estabilizar. Ele é sensível à escala dos dados e à escolha de K.',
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
    teoria: [
      'A AWS e o SageMaker oferecem quatro modos principais de inferência. A inferência em lote (Batch Transform) processa grandes volumes de forma agendada, sem necessidade de resposta imediata, com menor custo por previsão.',
      'A inferência em tempo real mantém um endpoint contínuo para respostas em milissegundos, com custo mais alto. A inferência assíncrona processa requisições em segundo plano, sendo indicada para payloads grandes (como arquivos de até 1 GB) e tempos longos de processamento.',
      'A inferência Serverless (SageMaker Serverless Inference) escala automaticamente conforme a demanda e não cobra quando ociosa, sendo ideal para workloads intermitentes ou de baixo volume, embora possa apresentar cold start.',
      'Na avaliação de classificação, a Matriz de Confusão organiza Verdadeiro Positivo (VP), Falso Positivo (FP), Falso Negativo (FN) e Verdadeiro Negativo (VN). A Acurácia (VP+VN)/total pode enganar quando as classes são desbalanceadas.',
      'A Precisão = VP/(VP+FP) foca em reduzir falsos positivos. O Recall = VP/(VP+FN) foca em reduzir falsos negativos. O F1 Score é a média harmônica entre Precisão e Recall, ideal para dados desbalanceados. A curva AUC varia de 0,5 (aleatório) a 1,0 (excelente).',
      'Para regressão, o MAE mede o erro absoluto médio na mesma unidade dos dados. Além das métricas técnicas, avaliam-se métricas de negócio como ROI, custo e impacto operacional.',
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
    teoria: [
      'Em modelos de regressão, o erro é a diferença entre o valor previsto e o valor real. O MSE (Erro Quadrático Médio) eleva o erro ao quadrado, tornando-se muito sensível a outliers e ficando na unidade ao quadrado.',
      'O RMSE é a raiz quadrada do MSE. Por retornar o erro na mesma unidade original da variável prevista, é frequentemente preferido em relatórios executivos e técnicos.',
      'O R² (coeficiente de determinação) indica o quanto o modelo explica a variância dos dados: 1 representa ajuste perfeito, 0 equivale a prever sempre a média e valores menores que 0 indicam desempenho pior que a média. Ele deve ser analisado em conjunto com o RMSE.',
      'Para explicabilidade de modelos, os Gráficos de Dependência Parcial (PDPs) mostram o efeito médio de uma variável específica nas previsões do modelo, aumentando a transparência em relatórios.',
      'Em infraestrutura AWS dedicada a IA, as instâncias Amazon EC2 série Trainium (Trn) são projetadas para treinamento em larga escala com eficiência energética e menor custo. Já as instâncias Amazon EC2 série Inferentia (Inf) são otimizadas para inferência em produção com baixa latência e menor custo.',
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
    teoria: [
      'A IA agrega valor real quando há grande volume de dados, necessidade de decisões rápidas ou em escala, problemas em que regras fixas não bastam e retorno sobre investimento (ROI) claro.',
      'Por outro lado, não se deve usar IA quando uma regra fixa bem definida resolve o problema, o ROI é baixo, os dados são insuficientes ou ruins, ou há decisões críticas sem supervisão humana.',
      'A Engenharia de Prompt guia a resposta do modelo sem alterar seus pesos. As técnicas incluem Zero-shot (sem exemplos), One-shot (um exemplo) e Few-shot (poucos exemplos rotulados no prompt para ensinar o padrão esperado).',
      'Para raciocínio complexo, usa-se Chain-of-Thought ("pense passo a passo"). Já o encadeamento de prompts divide uma tarefa grande em etapas sequenciais (como Extrair -> Resumir -> Traduzir -> Formatar). O padrão ReAct combina Pensar, Agir e Observar em ciclos.',
      'Alucinação ocorre quando o modelo gera respostas plausíveis na forma, porém factualmente incorretas ou inventadas. Para mitigar alucinações, forneça contexto rico, crie prompts específicos, aplique validação humana e utilize padrões como ReAct.',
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
    teoria: [
      'A IA abrange subcampos como Machine Learning, Deep Learning, Visão Computacional, Processamento de Linguagem Natural (NLP), Robótica e Sistemas Especialistas.',
      'Redes Adversariais Generativas (GANs) colocam um Gerador e um Discriminador em competição para criar dados sintéticos realistas, úteis em aumento de dados (data augmentation) e restauração de imagens.',
      'Na Visão Computacional, tarefas comuns incluem classificação de imagens, detecção de objetos, reconhecimento facial, segmentação, análise de cenas e reconhecimento de texto.',
      'O Amazon Rekognition oferece análise visual pronta via API (objetos, rostos, emoções, moderação, texto e vídeo). Quando a empresa precisa identificar itens específicos do seu negócio, o Rekognition Custom Labels permite coletar imagens, rotular, treinar, avaliar e publicar modelos customizados.',
      'O NLP e a Análise de Sentimento identificam polaridade (positiva, negativa ou neutra) seguindo o fluxo: pré-processamento -> classificação -> saída -> agregação.',
      'Na segurança de acesso aos serviços de IA da AWS, siga o princípio do menor privilégio, utilize credenciais temporárias, separe responsabilidades, garanta rastreabilidade, faça rotação periódica, mantenha revogação rápida, use IAM Roles e habilite MFA — nunca salvando chaves fixas no código.',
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
    teoria: [
      'O Amazon Comprehend realiza análise de texto para extrair entidades, sentimento, frases-chave, tópicos recorrentes e classificação personalizada sem exigir treinamento prévio de modelos.',
      'Para o setor de saúde, o Amazon Comprehend Medical extrai condições clínicas (padrões ICD-10 e SNOMED CT), medicamentos (RxNorm), anatomia, procedimentos e dados sensíveis de pacientes (PHI, apoiando conformidade com LGPD e HIPAA). Já o AWS HealthScribe transcreve consultas e gera notas clínicas estruturadas (com foco em inglês e exigindo revisão clínica).',
      'O Amazon Polly converte texto em fala realista (Text-to-Speech), gerando áudios nos formatos MP3, OGG e PCM, com opções de motores Standard e Neural.',
      'O Amazon Transcribe realiza reconhecimento automático de fala para texto (Speech-to-Text), com recursos de identificação de falantes, vocabulário personalizado, filtros de conteúdo e marcações de tempo (timestamps).',
      'Esses serviços podem ser encadeados em pipelines completos: Áudio -> Amazon Transcribe -> Amazon Comprehend -> Amazon Polly.',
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
    teoria: [
      'O Amazon Textract extrai texto impresso, escrita manuscrita, formulários chave-valor, tabelas e respostas via Queries a partir de arquivos PDF, JPEG, PNG e TIFF.',
      'O Amazon Translate fornece tradução neural em tempo real ou em lote via S3, suportando terminologia personalizada e tradução ativa personalizada.',
      'O Amazon Personalize gera recomendações personalizadas usando interações de usuários e itens por filtragem colaborativa ou por conteúdo, com receitas prontas como User-Personalization, Similar-Items e Personalized-Ranking.',
      'O Amazon Fraud Detector combina Machine Learning e regras de negócio para avaliar transações em tempo real com pontuação de risco e detecção de anomalias.',
      'A família Amazon Q oferece o Amazon Q Developer (gera código, testes, refatoração em IDEs/CLI e rastreia referências e licenças open source) e o Amazon Q em QuickSight (cria análises e responde perguntas sobre dashboards em linguagem natural).',
      'O Amazon Lex cria chatbots de voz e texto usando tecnologia da Alexa baseada em intenções e slots. No Amazon Bedrock, os modelos Amazon Titan atendem texto, embeddings e imagens, enquanto a família Amazon Nova oferece modelos multimodais (Micro, Lite e Pro) para texto, imagem e vídeo. Para buscas combinadas (palavra-chave, semântica e vetorial) e logs com painéis e RAG, usa-se o Amazon OpenSearch Service.',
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
    teoria: [
      'O Amazon Kendra é um serviço de busca corporativa inteligente em linguagem natural que possui mais de 40 conectores nativos para fontes de dados e respeita as permissões de acesso dos usuários, diferenciando-se do OpenSearch por focar em pesquisa empresarial pronta.',
      'O ciclo de vida de Machine Learning segue quatro macroetapas: Definir -> Desenvolver -> Implantar -> Monitorar. Já o pipeline operacional detalha cinco fases: Coleta -> Preparação (que consome de 60% a 80% do tempo) -> Treinamento -> Avaliação -> Implantação.',
      'Antes de treinar modelos, realiza-se coleta contínua e Análise Exploratória de Dados (EDA) com ferramentas como Pandas, Matplotlib, Seaborn e Data Wrangler para entender distribuições e anomalias.',
      'O Amazon SageMaker Data Wrangler agiliza a preparação com mais de 300 transformações visuais. O Amazon SageMaker Feature Store armazena atributos em modos online e offline, garantindo consistência entre treinamento e inferência.',
      'Após o deploy em produção, o Amazon SageMaker Model Monitor monitora continuamente o modelo contra uma linha de base (baseline), detectando desvio de dados (data drift) e degradação de qualidade.',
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
    teoria: [
      'O preparo antes do treino inclui pré-processamento, engenharia de atributos e Data Augmentation: SMOTE para dados tabulares, rotação e recorte para imagens, sinônimos e paráfrases para texto, e variação de ruído ou tom para áudio.',
      'Datasets de benchmark públicos ajudam a avaliar modelos e vieses com menor esforço, como ImageNet (imagens), GLUE e MMLU (linguagem), COCO (visão/objetos) e LibriSpeech (áudio/fala).',
      'As estratégias de adaptação incluem: pré-treino do zero, pré-treino continuado (com dados não rotulados do domínio para melhorar o desempenho ao longo do tempo), fine-tuning completo ou eficiente (LoRA e PEFT), Instruction tuning, RLHF (alinhamento com feedback humano) e Few-shot.',
      'Os hiperparâmetros de treinamento incluem taxa de aprendizado, tamanho do batch, número de épocas e regularização, ajustados por busca em grade (Grid), aleatória (Random) ou Bayesiana. Poucas épocas causam underfitting; épocas demais geram overfitting, mitigado com early stopping, dropout, regularização e data augmentation.',
      'Na inferência de LLMs, os hiperparâmetros controlam a geração: Temperatura (valores menores tornam as respostas mais determinísticas e uniformes; valores maiores aumentam a criatividade), Top-k, Top-p e Máximo de tokens.',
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
    teoria: [
      'A dívida técnica em ML pode ser estratégica, acidental ou causada por evolução ao longo do tempo, manifestando-se no código, nos dados e nos modelos.',
      'O Amazon Bedrock é o serviço totalmente gerenciado para construir aplicações de IA generativa com modelos como Claude, Llama, Amazon Titan e Amazon Nova. Ele oferece Guardrails, Agents, Knowledge Bases e um Playground para testes interativos (cujo uso também consome tokens).',
      'No consumo Sob Demanda (On-Demand), paga-se por tokens processados de forma variável conforme o uso. Para tarefas sem urgência, a inferência em lote (Batch) custa cerca de 50% menos. Há ainda opções como Priority e Flex conforme prioridade de processamento.',
      'Na Capacidade Provisionada (Provisioned Throughput), contratam-se unidades de modelo em compromissos de 1 ou 6 meses (ou por hora em modelos base suportados), com cobrança fixa mesmo sem uso. Ela é obrigatória para executar modelos customizados por fine-tuning e garante latência estável para altos volumes previsíveis.',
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
    teoria: [
      'A IA Responsável apoia-se em pilares essenciais: Imparcialidade (fairness), Inclusão, Robustez, Segurança, Veracidade (combate à alucinação), Explicabilidade e Transparência.',
      'Diferentes vieses podem comprometer sistemas de IA: viés de amostragem (dados não representam a população), viés de medição (falha na coleta), viés do observador e viés de confirmação.',
      'Práticas responsáveis exigem design centrado no ser humano e mitigação de riscos como plágio e toxicidade. Para fluxos sensíveis com baixa confiança do modelo, aplica-se Human-in-the-Loop (HITL) com o Amazon Augmented AI (Amazon A2I).',
      'A explicabilidade usa técnicas como SHAP e LIME para mostrar quais atributos influenciaram uma decisão. Na AWS, o Amazon SageMaker Clarify atua durante o desenvolvimento (pré-treino e pós-treino) para detectar vieses e explicar previsões, enquanto o SageMaker Model Monitor vigia desvios em produção.',
      'Os Amazon SageMaker Model Cards documentam finalidade, métricas, limitações e uso pretendido de um modelo em um registro centralizado para governança.',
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
    teoria: [
      'Em IA, Safety trata de evitar danos não intencionais (como toxicidade e alucinações), enquanto Security protege contra ataques maliciosos, como envenenamento de dados, roubo de modelo e inferência de membros. A criptografia usa AWS KMS em repouso, TLS em trânsito e enclaves seguros quando necessário.',
      'Ataques comuns incluem Prompt Injection (direta, no prompt do usuário, ou indireta, oculta em documentos externos lidos pelo modelo) e Jailbreak (tentativa de contornar regras de segurança do modelo). O Amazon Bedrock Guardrails bloqueia conteúdos indesejados na entrada e saída, mascara PII e verifica fundamentação (grounding).',
      'Dados Pessoais Identificáveis (PII) dividem-se em diretos (CPF, nome completo, e-mail) e indiretos (combinação de atributos que identifica alguém), exigindo atenção à residência de dados.',
      'Para auditoria, o Logging de invocação de modelos no Bedrock vem desligado por padrão e grava prompts e respostas no S3 ou CloudWatch; já o AWS CloudTrail registra quem chamou qual API. Deve-se aplicar IAM Roles personalizadas com menor privilégio, políticas de ciclo de vida no S3 e isolamento de rede com AWS PrivateLink e VPC Endpoints.',
      'Na governança e conformidade, destacam-se frameworks como NIST AI RMF, ISO/IEC 42001, EU AI Act e o AWS Well-Architected Framework, além do AWS Artifact para acessar relatórios e certificações de conformidade sob demanda.',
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
