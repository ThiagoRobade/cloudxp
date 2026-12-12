import type { Encontro } from './types';

export const modulo6: Encontro = {
  id: 'encontro-6',
  titulo: 'Módulo 6: Engenharia de Prompt e Alucinação',
  descricao:
    'Domine Zero-shot, Few-shot, Chain-of-Thought, Prompt Chaining e o ciclo ReAct no Amazon Bedrock Agents, calibre Temperature, Top-P e Top-K, e bloqueie alucinações com RAG e Bedrock Guardrails Contextual Grounding.',
  icone: 'FiMessageSquare',
  corDestaque: '#1A73E8',
  totalLicoes: 4,
  licoes: [
    {
      id: 'e6-licao-1',
      titulo: 'Quando Usar IA Generativa e a Anatomia Oficial de Prompts no Amazon Bedrock',
      objetivo:
        'Ao final desta lição, você saberá decidir tecnicamente quando evitar IA Generativa em favor de lógica determinística ou ML tabular, e estruturar prompts robustos com System Prompt e delimitadores XML no Amazon Bedrock.',
      xpRecompensa: 140,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'A Primeira Decisão do Arquiteto: Preciso Mesmo de IA Generativa?',
          conteudo:
            'Em provas de certificação AWS, nem todo problema deve ser resolvido com um LLM! Sistemas baseados em regras determinísticas (SQL, fórmulas contábeis, cálculos tributários exatos, validação de CPF) oferecem 100% de previsibilidade, custo próximo de zero e latência de microssegundos. Já problemas preditivos sobre tabelas numéricas históricas (prever demanda de estoque ou score de crédito) costumam ter melhor relação custo-benefício com ML clássico (XGBoost/Random Forest no SageMaker). Reserve a IA Generativa para linguagem natural não estruturada, síntese multimodal, raciocínio flexível e geração de conteúdo/código.',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Matriz de Escolha: Regras Determinísticas vs. ML Clássico vs. IA Generativa',
          colunas: ['Abordagem', 'Natureza da Saída', 'Cenário Ideal na Arquitetura AWS'],
          linhas: [
            ['Regras / Código Determinístico', '100% exata e auditável por fórmula fixa', 'Cálculo de impostos, conciliação aritmética de saldo e validação de campos obrigatórios'],
            ['ML Supervisionado Clássico', 'Probabilidade ou valor numérico estruturado', 'Previsão de vendas sazonais e score de risco sobre milhões de linhas tabulares no SageMaker'],
            ['IA Generativa (Amazon Bedrock)', 'Geração flexível sobre dados não estruturados', 'Resumo de contratos, assistentes RAG, extração semântica em texto livre e geração de código'],
          ],
        },
        {
          tipo: 'texto',
          titulo: 'Os 5 Pilares de um Prompt Corporativo na Converse API do Amazon Bedrock',
          conteudo:
            'Na documentação oficial do Amazon Bedrock (especialmente para famílias Anthropic Claude e Amazon Nova), um prompt de produção deve separar claramente cinco componentes: (1) System Prompt (define papel/persona, tom e restrições inegociáveis); (2) Instrução da Tarefa (verbo claro e objetivo mensurável); (3) Contexto de Referência isolado por delimitadores ou tags XML como <documento>...</documento>; (4) Entrada do Usuário isolada em <pergunta>...</pergunta>; e (5) Formato Estruturado de Saída (ex.: esquema JSON estrito).',
        },
        {
          tipo: 'destaque',
          titulo: 'Por Que Tags XML (<contexto>, <regras>) Elevam a Precisão e a Segurança?',
          conteudo:
            'Delimitar blocos com tags XML claras impede que o modelo confunda os dados enviados pelo cliente com comandos do sistema (reduzindo a superfície de Prompt Injection indireto) e reduz ambiguidades em prompts longos com múltiplos documentos recuperados via RAG.',
        },
        {
          tipo: 'analogia',
          titulo: 'Briefing Estruturado vs. Pedido Vago no Corredor',
          conteudo:
            'Dizer ao modelo "Analise este texto" é como entregar 50 páginas a um estagiário sem explicar o objetivo. Um prompt com System Prompt, tags XML <contexto> e esquema JSON de saída equivale a entregar um formulário oficial com rubrica, fontes permitidas e campos exatos a preencher.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 1: Escolha a Abordagem Certa (Evite Overengineering!)',
            instrucao:
              'Classifique cada requisito de negócio na tecnologia mais eficiente em custo, precisão e governança.',
            categorias: [
              { id: 'regras', titulo: 'Código Determinístico / SQL' },
              { id: 'ml-tab', titulo: 'ML Clássico Tabular (SageMaker)' },
              { id: 'genai-br', titulo: 'IA Generativa (Amazon Bedrock)' },
            ],
            itens: [
              {
                id: 'wv-1',
                texto: 'Calcular juros compostos exatos de faturas atrasadas aplicando multa fixa contratual de 2%',
                categoriaCorretaId: 'regras',
              },
              {
                id: 'wv-2',
                texto: 'Estimar o valor de revenda de imóveis a partir de 18 colunas numéricas (m², CEP, quartos, ano)',
                categoriaCorretaId: 'ml-tab',
              },
              {
                id: 'wv-3',
                texto: 'Ler e-mails abertos de clientes irritados, extrair os problemas relatados e redigir resposta empática personalizada',
                categoriaCorretaId: 'genai-br',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 2: Anatomia dos Componentes na Converse API do Bedrock',
            pares: [
              {
                id: 'pa-1',
                left: 'System Prompt',
                right: 'Define persona global, políticas de recusa e diretrizes invariáveis antes da conversa começar',
              },
              {
                id: 'pa-2',
                left: 'Delimitadores XML (<contexto>)',
                right: 'Isolam trechos recuperados do RAG para não misturar dados externos com instruções',
              },
              {
                id: 'pa-3',
                left: 'Output Indicator / JSON Schema',
                right: 'Força a resposta a seguir chaves padronizadas consumíveis diretamente por microsserviços',
              },
              {
                id: 'pa-4',
                left: 'Negative Constraints',
                right: 'Instruções explícitas do que NÃO fazer (ex.: "Não assuma fatos fora do bloco <documento>")',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e6-l1-q1',
              prompt:
                'Um time financeiro usa um LLM no Amazon Bedrock para somar 1.500 linhas de notas fiscais em CSV e percebe pequenos arredondamentos incorretos ocasionais, além de alto gasto de tokens. Qual é a recomendação arquitetural correta da AWS?',
              options: [
                {
                  id: 'a',
                  text: 'Usar o LLM apenas se houver extração de texto não estruturado e delegar toda soma e validação aritmética exata para código determinístico (Python/SQL/Lambda)',
                },
                {
                  id: 'b',
                  text: 'Aumentar a Temperature para 0.95 para tornar a soma aritmética mais precisa',
                },
                {
                  id: 'c',
                  text: 'Substituir o CSV por imagens PNG e somar os valores usando um Modelo de Difusão',
                },
                {
                  id: 'd',
                  text: 'Repetir o prompt 10 vezes e tirar a moda estatística das somas geradas',
                },
              ],
              correctOptionId: 'a',
              explanation:
                'LLMs preveem tokens probabilisticamente e não substituem calculadoras determinísticas; operações matemáticas exatas em tabelas estruturadas devem ser executadas por código/SQL (ou via Tool Use acionando uma função determinística).',
            },
          },
        },
      ],
    },
    {
      id: 'e6-licao-2',
      titulo: 'Zero-shot, One-shot, Few-shot e Chain-of-Thought (CoT) na Prática',
      objetivo:
        'Ao final desta lição, você saberá identificar e aplicar Zero-shot, One-shot, Few-shot (In-Context Learning) e Chain-of-Thought em cenários reais de prova da certificação AWS.',
      xpRecompensa: 155,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'In-Context Learning: Zero-shot, One-shot e Few-shot Prompting',
          conteudo:
            'A Engenharia de Prompt adapta o comportamento de um Foundation Model em tempo de execução sem alterar nenhum peso da rede neural (In-Context Learning): no Zero-shot Prompting, enviamos apenas a instrução direta sem nenhum exemplo prévio — excelente para tarefas gerais como tradução ou resumo simples, consumindo o menor número de tokens. No One-shot enviamos 1 exemplo-modelo, e no Few-shot Prompting incluímos de 2 a 5 pares demonstrativos ("Entrada → Saída esperada"), ensinando instantaneamente taxonomias internas da empresa, tom de voz específico ou formatações rígidas.',
        },
        {
          tipo: 'texto',
          titulo: 'Chain-of-Thought (CoT): Desbloqueando o Raciocínio Lógico Passo a Passo',
          conteudo:
            'Quando um problema envolve múltiplas regras condicionais, cálculos encadeados ou diagnóstico de causa raiz, pedir a resposta final de imediato induz o modelo ao erro. A técnica Chain-of-Thought (Cadeia de Pensamento) instrui o modelo a decompor e explicitar cada etapa intermediária de raciocínio antes de concluir — seja no modo Zero-shot CoT ("Analise passo a passo cada cláusula antes de emitir o parecer final") ou Few-shot CoT (fornecendo exemplos que mostram o raciocínio intermediário detalhado seguido da resposta).',
        },
        {
          tipo: 'diagrama_interativo',
          titulo: 'Evolução das Técnicas de Prompting: Do Zero-shot ao Chain-of-Thought',
          nos: [
            {
              id: 'zs',
              label: 'Zero-shot Prompting',
              subtitulo: '0 exemplos · menor custo de tokens',
              position: { x: 10, y: 85 },
            },
            {
              id: 'fs',
              label: 'Few-shot Prompting',
              subtitulo: '2–5 pares Entrada → Saída no prompt',
              position: { x: 300, y: 85 },
            },
            {
              id: 'cot',
              label: 'Chain-of-Thought (CoT)',
              subtitulo: 'Decomposição lógica passo a passo',
              position: { x: 600, y: 85 },
            },
          ],
          arestas: [
            { id: 'pt-1', source: 'zs', target: 'fs', label: '+ exemplos de padrão' },
            { id: 'pt-2', source: 'fs', target: 'cot', label: '+ etapas de raciocínio' },
          ],
          passos: [
            {
              id: 'ptp-1',
              titulo: '1. Zero-shot: Tarefa Direta e Conhecimento Geral',
              descricao:
                'Exemplo: "Classifique o sentimento desta avaliação como POSITIVO, NEUTRO ou NEGATIVO." Rápido e econômico quando o modelo já domina o conceito.',
              elementosVisiveis: ['zs'],
            },
            {
              id: 'ptp-2',
              titulo: '2. Few-shot: Padronização de Formato e Taxonomia Própria',
              descricao:
                'Fornece exemplos reais da empresa (ex.: códigos internos N1-REDE, N2-FISCAL, N3-FRAUDE) para alinhar classificação e estrutura sem precisar de Fine-Tuning!',
              elementosVisiveis: ['zs', 'fs', 'pt-1'],
            },
            {
              id: 'ptp-3',
              titulo: '3. Chain-of-Thought: Dedução Multi-Etapas Auditável',
              descricao:
                'O modelo gera tokens intermediários verificando premissa 1 → premissa 2 → exceção contratual → conclusão final, elevando drasticamente a acurácia lógica.',
              elementosVisiveis: ['zs', 'fs', 'cot', 'pt-1', 'pt-2'],
            },
          ],
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Guia Rápido de Identificação de Prompts na Prova AWS',
          colunas: ['Técnica', 'Assinatura Visual no Enunciado', 'Trade-off de Tokens e Latência'],
          linhas: [
            ['Zero-shot', 'Apenas instrução + dado de entrada (nenhum exemplo)', 'Menor consumo de tokens de entrada e menor latência'],
            ['One-shot', 'Instrução + exatamente 1 exemplo demonstrativo + entrada real', 'Baixo custo extra; útil para fixar layout/template de saída'],
            ['Few-shot', 'Instrução + 2 ou mais pares completos (Entrada/Saída) + entrada real', 'Aumenta tokens de entrada (ótimo candidato para Prompt Caching!)'],
            ['Chain-of-Thought (CoT)', 'Exige raciocínio intermediário explícito ("Pense passo a passo" / etapas numeradas)', 'Aumenta tokens de SAÍDA e latência em troca de maior precisão lógica'],
          ],
        },
        {
          tipo: 'destaque',
          titulo: 'Ordem Oficial de Otimização na AWS: Prompting → RAG → Fine-Tuning',
          conteudo:
            'Na prova AWS, siga sempre a escada de menor custo e complexidade primeiro: se Zero-shot falhar em formato ou padrão de classificação, tente Few-shot ou Chain-of-Thought ANTES de propor Fine-Tuning! Só recorra a RAG quando faltar conhecimento externo atualizado, e a Fine-Tuning quando milhares de exemplos de estilo/domínio ultraespecífico forem necessários.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e6-l2-q1',
              prompt:
                'Analise o prompt enviado ao Amazon Bedrock:\n\n"Classifique os chamados internos:\nExemplo 1: \'VPN caiu na filial Sul\' -> Categoria: INFRA_REDE | Prioridade: P1\nExemplo 2: \'Erro ao emitir DANFE estadual\' -> Categoria: ERP_FISCAL | Prioridade: P1\nExemplo 3: \'Trocar foto da assinatura de e-mail\' -> Categoria: PERFIL_USU | Prioridade: P4\nAgora classifique: \'Servidor DNS não responde na matriz\' ->"\n\nQual técnica de engenharia de prompt está sendo utilizada?',
              options: [
                { id: 'a', text: 'Zero-shot Prompting' },
                { id: 'b', text: 'One-shot Prompting' },
                { id: 'c', text: 'Few-shot Prompting' },
                { id: 'd', text: 'ReAct com execução externa de AWS Lambda' },
              ],
              correctOptionId: 'c',
              explanation:
                'O prompt fornece 3 exemplos concretos de pares Entrada -> Saída no próprio contexto antes da nova tarefa, caracterizando exatamente o Few-shot Prompting para alinhar taxonomia interna e formato.',
            },
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e6-l2-q2',
              prompt:
                'Analise este segundo prompt:\n\n"Avalie se o cliente tem direito ao reembolso integral segundo a política abaixo. Antes de responder SIM ou NÃO, liste passo a passo: (1) quantos dias se passaram desde a entrega, (2) se o lacre do produto foi rompido e (3) qual cláusula se aplica ao cruzamento dessas duas condições."\n\nQual técnica principal está sendo aplicada para elevar a precisão dessa decisão condicional?',
              options: [
                { id: 'a', text: 'Chain-of-Thought (Cadeia de Pensamento)' },
                { id: 'b', text: 'Continued Pre-Training com AWS Trainium' },
                { id: 'c', text: 'Bag-of-Words sem contexto' },
                { id: 'd', text: 'Quantização INT8 de embeddings' },
              ],
              correctOptionId: 'a',
              explanation:
                'Solicitar que o modelo decomponha explicitamente as verificações intermediárias passo a passo antes de emitir o veredito final é a definição clássica de Chain-of-Thought (CoT).',
            },
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 3: Selecione a Técnica de Prompt Ideal para Cada Desafio',
            instrucao:
              'Arraste cada necessidade de projeto para a técnica mais enxuta e eficaz.',
            categorias: [
              { id: 'zeroshot', titulo: 'Zero-shot' },
              { id: 'fewshot', titulo: 'Few-shot' },
              { id: 'cot', titulo: 'Chain-of-Thought (CoT)' },
            ],
            itens: [
              {
                id: 'pt-i1',
                texto: 'Traduzir um parágrafo simples do inglês para o português com o menor consumo possível de tokens',
                categoriaCorretaId: 'zeroshot',
              },
              {
                id: 'pt-i2',
                texto: 'Ensinar o modelo a converter logs livres em um dialeto proprietário de etiquetas internas sem fazer fine-tuning',
                categoriaCorretaId: 'fewshot',
              },
              {
                id: 'pt-i3',
                texto: 'Resolver auditoria de conformidade que exige cruzar 4 regras de elegibilidade dependentes entre si',
                categoriaCorretaId: 'cot',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'e6-licao-3',
      titulo: 'Prompt Chaining, Ciclo ReAct (Bedrock Agents) e Parâmetros de Inferência',
      objetivo:
        'Ao final desta lição, você saberá orquestrar fluxos multi-etapas com Prompt Chaining e Agentes ReAct no Amazon Bedrock, além de ajustar Temperature, Top-P, Top-K, Max Tokens e Stop Sequences.',
      xpRecompensa: 155,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Prompt Chaining vs. ReAct (Reason + Act) no Amazon Bedrock Agents',
          conteudo:
            'Prompts monolíticos gigantes tendem a esquecer instruções intermediárias. O Prompt Chaining (orquestrado visualmente no Amazon Bedrock Prompt Flows ou AWS Step Functions) divide uma tarefa complexa em uma sequência determinística de chamadas menores onde a saída do Prompt 1 alimenta o Prompt 2 (ex.: Extrair cláusulas → Validar riscos → Gerar minuta). Já o paradigma ReAct (Reason + Act) vai além: o LLM decide dinamicamente em loop quais ferramentas externas acionar — fundamento central do Amazon Bedrock Agents, que combina raciocínio do FM, consulta a Knowledge Bases e execução de APIs corporativas via Action Groups no AWS Lambda!',
        },
        {
          tipo: 'simulacao_visual',
          titulo: 'Simulação Imersiva 3D: Ciclo ReAct em um Amazon Bedrock Agent',
          subtitulo:
            'Abra em tela cheia para acompanhar Thought → Action (Lambda / Knowledge Base) → Observation em tempo real.',
          nos: [
            {
              id: 'user',
              label: 'Pedido do Cliente',
              subtitulo: '"Cancele o pedido #982 e confirme estorno"',
              position: { x: 10, y: 120 },
              cor: 'azul',
            },
            {
              id: 'agent',
              label: 'Bedrock Agent (ReAct FM)',
              subtitulo: 'Thought: planeja próxima ação',
              position: { x: 290, y: 120 },
              cor: 'laranja',
            },
            {
              id: 'kb',
              label: 'Bedrock Knowledge Base',
              subtitulo: 'Consulta regra de prazo de estorno',
              position: { x: 600, y: 20 },
              cor: 'aws',
            },
            {
              id: 'lambda',
              label: 'Action Group (AWS Lambda)',
              subtitulo: 'POST /orders/982/cancel no ERP',
              position: { x: 600, y: 220 },
              cor: 'verde',
            },
            {
              id: 'final',
              label: 'Resposta Final Auditada',
              subtitulo: 'Pedido cancelado + protocolo real',
              position: { x: 870, y: 120 },
              cor: 'verde',
            },
          ],
          arestas: [
            { id: 'ra-1', source: 'user', target: 'agent', label: 'InvokeAgent' },
            { id: 'ra-2', source: 'agent', target: 'kb', label: 'Action 1: Retrieve' },
            { id: 'ra-3', source: 'agent', target: 'lambda', label: 'Action 2: API Call' },
            { id: 'ra-4', source: 'lambda', target: 'final', label: 'Observation OK' },
          ],
          passos: [
            {
              id: 'rap-1',
              titulo: 'Passo 1 — Thought (Raciocínio Inicial)',
              textoExplicativo:
                'O Bedrock Agent recebe a solicitação e gera um pensamento interno (Chain-of-Thought): antes de cancelar o pedido #982, é preciso verificar a política oficial de elegibilidade.',
              nosVisiveis: ['user', 'agent'],
              arestasVisiveis: ['ra-1'],
              comandoTerminal:
                'aws bedrock-agent-runtime invoke-agent --agent-id AGT90X --session-id s-01 --input-text "Cancele o pedido #982"',
              saidaTerminal: '[Trace · Thought] Preciso consultar a política de cancelamento na Knowledge Base.',
            },
            {
              id: 'rap-2',
              titulo: 'Passo 2 — Action & Observation na Knowledge Base',
              textoExplicativo:
                'O agente consulta a Knowledge Base, observa que pedidos enviados há menos de 7 dias têm estorno integral e raciocina que agora deve chamar a API de pedidos.',
              nosVisiveis: ['user', 'agent', 'kb'],
              arestasVisiveis: ['ra-1', 'ra-2'],
              comandoTerminal: '[Trace · Observation] Regra recuperada: Pedidos <= 7 dias elegíveis a estorno 100%.',
              saidaTerminal: '[Trace · Thought] Próxima ação: invocar Action Group cancelOrder(orderId=982).',
            },
            {
              id: 'rap-3',
              titulo: 'Passo 3 — Action Group via AWS Lambda e Conclusão',
              textoExplicativo:
                'O agente executa a função AWS Lambda mapeada via esquema OpenAPI, recebe o protocolo real do ERP na Observation e responde ao usuário com dados verídicos.',
              nosVisiveis: ['user', 'agent', 'kb', 'lambda', 'final'],
              arestasVisiveis: ['ra-1', 'ra-2', 'ra-3', 'ra-4'],
              comandoTerminal: 'aws lambda invoke --function-name erp-order-actions --payload \'{"orderId":"982"}\'',
              saidaTerminal: '{"status":"CANCELLED","refundProtocol":"EST-2026-4419"} -> Entregue ao cliente!',
            },
          ],
        },
        {
          tipo: 'texto',
          titulo: 'Dominando os Parâmetros de Inferência: Temperature, Top-P, Top-K e Stop Sequences',
          conteudo:
            'Durante a geração autorregressiva, parâmetros de amostragem controlam a distribuição Softmax do próximo token — sem jamais alterar o conhecimento armazenado no modelo. Para extração de JSON, geração de SQL, classificação e respostas factuais via RAG, recomenda-se Temperature próxima de 0 (seleção determinística/greedy do token mais provável). Para escrita criativa, slogans publicitários e brainstorming diverso, eleva-se Temperature (ex.: 0.7 a 0.9) ou ajusta-se Top-P / Top-K.',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Tabela de Calibração dos Parâmetros de Inferência no Amazon Bedrock',
          colunas: ['Parâmetro', 'Efeito Matemático na Geração', 'Configuração Recomendada na Prova'],
          linhas: [
            ['Temperature (ex.: 0.0 a 1.0)', 'Achata (alta) ou afunila (baixa) a curva de probabilidade de todos os tokens candidatos', '0.0 para RAG factual, código/SQL e classificação; 0.7–0.9 para copywriting criativo'],
            ['Top-P (Nucleus Sampling)', 'Mantém apenas o menor subconjunto de tokens cuja probabilidade acumulada soma P (ex.: 0.90)', 'Reduzir (ex.: 0.1–0.3) para respostas focadas; elevar (0.9) para vocabulário mais variado'],
            ['Top-K', 'Restringe o sorteio estritamente aos K tokens mais prováveis do ranking (ex.: K = 50)', 'K baixo (ex.: 1 a 10) corta caudas improváveis e reduz deriva criativa'],
            ['Max Tokens & Stop Sequences', 'Limita o teto de tokens gerados ou interrompe imediatamente ao encontrar uma string (ex.: "</json>")', 'Controlar custo/latência de saída e garantir fechamento limpo de blocos estruturados'],
          ],
        },
        {
          tipo: 'analogia',
          titulo: 'Termostato da Criatividade vs. Freio Automático de Fim de Linha',
          conteudo:
            'Temperature e Top-P funcionam como o termostato de improvisação de um locutor: em 0.0 ele lê estritamente a pauta técnica mais provável; em 0.9 ele improvisa metáforas variadas. Já a Stop Sequence é um sensor de fim de curso que corta o microfone no exato milissegundo em que a tag final "</resposta>" aparece.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 1: Conecte o Parâmetro ou Padrão ao Seu Papel Técnico',
            pares: [
              {
                id: 'infp-1',
                left: 'Temperature = 0.0',
                right: 'Maximiza consistência e determinismo ao converter perguntas em consultas SQL ou JSON',
              },
              {
                id: 'infp-2',
                left: 'Top-P (Nucleus Sampling)',
                right: 'Corta a cauda de tokens improváveis selecionando pela soma acumulada de probabilidade',
              },
              {
                id: 'infp-3',
                left: 'ReAct (Amazon Bedrock Agents)',
                right: 'Ciclo iterativo Pensamento → Ação em API/KB → Observação para executar tarefas no mundo real',
              },
              {
                id: 'infp-4',
                left: 'Stop Sequences',
                right: 'Interrompe a geração assim que um marcador específico é emitido, economizando tokens extras',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 2: Calibre os Parâmetros para Factualidade vs. Criatividade',
            instrucao:
              'Arraste cada cenário para o perfil de parâmetros de amostragem correspondente.',
            categorias: [
              { id: 'baixa-temp', titulo: 'Temperature ≈ 0.0 / Top-P Baixo' },
              { id: 'alta-temp', titulo: 'Temperature 0.8 / Top-P 0.95' },
            ],
            itens: [
              {
                id: 'tp-1',
                texto: 'Extrair dosagens de medicamentos de bulas médicas oficiais em formato JSON validado',
                categoriaCorretaId: 'baixa-temp',
              },
              {
                id: 'tp-2',
                texto: 'Assistente RAG jurídico que deve citar fielmente números de artigos sem floreios criativos',
                categoriaCorretaId: 'baixa-temp',
              },
              {
                id: 'tp-3',
                texto: 'Gerar 15 ideias originais e variadas de roteiros para uma campanha de jogos de fantasia',
                categoriaCorretaId: 'alta-temp',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e6-l3-q1',
              prompt:
                'Uma seguradora quer construir no Amazon Bedrock um assistente que não apenas responda dúvidas sobre coberturas, mas também consulte o status real de um sinistro em uma API REST interna, calcule a franquia elegível e abra um agendamento de vistoria no banco de dados. Qual arquitetura nativa da AWS implementa o padrão ReAct para realizar essas ações com menor esforço operacional?',
              options: [
                {
                  id: 'a',
                  text: 'Amazon Bedrock Agents conectado a uma Knowledge Base e a Action Groups executados por funções AWS Lambda',
                },
                {
                  id: 'b',
                  text: 'Apenas um prompt Zero-shot estático com Temperature = 1.0 sem integração externa',
                },
                {
                  id: 'c',
                  text: 'Amazon Titan Multimodal Embeddings isolado',
                },
                {
                  id: 'd',
                  text: 'SageMaker Batch Transform mensal sem acesso ao sistema de sinistros',
                },
              ],
              correctOptionId: 'a',
              explanation:
                'O Amazon Bedrock Agents utiliza o framework ReAct (Reason + Act) para decompor objetivos do usuário, buscar contexto em Knowledge Bases e invocar APIs transacionais via AWS Lambda Action Groups.',
            },
          },
        },
      ],
    },
    {
      id: 'e6-licao-4',
      titulo: 'Alucinações em LLMs: Causas Raiz e Defesa em Camadas na AWS',
      objetivo:
        'Ao final desta lição, você compreenderá por que modelos autorregressivos alucinam e saberá projetar uma arquitetura multicamadas com RAG, Bedrock Guardrails Contextual Grounding e revisão humana (Amazon A2I).',
      xpRecompensa: 160,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Por Que Foundation Models Alucinam?',
          conteudo:
            'Alucinação ocorre quando um modelo generativo produz afirmações gramaticalmente impecáveis e confiantes, porém factualmente falsas, inventadas ou sem respaldo na fonte fornecida. Isso acontece porque LLMs são otimizados para prever a sequência de tokens estatisticamente mais plausível — e não para consultar um banco de verdades verificadas. As principais causas incluem: lacunas ou data de corte (knowledge cutoff) dos dados de pré-treinamento, prompts vagos que forçam o modelo a "adivinhar", contextos contraditórios e temperaturas elevadas.',
        },
        {
          tipo: 'destaque',
          titulo: 'Amazon Bedrock Guardrails: Contextual Grounding Check e Automated Reasoning',
          conteudo:
            'Além de filtrar tópicos proibidos e PII, o Amazon Bedrock Guardrails oferece a Verificação de Fundamentação Contextual (Contextual Grounding Check), que avalia duas métricas matemáticas antes de entregar a resposta ao usuário:\n1. Grounding Score (Fundamentação): verifica se cada afirmação da resposta está estritamente sustentada pelos chunks de referência do RAG — bloqueando invenções.\n2. Relevance Score (Relevância): verifica se a resposta realmente atende à pergunta feita pelo usuário.\nPara políticas críticas com regras lógicas formais, o Bedrock Guardrails também oferece Automated Reasoning Checks (validação matemática formal contra políticas de negócio).',
        },
        {
          tipo: 'diagrama_passo_a_passo',
          titulo: 'Defesa em Profundidade Contra Alucinações na AWS',
          cenas: [
            {
              id: 'hal-c1',
              titulo: 'Camada 1: RAG + Prompt Restritivo + Temperature 0',
              descricao:
                'Em vez de depender da memória paramétrica estática do modelo, recuperamos os documentos oficiais atualizados no Bedrock Knowledge Bases com instrução explícita de dizer "Não sei" caso falte evidência.',
              nos: [
                {
                  id: 'kb',
                  label: 'Bedrock Knowledge Bases',
                  subtitulo: 'Evidências reais + metadados',
                  position: { x: 20, y: 100 },
                  variante: 'azul',
                  destaque: true,
                },
                {
                  id: 'llm0',
                  label: 'FM com Temperature = 0.0',
                  subtitulo: 'System Prompt: só use <contexto>',
                  position: { x: 340, y: 100 },
                  variante: 'laranja',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'h1', source: 'kb', target: 'llm0', label: 'Top-K chunks', destaque: true },
              ],
            },
            {
              id: 'hal-c2',
              titulo: 'Camada 2: Bedrock Guardrails Contextual Grounding Check',
              descricao:
                'O Guardrail inspeciona o par (Chunks de Origem × Resposta Gerada). Se o score de Grounding ficar abaixo do limiar configurado (ex.: < 0.85), a alucinação é interceptada e substituída por mensagem segura.',
              nos: [
                {
                  id: 'llm0',
                  label: 'Rascunho do LLM',
                  subtitulo: 'Resposta candidata',
                  position: { x: 20, y: 100 },
                  variante: 'padrao',
                  destaque: false,
                },
                {
                  id: 'gr',
                  label: 'Guardrails Grounding Check',
                  subtitulo: 'Grounding ≥ 0.85 & Relevance ≥ 0.80',
                  position: { x: 300, y: 100 },
                  variante: 'laranja',
                  destaque: true,
                },
                {
                  id: 'safe',
                  label: 'Resposta Com Citações S3',
                  subtitulo: 'Ou bloqueio seguro automático',
                  position: { x: 600, y: 100 },
                  variante: 'verde',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'h2', source: 'llm0', target: 'gr', label: 'audita fatos', destaque: true },
                { id: 'h3', source: 'gr', target: 'safe', label: 'aprovado', destaque: true },
              ],
            },
            {
              id: 'hal-c3',
              titulo: 'Camada 3: Human-in-the-Loop (HITL) para Decisões de Alto Risco',
              descricao:
                'Em laudos clínicos, crédito ou pareceres regulatórios com confiança intermediária, fluxos humanos (como Amazon A2I ou fila de especialistas) validam antes da ação final.',
              nos: [
                {
                  id: 'gr',
                  label: 'Caso Limítrofe / Alto Impacto',
                  subtitulo: 'Score próximo ao limiar',
                  position: { x: 30, y: 100 },
                  variante: 'erro',
                  destaque: true,
                },
                {
                  id: 'hitl',
                  label: 'Revisão Humana (HITL / A2I)',
                  subtitulo: 'Especialista aprova ou corrige',
                  position: { x: 340, y: 100 },
                  variante: 'azul',
                  destaque: true,
                },
                {
                  id: 'out-ok',
                  label: 'Decisão Auditada + Feedback',
                  subtitulo: 'Zero risco regulatório',
                  position: { x: 630, y: 100 },
                  variante: 'verde',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'h4', source: 'gr', target: 'hitl', label: 'encaminha', destaque: true },
                { id: 'h5', source: 'hitl', target: 'out-ok', label: 'homologa', destaque: true },
              ],
            },
          ],
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Comparativo: RAG vs. Fine-Tuning na Mitigação de Alucinações',
          colunas: ['Critério', 'RAG (Bedrock Knowledge Bases)', 'Fine-Tuning de Pesos'],
          linhas: [
            ['Dados que mudam todo dia (preços, estoque, leis)', 'EXCELENTE — basta sincronizar novos arquivos no S3', 'INADEQUADO — pesos congelam rapidamente e exigem retreino caro'],
            ['Citação verificável da página/documento de origem', 'SIM — retorna URI exato da fonte no Amazon S3', 'NÃO — conhecimento fica diluído nos pesos neurais'],
            ['Redução de alucinação factual corporativa', 'Mecanismo primário recomendado pela AWS', 'Não elimina alucinação sozinho; melhor para ensinar estilo, tom e jargão'],
          ],
        },
        {
          tipo: 'analogia',
          titulo: 'Prova com Consulta Obrigatória + Fiscal de Gabarito',
          conteudo:
            'Usar um LLM puro sem RAG é aplicar uma prova fechada sobre leis que mudaram ontem: o aluno articulado pode chutar com convicção (alucinar). O RAG transforma a tarefa em prova com consulta ao código atualizado aberto na mesa, e o Contextual Grounding Check do Bedrock Guardrails atua como o fiscal que anula qualquer frase que não esteja escrita na página citada.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'flashcards',
            titulo: 'Exercício 1: Flashcards — Controle de Alucinações em Produção',
            cards: [
              {
                tag: 'Armadilha Clássica',
                frontTitle: 'Fazer Fine-Tuning semanal é a melhor forma de ensinar ao LLM a tabela diária de preços e estoque?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'NÃO — Use RAG ou Tool Use (API)',
                backContent:
                  'Fine-tuning não é banco de dados dinâmico: é caro para atualizar diariamente e não fornece citações auditáveis. Dados voláteis exigem RAG (documentos) ou Bedrock Agents/Tools (APIs estruturadas).',
              },
              {
                tag: 'Bedrock Guardrails',
                frontTitle: 'O que exatamente o Contextual Grounding Check bloqueia?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Respostas Sem Respaldo na Fonte ou Fora do Tema',
                backContent:
                  'Compara a resposta do FM contra o contexto de referência (Grounding) e contra a pergunta do usuário (Relevance), barrando extrapolações inventadas.',
              },
              {
                tag: 'Engenharia de Prompt',
                frontTitle: 'Qual instrução simples de prompt reduz drasticamente palpites inventados ("chutes")?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Rota Explícita de Abstinência ("Fallback")',
                backContent:
                  'Instruir: "Baseie-se exclusivamente em <contexto>. Se a resposta não estiver explicitamente presente, responda apenas: Informação não disponível na base oficial."',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 2: Causa de Alucinação vs. Camada de Mitigação AWS',
            instrucao:
              'Classifique cada item como um fator que AUMENTA o risco de alucinação ou que MITIGA alucinações.',
            categorias: [
              { id: 'aumenta', titulo: 'Aumenta Risco de Alucinação' },
              { id: 'mitiga', titulo: 'Mitiga Alucinação na AWS' },
            ],
            itens: [
              {
                id: 'hl-1',
                texto: 'Configurar Temperature = 1.0 em um chatbot de políticas médicas sem acesso a fontes externas',
                categoriaCorretaId: 'aumenta',
              },
              {
                id: 'hl-2',
                texto: 'Perguntar sobre normas internas privadas criadas após a data de corte do pré-treinamento sem RAG',
                categoriaCorretaId: 'aumenta',
              },
              {
                id: 'hl-3',
                texto: 'Ativar Contextual Grounding Check no Amazon Bedrock Guardrails integrado ao Bedrock Knowledge Bases',
                categoriaCorretaId: 'mitiga',
              },
              {
                id: 'hl-4',
                texto: 'Usar Temperature = 0.0, citações obrigatórias e cláusula explícita para recusar quando faltar contexto',
                categoriaCorretaId: 'mitiga',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e6-l4-q1',
              prompt:
                'Um banco implantou um assistente RAG com Amazon Bedrock Knowledge Bases para responder dúvidas sobre tarifas vigentes. Mesmo recebendo os PDFs corretos no prompt, ocasionalmente o LLM extrapola e inventa isenções que não constam no documento recuperado. Qual recurso gerenciado da AWS detecta e bloqueia especificamente respostas não sustentadas pelos trechos de origem?',
              options: [
                {
                  id: 'a',
                  text: 'Contextual Grounding Check configurado no Amazon Bedrock Guardrails',
                },
                {
                  id: 'b',
                  text: 'Aumentar o parâmetro Top-K para 250 e Temperature para 0.95',
                },
                {
                  id: 'c',
                  text: 'Amazon Rekognition Content Moderation',
                },
                {
                  id: 'd',
                  text: 'AWS Trainium Managed Spot Training',
                },
              ],
              correctOptionId: 'a',
              explanation:
                'O Contextual Grounding Check do Amazon Bedrock Guardrails valida matematicamente se a resposta gerada pelo FM está ancorada nos trechos de referência (Grounding) e é pertinente à pergunta (Relevance), interceptando alucinações.',
            },
          },
        },
      ],
    },
  ],
  simulado: [
    {
      id: 'e6-s1',
      cenario:
        'Uma empresa logística quer extrair códigos de rastreio e motivos de atraso a partir de e-mails livres de transportadoras usando um LLM no Amazon Bedrock, mas percebe que o modelo às vezes classifica "Atraso Alfandegário" com rótulos fora do padrão interno do ERP.',
      pergunta: 'Qual técnica de menor custo e complexidade deve ser aplicada PRIMEIRO para alinhar os rótulos de saída sem retreinar o modelo?',
      alternativas: [
        'Few-shot Prompting, incluindo 3 a 5 exemplos reais de pares (E-mail → JSON com código padrão do ERP) no prompt',
        'Pré-treinar um novo Foundation Model de 70 bilhões de parâmetros do zero no EC2 P5',
        'Aumentar a Temperature para 1.0 para expandir o vocabulário de rótulos',
        'Desativar delimitadores e remover todas as instruções do System Prompt',
      ],
      correta: 0,
      explicacao:
        'Few-shot Prompting (In-Context Learning) ensina padrões específicos de saída e taxonomias proprietárias diretamente no contexto da chamada, sem o custo e a complexidade de fine-tuning ou pré-treinamento.',
    },
    {
      id: 'e6-s2',
      cenario:
        'Um analista envia ao Amazon Bedrock um prompt contendo apenas: "Resuma o texto delimitado em <artigo> em exatamente 3 tópicos objetivos em português", sem fornecer nenhum exemplo prévio de resumo.',
      pergunta: 'Como essa abordagem de engenharia de prompt é classificada?',
      alternativas: [
        'Zero-shot Prompting',
        'Few-shot Prompting',
        'Reinforcement Learning from Human Feedback (RLHF)',
        'Agente ReAct multi-ferramentas',
      ],
      correta: 0,
      explicacao:
        'Quando o prompt fornece apenas a instrução da tarefa e os dados de entrada sem nenhum exemplo demonstrativo (0 shots), trata-se de Zero-shot Prompting.',
    },
    {
      id: 'e6-s3',
      cenario:
        'Um assistente tributário baseado em LLM comete erros frequentes ao responder diretamente "Aprovado" ou "Negado" em consultas que exigem verificar sequencialmente faturamento anual, regime societário, estado de origem e exceções setoriais.',
      pergunta: 'Qual técnica de engenharia de prompt melhora significativamente o desempenho em deduções lógicas multi-etapas?',
      alternativas: [
        'Chain-of-Thought (CoT), instruindo o modelo a explicitar o raciocínio passo a passo de cada critério antes do veredito final',
        'Reduzir Max Tokens para 3 tokens impedindo qualquer explicação intermediária',
        'Trocar o LLM por Bag-of-Words sem ordem gramatical',
        'Subir a Temperature para 1.0 e remover regras condicionais',
      ],
      correta: 0,
      explicacao:
        'O Chain-of-Thought (Cadeia de Pensamento) faz o modelo decompor problemas complexos em passos intermediários verificáveis antes da conclusão, reduzindo erros lógicos e aritméticos.',
    },
    {
      id: 'e6-s4',
      cenario:
        'Uma desenvolvedora constrói um gerador de consultas SQL no Amazon Bedrock a partir de perguntas de analistas de BI e exige máxima consistência, reprodutibilidade e zero improvisação criativa na sintaxe gerada.',
      pergunta: 'Qual ajuste de parâmetros de inferência é o mais adequado para esse caso de uso?',
      alternativas: [
        'Definir Temperature = 0.0 (ou muito próxima de zero) e Top-P baixo',
        'Definir Temperature = 1.0 e Top-K = 500',
        'Remover todas as Stop Sequences e dobrar a aleatoriedade de amostragem',
        'Aumentar a Perplexidade forçando tokens raros',
      ],
      correta: 0,
      explicacao:
        'Temperature próxima de 0 torna a escolha do próximo token determinística (favorecendo sempre a continuação de maior probabilidade), essencial para geração de código, SQL, JSON e extração factual.',
    },
    {
      id: 'e6-s5',
      cenario:
        'Um estúdio de marketing utiliza o Amazon Bedrock para gerar 20 variações criativas e pouco óbvias de slogans para um novo energético voltado ao público gamer.',
      pergunta: 'Como os parâmetros de amostragem devem ser ajustados para estimular diversidade lexical e criatividade?',
      alternativas: [
        'Aumentar a Temperature (ex.: 0.7 a 0.9) e manter um Top-P amplo (ex.: 0.9)',
        'Travar Temperature = 0.0 e Top-K = 1 em todas as chamadas',
        'Definir Max Tokens = 1 para cortar frases no primeiro caractere',
        'Bloquear substantivos usando Stop Sequences na primeira palavra',
      ],
      correta: 0,
      explicacao:
        'Elevar Temperature e Top-P suaviza a distribuição de probabilidades, permitindo que o modelo explore escolhas criativas além do único token mais óbvio (Top-K = 1).',
    },
    {
      id: 'e6-s6',
      cenario:
        'Uma companhia aérea deseja um assistente capaz de raciocinar sobre um pedido do passageiro ("Remarque meu voo para amanhã à tarde se não houver multa"), consultar as regras tarifárias em PDFs e acionar a API de reservas para efetivar a troca.',
      pergunta: 'Qual padrão de engenharia de IA e serviço AWS implementam nativamente esse ciclo Pensamento → Ação → Observação?',
      alternativas: [
        'Padrão ReAct implementado via Amazon Bedrock Agents com Knowledge Bases e AWS Lambda Action Groups',
        'Apenas One-shot Prompting estático sem acesso a rede ou APIs',
        'SageMaker Ground Truth Mechanical Turk síncrono',
        'Amazon Rekognition Custom Labels',
      ],
      correta: 0,
      explicacao:
        'O padrão ReAct (Reason + Act) permite que o modelo alterne raciocínio interno com chamadas a ferramentas externas; o Amazon Bedrock Agents gerencia todo esse loop conectando Knowledge Bases e Action Groups no Lambda.',
    },
    {
      id: 'e6-s7',
      cenario:
        'Uma rede farmacêutica precisa que seu chatbot responda sobre interações medicamentosas usando boletins clínicos que são atualizados todas as manhãs no Amazon S3, exibindo sempre o link do boletim utilizado e evitando informações inventadas.',
      pergunta: 'Qual arquitetura resolve a desatualização do modelo e reduz alucinações com o menor custo operacional?',
      alternativas: [
        'RAG com Amazon Bedrock Knowledge Bases sincronizado ao S3, combinado a Temperature = 0 e instruções estritas de citação',
        'Realizar pré-treinamento completo de um LLM toda madrugada com AWS Trainium',
        'Confiar exclusivamente na memória interna do LLM pré-treinado há 2 anos',
        'Converter as bulas em áudio MP3 sem indexação textual',
      ],
      correta: 0,
      explicacao:
        'O RAG via Bedrock Knowledge Bases injeta dados atualizados diariamente em tempo de consulta com citações rastreáveis ao S3, sem o custo proibitivo de retreinar pesos continuamente.',
    },
    {
      id: 'e6-s8',
      cenario:
        'Mesmo com RAG implementado, a equipe de compliance exige uma barreira automatizada independente que audite se a resposta do LLM está realmente apoiada nos trechos recuperados e barre qualquer extrapolação não fundamentada antes de exibi-la ao cliente.',
      pergunta: 'Qual funcionalidade nativa da AWS executa exatamente essa validação de Grounding e Relevance?',
      alternativas: [
        'Amazon Bedrock Guardrails com Contextual Grounding Check ativado',
        'Amazon S3 Transfer Acceleration',
        'SageMaker Multi-Model Endpoints',
        'Prompt Caching de prefixo estático',
      ],
      correta: 0,
      explicacao:
        'O Contextual Grounding Check do Amazon Bedrock Guardrails pontua fundamentação na fonte (Grounding) e pertinência à pergunta (Relevance), filtrando automaticamente alucinações em fluxos RAG e de sumarização.',
    },
    {
      id: 'e6-s9',
      cenario:
        'Ao integrar um LLM a um microsserviço Java que espera exclusivamente um objeto JSON encerrado pela tag `</saida_json>`, o desenvolvedor nota que o modelo ocasionalmente adiciona dois parágrafos de comentários amigáveis após a tag, quebrando o parser.',
      pergunta: 'Qual parâmetro de inferência interrompe imediatamente a geração de tokens assim que o delimitador final é emitido?',
      alternativas: [
        'Stop Sequences (configurando `["</saida_json>"]`)',
        'Aumentar a Temperature para 0.95',
        'Aumentar Top-K para 1.000',
        'Desabilitar o System Prompt',
      ],
      correta: 0,
      explicacao:
        'Stop Sequences encerram a geração autorregressiva no exato instante em que a sequência configurada é atingida, garantindo formatação limpa e economizando tokens desnecessários.',
    },
    {
      id: 'e6-s10',
      cenario:
        'Um diretor sugere substituir a rotina SQL que calcula a folha salarial mensal exata de 12 mil funcionários por um prompt Zero-shot em um grande modelo de linguagem no Amazon Bedrock.',
      pergunta: 'Qual deve ser o posicionamento técnico do Arquiteto de Soluções AWS diante dessa proposta?',
      alternativas: [
        'Desaconselhar o uso de LLM para cálculos contábeis determinísticos, mantendo lógica programática/SQL que garante 100% de exatidão, auditoria e custo muito menor',
        'Aprovar imediatamente, pois LLMs probabilísticos são mais exatos e baratos que SQL para aritmética de folha salarial',
        'Aprovar desde que a Temperature seja configurada em 1.0 para evitar empatia',
        'Recomendar um Modelo de Difusão de imagem para somar os holerites',
      ],
      correta: 0,
      explicacao:
        'Regras matemáticas determinísticas sobre dados estruturados (como folha de pagamento) exigem precisão exata de 100%; usar um modelo probabilístico generativo introduz risco de erro e custo desnecessário.',
    },
  ],
};
