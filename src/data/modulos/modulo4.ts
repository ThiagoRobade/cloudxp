import type { Encontro } from './types';

export const modulo4: Encontro = {
  id: 'encontro-4',
  titulo: 'Módulo 4: Inferência e Métricas',
  descricao:
    'Domine os limites técnicos de Real-Time (25 MB), Batch Transform, Asynchronous (1 GB) e Serverless (4 MB) no SageMaker, compare On-Demand vs. Provisioned Throughput no Bedrock e avalie modelos com Matriz de Confusão, F1, AUC, MAE, ROUGE/BLEU e ROI.',
  icone: 'FiActivity',
  corDestaque: '#7C3AED',
  totalLicoes: 5,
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
          tipo: 'imagem_placeholder',
          legenda: 'Mapa do Módulo 4: Quatro Jeitos de Servir um Modelo no SageMaker',
          descricaoDiagrama:
            'Slide oficial do Encontro 4 (pág. 2) comparando Lote (Batch Transform), Tempo Real, Assíncrona e Serverless com suas analogias.',
          urlImagem: 'slides/m4/slide-2.jpg',
        },
        {
          tipo: 'analogia',
          titulo: 'A Analogia do Restaurante: Marmitas, À la Carte, Encomenda e Food Truck',
          conteudo:
            'Pense nos 4 modos de inferência como serviços de alimentação: Lote (Batch Transform) = preparar as marmitas da semana inteira de uma vez; Tempo Real = pedido à la carte servido em minutos com cozinha sempre aberta; Assíncrona = encomenda de bolo grande que avisa quando fica pronta; Serverless = food truck que só abre quando chega cliente (paga só o uso, mas pode ter um pequeno cold start ao ligar a chapa).',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Limites Oficiais dos 4 Modos de Inferência no Amazon SageMaker AI',
          descricaoDiagrama:
            'Slide oficial do Encontro 4 (pág. 3) detalhando limites de payload (25 MB, 1 GB, 4 MB), timeouts e a analogia do restaurante.',
          urlImagem: 'slides/m4/slide-3.jpg',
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
            'Em problemas de classificação, comparar as previsões do modelo contra os rótulos reais gera os quatro quadrantes da Matriz de Confusão: Verdadeiro Positivo (VP), Verdadeiro Negativo (VN), Falso Positivo (FP — alarme falso) e Falso Negativo (FN — omissão crítica). Em datasets fortemente desbalanceados (ex.: 1.000 transações com apenas 10 fraudes: VP = 8, FN = 2, FP = 20, VN = 970), um modelo pode exibir 97,8% de Acurácia, mas apenas 28,6% de Precisão e 80% de Recall! Por isso, exames AWS exigem domínio cirúrgico de Precisão, Recall, F1-Score e AUC-ROC.',
        },
        {
          tipo: 'analogia',
          titulo: 'Alarme de Incêndio (Matriz), Dois Relógios (MAE × RMSE) e Correção de Redação (ROUGE/BLEU/BERTScore)',
          conteudo:
            'Na Matriz de Confusão, pense em um alarme de incêndio: tocou com fogo (VP), tocou sem fogo (FP), ficou quieto com fogo (FN — o pior erro!) e quieto sem fogo (VN). Em Regressão, pense em dois relógios que atrasam 10 minutos em média (mesmo MAE): um atrasa sempre ~10 min, o outro às vezes atrasa meia hora (RMSE muito maior por punir erros grandes). Em IA Generativa, corrigir uma redação comparando palavras em comum é ROUGE (resumos) e BLEU (traduções); comparar o sentido em comum é BERTScore.',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Matriz de Confusão e Exemplo Numérico de Fraudes (VP, FP, FN, VN)',
          descricaoDiagrama:
            'Slide oficial do Encontro 4 (pág. 4) com a analogia do Alarme de Incêndio.',
          urlImagem: 'slides/m4/slide-4.jpg',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Métricas de Classificação: Acurácia, Precisão, Recall, F1 e AUC',
          descricaoDiagrama:
            'Slide oficial do Encontro 4 (pág. 5) com cálculos práticos e analogia da Pescaria.',
          urlImagem: 'slides/m4/slide-5.jpg',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Métricas de Regressão (MAE, RMSE, R²) e Negócio (ROI e Custo)',
          descricaoDiagrama:
            'Slide oficial do Encontro 4 (pág. 6) com a analogia dos Dois Relógios.',
          urlImagem: 'slides/m4/slide-6.jpg',
        },
        {
          tipo: 'imagem_placeholder',
          legenda: 'Métricas de IA Generativa: ROUGE, BLEU, BERTScore e Bedrock Evaluations',
          descricaoDiagrama:
            'Slide oficial do Encontro 4 (pág. 7) comparando sobreposição lexical e equivalência semântica.',
          urlImagem: 'slides/m4/slide-7.jpg',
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
    {
      id: 'e4-licao-4',
      titulo: 'A Bússola da Prova: Palavras-chave de Inferência e Métricas',
      objetivo:
        'Ao final desta lição, você reconhecerá os gatilhos exatos de enunciado para escolher entre os 4 modos de inferência do SageMaker e todas as métricas técnicas e de negócio.',
      xpRecompensa: 160,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Gatilhos de Prova para Inferência, Classificação, Regressão e GenAI',
          conteudo:
            'Em questões da AIF-C01 sobre serving e avaliação, um único número (como "800 MB", "200 ms" ou "0,5% de fraudes") elimina três alternativas de imediato. Use as três tabelas oficiais do Encontro 4 como referência rápida.',
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Tabela 1 — Modos de Inferência no Amazon SageMaker AI',
          colunas: ['Se o enunciado diz...', 'Pense em...'],
          linhas: [
            ['"não precisa imediatamente", "conjunto inteiro", "vários GB"', 'Lote (Batch Transform)'],
            ['"milissegundos", "interativo", "tráfego constante"', 'Tempo real (Real-Time)'],
            ['"até 1 GB", "até 1 hora", "quase em tempo real"', 'Inferência Assíncrona'],
            ['"intermitente", "imprevisível", "paga só o uso"', 'Inferência Serverless'],
            ['"atraso na primeira chamada"', 'Cold start (Serverless)'],
            ['"escala até zero" + fila', 'Inferência Assíncrona'],
            ['"sem endpoint permanente"', 'Batch Transform'],
          ],
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Tabela 2 — Matriz de Confusão e Métricas de Classificação',
          colunas: ['Se o enunciado diz...', 'Pense em...'],
          linhas: [
            ['"onde o modelo erra", "FP e FN"', 'Matriz de Confusão'],
            ['"classes balanceadas", "visão geral"', 'Acurácia'],
            ['"alarme falso custa caro"', 'Precisão'],
            ['"não pode deixar passar", "sensibilidade"', 'Recall'],
            ['"equilíbrio", "classes desbalanceadas"', 'F1-Score'],
            ['"comparar modelos sem escolher limiar"', 'AUC-ROC'],
            ['"AUC = 0,5"', 'Igual ao acaso'],
          ],
        },
        {
          tipo: 'tabela_dados',
          titulo: 'Tabela 3 — Regressão, Negócio, Drift e IA Generativa',
          colunas: ['Se o enunciado diz...', 'Pense em...'],
          linhas: [
            ['"erro médio na mesma unidade"', 'MAE'],
            ['"penalizar erros grandes"', 'RMSE'],
            ['"compensa o investimento?"', 'ROI'],
            ['"qualidade caiu em produção"', 'SageMaker Model Monitor (drift)'],
            ['"avaliar resumos gerados"', 'ROUGE'],
            ['"avaliar traduções geradas"', 'BLEU'],
          ],
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'match_pairs',
            titulo: 'Exercício 1: Conecte o Cenário ao Modo de Inferência ou Métrica',
            pares: [
              { id: 'e4kw-1', left: '"Vídeos de 800 MB levando 20 minutos com aviso ao terminar"', right: 'Inferência Assíncrona' },
              { id: 'e4kw-2', left: '"Comparar dois classificadores antes de escolher o limiar"', right: 'AUC-ROC' },
              { id: 'e4kw-3', left: '"Qualidade caiu ao longo dos meses em produção"', right: 'SageMaker Model Monitor (drift)' },
              { id: 'e4kw-4', left: '"Avaliar traduções automáticas frente a referências humanas"', right: 'BLEU' },
            ],
          },
        },
      ],
    },
    {
      id: 'e4-licao-5',
      titulo: 'As 6 Pegadinhas que mais derrubam em Inferência e Métricas',
      objetivo:
        'Ao final desta lição, você evitará as 6 confusões mais frequentes sobre inferência assíncrona vs. lote, acurácia em classes raras, F1, AUC = 0,5 e ROI.',
      xpRecompensa: 145,
      blocos: [
        {
          tipo: 'texto',
          titulo: 'Seis Alertas Finais Antes do Simulado do Módulo 4',
          conteudo:
            'Muitas questões da prova misturam limites de payload com conceitos de avaliação. Revise cada pegadinha abaixo para garantir a pontuação máxima.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 1: "Quase em tempo real" com arquivo de 1 GB é Assíncrona, NÃO Tempo Real',
          conteudo:
            'O endpoint Real-Time suporta no máximo 25 MB e 60 segundos. Payloads grandes (até 1 GB) e processamento longo (até 1 hora) pertencem à Inferência Assíncrona.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 2: Assíncrona é por requisição; Lote processa o conjunto inteiro',
          conteudo:
            'Use Asynchronous Inference quando usuários enviam requisições avulsas pesadas para uma fila; use Batch Transform quando você tem um dataset inteiro de milhões de linhas parado no S3.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 3: Acurácia alta engana quando a classe positiva é rara',
          conteudo:
            'Se apenas 0,5% das transações são fraude, prever "não fraude" para tudo dá 99,5% de acurácia com 0% de Recall. Olhe sempre Matriz de Confusão, Precisão, Recall e F1.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 4: Precisão olha os alarmes; Recall olha os casos reais',
          conteudo:
            'Precisão = VP / (VP + FP) — entre os que o modelo acusou, quantos eram reais? Recall = VP / (VP + FN) — entre todos os casos reais, quantos o modelo encontrou?',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 5: F1 não é soma (nem média simples); AUC de 0,5 é acaso',
          conteudo:
            'O F1-Score é a média harmônica entre Precisão e Recall (pune desequilíbrios). Uma curva ROC com AUC = 0,5 equivale a jogar uma moeda para o alto.',
        },
        {
          tipo: 'destaque',
          titulo: 'Pegadinha 6: Métrica técnica boa não garante ROI',
          conteudo:
            'Um modelo com F1 de 0,95 pode ser inviável se o custo de GPU/inferência e manutenção superar o ganho financeiro de negócio (ROI negativo).',
        },
        {
          tipo: 'exercicio_visual',
          exercicio: {
            variante: 'flashcards',
            titulo: 'Exercício 1: Flashcards Anti-Pegadinha do Módulo 4',
            cards: [
              {
                tag: 'Limites SageMaker',
                frontTitle: 'Qual a diferença de payload máximo entre Serverless, Real-Time e Asynchronous?',
                backTitle: '4 MB (Serverless) · 25 MB (Real-Time) · 1 GB (Asynchronous)',
                backContent:
                  'Decorar esses três limites resolve instantaneamente a maioria das questões de escolha de endpoint no SageMaker.',
              },
              {
                tag: 'Métricas',
                frontTitle: 'O que significa um classificador apresentar AUC-ROC igual a 0,5?',
                backTitle: 'Desempenho equivalente ao acaso (cara ou coroa)',
                backContent:
                  'AUC-ROC varia de 0 a 1: 1,0 é separação perfeita; 0,5 significa que o modelo não separa positivos de negativos melhor do que um sorteio aleatório.',
              },
            ],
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
    {
      id: 'e4-s11',
      cenario:
        'Uma seguradora calcula todo domingo a nota de risco de 5 milhões de apólices armazenadas no S3. Ninguém espera a resposta na hora.',
      pergunta: 'Qual opção de inferência do Amazon SageMaker usar?',
      alternativas: [
        'Inferência em tempo real',
        'Inferência sem servidor',
        'Transformação em lote (Batch Transform)',
        'Inferência assíncrona',
      ],
      correta: 2,
      explicacao:
        'Por quê: conjunto inteiro, agendado e sem ninguém esperando na hora. Palavra-chave: "todo domingo", "5 milhões".',
    },
    {
      id: 'e4-s12',
      cenario:
        'O aplicativo de um banco precisa aprovar ou recusar cada pagamento em menos de 200 milissegundos, com tráfego constante durante o dia todo.',
      pergunta: 'Qual opção de inferência do SageMaker atende a esse SLA?',
      alternativas: [
        'Inferência em tempo real',
        'Transformação em lote',
        'Inferência assíncrona',
        'Inferência sem servidor',
      ],
      correta: 0,
      explicacao:
        'Por quê: baixa latência estrita e tráfego constante; serverless teria risco de cold start. Palavra-chave: "200 milissegundos", "constante".',
    },
    {
      id: 'e4-s13',
      cenario:
        'Uma ferramenta interna é usada poucas vezes por dia em horários imprevisíveis. A equipe quer pagar somente pelo uso e aceita um atraso ocasional na primeira chamada.',
      pergunta: 'Qual modo de inferência oferece melhor custo-benefício?',
      alternativas: [
        'Inferência em tempo real',
        'Transformação em lote',
        'Inferência assíncrona',
        'Inferência sem servidor (Serverless)',
      ],
      correta: 3,
      explicacao:
        'Por quê: tráfego raro e imprevisível, cobrança por uso e tolerância a cold start. Palavra-chave: "imprevisíveis", "pagar só pelo uso".',
    },
    {
      id: 'e4-s14',
      cenario:
        'Uma plataforma analisa vídeos de até 800 MB enviados por usuários; cada análise leva cerca de 20 minutos, e o usuário deve ser avisado quando terminar.',
      pergunta: 'Qual opção de inferência do SageMaker suporta esse payload e tempo de execução?',
      alternativas: [
        'Inferência em tempo real',
        'Inferência assíncrona',
        'Inferência sem servidor',
        'Transformação em lote',
      ],
      correta: 1,
      explicacao:
        'Por quê: arquivo grande (até 1 GB), processamento longo (até 1 hora) e notificação ao terminar. Palavra-chave: "800 MB", "20 minutos", "avisado".',
    },
    {
      id: 'e4-s15',
      cenario:
        'Em um conjunto de dados com apenas 0,5% de fraudes, um modelo atinge 99,5% de acurácia, mas na prática nunca detecta nenhuma fraude.',
      pergunta: 'Qual métrica revela imediatamente essa falha crítica?',
      alternativas: [
        'Acurácia',
        'Recall',
        'MAE',
        'Latência',
      ],
      correta: 1,
      explicacao:
        'Por quê: o Recall será de 0%, revelando que nenhuma fraude real foi encontrada. Palavra-chave: "0,5% de fraudes", "nunca detecta".',
    },
    {
      id: 'e4-s16',
      cenario:
        'Em um filtro de spam corporativo, mandar um e-mail importante de cliente para a lixeira (alarme falso) é inaceitável.',
      pergunta: 'Qual métrica deve ser priorizada nesse cenário?',
      alternativas: [
        'Precisão',
        'Recall',
        'MAE',
        'AUC',
      ],
      correta: 0,
      explicacao:
        'Por quê: priorizar Precisão reduz os falsos positivos (e-mails legítimos classificados erroneamente como spam). Palavra-chave: "e-mail importante para a lixeira".',
    },
    {
      id: 'e4-s17',
      cenario:
        'Uma equipe de ciência de dados deseja comparar dois classificadores binários antes mesmo de definir qual limiar de decisão será usado em produção.',
      pergunta: 'Qual métrica avalia a capacidade de separação em todos os limiares possíveis?',
      alternativas: [
        'Acurácia',
        'MAE',
        'AUC-ROC',
        'Precisão',
      ],
      correta: 2,
      explicacao:
        'Por quê: a AUC-ROC mede o poder discriminativo do modelo ao longo de todos os limiares. Palavra-chave: "antes de escolher o limiar".',
    },
    {
      id: 'e4-s18',
      cenario:
        'Um modelo prevê o tempo de entrega de pedidos. O gerente de logística quer saber, em minutos, quanto o modelo erra em média.',
      pergunta: 'Qual métrica de regressão entrega essa interpretação direta na mesma unidade?',
      alternativas: [
        'F1',
        'AUC',
        'Recall',
        'MAE (Erro Médio Absoluto)',
      ],
      correta: 3,
      explicacao:
        'Por quê: o MAE expressa o erro médio diretamente na mesma unidade da variável prevista (minutos). Palavra-chave: "em minutos", "em média".',
    },
    {
      id: 'e4-s19',
      cenario:
        'As classes do problema são desbalanceadas e a equipe precisa de uma única métrica consolidada que equilibre precisão e recall.',
      pergunta: 'Qual métrica atende exatamente a esse objetivo?',
      alternativas: [
        'F1-Score',
        'Acurácia',
        'MAE',
        'R²',
      ],
      correta: 0,
      explicacao:
        'Por quê: o F1-Score é a média harmônica entre Precisão e Recall, ideal para classes desbalanceadas. Palavra-chave: "única métrica", "equilibre".',
    },
    {
      id: 'e4-s20',
      cenario:
        'A diretoria executiva quer saber se o projeto do modelo de prevenção de churn compensou financeiramente o que foi gasto para criá-lo e operá-lo.',
      pergunta: 'Qual métrica de negócio responde diretamente a essa pergunta?',
      alternativas: [
        'Recall',
        'AUC',
        'ROI (Retorno sobre Investimento)',
        'MAE',
      ],
      correta: 2,
      explicacao:
        'Por quê: o ROI compara o ganho financeiro gerado pelo modelo com seu custo total de criação e operação. Palavra-chave: "compensou o que foi gasto".',
    },
    {
      id: 'e4-s21',
      cenario:
        'Um analista quer inspecionar exatamente quantos falsos positivos e falsos negativos o classificador produziu no conjunto de teste.',
      pergunta: 'Qual ferramenta de avaliação organiza acertos e erros por tipo?',
      alternativas: [
        'MAE',
        'Matriz de confusão',
        'ROI',
        'RMSE',
      ],
      correta: 1,
      explicacao:
        'Por quê: a Matriz de Confusão exibe os quatro quadrantes (VP, FP, FN e VN), mostrando onde o modelo acerta e onde erra. Palavra-chave: "falsos positivos e falsos negativos".',
    },
    {
      id: 'e4-s22',
      cenario:
        'Uma empresa quer avaliar automaticamente a qualidade de resumos gerados por um LLM, comparando-os com resumos de referência escritos por especialistas.',
      pergunta: 'Qual métrica clássica de NLP foi criada especificamente para avaliar sumarização?',
      alternativas: [
        'MAE',
        'Acurácia',
        'AUC',
        'ROUGE',
      ],
      correta: 3,
      explicacao:
        'Por quê: ROUGE mede a sobreposição de n-gramas entre resumos gerados e resumos de referência. Palavra-chave: "resumos", "comparando".',
    },
  ],
};
