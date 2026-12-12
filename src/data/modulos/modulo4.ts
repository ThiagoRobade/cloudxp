import type { Encontro } from './types';

export const modulo4: Encontro = {
  id: 'encontro-4',
  titulo: 'Módulo 4: Inferência e Métricas',
  descricao:
    'Domine os limites técnicos de Real-Time (25 MB), Batch Transform, Asynchronous (1 GB) e Serverless (4 MB) no SageMaker, compare On-Demand vs. Provisioned Throughput no Bedrock e avalie modelos com Matriz de Confusão, F1, AUC, MAE, ROUGE/BLEU e ROI.',
  icone: 'FiActivity',
  corDestaque: '#7C3AED',
  totalLicoes: 3,
  licoes: [
    {
      id: 'e4-licao-1',
      titulo: 'Arquitetura e Limites Oficiais de Inferência no Amazon SageMaker AI',
      objetivo:
        'Ao final desta lição, você saberá selecionar entre Real-Time, Batch Transform, Asynchronous e Serverless Inference no Amazon SageMaker AI com base em limites reais de payload, timeout, tráfego e custo.',
      xpRecompensa: 150,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Real-Time Inference vs. Batch Transform: Endpoint Persistente vs. Job Efêmero',
          conteudo:
            'No Amazon SageMaker AI, o modo Real-Time Inference provisiona um endpoint HTTPS persistente e totalmente gerenciado (em múltiplas Zonas de Disponibilidade com Application Auto Scaling), projetado para tráfego sustentado e baixa latência em milissegundos — suportando payloads de até 25 MB e timeout de processamento de até 60 segundos. É a escolha padrão para detecção de fraudes no checkout, recomendações online e assistentes interativos. Em contrapartida, o SageMaker Batch Transform processa datasets inteiros offline (dezenas de GBs ou TBs armazenados no Amazon S3) sem manter nenhum endpoint persistente: ele sobe o cluster temporariamente, grava as previsões de volta no S3 e desliga todas as instâncias ao terminar.',
        },
        {
          tipo: 'destaque',
          titulo: 'Economia Avançada em Tempo Real: Multi-Model Endpoints (MME)',
          conteudo:
            'Quando uma empresa possui centenas de modelos pequenos similares (ex.: 1 modelo XGBoost/PyTorch por franquia ou região) com chamadas esparsas para cada um, criar 500 endpoints Real-Time dedicados seria proibitivo. Os Multi-Model Endpoints (MME) hospedam centenas de modelos no MESMO endpoint compartilhado, carregando dinamicamente os artefatos do Amazon S3 para a memória conforme a demanda.',
        },
        {
          tipo: 'texto',
          titulo: 'Asynchronous Inference e Serverless Inference: Filas de 1 GB e Escala a Zero',
          conteudo:
            'Quando uma requisição individual envia arquivos pesados (como vídeos médicos ou laudos PDF longos) ou leva muitos minutos para concluir, o Real-Time (25 MB / 60 s) estoura o limite. O SageMaker Asynchronous Inference resolve isso com uma fila gerenciada interna: aceita payloads de até 1 GB via ponteiros no Amazon S3, suporta processamento de até 1 hora por requisição, notifica conclusão via Amazon SNS e permite escalar as instâncias para ZERO quando a fila esvazia. Já o SageMaker Serverless Inference dispensa escolha de instâncias EC2, suporta payloads de até 4 MB (timeout de 60 s) e escala automaticamente para zero em tráfego intermitente/imprevisível, tendo apenas o trade-off de cold start após períodos ociosos.',
        },
        {
          tipo: 'diagrama_interativo',
          titulo: 'Árvore Visual dos 4 Modos de Inferência do Amazon SageMaker AI',
          nos: [
            {
              id: 'req',
              label: 'Carga de Inferência',
              subtitulo: 'Avaliar latência, payload e padrão de tráfego',
              position: { x: 10, y: 110 },
            },
            {
              id: 'rt',
              label: 'Real-Time Inference',
              subtitulo: 'Persistente · ms · até 25 MB / 60 s',
              position: { x: 315, y: 5 },
            },
            {
              id: 'srv',
              label: 'Serverless Inference',
              subtitulo: 'Intermitente · escala a 0 · até 4 MB / 60 s',
              position: { x: 315, y: 80 },
            },
            {
              id: 'async',
              label: 'Asynchronous Inference',
              subtitulo: 'Fila interna · até 1 GB / 1 hora · SNS',
              position: { x: 315, y: 155 },
            },
            {
              id: 'batch',
              label: 'Batch Transform',
              subtitulo: 'Offline S3 → S3 · GBs/TBs · sem endpoint',
              position: { x: 315, y: 230 },
            },
          ],
          arestas: [
            { id: 'if-1', source: 'req', target: 'rt', label: 'tráfego constante + ms' },
            { id: 'if-2', source: 'req', target: 'srv', label: 'picos imprevisíveis + ocioso' },
            { id: 'if-3', source: 'req', target: 'async', label: 'payload até 1 GB / até 1h' },
            { id: 'if-4', source: 'req', target: 'batch', label: 'lote noturno em GBs' },
          ],
          passos: [
            {
              id: 'ifp-1',
              titulo: '1. Real-Time: Latência Estrita com Tráfego Sustentado',
              descricao:
                'Endpoint HTTPS 24/7 para respostas síncronas em milissegundos (fraude de cartão, recomendação na vitrine), aceitando até 25 MB por chamada e até 60 s.',
              elementosVisiveis: ['req', 'rt', 'if-1'],
            },
            {
              id: 'ifp-2',
              titulo: '2. Serverless: Tráfego Esporádico com Custo Ocioso Zero',
              descricao:
                'Ideal para apps internos, MVPs ou cargas com longas horas sem acesso (até 4 MB e 60 s). Escala a zero automaticamente; Provisioned Concurrency opcional reduz cold starts.',
              elementosVisiveis: ['req', 'srv', 'if-2'],
            },
            {
              id: 'ifp-3',
              titulo: '3. Asynchronous: Payloads Grandes (1 GB) e Jobs Longos (1 h)',
              descricao:
                'Enfileira entradas pesadas referenciadas no S3, devolve imediatamente o local de saída ao cliente, notifica via Amazon SNS e pode reduzir instâncias a zero sem fila.',
              elementosVisiveis: ['req', 'async', 'if-3'],
            },
            {
              id: 'ifp-4',
              titulo: '4. Batch Transform: Processamento Offline em Massa no S3',
              descricao:
                'Nenhum endpoint fica ligado! Processa centenas de GBs acumulados (logs diários, catálogo mensal) diretamente de um bucket S3 para outro com o menor TCO.',
              elementosVisiveis: ['req', 'batch', 'if-4'],
            },
          ],
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Tabela Oficial de Limites Técnicos — Inferência no Amazon SageMaker AI',
          colunas: ['Modo SageMaker', 'Payload Máximo', 'Timeout Máx.', 'Escala a Zero?', 'Caso de Uso Clássico de Prova'],
          linhas: [
            ['Real-Time Inference', 'Até 25 MB', '60 segundos', 'Não (mínimo ≥ 1 instância ativa)', 'Fraude de pagamento em tempo real e recomendações online contínuas'],
            ['Serverless Inference', 'Até 4 MB', '60 segundos', 'Sim (automático; sujeito a cold start)', 'Tráfego imprevisível/intermitente com longos períodos ociosos'],
            ['Asynchronous Inference', 'Até 1 GB (via S3)', 'Até 1 hora', 'Sim (opcional via Auto Scaling)', 'Análise de vídeos pesados ou visão computacional que leva vários minutos'],
            ['Batch Transform', 'Datasets em GBs / TBs no S3', 'Horas / Dias (job)', 'Sim (sem endpoint persistente)', 'Scoring noturno de 500 GB de logs ou previsão mensal para milhões de clientes'],
          ],
        },
        {
          tipo: 'analogia',
          titulo: 'Pronto-Socorro 24h vs. Mutirão Agendado de Exames',
          conteudo:
            'Um endpoint Real-Time é um pronto-socorro aberto 24/7 com médicos de plantão: atende em segundos, mas tem custo fixo mesmo de madrugada. O Batch Transform é um laboratório central que liga as máquinas às 2h da manhã, analisa 500 mil amostras de uma só vez e desliga tudo às 4h.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 1: Associe o Limite Técnico Oficial ao Modo do SageMaker',
            instrucao:
              'Arraste cada especificação arquitetural para a opção de inferência correta no Amazon SageMaker AI.',
            categorias: [
              { id: 'rt', titulo: 'Real-Time Inference' },
              { id: 'batch', titulo: 'Batch Transform' },
              { id: 'async', titulo: 'Asynchronous Inference' },
              { id: 'serverless', titulo: 'Serverless Inference' },
            ],
            itens: [
              {
                id: 'sm-1',
                texto: 'Endpoint persistente de milissegundos para tráfego constante, aceitando payload síncrono de até 25 MB',
                categoriaCorretaId: 'rt',
              },
              {
                id: 'sm-2',
                texto: 'Processa 500 GB de arquivos offline do Amazon S3 toda madrugada sem criar endpoint persistente',
                categoriaCorretaId: 'batch',
              },
              {
                id: 'sm-3',
                texto: 'Fila gerenciada para payloads de até 1 GB e processamento de até 1 hora com alerta via Amazon SNS',
                categoriaCorretaId: 'async',
              },
              {
                id: 'sm-4',
                texto: 'Sem escolha de instâncias, payloads de até 4 MB, custo zero na ociosidade e possível cold start',
                categoriaCorretaId: 'serverless',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 2: Padrões Avançados de Otimização de Endpoints',
            pares: [
              {
                id: 'ep-1',
                left: 'Multi-Model Endpoint (MME)',
                right: 'Compartilhar o mesmo cluster de instâncias entre centenas de modelos similares carregados sob demanda do S3',
              },
              {
                id: 'ep-2',
                left: 'Provisioned Concurrency (Serverless)',
                right: 'Manter capacidade pré-aquecida no SageMaker Serverless para eliminar cold starts em picos previsíveis',
              },
              {
                id: 'ep-3',
                left: 'Scale-to-Zero no Asynchronous',
                right: 'Zerar o número de instâncias automaticamente quando a fila interna de jobs grandes fica vazia',
              },
              {
                id: 'ep-4',
                left: 'Production Variants (Shadow / Canary)',
                right: 'Dividir % do tráfego em tempo real entre duas versões de modelo no mesmo endpoint para teste A/B seguro',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e4-l1-q1',
              prompt:
                'Uma plataforma de telemedicina recebe exames de tomografia computadorizada de 450 MB enviados individualmente pelos médicos ao longo do dia. A inferência tridimensional leva cerca de 14 minutos por exame, o sistema não deve bloquear a interface do médico, deve enviar notificação via SNS assim que o laudo sair e precisa zerar o custo computacional de madrugada quando não há envios. Qual opção do Amazon SageMaker AI atende a todos esses requisitos?',
              options: [
                { id: 'a', text: 'Real-Time Inference (limite de 25 MB e 60 s)' },
                { id: 'b', text: 'Serverless Inference (limite de 4 MB e 60 s)' },
                { id: 'c', text: 'Asynchronous Inference com Auto Scaling configurado para mínimo de 0 instâncias' },
                { id: 'd', text: 'Executar um único Batch Transform manual uma vez por ano' },
              ],
              correctOptionId: 'c',
              explanation:
                'Com 450 MB de payload e 14 minutos de duração, tanto Real-Time (25 MB / 60 s) quanto Serverless (4 MB / 60 s) excederiam seus limites. O Asynchronous Inference suporta até 1 GB e até 1 hora por requisição, integra-se nativamente ao Amazon SNS e permite escalar para zero instâncias quando ocioso.',
            },
          },
        },
      ],
    },
    {
      id: 'e4-licao-2',
      titulo: 'Modelos de Consumo no Amazon Bedrock: On-Demand, Batch e Provisioned Throughput',
      objetivo:
        'Ao final desta lição, você saberá decidir entre tarifação On-Demand, Batch Inference (50% de desconto) e Provisioned Throughput (Model Units reservadas) no Amazon Bedrock, além de aplicar Cross-Region Inference e Prompt Caching.',
      xpRecompensa: 145,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'On-Demand vs. Batch Inference no Amazon Bedrock',
          conteudo:
            'Ao consumir Foundation Models no Amazon Bedrock, o modo On-Demand cobra estritamente por token de entrada e token de saída processado (ou por imagem gerada), sem qualquer compromisso mínimo — ideal para cargas variáveis, novos produtos e tráfego imprevisível, sujeito às cotas compartilhadas da região (RPM/TPM). Quando você precisa processar milhões de documentos acumulados sem urgência de tempo real (ex.: resumir todo o acervo histórico de chamados), o Amazon Bedrock Batch Inference lê arquivos JSONL do Amazon S3 e processa tudo de forma assíncrona com cerca de 50% de desconto em relação ao preço On-Demand, sem consumir suas cotas de tráfego online!',
        },
        {
          tipo: 'texto',
          titulo: 'Provisioned Throughput: Model Units Dedicadas e Modelos Customizados',
          conteudo:
            'Para aplicações críticas de altíssimo volume constante que exigem garantia contratual de taxa de transferência (tokens/minuto previsíveis sem throttling) — ou quando você precisa servir em produção um modelo submetido a Fine-Tuning / Continued Pre-Training no Bedrock — utiliza-se o Provisioned Throughput. Nele, você adquire Model Units (MUs) dedicadas com compromisso típico de 1 mês ou 6 meses, pagando valor fixo por hora mesmo se o tráfego ficar ocioso.',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Comparativo Oficial de Precificação e Throughput no Amazon Bedrock',
          colunas: ['Modo no Bedrock', 'Modelo de Cobrança', 'Compromisso', 'Quando Escolher na Prova AWS'],
          linhas: [
            ['On-Demand', 'Por 1.000 tokens (input/output) ou por imagem', 'Nenhum (pay-as-you-go)', 'Cargas variáveis, picos imprevisíveis, chatbots gerais e provas de conceito'],
            ['Batch Inference', 'Por token com ~50% de desconto sobre On-Demand', 'Nenhum (job S3 assíncrono)', 'Classificação, extração ou resumo offline de milhares/milhões de registros no S3'],
            ['Provisioned Throughput', 'Por hora por Model Unit (cobrado mesmo ocioso)', '1 mês ou 6 meses (típico)', 'Volume alto e constante com SLA estrito de throughput OU hospedagem de modelos Fine-Tuned'],
          ],
        },
        {
          tipo: 'destaque',
          titulo: 'Cross-Region Inference e Prompt Caching no Amazon Bedrock',
          conteudo:
            'Dois recursos extras otimizam resiliência e custo no modo On-Demand: (1) Cross-Region Inference (Inference Profiles) roteia automaticamente picos inesperados entre múltiplas regiões AWS autorizadas sem custo extra de roteamento, evitando erros de ThrottlingException; (2) Prompt Caching armazena em cache prefixos longos e repetitivos (como instruções de sistema extensas ou documentos fixos), reduzindo a latência em até 85% e o custo dos tokens lidos do cache em até 90%.',
        },
        {
          tipo: 'diagrama_passo_a_passo',
          titulo: 'Estratégia de Otimização de Custo e Escala no Amazon Bedrock',
          cenas: [
            {
              id: 'bd-c1',
              titulo: 'Cena 1: Lançamento Ágil com On-Demand + Cross-Region Inference',
              descricao:
                'No lançamento com volume incerto, use On-Demand com Inference Profile multi-região para pagar só pelos tokens consumidos e absorver picos repentinos.',
              nos: [
                {
                  id: 'app',
                  label: 'Aplicação GenAI',
                  subtitulo: 'Tráfego variável inicial',
                  position: { x: 20, y: 100 },
                  variante: 'azul',
                  destaque: true,
                },
                {
                  id: 'cri',
                  label: 'Cross-Region Profile',
                  subtitulo: 'us-east-1 ↔ us-west-2',
                  position: { x: 295, y: 100 },
                  variante: 'laranja',
                  destaque: true,
                },
                {
                  id: 'od',
                  label: 'Bedrock On-Demand',
                  subtitulo: 'Zero custo ocioso · pay-per-token',
                  position: { x: 575, y: 100 },
                  variante: 'verde',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'b1', source: 'app', target: 'cri', label: 'Converse API', destaque: true },
                { id: 'b2', source: 'cri', target: 'od', label: 'sem throttling', destaque: true },
              ],
            },
            {
              id: 'bd-c2',
              titulo: 'Cena 2: Backlogs Massivos vão para Bedrock Batch (~50% Off)',
              descricao:
                'Separe o processamento noturno de milhões de documentos em arquivos JSONL no S3, pagando metade do preço por token sem disputar cota com usuários online.',
              nos: [
                {
                  id: 's3in',
                  label: 'S3 Input (prompts.jsonl)',
                  subtitulo: '2 milhões de avaliações',
                  position: { x: 20, y: 100 },
                  variante: 'laranja',
                  destaque: true,
                },
                {
                  id: 'bbatch',
                  label: 'Bedrock Batch Inference',
                  subtitulo: '~50% mais barato que On-Demand',
                  position: { x: 300, y: 100 },
                  variante: 'azul',
                  destaque: true,
                },
                {
                  id: 's3out',
                  label: 'S3 Output (respostas.jsonl)',
                  subtitulo: 'Pronto para BI / Data Lake',
                  position: { x: 590, y: 100 },
                  variante: 'verde',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'b3', source: 's3in', target: 'bbatch', label: 'job assíncrono', destaque: true },
                { id: 'b4', source: 'bbatch', target: 's3out', label: 'grava lote', destaque: true },
              ],
            },
            {
              id: 'bd-c3',
              titulo: 'Cena 3: Escala Estável ou Modelo Fine-Tuned → Provisioned Throughput',
              descricao:
                'Quando o tráfego online amadurece em alto volume previsível 24/7 (ou exige modelo customizado por fine-tuning), contrate Model Units dedicadas.',
              nos: [
                {
                  id: 'custom',
                  label: 'FM Customizado / Alto Tráfego',
                  subtitulo: 'Fine-tuning ou SLA rígido 24/7',
                  position: { x: 20, y: 100 },
                  variante: 'azul',
                  destaque: false,
                },
                {
                  id: 'pt',
                  label: 'Provisioned Throughput',
                  subtitulo: 'Model Units (1 ou 6 meses)',
                  position: { x: 320, y: 100 },
                  variante: 'laranja',
                  destaque: true,
                },
                {
                  id: 'sla',
                  label: 'Throughput Garantido',
                  subtitulo: 'Banda reservada dedicada',
                  position: { x: 600, y: 100 },
                  variante: 'verde',
                  destaque: true,
                },
              ],
              arestas: [
                { id: 'b5', source: 'custom', target: 'pt', label: 'reserva MUs', destaque: true },
                { id: 'b6', source: 'pt', target: 'sla', label: 'tokens/min fixos', destaque: true },
              ],
            },
          ],
        },
        {
          tipo: 'analogia',
          titulo: 'Corrida por Aplicativo vs. Frota Exclusiva Arrendada',
          conteudo:
            'O modo On-Demand é pedir um carro por aplicativo só quando precisa sair: ótimo para uso variável. O Provisioned Throughput é arrendar um ônibus executivo exclusivo com motorista 24h por 6 meses: só compensa financeiramente se ele rodar lotado quase o tempo todo — ou se o veículo tiver adaptação customizada (Fine-Tuning) só para sua empresa.',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 1: Selecione o Modelo de Consumo Ideal no Amazon Bedrock',
            instrucao:
              'Arraste cada cenário corporativo para o mecanismo de consumo e otimização correto do Amazon Bedrock.',
            categorias: [
              { id: 'ondemand', titulo: 'On-Demand (+ Prompt Caching)' },
              { id: 'batch-br', titulo: 'Bedrock Batch Inference' },
              { id: 'prov-tp', titulo: 'Provisioned Throughput' },
            ],
            itens: [
              {
                id: 'br-1',
                texto: 'Chatbot interno usado apenas em horário comercial com picos imprevisíveis e mesmo System Prompt de 15 mil tokens',
                categoriaCorretaId: 'ondemand',
              },
              {
                id: 'br-2',
                texto: 'Gerar resumos e tags de sentimento para 4 milhões de transcrições históricas salvas no S3 até o fim da semana com menor custo',
                categoriaCorretaId: 'batch-br',
              },
              {
                id: 'br-3',
                texto: 'Servir um Foundation Model que passou por Fine-Tuning proprietário com tráfego contínuo e throughput garantido 24/7',
                categoriaCorretaId: 'prov-tp',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'flashcards',
            titulo: 'Exercício 2: Flashcards — Pegadinhas de Prova sobre Amazon Bedrock',
            cards: [
              {
                tag: 'Custo Ocioso',
                frontTitle: 'Se ninguém enviar requisições de madrugada em um Provisioned Throughput, quanto é cobrado?',
                frontSubtitle: 'Clique para virar',
                backTitle: '100% do Valor Horário das Model Units',
                backContent:
                  'Provisioned Throughput reserva capacidade dedicada exclusiva: a cobrança é por hora por Model Unit contratada, independentemente de haver tráfego ou ociosidade.',
              },
              {
                tag: 'Resiliência',
                frontTitle: 'Como evitar erros de cota (ThrottlingException) em picos repentinos sem comprar Provisioned Throughput?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Cross-Region Inference Profiles',
                backContent:
                  'Os perfis de inferência multi-região distribuem dinamicamente chamadas On-Demand entre regiões AWS definidas, ampliando a resiliência a picos inesperados.',
              },
              {
                tag: 'Latência e FinOps',
                frontTitle: 'Quando o Prompt Caching do Amazon Bedrock entrega até 90% de economia nos tokens lidos?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Prefixos Longos e Repetidos entre Chamadas',
                backContent:
                  'Quando várias perguntas seguidas compartilham o mesmo System Prompt extenso, exemplos Few-shot ou documento base no início do prompt.',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e4-l2-q1',
              prompt:
                'Uma startup lançou um assistente usando um modelo base padrão no Amazon Bedrock para apenas 300 usuários ativos, com tráfego concentrado entre 9h e 11h e quase zero chamadas à noite e aos finais de semana. Um arquiteto sugeriu contratar Provisioned Throughput com compromisso de 6 meses para economizar. Por que essa recomendação é INADEQUADA?',
              options: [
                {
                  id: 'a',
                  text: 'Porque o Provisioned Throughput cobra valor horário fixo pelas Model Units mesmo durante as longas janelas ociosas, tornando o On-Demand muito mais econômico para tráfego baixo e esparso',
                },
                {
                  id: 'b',
                  text: 'Porque o Provisioned Throughput bloqueia chamadas feitas entre 9h e 11h da manhã',
                },
                {
                  id: 'c',
                  text: 'Porque o modo On-Demand exige comprar instâncias EC2 físicas antecipadamente',
                },
                {
                  id: 'd',
                  text: 'Porque modelos base do Bedrock só aceitam chamadas uma vez por mês',
                },
              ],
              correctOptionId: 'a',
              explanation:
                'Para volumes baixos, iniciais ou fortemente intermitentes com modelos base padrão, o modo On-Demand evita pagar por horas de capacidade reservada ociosa à noite e nos fins de semana.',
            },
          },
        },
      ],
    },
    {
      id: 'e4-licao-3',
      titulo: 'Métricas de Avaliação: Classificação, Regressão, IA Generativa e ROI',
      objetivo:
        'Ao final desta lição, você saberá interpretar a Matriz de Confusão, escolher entre Precisão, Recall, F1, AUC, MAE/RMSE e métricas de GenAI (ROUGE, BLEU, BERTScore, Perplexity), conectando-as a métricas de negócio.',
      xpRecompensa: 160,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Avaliando Classificadores: A Matriz de Confusão e a Armadilha da Acurácia',
          conteudo:
            'Em problemas de classificação, comparar as previsões do modelo contra os rótulos reais gera os quatro quadrantes da Matriz de Confusão: Verdadeiro Positivo (VP), Verdadeiro Negativo (VN), Falso Positivo (FP — alarme falso) e Falso Negativo (FN — omissão crítica). Em datasets fortemente desbalanceados (ex.: 99,5% de transações legítimas e 0,5% de fraude), um modelo inútil que responde sempre "legítima" obtém 99,5% de Acurácia! Por isso, exames AWS exigem domínio cirúrgico de Precisão, Recall, F1-Score e AUC-ROC.',
        },
        {
          tipo: 'simulacao_visual',
          titulo: 'Simulação Imersiva 3D: Matriz de Confusão e Monitoramento no SageMaker',
          subtitulo:
            'Abra em tela cheia para visualizar os quadrantes VP, FP, FN e VN surgindo passo a passo com comandos AWS CLI.',
          nos: [
            {
              id: 'modelo',
              label: 'Modelo de Classificação',
              subtitulo: 'Endpoint SageMaker Real-Time',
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
              subtitulo: 'Ground Truth = 1',
              position: { x: 10, y: 30 },
              cor: 'azul',
            },
            {
              id: 'real-neg',
              label: 'Real Negativo',
              subtitulo: 'Ground Truth = 0',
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
            { id: 'e-m-pp', source: 'modelo', target: 'prev-pos', label: 'score ≥ limiar' },
            { id: 'e-m-pn', source: 'modelo', target: 'prev-neg', label: 'score < limiar' },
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
              titulo: 'Invocação Síncrona do Endpoint de Fraude',
              textoExplicativo:
                'O endpoint Real-Time no Amazon SageMaker recebe os atributos da compra em milissegundos e calcula uma probabilidade entre 0 e 1.',
              nosVisiveis: ['modelo'],
              arestasVisiveis: [],
              comandoTerminal:
                'aws sagemaker-runtime invoke-endpoint --endpoint-name fraud-xgb-prod --content-type application/json --body \'{"valor": 4890.00}\' out.json',
              saidaTerminal: 'HTTP 200 OK · Latência: 14 ms · Payload < 25 MB',
            },
            {
              id: 'sim-p2',
              titulo: 'Aplicação do Limiar de Decisão (Threshold)',
              textoExplicativo:
                'Reduzir o limiar (ex.: de 0.50 para 0.30) captura mais fraudes (aumenta Recall), mas gera mais alarmes falsos (reduz Precisão). Subir o limiar faz o inverso.',
              nosVisiveis: ['modelo', 'prev-pos', 'prev-neg'],
              arestasVisiveis: ['e-m-pp', 'e-m-pn'],
              comandoTerminal: 'cat out.json',
              saidaTerminal: '{"probabilidade_fraude": 0.87, "threshold": 0.50, "classe_prevista": 1}',
            },
            {
              id: 'sim-p3',
              titulo: 'Consolidação da Matriz de Confusão no Model Monitor',
              textoExplicativo:
                'Ao cruzar previsões com o Ground Truth auditado, o SageMaker Model Quality Monitor calcula Precisão = VP/(VP+FP), Recall = VP/(VP+FN) e F1-Score.',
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
                'aws sagemaker describe-model-quality-job-definition --job-definition-name fraud-quality-monitor',
              saidaTerminal: 'VP: 92 | FP: 4 | FN: 8 | VN: 896 → Precisão: 95.8% · Recall: 92.0% · F1: 93.9%',
            },
          ],
        },
        {
          tipo: 'destaque',
          titulo: 'Regra de Ouro para Classificação e Regressão na Certificação AWS',
          conteudo:
            '• Alto custo de Falso Positivo (bloquear cartão legítimo, marcar e-mail de trabalho importante como spam) → priorize PRECISÃO = VP ÷ (VP + FP).\n• Alto custo de Falso Negativo (deixar passar câncer em exame, falha em freio aeronáutico ou lavagem de dinheiro) → priorize RECALL = VP ÷ (VP + FN).\n• Classes desbalanceadas buscando equilíbrio único → F1-SCORE (média harmônica) ou PR-AUC; avaliação global multi-limiar → ROC-AUC (0.5 = aleatório; ≥ 0.9 = excelente).\n• Regressão contínua → MAE mede o erro médio na mesma unidade original; RMSE eleva erros ao quadrado antes da raiz, penalizando severamente grandes outliers!',
        },
        {
          tipo: 'texto',
          titulo: 'Métricas Específicas de IA Generativa e Amazon Bedrock Evaluations',
          conteudo:
            'Como avaliar um LLM onde não existe uma única resposta exata de classificação? Na AWS utilizam-se métricas automáticas de NLP e avaliação assistida por juiz (LLM-as-a-Judge) via Amazon Bedrock Evaluations: ROUGE mede sobreposição/recall de n-gramas sendo o padrão para RESUMO de texto; BLEU mede precisão de n-gramas sendo clássico para TRADUÇÃO automática; BERTScore compara embeddings semânticos (reconhecendo paráfrases equivalentes com palavras diferentes); e Perplexity (Perplexidade) mede quão "surpreso" o modelo fica ao prever o próximo token (menor perplexidade = texto mais fluente e previsível).',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Mapa Completo de Métricas: ML Clássico, IA Generativa e Negócios',
          colunas: ['Família', 'Métricas Principais', 'Pergunta Central Respondida'],
          linhas: [
            ['Classificação', 'Precisão, Recall, F1-Score, ROC-AUC', 'Quantos alertas são reais (Precisão) e quantos casos reais capturamos (Recall)?'],
            ['Regressão', 'MAE, MSE, RMSE, R²', 'Qual a distância numérica para o valor real e quanto penalizamos erros extremos (RMSE)?'],
            ['IA Generativa / NLP', 'ROUGE (resumo), BLEU (tradução), BERTScore (semântica), Perplexity', 'A geração preserva os pontos-chave, traduz com precisão e mantém fluência natural?'],
            ['Valor de Negócio', 'ROI, TCO (infra/tokens), Conversão, Redução de Churn / SLA', 'O ganho financeiro e operacional supera o custo total de treinar, hospedar e manter a IA?'],
          ],
        },
        {
          tipo: 'analogia',
          titulo: 'ROUGE vs. BLEU vs. BERTScore na Revisão de Redação',
          conteudo:
            'ROUGE confere se o aluno incluiu no resumo todos os tópicos obrigatórios do texto-base; BLEU verifica se o tradutor não inventou termos fora da frase original; já o BERTScore lê pelo significado — aprovando "o lucro cresceu" quando o gabarito dizia "a receita líquida aumentou".',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'drag_and_drop',
            titulo: 'Exercício 1: Escolha a Métrica Exata para Cada Problema na AWS',
            instrucao:
              'Arraste cada cenário prático para a métrica técnica mais adequada.',
            categorias: [
              { id: 'precisao', titulo: 'Precisão' },
              { id: 'recall', titulo: 'Recall (Sensibilidade)' },
              { id: 'rmse', titulo: 'RMSE (Regressão)' },
              { id: 'rouge-bert', titulo: 'ROUGE / BERTScore (GenAI)' },
            ],
            itens: [
              {
                id: 'mt-1',
                texto: 'Filtro parental de vídeo que não pode aprovar acidentalmente como "seguro" conteúdos recomendados onde falsos alertas arruínam a experiência',
                categoriaCorretaId: 'precisao',
              },
              {
                id: 'mt-2',
                texto: 'Detector de fissuras estruturais em turbinas onde jamais se pode deixar uma fissura real passar despercebida (minimizar FN)',
                categoriaCorretaId: 'recall',
              },
              {
                id: 'mt-3',
                texto: 'Previsão de estoque em que erros grandes isolados causam ruptura grave e devem ser penalizados mais fortemente que erros pequenos',
                categoriaCorretaId: 'rmse',
              },
              {
                id: 'mt-4',
                texto: 'Comparar resumos clínicos gerados por dois LLMs no Amazon Bedrock contra resumos de referência escritos por médicos',
                categoriaCorretaId: 'rouge-bert',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'flashcards',
            titulo: 'Exercício 2: Flashcards — Domínio Rápido de Métricas de Exame',
            cards: [
              {
                tag: 'GenAI Metrics',
                frontTitle: 'Qual a diferença entre uma Perplexity (Perplexidade) baixa e alta em um LLM?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Menor Perplexidade = Maior Confiança Linguística',
                backContent:
                  'Perplexidade baixa indica que o modelo atribui alta probabilidade aos próximos tokens reais do domínio; atenção: fluência linguística não garante ausência de alucinação factual!',
              },
              {
                tag: 'Regressão',
                frontTitle: 'Qual a diferença prática entre MAE e RMSE ao avaliar previsão de preços?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'Sensibilidade a Outliers',
                backContent:
                  'Ambos estão na unidade original (ex.: R$), mas o RMSE eleva os resíduos ao quadrado antes de tirar a raiz, dando peso muito maior a erros extremos.',
              },
              {
                tag: 'Governança de Negócio',
                frontTitle: 'Um modelo atingiu AUC = 0.96, mas reduziu a margem líquida da empresa. Qual métrica faltou avaliar?',
                frontSubtitle: 'Clique para virar',
                backTitle: 'ROI e TCO (Métricas de Negócio)',
                backContent:
                  'Excelência estatística isolada não basta: se o custo por inferência/infraestrutura supera a economia ou receita gerada, o ROI é negativo.',
              },
            ],
          },
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'quiz',
            questao: {
              id: 'e4-l3-q1',
              prompt:
                'Uma equipe avalia dois Foundation Models no Amazon Bedrock Evaluations para resumir atas de diretoria. O Modelo X usa sinônimos elegantes e paráfrases fiéis ao sentido original, mas obtém pontuação baixa em métricas puramente lexicais de sobreposição exata de palavras. Qual métrica captura melhor a equivalência de significado sem exigir palavras idênticas?',
              options: [
                { id: 'a', text: 'BERTScore (baseada em similaridade de embeddings contextuais)' },
                { id: 'b', text: 'Erro Quadrático Médio (MSE)' },
                { id: 'c', text: 'Contagem bruta de caracteres ASCII' },
                { id: 'd', text: 'K-Means Inertia' },
              ],
              correctOptionId: 'a',
              explanation:
                'Enquanto ROUGE e BLEU comparam sobreposição literal de n-gramas, o BERTScore compara embeddings contextuais dos tokens, avaliando equivalência semântica mesmo quando o resumo usa sinônimos e paráfrases.',
            },
          },
        },
      ],
    },
  ],
  simulado: [
    {
      id: 'e4-s1',
      cenario:
        'Uma empresa de cibersegurança precisa processar 500 GB de arquivos de log armazenados no Amazon S3 todas as noites às 02h00 para classificar padrões anômalos, gravando os resultados em outro bucket S3 pela manhã sem necessidade de consultas interativas.',
      pergunta: 'Qual opção de inferência do Amazon SageMaker AI é a mais adequada e econômica para esse requisito?',
      alternativas: [
        'SageMaker Real-Time Inference com endpoint Multi-AZ ativo 24/7',
        'SageMaker Batch Transform',
        'SageMaker Serverless Inference com limite de 4 MB por chamada síncrona',
        'Amazon Bedrock Provisioned Throughput com contrato de 6 meses',
      ],
      correta: 1,
      explicacao:
        'O SageMaker Batch Transform foi projetado exatamente para processamento offline de grandes datasets em GBs/TBs no Amazon S3 sem manter endpoints persistentes, encerrando os recursos assim que o job noturno termina.',
    },
    {
      id: 'e4-s2',
      cenario:
        'Uma adquirente de cartões precisa validar transações no momento exato em que o consumidor aproxima o cartão na maquininha, com tráfego contínuo 24/7, payloads JSON de 12 KB e SLA de resposta inferior a 40 milissegundos.',
      pergunta: 'Qual opção de implantação do Amazon SageMaker AI deve ser escolhida?',
      alternativas: [
        'SageMaker Batch Transform agendado semanalmente',
        'SageMaker Real-Time Inference (endpoint persistente gerenciado com Auto Scaling)',
        'SageMaker Asynchronous Inference escalado para zero instâncias',
        'Amazon S3 Glacier Instant Retrieval',
      ],
      correta: 1,
      explicacao:
        'O SageMaker Real-Time Inference mantém endpoints persistentes para tráfego sustentado e baixa latência em milissegundos (suportando payloads de até 25 MB e timeout de até 60 segundos).',
    },
    {
      id: 'e4-s3',
      cenario:
        'Uma startup jurídica envia autos digitais digitalizados de até 750 MB para um modelo customizado no SageMaker que leva cerca de 25 minutos para extrair entidades, desejando receber aviso via Amazon SNS ao final e zerar instâncias nos horários sem demanda.',
      pergunta: 'Qual modo de inferência do Amazon SageMaker AI suporta esses limites de payload e duração?',
      alternativas: [
        'SageMaker Asynchronous Inference (suporta payloads de até 1 GB, timeout de até 1 hora e scale-to-zero)',
        'SageMaker Real-Time Inference (limitado a 25 MB e 60 segundos)',
        'SageMaker Serverless Inference (limitado a 4 MB e 60 segundos)',
        'InvokeEndpoint síncrono via API Gateway com timeout de 29 segundos',
      ],
      correta: 0,
      explicacao:
        'O SageMaker Asynchronous Inference enfileira requisições com payloads de até 1 GB via S3 e processamento de até 1 hora, integra-se ao Amazon SNS e permite reduzir instâncias a zero quando a fila está vazia.',
    },
    {
      id: 'e4-s4',
      cenario:
        'Uma ferramenta interna de RH executa um classificador leve com payloads de 150 KB que recebe 40 chamadas na segunda-feira pela manhã e permanece completamente sem uso durante o restante da semana.',
      pergunta: 'Qual opção do Amazon SageMaker AI minimiza o custo operacional e qual trade-off técnico deve ser considerado?',
      alternativas: [
        'SageMaker Serverless Inference; não cobra ociosidade, mas pode apresentar cold start na primeira requisição após inatividade',
        'Endpoint Real-Time dedicado com 4 instâncias ml.p4d.24xlarge ligadas 24/7; zero custo em inatividade',
        'Batch Transform contínuo; responde em microssegundos sem usar S3',
        'Provisioned Throughput de 6 meses; cobra apenas por requisição concluída',
      ],
      correta: 0,
      explicacao:
        'O SageMaker Serverless Inference (payloads até 4 MB, timeout até 60 s) escala automaticamente a zero eliminando custos de ociosidade em cargas intermitentes, tendo como principal consideração o cold start.',
    },
    {
      id: 'e4-s5',
      cenario:
        'Uma instituição financeira realizou Fine-Tuning de um Foundation Model no Amazon Bedrock com dados regulatórios próprios e agora precisa colocá-lo em produção para alto volume constante com taxa de transferência dedicada garantida.',
      pergunta: 'Qual modelo de consumo do Amazon Bedrock é exigido para servir esse modelo customizado com capacidade reservada?',
      alternativas: [
        'Provisioned Throughput (aquisição de Model Units dedicadas com compromisso horário/mensal)',
        'Apenas modo gratuito de playground manual no console',
        'SageMaker Ground Truth Mechanical Turk',
        'On-Demand sem Model Units para modelos fine-tuned legados',
      ],
      correta: 0,
      explicacao:
        'O Provisioned Throughput no Amazon Bedrock aloca Model Units dedicadas com throughput consistente garantido e é o modelo utilizado para hospedar FMs customizados por Fine-Tuning ou Continued Pre-Training.',
    },
    {
      id: 'e4-s6',
      cenario:
        'Uma rede hoteleira deseja classificar o sentimento de 8 milhões de comentários antigos guardados no Amazon S3 usando um LLM do Amazon Bedrock até o fechamento trimestral, buscando o menor preço possível por milhão de tokens sem impactar a cota On-Demand do chatbot ao vivo.',
      pergunta: 'Qual recurso do Amazon Bedrock atende diretamente a esse requisito?',
      alternativas: [
        'Amazon Bedrock Batch Inference (processamento assíncrono via S3 com até 50% de desconto sobre On-Demand)',
        'Provisioned Throughput de 6 meses mantido ocioso após o job',
        'Chamadas síncronas sequenciais em loop único sem paralelismo',
        'SageMaker Real-Time Endpoint com GPUs dedicadas o ano todo',
      ],
      correta: 0,
      explicacao:
        'O Amazon Bedrock Batch Inference processa grandes lotes de prompts em arquivos no S3 com desconto aproximado de 50% frente ao On-Demand e utiliza filas separadas das cotas em tempo real.',
    },
    {
      id: 'e4-s7',
      cenario:
        'Em um dataset de inspeção industrial onde 99% das peças são perfeitas e 1% apresenta rachadura grave, um modelo obteve 99% de Acurácia simplesmente classificando todas as peças como perfeitas.',
      pergunta: 'Qual métrica revela imediatamente essa falha e equilibra Precisão e Recall na classe minoritária?',
      alternativas: [
        'F1-Score (média harmônica entre Precisão e Recall)',
        'Acurácia global isolada',
        'Erro Absoluto Médio (MAE)',
        'Perplexidade de tokens',
      ],
      correta: 0,
      explicacao:
        'Como o modelo teve Recall = 0 na classe minoritária (rachadura), o F1-Score cai imediatamente para 0, expondo a falha que a Acurácia de 99% mascarava no dataset desbalanceado.',
    },
    {
      id: 'e4-s8',
      cenario:
        'Um banco digital percebe alta insatisfação de clientes VIP cujas compras legítimas em viagens internacionais estão sendo bloqueadas por alertas falsos do detector de fraude (Falsos Positivos).',
      pergunta: 'Qual métrica técnica a equipe deve aumentar prioritariamente para reduzir a proporção de alarmes falsos?',
      alternativas: [
        'Precisão = VP ÷ (VP + FP)',
        'Recall = VP ÷ (VP + FN)',
        'RMSE de regressão',
        'BLEU de tradução',
      ],
      correta: 0,
      explicacao:
        'A Precisão mede quantas das transações sinalizadas como fraude eram genuinamente fraudulentas; elevar a Precisão reduz diretamente os Falsos Positivos (bloqueios indevidos de clientes legítimos).',
    },
    {
      id: 'e4-s9',
      cenario:
        'Um hospital avalia um modelo de triagem oncológica por imagem onde deixar um tumor maligno real sem encaminhamento (Falso Negativo) representa risco de vida inaceitável, mesmo que exames duvidosos extras passem por confirmação médica.',
      pergunta: 'Qual métrica deve ser maximizada nesse contexto clínico?',
      alternativas: [
        'Recall / Sensibilidade = VP ÷ (VP + FN)',
        'Precisão estrita com limiar de 0.99',
        'R² de regressão linear',
        'Latência de cold start',
      ],
      correta: 0,
      explicacao:
        'Maximizar o Recall (Sensibilidade) reduz os Falsos Negativos (FN), garantindo que a maior fração possível dos pacientes realmente positivos seja capturada na triagem.',
    },
    {
      id: 'e4-s10',
      cenario:
        'Uma empresa de mídia usa o Amazon Bedrock Evaluations para comparar dois modelos na geração automática de resumos de notícias em português frente a resumos-padrão escritos pela redação.',
      pergunta: 'Qual combinação de métricas de NLP e negócio oferece a validação mais completa antes do lançamento?',
      alternativas: [
        'ROUGE e BERTScore para fidelidade/cobertura do resumo, combinadas a TCO por mil resumos e ROI editorial',
        'Apenas K-Means Silhouette Score sem análise de custo',
        'Somente Erro Quadrático Médio (MSE) sobre pixels',
        'Apenas contagem de instâncias Spot de treinamento',
      ],
      correta: 0,
      explicacao:
        'ROUGE (recall de n-gramas em sumarização) e BERTScore (similaridade semântica) validam a qualidade textual, enquanto TCO e ROI confirmam a viabilidade econômica em produção.',
    },
  ],
};
