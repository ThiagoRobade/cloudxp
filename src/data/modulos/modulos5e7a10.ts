import type { Encontro } from './types';

export const modulo5: Encontro = {
  id: 'encontro-5',
  titulo: 'Módulo 5: Avaliação e Infraestrutura AWS',
  descricao: 'MSE, RMSE, R², gráficos PDP e instâncias EC2 Trainium e Inferentia.',
  icone: 'FiServer',
  corDestaque: '#D97706',
  totalLicoes: 0,
  licoes: [],
  simulado: [
    {
      id: 'e5-s1',
      cenario:
        'Uma empresa de energia prevê a carga elétrica horária em megawatts (MW). Desvios pequenos de 1 a 2 MW são toleráveis, mas erros extremos acima de 30 MW obrigam o acionamento emergencial de usinas térmicas caríssimas.',
      pergunta: 'Qual métrica de regressão expressa o erro na mesma unidade original (MW) e penaliza desproporcionalmente erros extremos (outliers)?',
      alternativas: [
        'RMSE (Root Mean Squared Error)',
        'Acurácia binária',
        'ROUGE-L',
        'R² negativo',
      ],
      correta: 0,
      explicacao:
        'O RMSE eleva os erros ao quadrado antes de calcular a média (penalizando fortemente desvios grandes/outliers) e extrai a raiz quadrada ao final, devolvendo o resultado na mesma unidade da variável alvo (MW).',
    },
    {
      id: 'e5-s2',
      cenario:
        'Ao apresentar um modelo de precificação imobiliária para executivos não técnicos, o cientista de dados informa que o coeficiente de determinação R² no conjunto de teste foi igual a 0,88.',
      pergunta: 'Qual é a interpretação estatística correta de um R² = 0,88?',
      alternativas: [
        'O modelo explica 88% da variabilidade dos preços reais em relação à média dos dados',
        'O modelo erra exatamente R$ 88,00 em todas as casas avaliadas',
        'O modelo possui 88 camadas ocultas na rede neural',
        '88% das instâncias EC2 ficaram ociosas durante o treinamento',
      ],
      correta: 0,
      explicacao:
        'O R² (coeficiente de determinação) mede a proporção da variância da variável dependente que é explicada pelas variáveis independentes do modelo (0,88 = 88% da variância explicada).',
    },
    {
      id: 'e5-s3',
      cenario:
        'Um comitê de risco bancário exige visualizar como a probabilidade prevista de inadimplência varia marginalmente conforme a variável "comprometimento de renda" sobe de 10% para 60%, mantendo o efeito médio das demais variáveis.',
      pergunta: 'Qual ferramenta visual de interpretabilidade global representa diretamente essa relação marginal?',
      alternativas: [
        'Partial Dependence Plot (Gráfico de Dependência Parcial — PDP)',
        'Matriz de Confusão binária simples',
        'Tokenizador Byte-Pair Encoding',
        'Curva de Learning Rate Decay',
      ],
      correta: 0,
      explicacao:
        'Os Partial Dependence Plots (PDPs), gerados inclusive pelo Amazon SageMaker Clarify, mostram o efeito marginal médio de uma ou duas features sobre o resultado previsto por um modelo de ML.',
    },
    {
      id: 'e5-s4',
      cenario:
        'Um laboratório de IA precisa pré-treinar um Foundation Model de 30 bilhões de parâmetros na AWS utilizando dezenas de nós interconectados e deseja reduzir em até 50% o custo de treinamento frente a instâncias equivalentes baseadas em GPUs tradicionais.',
      pergunta: 'Qual família de instâncias Amazon EC2 foi projetada pela AWS especificamente para esse tipo de treinamento distribuído?',
      alternativas: [
        'Amazon EC2 Trn1 / Trn2 (equipadas com aceleradores AWS Trainium e rede EFA)',
        'Amazon EC2 T3.micro (propósito geral burstable)',
        'Amazon EC2 Inf2 (otimizada exclusivamente para inferência)',
        'Amazon EC2 R6g (memória para cache relacional sem acelerador de IA)',
      ],
      correta: 0,
      explicacao:
        'As instâncias EC2 Trn1 e Trn2 usam chips proprietários AWS Trainium combinados ao Elastic Fabric Adapter (EFA) de ultrabaixa latência para treinamento distribuído de modelos de Deep Learning e FMs com economia significativa.',
    },
    {
      id: 'e5-s5',
      cenario:
        'Após concluir o treinamento de um modelo baseado em PyTorch, uma empresa de e-commerce quer implantá-lo em produção para atender 40 mil requisições por segundo com o menor custo por inferência e alta eficiência energética.',
      pergunta: 'Qual família de instâncias e SDK oficial da AWS permitem compilar e servir esse modelo em silício dedicado de inferência?',
      alternativas: [
        'Instâncias Amazon EC2 Inf2 (AWS Inferentia2) compiladas com o AWS Neuron SDK',
        'Instâncias Amazon EC2 C5 compiladas com driver de fita magnética',
        'Amazon S3 Glacier com consultas Athena em lote diário',
        'AWS CloudFormation sem aceleradores de hardware',
      ],
      correta: 0,
      explicacao:
        'As instâncias Inf2 (AWS Inferentia2) oferecem alto throughput e menor custo por inferência para LLMs e visão computacional, utilizando o AWS Neuron SDK integrado nativamente a PyTorch e TensorFlow.',
    },
    {
      id: 'e5-s6',
      cenario:
        'Um time executa treinamentos distribuídos multi-nó (AllReduce de gradientes) em um cluster de instâncias EC2 P5 (GPUs NVIDIA H100) e percebe gargalo severo na troca de gradientes pela pilha TCP/IP tradicional.',
      pergunta: 'Qual interface de rede da AWS habilita comunicação OS-bypass de baixíssima latência entre nós de treinamento de ML?',
      alternativas: [
        'Elastic Fabric Adapter (EFA)',
        'Amazon Route 53 DNS Failover',
        'AWS Direct Connect de 50 Mbps',
        'NAT Gateway público compartilhado',
      ],
      correta: 0,
      explicacao:
        'O Elastic Fabric Adapter (EFA) utiliza bypass de sistema operacional (RDMA/Libfabric) para acelerar drasticamente comunicações coletivas (NCCL) entre GPUs e chips Trainium em treinamentos distribuídos.',
    },
    {
      id: 'e5-s7',
      cenario:
        'Uma equipe de ciência de dados possui um job de treinamento no SageMaker que dura 10 horas, mas não tem prazo rígido de término no mesmo turno e deseja economizar até 90% em computação sem perder o progresso caso ocorra interrupção.',
      pergunta: 'Qual configuração atende a esse objetivo com resiliência automática?',
      alternativas: [
        'Habilitar SageMaker Managed Spot Training configurando gravação periódica de checkpoints em um bucket Amazon S3',
        'Contratar instâncias reservadas de 3 anos para rodar um único experimento',
        'Desligar o salvamento de pesos e rodar em AWS Lambda com timeout de 15 minutos',
        'Usar SageMaker Serverless Inference para treinar o modelo',
      ],
      correta: 0,
      explicacao:
        'O Managed Spot Training aproveita capacidade EC2 Spot ociosa com até 90% de desconto; ao configurar checkpoints no Amazon S3, o SageMaker retoma automaticamente do último ponto salvo em vez de reiniciar do zero.',
    },
    {
      id: 'e5-s8',
      cenario:
        'Ao comparar dois modelos de regressão para estimar o tempo de entrega em minutos, o analista nota que o MSE do Modelo A é 36 minutos² e precisa reportar o desvio na escala compreensível de minutos sem distorcer outliers com peso quadrático.',
      pergunta: 'Qual característica diferencia o MAE do MSE nessa análise?',
      alternativas: [
        'O MAE calcula a média dos erros absolutos já na unidade original (minutos) e é mais robusto contra outliers extremos que o MSE',
        'O MAE eleva todos os erros à quarta potência',
        'O MSE só pode ser usado em problemas de classificação binária',
        'O MAE varia obrigatoriamente entre -1 e +1 como o cosseno',
      ],
      correta: 0,
      explicacao:
        'Enquanto o MSE expressa unidades ao quadrado (minutos²) e amplifica outliers, o MAE mede a distância absoluta média diretamente na unidade real (minutos), tratando todos os desvios de forma linear.',
    },
    {
      id: 'e5-s9',
      cenario:
        'Uma empresa deseja implantar rapidamente um modelo open-source pré-treinado (como Llama ou Falcon) em um endpoint dedicado dentro de sua VPC, sem escrever código de contêiner Docker nem scripts de treino.',
      pergunta: 'Qual catálogo integrado do Amazon SageMaker AI fornece centenas de modelos prontos para deploy em um clique ou ajuste fino?',
      alternativas: [
        'Amazon SageMaker JumpStart',
        'Amazon SageMaker Data Wrangler',
        'AWS Artifact',
        'Amazon Mechanical Turk',
      ],
      correta: 0,
      explicacao:
        'O Amazon SageMaker JumpStart é o hub de modelos e soluções pré-construídas do SageMaker AI, permitindo implantar ou ajustar Foundation Models abertos e algoritmos clássicos rapidamente em infraestrutura dedicada.',
    },
    {
      id: 'e5-s10',
      cenario:
        'Um engenheiro de ML precisa escolher entre instâncias EC2 baseadas em CPU (família C7i) e aceleradores GPU/Inferentia para servir um modelo XGBoost tabular leve com apenas 40 árvores rasas e baixa concorrência.',
      pergunta: 'Qual escolha segue o pilar de Otimização de Custos do AWS Well-Architected Framework?',
      alternativas: [
        'Utilizar instâncias baseadas em CPU otimizadas para computação (ou Serverless Inference), evitando superdimensionar GPUs caras desnecessárias para árvores tabulares leves',
        'Alocar obrigatoriamente 8 GPUs NVIDIA H100 (EC2 P5) para qualquer modelo XGBoost pequeno',
        'Comprar um cluster AWS Trainium dedicado para inferência tabular leve',
        'Armazenar o endpoint dentro do AWS Shield Advanced sem computação',
      ],
      correta: 0,
      explicacao:
        'Right-sizing é fundamental: modelos tabulares leves como árvores rasas executam com baixíssima latência e custo muito menor em CPUs modernas ou Serverless Inference, reservando GPUs/Inferentia para redes profundas e FMs.',
    },
  ],
};

export const modulo7: Encontro = {
  id: 'encontro-7',
  titulo: 'Módulo 7: Visão Computacional e Credenciais',
  descricao: 'GANs, Amazon Rekognition, Custom Labels e boas práticas de IAM.',
  icone: 'FiEye',
  corDestaque: '#1E8E3E',
  totalLicoes: 0,
  licoes: [],
  simulado: [
    {
      id: 'e7-s1',
      cenario:
        'Uma rede social de compartilhamento de fotos precisa filtrar automaticamente imagens enviadas por usuários que contenham nudez explícita, violência gráfica ou símbolos de discurso de ódio antes da publicação, sem treinar modelos próprios.',
      pergunta: 'Qual funcionalidade gerenciada da AWS resolve diretamente esse requisito via API?',
      alternativas: [
        'Amazon Rekognition Content Moderation',
        'Amazon Comprehend Sentiment Analysis',
        'Amazon Polly Neural TTS',
        'AWS Secrets Manager Rotation',
      ],
      correta: 0,
      explicacao:
        'O Amazon Rekognition Content Moderation utiliza modelos de visão computacional pré-treinados para detectar conteúdo impróprio, violento ou inseguro em imagens e vídeos com scores hierárquicos de confiança.',
    },
    {
      id: 'e7-s2',
      cenario:
        'Uma fabricante de tratores deseja identificar automaticamente 12 peças exclusivas de seu próprio catálogo industrial (com códigos internos de fundição) em fotos tiradas por mecânicos em campo, fornecendo apenas 80 fotos rotuladas por peça.',
      pergunta: 'Qual recurso permite adaptar o serviço gerenciado de visão da AWS para objetos específicos da empresa sem programar redes neurais do zero?',
      alternativas: [
        'Amazon Rekognition Custom Labels',
        'API padrão DetectLabels sem treinamento customizado',
        'Amazon Translate Custom Terminology',
        'Amazon Lex Slot Filling',
      ],
      correta: 0,
      explicacao:
        'O Amazon Rekognition Custom Labels usa Transfer Learning automatizado para treinar detectores de objetos e classificadores visuais específicos do negócio a partir de poucas dezenas ou centenas de imagens rotuladas.',
    },
    {
      id: 'e7-s3',
      cenario:
        'Em uma arquitetura generativa adversarial (GAN) treinada para sintetizar imagens médicas artificiais para aumento de dataset, duas redes neurais competem simultaneamente durante o treinamento.',
      pergunta: 'Quais são essas duas redes e qual é a função específica de cada uma?',
      alternativas: [
        'Gerador (cria amostras sintéticas realistas a partir de ruído) e Discriminador (avalia se cada amostra é real ou sintética)',
        'Encoder (tokeniza SQL) e Vector Store (executa busca BM25)',
        'Ator de voz (Polly) e Transcritor (Transcribe)',
        'Centróide K-Means e Árvore CART',
      ],
      correta: 0,
      explicacao:
        'Nas GANs (Generative Adversarial Networks), o Gerador aprende a produzir amostras cada vez mais verossímeis para enganar o Discriminador, enquanto o Discriminador aprimora sua capacidade de distinguir dados reais de falsos.',
    },
    {
      id: 'e7-s4',
      cenario:
        'Um desenvolvedor júnior salvou suas chaves estáticas `AWS_ACCESS_KEY_ID` e `AWS_SECRET_ACCESS_KEY` diretamente dentro do código Python de uma função AWS Lambda que invoca o Amazon Bedrock e subiu o repositório para o GitHub.',
      pergunta: 'Qual prática recomendada de segurança da AWS corrige imediatamente essa vulnerabilidade?',
      alternativas: [
        'Revogar as chaves expostas e atribuir uma IAM Execution Role com privilégio mínimo à função AWS Lambda (credenciais temporárias automáticas via STS)',
        'Apenas codificar as mesmas chaves em Base64 dentro do arquivo Python',
        'Compartilhar uma única Access Key do usuário Root entre todos os microsserviços',
        'Desativar o AWS CloudTrail para ocultar o uso da chave',
      ],
      correta: 0,
      explicacao:
        'Nunca se deve embutir credenciais estáticas de longo prazo no código! Serviços AWS (Lambda, EC2, ECS, SageMaker) devem assumir IAM Roles que fornecem credenciais temporárias rotacionadas automaticamente pelo AWS STS.',
    },
    {
      id: 'e7-s5',
      cenario:
        'Uma equipe precisa conceder permissão para que uma aplicação chame exclusivamente o modelo `anthropic.claude-3-5-sonnet` via `bedrock:InvokeModel`, impedindo que ela exclua Guardrails, altere buckets S3 ou invoque outros modelos caros.',
      pergunta: 'Qual princípio fundamental do AWS IAM está sendo aplicado nessa política?',
      alternativas: [
        'Princípio do Menor Privilégio (Least Privilege)',
        'Acesso Administrativo Global (`*:*`)',
        'Autenticação anônima pública',
        'Treinamento Federado irrestrito',
      ],
      correta: 0,
      explicacao:
        'O Princípio do Menor Privilégio restringe ações (`bedrock:InvokeModel`) e recursos (ARN exato do modelo ou Inference Profile) estritamente ao mínimo indispensável para a função operar.',
    },
    {
      id: 'e7-s6',
      cenario:
        'Uma construtora deseja verificar automaticamente por câmeras no canteiro de obras se todos os trabalhadores estão utilizando capacete, luvas e colete refletivo de proteção individual.',
      pergunta: 'Qual operação nativa pronta para uso do Amazon Rekognition atende a esse cenário de segurança do trabalho?',
      alternativas: [
        'Amazon Rekognition PPE Detection (DetectProtectiveEquipment)',
        'Amazon Rekognition Celebrity Recognition',
        'Amazon Textract AnalyzeExpense',
        'Amazon Kendra Faceted Search',
      ],
      correta: 0,
      explicacao:
        'A API DetectProtectiveEquipment do Amazon Rekognition identifica automaticamente Equipamentos de Proteção Individual (capacete, cobertura facial e proteção para as mãos) e indica quais partes do corpo estão cobertas.',
    },
    {
      id: 'e7-s7',
      cenario:
        'Um banco digital realiza onboarding remoto pedindo ao cliente uma selfie ao vivo no aplicativo e uma foto da CNH, precisando validar se o rosto da selfie pertence à mesma pessoa do documento e evitar fraudes com fotos impressas.',
      pergunta: 'Quais recursos do Amazon Rekognition cobrem essa verificação biométrica?',
      alternativas: [
        'CompareFaces combinada ao Amazon Rekognition Face Liveness',
        'Apenas DetectText sem análise facial',
        'Amazon Comprehend Entity Recognition',
        'SageMaker Batch Transform semanal',
      ],
      correta: 0,
      explicacao:
        'O Rekognition Face Liveness confirma em segundos que há uma pessoa real ao vivo diante da câmera (combatendo spoofing com fotos/vídeos), enquanto CompareFaces mede a similaridade biométrica com a foto do documento.',
    },
    {
      id: 'e7-s8',
      cenario:
        'Um cientista de dados acessa um notebook no Amazon SageMaker Studio e precisa ler apenas o prefixo `s3://empresa-ml-dados/treino/` sem conseguir listar nem baixar arquivos de `s3://empresa-ml-dados/rh-confidencial/`.',
      pergunta: 'Onde e como esse controle de acesso deve ser configurado?',
      alternativas: [
        'Na IAM Execution Role associada ao perfil de usuário do SageMaker Studio, restringindo o Resource ARN da política S3 ao prefixo `/treino/*`',
        'No prompt de sistema enviado ao LLM pedindo educadamente para não ler a pasta de RH',
        'Compartilhando a senha do usuário Root da conta AWS com permissão verbal',
        'Salvando um arquivo `.gitignore` dentro do bucket S3',
      ],
      correta: 0,
      explicacao:
        'No SageMaker Studio, cada perfil de usuário pode ter sua própria IAM Execution Role com políticas granulares por ARN e prefixo S3, garantindo isolamento real imposto pela infraestrutura AWS.',
    },
    {
      id: 'e7-s9',
      cenario:
        'Uma emissora esportiva possui 50 mil horas de vídeos gravados no Amazon S3 e deseja gerar automaticamente marcadores temporais indicando em quais segundos ocorrem trocas de cena, créditos finais e barras pretas para edição.',
      pergunta: 'Qual recurso do Amazon Rekognition Video automatiza essa detecção técnica de mídia?',
      alternativas: [
        'Amazon Rekognition Video Segment Detection (Shot & Technical Cue Detection)',
        'Amazon Polly SSML Newscaster',
        'Amazon Fraud Detector Online Fraud Insights',
        'AWS KMS Symmetric Encryption',
      ],
      correta: 0,
      explicacao:
        'A API Segment Detection do Amazon Rekognition Video detecta automaticamente cortes de tomada (shots), barras pretas, créditos de abertura/encerramento e cartelas de cor com timestamps precisos.',
    },
    {
      id: 'e7-s10',
      cenario:
        'Uma aplicação hospedada on-premises no datacenter próprio de um hospital precisa invocar temporariamente APIs do Amazon Rekognition e do Amazon Bedrock sem criar usuários IAM permanentes com chaves estáticas.',
      pergunta: 'Qual abordagem segue as práticas recomendadas de identidade federada da AWS?',
      alternativas: [
        'Utilizar AWS IAM Roles Anywhere (com certificados X.509) ou federação de identidade via AWS STS para obter credenciais temporárias de curta duração',
        'Gerar uma Access Key permanente sem rotação e enviá-la por e-mail para toda a equipe de TI',
        'Tornar o endpoint e os buckets S3 totalmente públicos na internet',
        'Embutir a senha do console do usuário Root no código-fonte local',
      ],
      correta: 0,
      explicacao:
        'Para cargas fora da AWS, o IAM Roles Anywhere ou federação OIDC/SAML com AWS STS emite credenciais temporárias de curto prazo, eliminando o risco operacional de chaves IAM estáticas permanentes.',
    },
  ],
};

export const modulo8: Encontro = {
  id: 'encontro-8',
  titulo: 'Módulo 8: Linguagem e Áudio na AWS',
  descricao: 'Comprehend, Comprehend Medical, HealthScribe, Polly e Transcribe.',
  icone: 'FiMic',
  corDestaque: '#7C3AED',
  totalLicoes: 0,
  licoes: [],
  simulado: [
    {
      id: 'e8-s1',
      cenario:
        'Uma empresa de e-commerce recebe 300 mil avaliações textuais por mês e quer extrair automaticamente o sentimento predominante (Positivo, Negativo, Neutro ou Misto), além de entidades como marcas e locais, sem gerenciar modelos.',
      pergunta: 'Qual serviço gerenciado de Processamento de Linguagem Natural (NLP) da AWS realiza essas extrações nativamente?',
      alternativas: [
        'Amazon Comprehend',
        'Amazon Polly',
        'Amazon Rekognition',
        'AWS Panorama',
      ],
      correta: 0,
      explicacao:
        'O Amazon Comprehend é o serviço gerenciado de NLP da AWS que extrai sentimento, sentimento direcionado (Targeted Sentiment), entidades, frases-chave, idioma e PII diretamente de textos.',
    },
    {
      id: 'e8-s2',
      cenario:
        'Uma rede hospitalar digitaliza anotações livres de evolução médica e precisa extrair dosagens, vias de administração, diagnósticos clínicos e códigos padronizados (como ICD-10-CM e RxNorm), além de detectar informações protegidas de saúde (PHI).',
      pergunta: 'Qual serviço especializado em domínio biomédico da AWS foi construído exatamente para essa tarefa?',
      alternativas: [
        'Amazon Comprehend Medical',
        'Amazon Comprehend padrão genérico sem ontologia clínica',
        'Amazon Personalize Trending-Now',
        'Amazon Forecast',
      ],
      correta: 0,
      explicacao:
        'O Amazon Comprehend Medical extrai entidades clínicas complexas (medicamentos, dosagens, exames, condições) de textos médicos não estruturados e vincula-as a ontologias como ICD-10-CM, RxNorm e SNOMED CT, além de detectar PHI.',
    },
    {
      id: 'e8-s3',
      cenario:
        'Uma plataforma de telemedicina quer gravar a conversa em áudio entre médico e paciente e gerar automaticamente uma nota clínica estruturada (queixa principal, histórico da moléstia atual e plano terapêutico) onde cada frase aponta para o trecho exato da transcrição.',
      pergunta: 'Qual serviço elegível à HIPAA combina reconhecimento de fala e IA generativa especificamente para documentação clínica?',
      alternativas: [
        'AWS HealthScribe',
        'Amazon Polly Standard Voices',
        'Amazon Rekognition Custom Labels',
        'Amazon Fraud Detector',
      ],
      correta: 0,
      explicacao:
        'O AWS HealthScribe transcreve diálogos médico-paciente (identificando os papéis do clínico e do paciente) e usa IA generativa para produzir notas clínicas preliminares estruturadas com rastreabilidade completa à transcrição.',
    },
    {
      id: 'e8-s4',
      cenario:
        'Um aplicativo educacional de audiolivros deseja converter capítulos em texto para fala realista e expressiva em português, controlando pausas dramáticas, ênfase e a pronúncia exata de siglas técnicas proprietárias.',
      pergunta: 'Qual serviço e padrão de marcação da AWS atendem a esses controles finos de síntese de voz?',
      alternativas: [
        'Amazon Polly (motores Neural/Generative) utilizando tags SSML e Pronunciation Lexicons',
        'Amazon Transcribe com Custom Vocabulary',
        'Amazon Textract Queries',
        'Amazon Kendra Thesaurus',
      ],
      correta: 0,
      explicacao:
        'O Amazon Polly converte texto em fala realista (Text-to-Speech) e suporta SSML (Speech Synthesis Markup Language) para pausas/respiração/velocidade e Lexicons para customizar pronúncias de siglas.',
    },
    {
      id: 'e8-s5',
      cenario:
        'Uma central de atendimento telefônico precisa converter milhões de gravações de voz em texto, separando automaticamente o que foi falado pelo atendente e pelo cliente e mascarando números de cartão de crédito falados na ligação.',
      pergunta: 'Qual serviço e recursos nativos da AWS atendem a esse pipeline de áudio?',
      alternativas: [
        'Amazon Transcribe com Speaker Diarization (ou Channel Identification) e Automatic Content/PII Redaction',
        'Amazon Polly com Speech Marks',
        'Amazon Translate Batch Translation',
        'Amazon Rekognition DetectText',
      ],
      correta: 0,
      explicacao:
        'O Amazon Transcribe realiza Speech-to-Text automático, identifica locutores distintos (diarização ou separação por canal) e redige automaticamente PII sensível tanto na transcrição quanto no áudio.',
    },
    {
      id: 'e8-s6',
      cenario:
        'Ao transcrever palestras de engenharia química no Amazon Transcribe, nomes específicos de polímeros e marcas recém-lançadas pela empresa estão sendo grafados incorretamente como palavras comuns parecidas.',
      pergunta: 'Qual recurso do Amazon Transcribe melhora o reconhecimento de jargões, nomes próprios e siglas específicas do domínio?',
      alternativas: [
        'Custom Vocabulary (Vocabulário Personalizado) ou Custom Language Model',
        'SSML Prosody Tags',
        'Amazon Bedrock Contextual Grounding',
        'pgvector HNSW Index',
      ],
      correta: 0,
      explicacao:
        'No Amazon Transcribe, o Custom Vocabulary permite informar listas de termos técnicos, siglas e pronúncias fonéticas (IPA/SoundsLike) para elevar a precisão do reconhecimento de termos específicos.',
    },
    {
      id: 'e8-s7',
      cenario:
        'Antes de indexar e-mails de suporte em um Data Lake para análise com LLMs, o time de segurança precisa localizar e substituir por `[REDACTED]` CPFs, endereços, telefones e contas bancárias presentes nos textos.',
      pergunta: 'Qual recurso gerenciado realiza detecção e ocultação (redaction) de PII em documentos de texto em larga escala?',
      alternativas: [
        'Amazon Comprehend PII Detection and Redaction jobs',
        'Amazon Polly Lexicon',
        'AWS Trainium Neuron Compiler',
        'Amazon Personalize Event Tracker',
      ],
      correta: 0,
      explicacao:
        'O Amazon Comprehend oferece APIs em tempo real e jobs assíncronos em lote no S3 para detectar entidades PII e gerar cópias redigidas mascarando dados pessoais automaticamente.',
    },
    {
      id: 'e8-s8',
      cenario:
        'Uma diretoria de atendimento ao cliente quer analisar chamadas de call center extraindo sentimento quarto a quarto da ligação, tempo de silêncio/interrupção, motivo do contato e resumo pós-chamada pronto para supervisores.',
      pergunta: 'Qual capacidade específica do Amazon Transcribe foi desenhada para inteligência de contact center?',
      alternativas: [
        'Amazon Transcribe Call Analytics (incluindo Post-Call Summarization generativa)',
        'Amazon Transcribe Streaming básico sem metadados de chamada',
        'Amazon Rekognition Video FaceSearch',
        'AWS Glue Schema Registry',
      ],
      correta: 0,
      explicacao:
        'O Amazon Transcribe Call Analytics combina transcrição por canal com métricas acústicas de call center (interrupções, velocidade de fala, silêncio, evolução de sentimento) e resumos generativos automáticos.',
    },
    {
      id: 'e8-s9',
      cenario:
        'Um estúdio desenvolve avatares 3D educacionais que precisam sincronizar o movimento labial da animação exatamente com cada fonema e palavra do áudio sintetizado na nuvem.',
      pergunta: 'Qual metadado retornado pelo Amazon Polly permite sincronizar animações faciais (lip-sync) e destaque de texto?',
      alternativas: [
        'Speech Marks (metadados JSON com timestamps em milissegundos de visemas, palavras e sentenças)',
        'Matriz de Confusão ROC-AUC',
        'Vetores Titan Multimodal de 1.024 dimensões',
        'Chaves KMS assimétricas',
      ],
      correta: 0,
      explicacao:
        'O Amazon Polly pode gerar Speech Marks (incluindo visemas — posições boca/rosto correspondentes aos sons — e timestamps exatos de cada palavra), viabilizando sincronização labial e karaokê educacional.',
    },
    {
      id: 'e8-s10',
      cenario:
        'Um órgão público precisa classificar petições recebidas em 18 categorias administrativas internas exclusivas da instituição usando 2.000 exemplos históricos já classificados, sem gerenciar servidores de ML.',
      pergunta: 'Qual recurso do Amazon Comprehend treina um classificador de texto sob medida de forma totalmente serverless?',
      alternativas: [
        'Amazon Comprehend Custom Classification',
        'Amazon Comprehend DetectDominantLanguage padrão',
        'Amazon Textract DetectDocumentText',
        'AWS HealthScribe',
      ],
      correta: 0,
      explicacao:
        'O Amazon Comprehend Custom Classification permite treinar modelos customizados multi-classe ou multi-rótulo específicos da organização com seus próprios exemplos rotulados, sem gerenciar infraestrutura.',
    },
  ],
};

export const modulo9: Encontro = {
  id: 'encontro-9',
  titulo: 'Módulo 9: Serviços de IA na Prática',
  descricao: 'Textract, Translate, Personalize, Fraud Detector, Lex, Amazon Q e OpenSearch.',
  icone: 'FiGrid',
  corDestaque: '#D97706',
  totalLicoes: 0,
  licoes: [],
  simulado: [
    {
      id: 'e9-s1',
      cenario:
        'Uma contabilidade recebe mensalmente 200 mil notas fiscais, recibos de restaurantes e boletos escaneados nos mais variados layouts (sem template fixo) e precisa extrair estruturadamente fornecedor, itens de linha, CNPJ e total pago.',
      pergunta: 'Qual API especializada da AWS extrai campos financeiros de faturas e recibos sem exigir templates rígidos?',
      alternativas: [
        'Amazon Textract AnalyzeExpense',
        'Amazon Rekognition DetectLabels',
        'Amazon Comprehend DetectSyntax',
        'Amazon Polly SynthesizeSpeech',
      ],
      correta: 0,
      explicacao:
        'O Amazon Textract vai muito além de OCR simples: a API AnalyzeExpense é pré-treinada especificamente para extrair cabeçalhos, totais, impostos e tabelas de itens de faturas e recibos heterogêneos.',
    },
    {
      id: 'e9-s2',
      cenario:
        'Uma multinacional de software traduz sua documentação técnica para 14 idiomas na AWS, mas exige que nomes comerciais de produtos (como "CloudVault Pro") jamais sejam traduzidos literalmente para outras línguas.',
      pergunta: 'Qual recurso garante a preservação consistente de nomes de marca durante a tradução automática?',
      alternativas: [
        'Amazon Translate com Custom Terminology',
        'Amazon Transcribe com Speaker Diarization',
        'Amazon Lex Intent Fallback',
        'Amazon Fraud Detector Rules',
      ],
      correta: 0,
      explicacao:
        'No Amazon Translate, o recurso Custom Terminology permite carregar glossários (CSV/TMX) especificando exatamente como nomes de marcas, siglas e jargões proprietários devem ser mantidos ou traduzidos.',
    },
    {
      id: 'e9-s3',
      cenario:
        'Um serviço de streaming quer aumentar o tempo de sessão exibindo na tela inicial uma vitrine individualizada de filmes para cada assinante que se atualize em tempo real conforme os cliques recentes do usuário.',
      pergunta: 'Qual serviço gerenciado da AWS entrega recomendações personalizadas baseadas na mesma tecnologia da Amazon.com?',
      alternativas: [
        'Amazon Personalize (receita User-Personalization com ingestão de eventos em tempo real)',
        'Amazon Textract AnalyzeID',
        'AWS HealthScribe',
        'Amazon Comprehend Medical',
      ],
      correta: 0,
      explicacao:
        'O Amazon Personalize treina sistemas de recomendação customizados combinando histórico de interações, catálogo de itens e eventos em tempo real (Event Tracker) sem exigir experiência profunda em ML.',
    },
    {
      id: 'e9-s4',
      cenario:
        'Um marketplace sofre com criação automatizada de contas falsas que abusam de cupons promocionais de boas-vindas e deseja pontuar o risco de cada novo cadastro em milissegundos combinando modelos de ML e regras de negócio.',
      pergunta: 'Qual serviço totalmente gerenciado da AWS foi desenhado especificamente para prevenir fraude online em cadastros e pagamentos?',
      alternativas: [
        'Amazon Fraud Detector',
        'AWS GuardDuty (focado em ameaças de infraestrutura de conta AWS, não fraude de negócio do app)',
        'Amazon Translate',
        'Amazon Polly',
      ],
      correta: 0,
      explicacao:
        'O Amazon Fraud Detector permite treinar detectores customizados de fraude comercial (criação de contas, pagamentos online, promo abuse) enriquecidos com inteligência de padrões de fraude da própria Amazon.',
    },
    {
      id: 'e9-s5',
      cenario:
        'Um hospital deseja implantar um assistente conversacional omnichannel (voz no Amazon Connect e chat web) que reconheça intenções ("AgendarConsulta"), colete parâmetros obrigatórios (especialidade, data e convênio) e acione o sistema de agenda.',
      pergunta: 'Qual serviço da AWS gerencia diálogos por voz e texto com Intents, Utterances e Slots?',
      alternativas: [
        'Amazon Lex',
        'Amazon Textract',
        'Amazon Rekognition',
        'AWS Artifact',
      ],
      correta: 0,
      explicacao:
        'O Amazon Lex é o serviço de interfaces conversacionais (voz e texto) com integração nativa ao Amazon Connect, AWS Lambda e Amazon Bedrock para reconhecimento de intenções (Intents), coleta de Slots e Q&A generativo.',
    },
    {
      id: 'e9-s6',
      cenario:
        'Uma grande corporação quer oferecer a analistas de RH, finanças e vendas um assistente pronto de IA generativa que se conecte a SharePoint, Confluence, Salesforce e S3, respeitando rigorosamente as permissões de acesso (ACLs) de cada funcionário.',
      pergunta: 'Qual aplicação gerenciada da camada superior da pilha de IA da AWS atende a esse caso corporativo?',
      alternativas: [
        'Amazon Q Business',
        'AWS DeepComposer',
        'Amazon Rekognition PPE',
        'SageMaker Spot Training',
      ],
      correta: 0,
      explicacao:
        'O Amazon Q Business é o assistente corporativo pronto para uso com mais de 40 conectores nativos que indexa fontes empresariais e filtra todas as respostas de acordo com a identidade e ACLs do usuário autenticado.',
    },
    {
      id: 'e9-s7',
      cenario:
        'Uma equipe de engenharia de software quer acelerar a atualização de aplicações Java 8 legadas para Java 17, gerar testes unitários automaticamente dentro da IDE (VS Code / JetBrains) e diagnosticar erros de políticas IAM no console AWS.',
      pergunta: 'Qual assistente especializado da AWS foi construído para desenvolvimento de software e operações de nuvem?',
      alternativas: [
        'Amazon Q Developer',
        'Amazon Personalize',
        'Amazon Comprehend Medical',
        'Amazon Transcribe Call Analytics',
      ],
      correta: 0,
      explicacao:
        'O Amazon Q Developer atua na IDE e no Console AWS oferecendo geração de código, varredura de vulnerabilidades de segurança, agentes de transformação de código (como upgrades Java) e troubleshooting de recursos AWS.',
    },
    {
      id: 'e9-s8',
      cenario:
        'Ao processar fichas cadastrais digitalizadas no Amazon Textract, o desenvolvedor precisa extrair apenas três perguntas pontuais de um formulário denso de 6 páginas ("Qual é a renda mensal declarada?", "Qual o nome do fiador?").',
      pergunta: 'Qual funcionalidade do Amazon Textract permite extrair respostas específicas em documentos usando perguntas em linguagem natural?',
      alternativas: [
        'Amazon Textract Queries (dentro da API AnalyzeDocument)',
        'DetectDocumentText puro sem estrutura',
        'Amazon Polly Speech Marks',
        'Amazon Fraud Detector Outcomes',
      ],
      correta: 0,
      explicacao:
        'O recurso Queries da API AnalyzeDocument do Amazon Textract permite enviar perguntas diretas sobre o documento visual/layout, extraindo o valor exato independentemente de variações na posição da tabela ou formulário.',
    },
    {
      id: 'e9-s9',
      cenario:
        'Uma loja virtual usa o Amazon Personalize e percebe que, quando um novo produto é cadastrado hoje sem histórico de cliques, ou quando quer sugerir na página de um produto "Itens semelhantes a este", precisa da receita correta.',
      pergunta: 'Qual receita do Amazon Personalize é ideal para recomendar produtos relacionados ao item que o cliente está visualizando no momento?',
      alternativas: [
        'Receita Similar-Items (SIMS / Related_Items)',
        'Amazon Textract AnalyzeID',
        'AWS CloudTrail Lake',
        'Amazon Polly Newscaster',
      ],
      correta: 0,
      explicacao:
        'As receitas da família Similar-Items no Amazon Personalize geram recomendações item-a-item baseadas em coocorrência de interações e metadados textuais do catálogo, ideais para páginas de detalhe de produto.',
    },
    {
      id: 'e9-s10',
      cenario:
        'Uma empresa precisa unificar observabilidade de logs de aplicação, busca textual rápida com agregações analíticas e busca vetorial k-NN/HNSW para seu portal corporativo em um mesmo motor distribuído.',
      pergunta: 'Qual serviço da AWS combina motor de busca/analytics distribuído com engine vetorial nativa?',
      alternativas: [
        'Amazon OpenSearch Service',
        'Amazon Translate',
        'Amazon Lex',
        'AWS Secrets Manager',
      ],
      correta: 0,
      explicacao:
        'O Amazon OpenSearch Service (provisionado ou Serverless) unifica análise de logs em tempo real, busca full-text BM25 com facetas e motor vetorial de alta escala (HNSW/FAISS/NMSLIB) para busca semântica e RAG.',
    },
  ],
};

export const modulo10: Encontro = {
  id: 'encontro-10',
  titulo: 'Módulo 10: Amazon Kendra e MLOps',
  descricao: 'Busca corporativa, ciclo de vida de ML, Data Wrangler, Feature Store e Model Monitor.',
  icone: 'FiSearch',
  corDestaque: '#1A73E8',
  totalLicoes: 0,
  licoes: [],
  simulado: [
    {
      id: 'e10-s1',
      cenario:
        'Uma multinacional farmacêutica possui milhões de documentos técnicos espalhados em SharePoint, ServiceNow e Amazon S3 e precisa de um mecanismo de busca corporativa por linguagem natural que extraia trechos exatos de resposta e respeite permissões por usuário/grupo.',
      pergunta: 'Qual serviço gerenciado de busca inteligente empresarial da AWS foi criado para esse cenário e também atua como retriever de alta precisão em arquiteturas RAG?',
      alternativas: [
        'Amazon Kendra',
        'Amazon Polly',
        'Amazon Rekognition',
        'AWS DeepRacer',
      ],
      correta: 0,
      explicacao:
        'O Amazon Kendra é o serviço de busca corporativa inteligente baseado em ML com conectores nativos, ranqueamento semântico de passagens/FAQs e filtragem nativa por listas de controle de acesso (ACLs) de usuário.',
    },
    {
      id: 'e10-s2',
      cenario:
        'Um analista de dados quer limpar valores ausentes, codificar variáveis categóricas (One-Hot Encoding), detectar vazamento de alvo (Target Leakage) e testar mais de 300 transformações em uma interface visual low-code antes do treino.',
      pergunta: 'Qual ferramenta integrada ao Amazon SageMaker Studio foi projetada para preparação visual de dados e engenharia de features?',
      alternativas: [
        'Amazon SageMaker Data Wrangler',
        'Amazon SageMaker Model Monitor',
        'AWS Artifact',
        'Amazon Polly Lexicons',
      ],
      correta: 0,
      explicacao:
        'O Amazon SageMaker Data Wrangler acelera a ingestão, análise exploratória (Data Quality & Insights Report, detecção de Target Leakage) e transformação visual de dados com mais de 300 transformações prontas.',
    },
    {
      id: 'e10-s3',
      cenario:
        'Em uma fintech, a equipe de treino calcula a feature "media_gastos_30d" em scripts Spark offline, enquanto a equipe de backend reimplementa o cálculo em Java para o endpoint online, gerando divergências sutis (training-serving skew) e retrabalho entre times.',
      pergunta: 'Qual componente do Amazon SageMaker centraliza features reutilizáveis oferecendo armazenamento Online de baixa latência e Offline para treinamento?',
      alternativas: [
        'Amazon SageMaker Feature Store',
        'Amazon Kendra FAQ Index',
        'Amazon Textract Queries',
        'AWS Shield Standard',
      ],
      correta: 0,
      explicacao:
        'O Amazon SageMaker Feature Store mantém um repositório único governado: a Online Store entrega leitura em milissegundos para inferência em tempo real, enquanto a Offline Store (no S3/Glue/Athena) garante consistência histórica (time-travel) para treinamento.',
    },
    {
      id: 'e10-s4',
      cenario:
        'Seis meses após implantar um modelo de aprovação de crédito em produção, a inflação e a renda média dos novos solicitantes mudaram significativamente em relação à distribuição estatística vista no treinamento, degradando as previsões.',
      pergunta: 'Como esse fenômeno é chamado em MLOps e qual recurso do SageMaker o detecta automaticamente?',
      alternativas: [
        'Data Drift (desvio na distribuição dos dados de entrada), detectado pelo Amazon SageMaker Model Monitor comparando o tráfego capturado contra o baseline',
        'Overfitting de época zero, detectado pelo Amazon Polly',
        'Prompt Injection, detectado pelo Amazon Translate',
        'Cold Start de contêiner, detectado pelo AWS Cost Explorer',
      ],
      correta: 0,
      explicacao:
        'O SageMaker Model Monitor captura entradas e saídas do endpoint (Data Capture), compara periodicamente com as estatísticas de baseline do treino e emite alertas no CloudWatch quando detecta Data Drift, Model Quality Drift, Bias Drift ou Feature Attribution Drift.',
    },
    {
      id: 'e10-s5',
      cenario:
        'Uma organização deseja automatizar de ponta a ponta seu fluxo de MLOps como código (DAG reprodutível): preparar dados, treinar o modelo, avaliar métricas, registrar a versão apenas se F1 ≥ 0,90 e exigir aprovação antes do deploy em produção.',
      pergunta: 'Quais dois recursos nativos do Amazon SageMaker orquestram esse pipeline CI/CD e governam a aprovação de versões?',
      alternativas: [
        'Amazon SageMaker Pipelines integrado ao Amazon SageMaker Model Registry',
        'Amazon Mechanical Turk integrado ao Amazon Polly',
        'Amazon Kendra integrado ao AWS WAF',
        'Execução manual de notebooks locais sem controle de versão',
      ],
      correta: 0,
      explicacao:
        'O SageMaker Pipelines define workflows serverless auditáveis (processamento, treino, avaliação condicional) e registra candidatos aprovados no SageMaker Model Registry com versionamento, linhagem e status de aprovação para CI/CD.',
    },
    {
      id: 'e10-s6',
      cenario:
        'Ao configurar o SageMaker Model Quality Monitor para calcular semanalmente Precisão e Recall reais do modelo em produção, o engenheiro percebe que apenas capturar as entradas e previsões do endpoint não é suficiente.',
      pergunta: 'Qual dado adicional é indispensável ingerir posteriormente para que o Model Quality Monitor meça acurácia/F1 real em produção?',
      alternativas: [
        'Os rótulos reais (Ground Truth labels) coletados do mundo real e correlacionados pelo ID de inferência',
        'Apenas a temperatura da CPU da instância do endpoint',
        'Novos vocabulários fonéticos SSML',
        'Arquivos de áudio sem identificador',
      ],
      correta: 0,
      explicacao:
        'Enquanto o Data Quality Monitor precisa apenas das features de entrada contra o baseline, o Model Quality Monitor compara as previsões feitas pelo endpoint com os rótulos reais (Ground Truth) enviados ao S3 conforme os desfechos reais ocorrem.',
    },
    {
      id: 'e10-s7',
      cenario:
        'Em um projeto seguindo o ciclo de vida padrão de Machine Learning, a equipe coletou dados brutos e começou imediatamente a ajustar hiperparâmetros de uma rede profunda antes de definir qual indicador de negócio definirá sucesso.',
      pergunta: 'Qual é a primeira etapa fundamental do ciclo de vida de ML segundo as boas práticas da AWS?',
      alternativas: [
        'Definir claramente o Objetivo de Negócio e enquadrar o problema de ML (ML Problem Framing + métricas de sucesso)',
        'Comprar Provisioned Throughput de 6 meses antes de conhecer o problema',
        'Implantar um endpoint Real-Time vazio em produção',
        'Executar Early Stopping na primeira linha do CSV',
      ],
      correta: 0,
      explicacao:
        'Todo ciclo de vida de ML começa pela definição do problema de negócio, validação de que ML é a abordagem adequada e estabelecimento das métricas de negócio e técnicas que medirão o sucesso.',
    },
    {
      id: 'e10-s8',
      cenario:
        'Uma empresa usa o Amazon Kendra e percebe que colaboradores pesquisam frequentemente siglas internas (ex.: "PPR-26") que equivalem a "Programa de Participação nos Resultados" nos documentos formais de RH.',
      pergunta: 'Qual recurso do Amazon Kendra mapeia sinônimos e siglas corporativas para enriquecer as consultas?',
      alternativas: [
        'Amazon Kendra Thesaurus (dicionário de sinônimos customizado)',
        'SageMaker Spot Checkpointing',
        'Amazon Rekognition Face Collection',
        'AWS KMS Key Alias',
      ],
      correta: 0,
      explicacao:
        'O recurso Thesaurus do Amazon Kendra permite definir equivalências e sinônimos específicos da empresa, fazendo com que buscas por siglas internas recuperem documentos com os termos expandidos.',
    },
    {
      id: 'e10-s9',
      cenario:
        'Quando o SageMaker Model Monitor emite um alarme no Amazon CloudWatch indicando queda persistente do F1-Score abaixo do limite aceitável devido a mudanças sazonais de comportamento do consumidor, a equipe quer reagir sem intervenção manual.',
      pergunta: 'Qual arquitetura orientada a eventos automatiza o retreino seguro do modelo na AWS?',
      alternativas: [
        'Usar uma regra do Amazon EventBridge acionada pelo alarme CloudWatch para disparar automaticamente uma execução do Amazon SageMaker Pipelines',
        'Desativar o monitoramento no CloudWatch para silenciar os alertas de drift',
        'Reiniciar o navegador do usuário final',
        'Aumentar manualmente o timeout HTTP do cliente para 1 hora',
      ],
      correta: 0,
      explicacao:
        'Integrar CloudWatch Alarms + Amazon EventBridge + SageMaker Pipelines fecha o ciclo contínuo de MLOps (Continuous Training), disparando retreino, avaliação e registro de nova versão automaticamente diante de drift.',
    },
    {
      id: 'e10-s10',
      cenario:
        'Antes de treinar um modelo de risco, o relatório Data Quality and Insights do SageMaker Data Wrangler alerta para suspeita de "Target Leakage" em uma coluna chamada `data_pagamento_acordo_cobranca`.',
      pergunta: 'Por que o Target Leakage (vazamento de alvo) é perigoso e o que deve ser feito com essa coluna?',
      alternativas: [
        'Porque essa variável contém informação do futuro indisponível no instante real da previsão, inflando artificialmente as métricas de treino; ela deve ser removida das features',
        'Porque a coluna acelera demais o AWS Inferentia2 em produção',
        'Porque o Target Leakage impede o bucket S3 de criptografar arquivos Parquet',
        'Porque colunas com datas devem sempre receber peso dobrado para garantir 100% de acurácia',
      ],
      correta: 0,
      explicacao:
        'Target Leakage ocorre quando uma feature carrega direta ou indiretamente a resposta futura que não existirá na hora da inferência real, gerando modelos ilusoriamente perfeitos no teste offline que colapsam em produção.',
    },
  ],
};
