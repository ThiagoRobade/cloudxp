import type { MatchPairItem } from '../components/MatchPairs/MatchPairs';

/**
 * Exercícios visuais de cada módulo (flashcards + associação de pares).
 * Conteúdo extraído dos mesmos slides usados em modules.ts.
 */

export interface FlashcardItem {
  frente: string;
  subtitulo?: string;
  verso: string;
}

export interface ModuleExercises {
  flashcards: FlashcardItem[];
  pares: MatchPairItem[];
}

export const MODULE_EXERCISES: Record<string, ModuleExercises> = {
  'modulo-1-fundamentos-ia': {
    flashcards: [
      {
        frente: 'Treinamento x Inferência',
        subtitulo: 'Qual a diferença?',
        verso:
          'Treinamento é pontual, caro e usa GPUs e dados massivos. Inferência é o uso contínuo do modelo já treinado, em tempo real ou em lote.',
      },
      {
        frente: 'SLM',
        subtitulo: 'Small Language Model',
        verso:
          'Milhões a poucos bilhões de parâmetros. Rápido, barato, roda local/borda. Ideal para tarefas focadas, baixa latência e privacidade.',
      },
    ],
    pares: [
      { id: 'cnn', left: 'CNN', right: 'Imagens e dados espaciais' },
      { id: 'rnn', left: 'RNN', right: 'Dados em sequência' },
      { id: 'transformer', left: 'Transformer', right: 'Linguagem natural com atenção seletiva' },
      { id: 'reforco', left: 'Aprendizado por reforço', right: 'Tentativa e erro com recompensas' },
    ],
  },
  'modulo-2-embeddings-dados': {
    flashcards: [
      {
        frente: 'Janela de contexto',
        verso:
          'Limite de tokens (entrada + saída) em uma requisição. Funciona como a memória de curto prazo do modelo.',
      },
      {
        frente: 'pgvector',
        subtitulo: 'Amazon Aurora PostgreSQL',
        verso: 'Extensão que permite guardar vetores e fazer consultas SQL no mesmo banco.',
      },
    ],
    pares: [
      { id: 'gt', left: 'SageMaker Ground Truth', right: 'Rotulagem gerenciada: humanos + automação' },
      { id: 'mturk', left: 'Mechanical Turk', right: 'Força de trabalho humana paga por tarefa' },
      { id: 'federado', left: 'Aprendizado federado', right: 'Treina sem mover os dados' },
      { id: 'transfer', left: 'Aprendizado por transferência', right: 'Reaproveita modelo pré-treinado' },
    ],
  },
  'modulo-3-tecnicas-ml': {
    flashcards: [
      {
        frente: 'As 3 perguntas do ML',
        verso:
          'Regressão: "Quanto?". Classificação: "Qual categoria?". Clustering: "Quem se parece com quem?".',
      },
      {
        frente: 'Limiar de decisão',
        subtitulo: 'Classificação binária',
        verso: 'Limiar baixo = mais sensível (mais alarmes falsos). Limiar alto = mais conservador.',
      },
    ],
    pares: [
      { id: 'linear', left: 'Regressão Linear', right: 'Reta que minimiza o erro' },
      { id: 'knn', left: 'K-NN', right: 'Olha os K vizinhos mais próximos' },
      { id: 'xgb', left: 'XGBoost', right: 'Árvores em sequência corrigindo erros' },
      { id: 'kmeans', left: 'K-means', right: 'Agrupa em K centróides' },
    ],
  },
  'modulo-4-inferencia-metricas': {
    flashcards: [
      {
        frente: 'Precisão x Recall',
        verso: 'Precisão = VP/(VP+FP): reduz falsos positivos. Recall = VP/(VP+FN): reduz falsos negativos.',
      },
      {
        frente: 'F1 Score',
        verso: 'Média harmônica entre Precisão e Recall. Ideal para classes desbalanceadas.',
      },
    ],
    pares: [
      { id: 'batch', left: 'Lote (Batch)', right: 'Grandes volumes, sem urgência, menor custo' },
      { id: 'realtime', left: 'Tempo real', right: 'Respostas em milissegundos' },
      { id: 'async', left: 'Assíncrona', right: 'Payload grande e processamento longo' },
      { id: 'serverless', left: 'Serverless', right: 'Tráfego intermitente, sem custo ocioso' },
    ],
  },
  'modulo-5-avaliacao-infraestrutura': {
    flashcards: [
      {
        frente: 'R²',
        subtitulo: 'Como interpretar?',
        verso: '1 = perfeito. 0 = igual a prever a média. Menor que 0 = pior que a média.',
      },
      {
        frente: 'PDP',
        subtitulo: 'Partial Dependence Plot',
        verso: 'Mostra o efeito médio de uma variável nas previsões. Usado para explicabilidade.',
      },
    ],
    pares: [
      { id: 'mse', left: 'MSE', right: 'Erro ao quadrado, sensível a outliers' },
      { id: 'rmse', left: 'RMSE', right: 'Raiz do MSE, na unidade original' },
      { id: 'trn', left: 'EC2 Trainium (Trn)', right: 'Treinamento em larga escala' },
      { id: 'inf', left: 'EC2 Inferentia (Inf)', right: 'Inferência com baixa latência' },
    ],
  },
  'modulo-6-prompt-alucinacao': {
    flashcards: [
      {
        frente: 'Alucinação',
        verso:
          'Resposta plausível, porém incorreta. Mitigue com contexto rico, prompts específicos, validação humana e ReAct.',
      },
      {
        frente: 'Quando NÃO usar IA',
        verso: 'Regra fixa resolve, ROI baixo, dados ruins ou decisão crítica sem supervisão.',
      },
    ],
    pares: [
      { id: 'zero', left: 'Zero-shot', right: 'Nenhum exemplo no prompt' },
      { id: 'few', left: 'Few-shot', right: 'Poucos exemplos rotulados no prompt' },
      { id: 'cot', left: 'Chain-of-Thought', right: '"Pense passo a passo"' },
      { id: 'react', left: 'ReAct', right: 'Pensar → Agir → Observar' },
    ],
  },
  'modulo-7-visao-seguranca': {
    flashcards: [
      {
        frente: 'GAN',
        verso: 'Gerador e Discriminador competem para criar dados realistas (data augmentation, restauração).',
      },
      {
        frente: 'Credenciais seguras',
        verso: 'Menor privilégio, credenciais temporárias, IAM Roles, MFA, rotação — nunca chaves no código.',
      },
    ],
    pares: [
      { id: 'rek', left: 'Amazon Rekognition', right: 'Visão computacional pronta via API' },
      { id: 'custom', left: 'Rekognition Custom Labels', right: 'Treina rótulos do seu negócio' },
      { id: 'det', left: 'Detecção de objetos', right: 'Localiza e identifica itens na imagem' },
      { id: 'sent', left: 'Análise de sentimento', right: 'Polaridade positiva, negativa ou neutra' },
    ],
  },
  'modulo-8-linguagem-audio': {
    flashcards: [
      {
        frente: 'Pipeline de voz',
        verso: 'Áudio → Amazon Transcribe → Amazon Comprehend → Amazon Polly.',
      },
      {
        frente: 'AWS HealthScribe',
        verso: 'Transcreve consultas e gera notas clínicas. Focado em inglês e exige revisão clínica.',
      },
    ],
    pares: [
      { id: 'comprehend', left: 'Amazon Comprehend', right: 'Sentimento, entidades e tópicos em texto' },
      { id: 'medical', left: 'Comprehend Medical', right: 'Condições, medicamentos e PHI' },
      { id: 'polly', left: 'Amazon Polly', right: 'Texto para fala (MP3, OGG, PCM)' },
      { id: 'transcribe', left: 'Amazon Transcribe', right: 'Fala para texto com falantes' },
    ],
  },
  'modulo-9-servicos-praticos': {
    flashcards: [
      {
        frente: 'Amazon Q Developer',
        verso: 'Gera código e testes, refatora em IDEs/CLI e rastreia referências e licenças open source.',
      },
      {
        frente: 'Amazon Nova',
        verso: 'Modelos multimodais (texto, imagem, vídeo) nas versões Micro, Lite e Pro.',
      },
    ],
    pares: [
      { id: 'textract', left: 'Amazon Textract', right: 'Texto, tabelas e formulários de documentos' },
      { id: 'personalize', left: 'Amazon Personalize', right: 'Recomendações personalizadas' },
      { id: 'fraud', left: 'Amazon Fraud Detector', right: 'Pontuação de risco em tempo real' },
      { id: 'lex', left: 'Amazon Lex', right: 'Chatbots com intenções e slots' },
    ],
  },
  'modulo-10-kendra-mlops': {
    flashcards: [
      {
        frente: 'Onde vai o tempo?',
        subtitulo: 'Pipeline de ML',
        verso: 'A preparação de dados consome de 60% a 80% do tempo do projeto.',
      },
      {
        frente: 'Ciclo de vida de ML',
        verso: 'Definir → Desenvolver → Implantar → Monitorar.',
      },
    ],
    pares: [
      { id: 'kendra', left: 'Amazon Kendra', right: 'Busca corporativa com +40 conectores' },
      { id: 'wrangler', left: 'Data Wrangler', right: '+300 transformações visuais' },
      { id: 'feature', left: 'Feature Store', right: 'Atributos consistentes treino/inferência' },
      { id: 'monitor', left: 'Model Monitor', right: 'Detecta data drift em produção' },
    ],
  },
  'modulo-11-treinamento-ajuste': {
    flashcards: [
      {
        frente: 'Temperatura',
        verso: 'Menor = respostas mais uniformes e previsíveis. Maior = mais criatividade.',
      },
      {
        frente: 'Épocas',
        verso: 'Poucas = underfitting. Muitas = overfitting. Use early stopping.',
      },
    ],
    pares: [
      { id: 'smote', left: 'SMOTE', right: 'Aumento de dados tabulares' },
      { id: 'lora', left: 'LoRA / PEFT', right: 'Fine-tuning eficiente em parâmetros' },
      { id: 'rlhf', left: 'RLHF', right: 'Alinhamento com feedback humano' },
      { id: 'continuado', left: 'Pré-treino continuado', right: 'Dados não rotulados do domínio' },
    ],
  },
  'modulo-12-bedrock-consumo': {
    flashcards: [
      {
        frente: 'Capacidade Provisionada',
        verso:
          'Unidades de modelo (1 ou 6 meses ou por hora). Cobra mesmo sem uso. Obrigatória para modelos customizados.',
      },
      {
        frente: 'Playground do Bedrock',
        verso: 'Ambiente de testes interativos — também consome tokens.',
      },
    ],
    pares: [
      { id: 'ondemand', left: 'Sob demanda', right: 'Paga por tokens, custo variável' },
      { id: 'batchbr', left: 'Lote (Batch)', right: 'Cerca de 50% mais barato' },
      { id: 'kb', left: 'Knowledge Bases', right: 'Conecta documentos internos (RAG)' },
      { id: 'agents', left: 'Agents', right: 'Planeja etapas e chama APIs' },
    ],
  },
  'modulo-13-ia-responsavel': {
    flashcards: [
      {
        frente: 'Clarify x Model Monitor',
        verso: 'Clarify: desenvolvimento (pré e pós-treino). Model Monitor: produção (drift).',
      },
      {
        frente: 'Amazon A2I',
        verso: 'Implementa Human-in-the-Loop: revisão humana quando a confiança do modelo é baixa.',
      },
    ],
    pares: [
      { id: 'amostragem', left: 'Viés de amostragem', right: 'Dados não representam a população' },
      { id: 'medicao', left: 'Viés de medição', right: 'Falha na coleta dos dados' },
      { id: 'shap', left: 'SHAP e LIME', right: 'Explicam a influência das variáveis' },
      { id: 'cards', left: 'Model Cards', right: 'Documentam finalidade e limitações' },
    ],
  },
  'modulo-14-seguranca-governanca': {
    flashcards: [
      {
        frente: 'Safety x Security',
        verso:
          'Safety: evitar danos não intencionais (toxicidade, alucinação). Security: proteger contra ataques maliciosos.',
      },
      {
        frente: 'Logging de invocação',
        verso: 'Desligado por padrão. Grava prompts e respostas no S3 ou CloudWatch.',
      },
    ],
    pares: [
      { id: 'injection', left: 'Prompt injection', right: 'Instruções maliciosas no prompt ou documento' },
      { id: 'guardrails', left: 'Bedrock Guardrails', right: 'Filtra entrada/saída e mascara PII' },
      { id: 'cloudtrail', left: 'AWS CloudTrail', right: 'Registra quem chamou a API' },
      { id: 'artifact', left: 'AWS Artifact', right: 'Relatórios de conformidade' },
    ],
  },
};
