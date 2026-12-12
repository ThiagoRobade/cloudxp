import type { Encontro } from './types';

export const modulo3: Encontro = {
    id: 'encontro-3',
    titulo: 'Módulo 3: Técnicas de Machine Learning',
    descricao:
      'Domine as três famílias de Machine Learning — Regressão, Classificação e Clustering — e algoritmos como Regressão Linear, Árvores de Decisão, K-NN, XGBoost e K-means.',
    icone: 'FiSliders',
    corDestaque: '#1E8E3E',
    totalLicoes: 4,
    licoes: [
      {
        id: 'e3-licao-1',
        titulo: 'O Mapa do ML: Três Perguntas que Resolvem Tudo',
        objetivo:
          'Ao final desta lição, você saberá o papel do Machine Learning na nuvem e identificará qual das três famílias (Regressão, Classificação ou Clustering) resolve cada problema.',
        xpRecompensa: 120,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'Aprendizado a partir de dados',
            conteudo:
              'Em vez de programar regras explícitas, o computador identifica padrões em dados históricos e aprende a tomar decisões — resolvendo problemas onde regras manuais seriam inviáveis.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Fluxo Conceitual do Machine Learning (Página 4)',
            nos: [
              {
                id: 'dados',
                label: 'Dados Históricos',
                subtitulo: 'Entrada de exemplos',
                position: { x: 20, y: 90 },
              },
              {
                id: 'modelo',
                label: 'Modelo de ML',
                subtitulo: 'Aprende os padrões',
                position: { x: 280, y: 90 },
              },
              {
                id: 'saida',
                label: 'Previsão / Decisão',
                subtitulo: 'Saída para novos casos',
                position: { x: 540, y: 90 },
              },
            ],
            arestas: [
              { id: 'e-d-m', source: 'dados', target: 'modelo', label: 'treina' },
              { id: 'e-m-s', source: 'modelo', target: 'saida', label: 'gera' },
            ],
            passos: [
              {
                id: 'ml-f1',
                titulo: 'Dados históricos (entrada)',
                descricao:
                  'Tudo começa com dados reais acumulados (vendas, cliques, imagens ou logs) que carregam os padrões do problema.',
                elementosVisiveis: ['dados'],
              },
              {
                id: 'ml-f2',
                titulo: 'Modelo de ML (aprendizado)',
                descricao:
                  'O modelo identifica relações estatísticas nos dados sem depender de regras escritas manualmente.',
                elementosVisiveis: ['dados', 'modelo', 'e-d-m'],
              },
              {
                id: 'ml-f3',
                titulo: 'Previsão / Decisão (saída)',
                descricao:
                  'Com o padrão aprendido, o modelo prevê valores, classifica categorias, agrupa perfis ou recomenda conteúdos.',
                elementosVisiveis: ['dados', 'modelo', 'e-d-m', 'saida', 'e-m-s'],
              },
            ],
          },
          {
            tipo: 'destaque',
            titulo: 'Machine Learning no contexto da nuvem (Página 5)',
            conteudo:
              'A nuvem traz três vantagens diretas: Escala sob demanda (recursos elásticos para treinar e executar), Serviços gerenciados (simplificam do treino à produção) e Acesso democratizado (APIs e serviços prontos para não-cientistas-de-dados).',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'As três grandes famílias de técnicas (Página 6)',
            colunas: ['Família', 'Pergunta que responde', 'O que faz', 'Técnicas'],
            linhas: [
              [
                'Regressão',
                'Quanto?',
                'Prevê um valor numérico contínuo (preço, temperatura, demanda)',
                'Regressão Linear, Árvores de Decisão',
              ],
              [
                'Classificação',
                'Qual categoria?',
                'Atribui uma classe ou rótulo a uma observação',
                'Binária, Multiclasse, K-NN, XGBoost',
              ],
              [
                'Clustering',
                'Quem se parece com quem?',
                'Encontra grupos naturais sem rótulos predefinidos',
                'K-means',
              ],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'match_pairs',
              titulo: 'Associe cada família de ML à pergunta que ela responde',
              pares: [
                {
                  id: 'fam-reg',
                  left: 'Regressão',
                  right: 'Quanto? (valor numérico contínuo)',
                },
                {
                  id: 'fam-cla',
                  left: 'Classificação',
                  right: 'Qual categoria? (classe ou rótulo)',
                },
                {
                  id: 'fam-clu',
                  left: 'Clustering',
                  right: 'Quem se parece com quem? (grupos sem rótulo)',
                },
              ],
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e3-l1-q1',
                prompt:
                  'Uma empresa de varejo deseja implementar um sistema de recomendação que analisa o histórico de compras e navegação dos clientes para sugerir produtos relevantes. Qual abordagem de ML é mais adequada?',
                options: [
                  { id: 'a', text: 'Aprendizado supervisionado com classificação binária' },
                  { id: 'b', text: 'Aprendizado por reforço com agentes autônomos' },
                  {
                    id: 'c',
                    text: 'Aprendizado não supervisionado com algoritmos de filtragem colaborativa',
                  },
                  { id: 'd', text: 'Análise de sentimento com processamento de texto' },
                ],
                correctOptionId: 'c',
                explanation:
                  'A filtragem colaborativa em aprendizado não supervisionado descobre padrões de similaridade entre usuários e compras sem precisar de rótulos manuais.',
              },
            },
          },
        ],
      },
      {
        id: 'e3-licao-2',
        titulo: 'Regressão: Prevendo Números com Retas e Árvores',
        objetivo:
          'Ao final desta lição, você entenderá como a Regressão Linear e as Árvores de Decisão preveem valores contínuos e quando escolher cada uma.',
        xpRecompensa: 130,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'O que é Regressão?',
            conteudo:
              'O objetivo da Regressão é prever um número, uma quantidade ou uma medida contínua — como preço de imóveis, demanda futura no varejo, tempo estimado de entrega ou consumo de energia.',
          },
          {
            tipo: 'analogia',
            titulo: 'Intuição da Regressão Linear: a reta que melhor resume os dados',
            conteudo:
              'Imagine prever o preço de um imóvel pela área em m². A Regressão Linear traça a reta que passa o mais próximo possível de todos os pontos: ela resume quanto cada metro quadrado adiciona, em média, ao valor.',
          },
          {
            tipo: 'texto',
            titulo: 'Árvores de Decisão: decisões por perguntas sucessivas',
            conteudo:
              'Enquanto a Regressão Linear captura relações retas e simples, a Árvore de Decisão faz perguntas sucessivas (nós) que abrem ramos de resposta até chegar às folhas com a previsão numérica — capturando regras condicionais e relações não-lineares.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Árvore de Decisão na Prática: Preço de Imóvel (Página 11)',
            nos: [
              {
                id: 'raiz',
                label: 'Área > 100m²?',
                subtitulo: 'Nó raiz (pergunta 1)',
                position: { x: 260, y: 10 },
              },
              {
                id: 'bairro',
                label: 'Bairro central?',
                subtitulo: 'Se Não (<= 100m²)',
                position: { x: 70, y: 120 },
              },
              {
                id: 'garagem',
                label: 'Tem garagem?',
                subtitulo: 'Se Sim (> 100m²)',
                position: { x: 450, y: 120 },
              },
              {
                id: 'folha-380',
                label: 'Folha: R$ 380k',
                subtitulo: 'Previsão final (Sim)',
                position: { x: 70, y: 230 },
              },
              {
                id: 'folha-700',
                label: 'Folha: R$ 700k',
                subtitulo: 'Previsão final (Sim)',
                position: { x: 450, y: 230 },
              },
            ],
            arestas: [
              { id: 'e-r-b', source: 'raiz', target: 'bairro', label: 'Não' },
              { id: 'e-r-g', source: 'raiz', target: 'garagem', label: 'Sim' },
              { id: 'e-b-f', source: 'bairro', target: 'folha-380', label: 'Sim' },
              { id: 'e-g-f', source: 'garagem', target: 'folha-700', label: 'Sim' },
            ],
            passos: [
              {
                id: 'arv-1',
                titulo: 'Nó raiz: primeira pergunta',
                descricao:
                  'A árvore começa avaliando uma variável principal: "Área > 100m²?". Cada ramo representa uma resposta possível.',
                elementosVisiveis: ['raiz'],
              },
              {
                id: 'arv-2',
                titulo: 'Ramos intermediários por condição',
                descricao:
                  'Dependendo da resposta, os dados seguem para novas perguntas mais específicas ("Bairro central?" ou "Tem garagem?").',
                elementosVisiveis: ['raiz', 'bairro', 'garagem', 'e-r-b', 'e-r-g'],
              },
              {
                id: 'arv-3',
                titulo: 'Folhas entregam a previsão numérica',
                descricao:
                  'Cada folha entrega a previsão final em número (como R$ 380k ou R$ 700k), tornando a decisão fácil de interpretar visualmente.',
                elementosVisiveis: [
                  'raiz',
                  'bairro',
                  'garagem',
                  'e-r-b',
                  'e-r-g',
                  'folha-380',
                  'folha-700',
                  'e-b-f',
                  'e-g-f',
                ],
              },
            ],
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Regressão Linear vs. Árvores de Decisão (Página 12)',
            colunas: ['Critério', 'Regressão Linear', 'Árvores de Decisão'],
            linhas: [
              ['Padrões que captura', 'Relações lineares simples', 'Relações não-lineares e por regras'],
              ['Interpretabilidade', 'Coeficientes e pesos fáceis de ler', 'Decisões visuais em forma de árvore'],
              ['Ponto de atenção', 'Menos eficaz em padrões condicionais complexos', 'Pode se ajustar demais (overfitting) se muito profunda'],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'flashcards',
              titulo: 'Flashcards: Regressão Linear vs. Árvore de Decisão',
              cards: [
                {
                  tag: 'Regressão Linear',
                  frontTitle: 'Quando a Regressão Linear funciona melhor?',
                  frontSubtitle: 'Clique para virar',
                  backTitle: 'Relação linear',
                  backContent:
                    'Quando a relação entre entrada e saída é aproximadamente linear; oferece treino rápido e coeficientes simples de interpretar.',
                },
                {
                  tag: 'Árvores de Decisão',
                  frontTitle: 'Qual o cuidado ao usar Árvores de Decisão?',
                  frontSubtitle: 'Clique para virar',
                  backTitle: 'Risco de profundidade',
                  backContent:
                    'Árvores capturam regras não-lineares, mas se ficarem profundas demais podem se ajustar em excesso aos dados de treino.',
                },
              ],
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e3-l2-q1',
                prompt:
                  'Uma empresa avalia modelos de Machine Learning para prever a demanda futura de seus produtos com base no histórico de vendas. Qual tipo de problema melhor descreve essa situação?',
                options: [
                  { id: 'a', text: 'Classificação' },
                  { id: 'b', text: 'Clustering' },
                  { id: 'c', text: 'Detecção de anomalias' },
                  { id: 'd', text: 'Regressão' },
                ],
                correctOptionId: 'd',
                explanation:
                  'Prever quantidades numéricas contínuas no futuro (como demanda ou volume de vendas) é um problema clássico de Regressão.',
              },
            },
          },
        ],
      },
      {
        id: 'e3-licao-3',
        titulo: 'Classificação: Limiar de Decisão, K-NN, XGBoost e Ranking',
        objetivo:
          'Ao final desta lição, você diferenciará classificação binária e multiclasse, entenderá o trade-off do limiar de decisão e dominará K-NN, XGBoost e Ranking.',
        xpRecompensa: 150,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'Binária vs. Multiclasse',
            conteudo:
              'A Classificação atribui categorias a partir de exemplos rotulados. Na Binária, há apenas 2 classes (ex.: Fraude / Não-fraude, Spam / Não-spam). Na Multiclasse, o modelo calcula a probabilidade de 3 ou mais classes e escolhe a maior (ex.: triagem de tickets financeiro, técnico ou comercial).',
          },
          {
            tipo: 'destaque',
            titulo: 'O Limiar (Intervalo) de Decisão na Classificação Binária',
            conteudo:
              'O limiar define a partir de qual probabilidade o modelo marca como positivo: limiar mais BAIXO = modelo mais sensível (gera mais alarmes falsos); limiar mais ALTO = modelo mais conservador (pode deixar passar casos importantes).',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Como funciona o K-NN (K-Nearest Neighbors) (Página 18)',
            nos: [
              {
                id: 'novo',
                label: 'Novo Ponto (?)',
                subtitulo: 'Sem rótulo ainda',
                position: { x: 20, y: 95 },
              },
              {
                id: 'vizinhos',
                label: 'Seleciona K Vizinhos',
                subtitulo: 'Menor distância aos rotulados',
                position: { x: 280, y: 95 },
              },
              {
                id: 'voto',
                label: 'Classe Mais Frequente',
                subtitulo: 'Ex.: maioria é Classe B',
                position: { x: 550, y: 95 },
              },
            ],
            arestas: [
              { id: 'e-n-v', source: 'novo', target: 'vizinhos', label: 'calcula distância' },
              { id: 'e-v-c', source: 'vizinhos', target: 'voto', label: 'votação' },
            ],
            passos: [
              {
                id: 'knn-1',
                titulo: 'Chega uma nova observação',
                descricao:
                  'O K-NN não faz um treinamento elaborado prévio: quando chega um novo ponto (?), ele mede a distância até os exemplos já rotulados.',
                elementosVisiveis: ['novo'],
              },
              {
                id: 'knn-2',
                titulo: 'Seleciona os K vizinhos mais próximos',
                descricao:
                  'Cuidado com o valor de K: K muito pequeno fica sensível a ruído; K muito grande perde sensibilidade local e tende à classe majoritária.',
                elementosVisiveis: ['novo', 'vizinhos', 'e-n-v'],
              },
              {
                id: 'knn-3',
                titulo: 'Atribui a classe vencedora',
                descricao:
                  'Com um K bem ajustado, o novo ponto recebe a classe mais frequente entre seus K vizinhos imediatos (embora fique lento em grandes volumes).',
                elementosVisiveis: ['novo', 'vizinhos', 'e-n-v', 'voto', 'e-v-c'],
              },
            ],
          },
          {
            tipo: 'analogia',
            titulo: 'XGBoost e Ranking: trabalho em equipe corrigindo erros',
            conteudo:
              'O XGBoost treina várias árvores em sequência: cada nova árvore foca exatamente nos erros cometidos pelas anteriores, entregando alta precisão em dados tabulares (classificação, regressão e até Ranking — ordenar itens por relevância em buscas e CRMs).',
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'drag_and_drop',
              titulo: 'Pratique: Classifique cada problema de negócios',
              instrucao:
                'Arraste ou clique em cada caso de uso para colocá-lo em Binária, Multiclasse ou Ranking.',
              categorias: [
                { id: 'binaria', titulo: 'Classificação Binária' },
                { id: 'multiclasse', titulo: 'Classificação Multiclasse' },
                { id: 'ranking', titulo: 'Ranking' },
              ],
              itens: [
                { id: 'cl-1', texto: 'Detectar se um e-mail é spam ou não-spam', categoriaCorretaId: 'binaria' },
                { id: 'cl-2', texto: 'Encaminhar ticket para financeiro, técnico ou comercial', categoriaCorretaId: 'multiclasse' },
                { id: 'cl-3', texto: 'Ordenar resultados de busca por relevância (#1, #2, #3)', categoriaCorretaId: 'ranking' },
              ],
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e3-l3-q1',
                prompt:
                  'Ao configurar um modelo K-NN, o analista escolhe um valor de K extremamente pequeno (como K = 1). Qual efeito colateral tende a ocorrer?',
                options: [
                  { id: 'a', text: 'O modelo se torna sensível a ruído e variações isoladas' },
                  { id: 'b', text: 'O modelo passa a prever sempre a classe majoritária global' },
                  { id: 'c', text: 'O algoritmo se transforma automaticamente em XGBoost' },
                  { id: 'd', text: 'O modelo deixa de calcular distâncias entre pontos' },
                ],
                correctOptionId: 'a',
                explanation:
                  'Um K muito pequeno deixa o K-NN vulnerável a ruídos locais; já um K muito grande faz perder sensibilidade local.',
              },
            },
          },
        ],
      },
      {
        id: 'e3-licao-4',
        titulo: 'Clustering e K-means: Encontrando Grupos Sem Rótulos',
        objetivo:
          'Ao final desta lição, você entenderá como o Clustering agrupa dados não rotulados, os 5 passos do K-means e como escolher entre Regressão, Classificação e Clustering.',
        xpRecompensa: 140,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'O que é Clustering?',
            conteudo:
              'Diferente de regressão e classificação, no Clustering não existe um valor-alvo nem rótulos prévios. O algoritmo descobre sozinho "quem se parece com quem", segmentando clientes, agrupando produtos ou detectando padrões anômalos em logs.',
          },
          {
            tipo: 'analogia',
            titulo: 'K-means e o papel dos Centróides',
            conteudo:
              'O K-means divide os dados em K grupos. Pense em cada centróide como o "ponto central" de uma mesa: cada observação senta junto ao centróide mais próximo, e você escolhe quantas mesas (K) deseja formar.',
          },
          {
            tipo: 'diagrama_interativo',
            titulo: 'Os 5 Passos do Algoritmo K-means (Página 26)',
            nos: [
              { id: 'k1', label: '1. Definir K', subtitulo: 'Nº de grupos', position: { x: 0, y: 90 } },
              {
                id: 'k2',
                label: '2. Posições Iniciais',
                subtitulo: 'Centróides iniciais',
                position: { x: 210, y: 90 },
              },
              {
                id: 'k3',
                label: '3. Atribuir Pontos',
                subtitulo: 'Ao centróide mais próximo',
                position: { x: 430, y: 90 },
              },
              {
                id: 'k4',
                label: '4-5. Atualizar & Estabilizar',
                subtitulo: 'Recalcula até parar',
                position: { x: 660, y: 90 },
              },
            ],
            arestas: [
              { id: 'e-k1-k2', source: 'k1', target: 'k2' },
              { id: 'e-k2-k3', source: 'k2', target: 'k3' },
              { id: 'e-k3-k4', source: 'k3', target: 'k4', label: 'repete' },
            ],
            passos: [
              {
                id: 'km-1',
                titulo: 'Definir o valor de K',
                descricao:
                  'O analista escolhe quantos grupos (K) o algoritmo deve formar — uma decisão que influencia diretamente o resultado.',
                elementosVisiveis: ['k1'],
              },
              {
                id: 'km-2',
                titulo: 'Posicionar centróides e atribuir pontos',
                descricao:
                  'K centróides são colocados inicialmente nos dados, e cada observação é associada ao centróide mais próximo.',
                elementosVisiveis: ['k1', 'k2', 'k3', 'e-k1-k2', 'e-k2-k3'],
              },
              {
                id: 'km-3',
                titulo: 'Atualizar centróides até estabilizar',
                descricao:
                  'Cada centróide é recalculado para o centro do seu grupo atual, repetindo atribuição e atualização até os grupos não mudarem mais.',
                elementosVisiveis: ['k1', 'k2', 'k3', 'k4', 'e-k1-k2', 'e-k2-k3', 'e-k3-k4'],
              },
            ],
          },
          {
            tipo: 'destaque',
            titulo: 'Pontos de atenção do K-means (Página 27)',
            conteudo:
              'A escolha de K influencia muito o resultado, o algoritmo funciona melhor com grupos de formato regular, é sensível à escala das variáveis (prepare/normalize os dados antes) e os grupos descobertos precisam ser interpretados pelo analista.',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Como escolher a técnica adequada (Páginas 28 e 29)',
            colunas: ['Necessidade', 'Família', 'Tipo de aprendizado', 'Algoritmos'],
            linhas: [
              [
                'Prever valor numérico contínuo',
                'Regressão',
                'Supervisionado',
                'Linear (simples) ou Árvores (condicionais)',
              ],
              [
                'Atribuir uma categoria / rótulo',
                'Classificação',
                'Supervisionado',
                'K-NN (simples) ou XGBoost (alta precisão tabular)',
              ],
              [
                'Descobrir grupos sem rótulos',
                'Clustering',
                'Não-supervisionado',
                'K-means para segmentos naturais',
              ],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'match_pairs',
              titulo: 'Escolha rápida: ligue o objetivo à técnica ideal',
              pares: [
                {
                  id: 'esc-lin',
                  left: 'Relação numérica linear simples',
                  right: 'Regressão Linear',
                },
                {
                  id: 'esc-xgb',
                  left: 'Classificação tabular com alta precisão',
                  right: 'XGBoost',
                },
                {
                  id: 'esc-km',
                  left: 'Segmentar clientes sem rótulos prévios',
                  right: 'K-means (Clustering)',
                },
              ],
            },
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'quiz',
              questao: {
                id: 'e3-l4-q1',
                prompt:
                  'Qual cuidado essencial um analista deve tomar antes de executar o algoritmo K-means em variáveis com unidades muito diferentes (ex.: idade de 18–70 e salário de 1.000–30.000)?',
                options: [
                  { id: 'a', text: 'Preparar e ajustar a escala das variáveis, pois o K-means é sensível à escala' },
                  { id: 'b', text: 'Rotular manualmente todas as observações antes de rodar' },
                  { id: 'c', text: 'Trocar o K-means por Regressão Linear simples' },
                  { id: 'd', text: 'Definir K igual ao número total de registros' },
                ],
                correctOptionId: 'a',
                explanation:
                  'Como o K-means mede distâncias até os centróides, ele é sensível à escala das variáveis; além disso, funciona melhor com grupos regulares e requer interpretação dos grupos.',
              },
            },
          },
        ],
      },
    ],
    simulado: [
      {
        id: 'e3-s1',
        cenario:
          'Uma rede de varejo precisa prever a quantidade exata de unidades vendidas de cada produto no próximo mês a partir do histórico de vendas.',
        pergunta: 'Qual família de técnicas de Machine Learning resolve esse tipo de problema?',
        alternativas: ['Classificação', 'Clustering', 'Regressão', 'Detecção de anomalias'],
        correta: 2,
        explicacao:
          'A Regressão responde à pergunta "Quanto?", prevendo valores numéricos contínuos como demanda futura, preço ou tempo de entrega.',
      },
      {
        id: 'e3-s2',
        cenario:
          'Um banco precisa decidir automaticamente se cada nova transação com cartão deve ser marcada como "Fraude" ou "Não-fraude".',
        pergunta: 'Qual técnica de ML é indicada para escolher entre apenas duas categorias possíveis?',
        alternativas: [
          'Classificação binária',
          'Clustering K-means',
          'Regressão linear',
          'Ranking por relevância',
        ],
        correta: 0,
        explicacao:
          'Classificação binária atribui cada observação a uma entre duas classes possíveis comparando a probabilidade prevista com um limiar de decisão.',
      },
      {
        id: 'e3-s3',
        cenario:
          'Uma equipe de atendimento quer direcionar automaticamente cada ticket aberto pelos clientes para uma de quatro filas: financeiro, técnico, comercial ou ouvidoria.',
        pergunta: 'Qual abordagem de classificação seleciona a fila com maior probabilidade entre três ou mais opções?',
        alternativas: [
          'Classificação binária',
          'Classificação multiclasse',
          'Regressão linear simples',
          'K-means não supervisionado',
        ],
        correta: 1,
        explicacao:
          'Na classificação multiclasse (três ou mais categorias), o modelo calcula a probabilidade de cada classe e escolhe a de maior valor.',
      },
      {
        id: 'e3-s4',
        cenario:
          'Em um sistema de detecção de fraudes com classificação binária, o time de segurança reduziu bastante o limiar de decisão para não deixar passar casos suspeitos.',
        pergunta: 'Qual efeito ocorre ao baixar o limiar de decisão?',
        alternativas: [
          'O modelo fica mais conservador e aceita menos casos como positivos',
          'O modelo fica mais sensível, mas tende a gerar mais alarmes falsos',
          'O problema deixa de ser classificação e passa a ser clustering',
          'O algoritmo elimina a necessidade de exemplos rotulados',
        ],
        correta: 1,
        explicacao:
          'Reduzir o limiar torna o modelo mais sensível para aceitar casos positivos, aumentando a chance de falsos positivos (alarmes falsos).',
      },
      {
        id: 'e3-s5',
        cenario:
          'Um analista precisa prever o preço de imóveis considerando regras condicionais não lineares como "Área > 100m²?" e "Tem garagem?", e quer visualizar facilmente a decisão.',
        pergunta: 'Qual técnica de regressão organiza perguntas em nós, ramos e folhas com previsões numéricas?',
        alternativas: [
          'Regressão Linear simples',
          'Árvores de Decisão',
          'K-means',
          'Bag-of-words',
        ],
        correta: 1,
        explicacao:
          'Árvores de Decisão tomam decisões sucessivas em nós e ramos até entregar previsões numéricas nas folhas, capturando relações não lineares e condicionais.',
      },
      {
        id: 'e3-s6',
        cenario:
          'Um time está avaliando o algoritmo K-NN e percebe que, com um valor de K muito alto, o modelo ignora padrões locais e tende a escolher sempre a classe majoritária.',
        pergunta: 'O que acontece, por outro lado, se o analista escolher um valor de K muito pequeno (ex.: K = 1)?',
        alternativas: [
          'O modelo fica sensível a ruído e pequenas variações nos vizinhos mudam a decisão',
          'O modelo constrói árvores em sequência para corrigir erros',
          'O modelo deixa de depender de exemplos já rotulados',
          'O algoritmo passa a agrupar dados sem rótulos via centróides',
        ],
        correta: 0,
        explicacao:
          'Um K muito pequeno torna o K-NN sensível a ruído local; um K bem ajustado equilibra vizinhança imediata e ignora pontos isolados.',
      },
      {
        id: 'e3-s7',
        cenario:
          'Uma equipe de ciência de dados trabalha com um grande volume de dados tabulares heterogêneos e busca alta precisão para classificação.',
        pergunta: 'Qual algoritmo treina árvores simples em sequência onde cada nova árvore foca em corrigir os erros das anteriores?',
        alternativas: ['K-means', 'K-NN', 'XGBoost', 'Regressão Linear'],
        correta: 2,
        explicacao:
          'O XGBoost combina árvores de decisão em sequência em que cada nova árvore corrige os erros das anteriores, sendo referência em dados tabulares.',
      },
      {
        id: 'e3-s8',
        cenario:
          'Um portal de e-commerce quer usar o XGBoost não para prever uma classe fixa, mas para ordenar os produtos mais relevantes no topo de uma busca por "tênis para corrida".',
        pergunta: 'Como é chamado esse tipo de tarefa em que o modelo aprende a ordenar itens por relevância dentro de um grupo?',
        alternativas: ['Clustering', 'Ranking', 'Regressão Linear', 'Classificação binária'],
        correta: 1,
        explicacao:
          'No Ranking, o modelo compara pares de itens e aprende a atribuir pontuações maiores aos mais relevantes para colocá-los no topo.',
      },
      {
        id: 'e3-s9',
        cenario:
          'Uma equipe de marketing recebeu uma base de clientes sem rótulos prévios e quer responder "quem se parece com quem?" para criar segmentos comportamentais.',
        pergunta: 'Qual técnica de ML deve ser aplicada para descobrir grupos naturais sem rótulos?',
        alternativas: [
          'Clustering (como K-means)',
          'Classificação supervisionada',
          'Regressão com Árvore de Decisão',
          'Ranking com XGBoost',
        ],
        correta: 0,
        explicacao:
          'Clustering é uma técnica não supervisionada que agrupa observações semelhantes sem rótulos predefinidos.',
      },
      {
        id: 'e3-s10',
        cenario:
          'Ao rodar o algoritmo K-means em dados com escalas muito diferentes (idade vs. renda), um analista obtém grupos distorcidos.',
        pergunta: 'Qual sequência de passos descreve o K-means e qual cuidado deve ser tomado com os dados?',
        alternativas: [
          'Definir K, posicionar centróides, atribuir pontos, atualizar e estabilizar — preparando a escala das variáveis antes',
          'Treinar árvores sequenciais sem definir K — ignorando a escala das variáveis',
          'Usar exemplos rotulados e calcular limiar de 0,5 antes de criar centróides',
          'Aplicar K-means apenas para prever valores contínuos sem normalização',
        ],
        correta: 0,
        explicacao:
          'O K-means segue 5 passos (definir K, posições iniciais, atribuir pontos, atualizar centróides e repetir até estabilizar) e é sensível à escolha de K e à escala das variáveis.',
      },
    ],
  };
