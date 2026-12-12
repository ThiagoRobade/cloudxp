import type { Encontro } from './types';

export const modulo3: Encontro = {
    id: 'encontro-3',
    titulo: 'Módulo 3: Técnicas de Machine Learning',
    descricao:
      'Domine as três famílias de Machine Learning — Regressão, Classificação e Clustering — e algoritmos como Regressão Linear, Árvores de Decisão, K-NN, XGBoost e K-means.',
    icone: 'FiSliders',
    corDestaque: '#1E8E3E',
    totalLicoes: 6,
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
              'Em vez de programar regras explícitas, o computador identifica padrões em dados históricos e aprende a tomar decisões — resolvendo problemas onde regras manuais seriam inviáveis. Na programação tradicional, fornecemos regras + dados para obter respostas; no Machine Learning, fornecemos dados + respostas para gerar um modelo. Ainda assim, lembre-se da diretriz arquitetural da AWS: se uma regra simples e exata resolve o problema, talvez você nem precise de ML.',
          },
          {
            tipo: 'imagem_placeholder',
            legenda: 'Mapa do Módulo 3: Três Perguntas, Três Famílias de Machine Learning',
            descricaoDiagrama:
              'Slide oficial do Encontro 3 (pág. 2): Regressão ("Quanto?"), Classificação ("Qual categoria?") e Clustering ("Quem se parece com quem?").',
            urlImagem: 'slides/m3/slide-2.jpg',
          },
          {
            tipo: 'analogia',
            titulo: 'A Fruta Madura + Pão Pronto ou Massa na Pilha AWS',
            conteudo:
              'Ninguém lhe entregou uma fórmula matemática para saber se uma fruta está madura: você viu dezenas delas e aprendeu o padrão — isso é Machine Learning. Na AWS, quanto menos experiência em ML sua equipe tem, mais alto na pilha você escolhe: Serviços de IA prontos (Rekognition, Comprehend) são o pão pronto; o Amazon SageMaker Canvas (sem código, interface visual) é a mistura pronta; e o SageMaker AI com algoritmos integrados (Linear Learner, XGBoost, k-NN, K-Means) é fazer a massa sob medida.',
          },
          {
            tipo: 'imagem_placeholder',
            legenda: 'Técnicas de ML na Pilha AWS: Serviços de IA, SageMaker Canvas e SageMaker AI',
            descricaoDiagrama:
              'Slide oficial do Encontro 3 (pág. 8) comparando serviços pré-treinados, SageMaker Canvas (no-code) e algoritmos built-in do SageMaker AI.',
            urlImagem: 'slides/m3/slide-8.jpg',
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
            titulo: 'Régua × Fluxograma: Regressão Linear vs. Árvore de Decisão',
            conteudo:
              'A Regressão Linear é uma régua: simples, rápida, interpretável e excelente quando a relação entre as variáveis acompanha uma reta (por exemplo, preço proporcional à área em m²). Já a Árvore de Decisão funciona como um fluxograma ("se for centro E tiver garagem..."), capturando curvas e regras condicionais — mas cuidado: uma árvore profunda demais decora o conjunto de treino e sofre Overfitting (99% no treino e 70% em dados novos).',
          },
          {
            tipo: 'imagem_placeholder',
            legenda: 'Regressão na Prática: Linear, Árvore de Decisão e Overfitting',
            descricaoDiagrama:
              'Slide oficial do Encontro 3 (pág. 4) contrastando Regressão Linear (régua) e Árvore de Decisão (fluxograma).',
            urlImagem: 'slides/m3/slide-4.jpg',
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
              'O limiar define a partir de qual probabilidade o modelo marca como positivo (0,5 por padrão): limiar mais BAIXO = modelo mais sensível (captura mais casos reais, mas gera mais alarmes falsos); limiar mais ALTO = modelo mais conservador (menos alarmes falsos, mas pode deixar passar casos críticos).',
          },
          {
            tipo: 'analogia',
            titulo: 'O Alarme de Casa e a Pescaria (Precisão × Recall)',
            conteudo:
              'Pense no limiar como a sensibilidade de um alarme residencial: limiar baixo dispara até com o gato (alarmes falsos); limiar alto deixa o ladrão passar. Para medir o resultado, pense numa pescaria: Precisão é quanto do que veio na rede realmente é peixe; Recall é quanto de todos os peixes do lago você conseguiu pescar.',
          },
          {
            tipo: 'imagem_placeholder',
            legenda: 'Classificação Binária, Multiclasse, K-NN, XGBoost e Limiar de Decisão',
            descricaoDiagrama:
              'Slide oficial do Encontro 3 (pág. 5) com a analogia do Alarme de Casa para o limiar de classificação.',
            urlImagem: 'slides/m3/slide-5.jpg',
          },
          {
            tipo: 'imagem_placeholder',
            legenda: 'Como Medir um Modelo: MAE, RMSE, R², Precisão, Recall, F1 e Overfitting',
            descricaoDiagrama:
              'Slide oficial do Encontro 3 (pág. 7) resumindo métricas de regressão e classificação com a analogia da Pescaria.',
            urlImagem: 'slides/m3/slide-7.jpg',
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
            titulo: 'Rodinhas na Festa: K-means, Centróides e Normalização',
            conteudo:
              'Em uma festa, as pessoas se juntam em rodinhas por afinidade sem ninguém mandar. O K-means descobre essas K rodinhas (cada uma com um centróide), mas os grupos não nascem com nome — o analista precisa interpretá-los! Antes de rodar, normalize sempre as variáveis: se renda vai de 1.000 a 50.000 e idade de 18 a 80, a renda dominará a distância euclidiana.',
          },
          {
            tipo: 'imagem_placeholder',
            legenda: 'Clustering e K-means: Centróides, Escolha do K e Normalização de Escala',
            descricaoDiagrama:
              'Slide oficial do Encontro 3 (pág. 6) explicando Clustering não supervisionado e a analogia das Rodinhas na Festa.',
            urlImagem: 'slides/m3/slide-6.jpg',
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
      {
        id: 'e3-licao-5',
        titulo: 'A Bússola da Prova: Palavras-chave de Técnicas de ML',
        objetivo:
          'Ao final desta lição, você reconhecerá instantaneamente os gatilhos de texto que apontam para Regressão, Classificação, K-NN, XGBoost, K-means, Métricas e SageMaker Canvas.',
        xpRecompensa: 160,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'Decodificando Enunciados de Machine Learning na AIF-C01',
            conteudo:
              'Primeiro olhe qual saída o cenário pede (número, categoria ou grupos sem rótulo); depois identifique restrições de interpretabilidade, escala ou experiência em código. As três tabelas oficiais abaixo cobrem os gatilhos mais cobrados do Encontro 3.',
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Tabela 1 — Regressão, Classificação e Limiar',
            colunas: ['Se o enunciado diz...', 'Pense em...'],
            linhas: [
              ['"prever quanto", "estimar o valor", "preço"', 'Regressão'],
              ['"relação linear", "simples de explicar"', 'Regressão linear'],
              ['"regras condicionais", "se... então", "fácil de visualizar"', 'Árvore de decisão'],
              ['"sim ou não", "duas classes"', 'Classificação binária'],
              ['"três ou mais categorias", "qual tipo"', 'Classificação multiclasse'],
              ['"mais sensível", "não deixar passar"', 'Baixar o limiar'],
              ['"menos alarmes falsos", "mais conservador"', 'Subir o limiar'],
            ],
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Tabela 2 — Algoritmos e Clustering',
            colunas: ['Se o enunciado diz...', 'Pense em...'],
            linhas: [
              ['"vizinhos mais próximos", "rótulos" + K', 'K-NN'],
              ['"dados tabulares", "alta precisão", "boosting"', 'XGBoost'],
              ['"ordenar por relevância", "resultados de busca"', 'Ranking (XGBoost)'],
              ['"sem rótulos", "segmentar", "descobrir grupos"', 'Clustering'],
              ['"K grupos", "centróide"', 'K-means'],
              ['"escalas diferentes", "uma variável domina"', 'Normalizar'],
              ['"definido antes do treino"', 'Hiperparâmetro'],
            ],
          },
          {
            tipo: 'tabela_dados',
            titulo: 'Tabela 3 — Avaliação e Ferramentas AWS',
            colunas: ['Se o enunciado diz...', 'Pense em...'],
            linhas: [
              ['"erro médio em reais", "erro de previsão"', 'MAE / RMSE'],
              ['"não pode deixar passar casos"', 'Recall'],
              ['"não pode dar alarme falso"', 'Precisão'],
              ['"classes desbalanceadas"', 'Não confiar só na acurácia'],
              ['"ótimo no treino, ruim em produção"', 'Overfitting'],
              ['"sem código", "interface visual", "analista"', 'Amazon SageMaker Canvas'],
            ],
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'match_pairs',
              titulo: 'Exercício 1: Associe o Gatilho de Prova à Técnica Ideal',
              pares: [
                { id: 'e3kw-1', left: '"Ordenar produtos mais relevantes no topo da busca"', right: 'Ranking com XGBoost' },
                { id: 'e3kw-2', left: '"Sem programação, interface visual para gerente de vendas"', right: 'Amazon SageMaker Canvas' },
                { id: 'e3kw-3', left: '"Acerta 99% no treino e apenas 70% em dados novos"', right: 'Overfitting' },
                { id: 'e3kw-4', left: '"Renda de 1.000–50.000 e idade de 18–80 antes do K-means"', right: 'Normalizar escalas' },
              ],
            },
          },
        ],
      },
      {
        id: 'e3-licao-6',
        titulo: 'As 6 Pegadinhas que mais derrubam em Técnicas de ML',
        objetivo:
          'Ao final desta lição, você evitará os 6 erros clássicos entre K-NN vs. K-means, Regressão Logística, limiar de decisão, acurácia em classes raras e XGBoost.',
        xpRecompensa: 140,
        blocos: [
          {
            tipo: 'texto',
            titulo: 'Armadilhas Clássicas que Dão Pontos Fáceis a Quem Conhece',
            conteudo:
              'Os nomes de alguns algoritmos clássicos induzem candidatos apressados ao erro. Fixe estes 6 alertas antes de fazer o simulado do Módulo 3.',
          },
          {
            tipo: 'destaque',
            titulo: 'Pegadinha 1: K-NN é supervisionado; K-means é clustering. Os dois têm "K"!',
            conteudo:
              'K-NN exige dados rotulados para classificar novos pontos pelos K vizinhos mais próximos. K-means NÃO usa rótulos e descobre K agrupamentos em torno de centróides.',
          },
          {
            tipo: 'destaque',
            titulo: 'Pegadinha 2: Regressão Logística é CLASSIFICAÇÃO, apesar do nome',
            conteudo:
              'Embora carregue a palavra "Regressão" no nome histórico, a Regressão Logística estima a probabilidade de pertinência a classes (ex.: fraude vs. legítima) — é um algoritmo de classificação.',
          },
          {
            tipo: 'destaque',
            titulo: 'Pegadinha 3: Limiar mais baixo = mais positivos e mais alarmes falsos',
            conteudo:
              'Reduzir o threshold aumenta a sensibilidade (Recall), capturando mais casos reais ao custo de elevar Falsos Positivos.',
          },
          {
            tipo: 'destaque',
            titulo: 'Pegadinha 4: Acurácia alta engana quando a classe positiva é rara',
            conteudo:
              'Em uma base com 0,5% de fraudes, um modelo inútil que sempre prevê "não fraude" atinge 99,5% de acurácia com Recall igual a 0%.',
          },
          {
            tipo: 'destaque',
            titulo: 'Pegadinha 5: XGBoost faz classificação, regressão e ranking',
            conteudo:
              'Não limite o XGBoost apenas à classificação: ele é campeão em dados tabulares tanto para prever categorias quanto para prever valores numéricos e ordenar resultados (ranking).',
          },
          {
            tipo: 'destaque',
            titulo: 'Pegadinha 6: Os grupos do K-means não vêm com nome',
            conteudo:
              'O K-means devolve apenas "Cluster 0", "Cluster 1", etc. Cabe ao analista inspecionar as características de cada grupo para dar significado de negócio a eles.',
          },
          {
            tipo: 'exercicio_visual',
            exercicio: {
              variante: 'drag_and_drop',
              titulo: 'Exercício 1: Separe as Pegadinhas — K-NN vs. K-means vs. XGBoost',
              instrucao: 'Arraste cada característica para o algoritmo correto.',
              categorias: [
                { id: 'knn', titulo: 'K-NN (Supervisionado)' },
                { id: 'kmeans', titulo: 'K-means (Não Supervisionado)' },
                { id: 'xgboost', titulo: 'XGBoost (Gradient Boosting)' },
              ],
              itens: [
                { id: 'm3p-1', texto: 'Decide o rótulo pela maioria dos K vizinhos rotulados mais próximos', categoriaCorretaId: 'knn' },
                { id: 'm3p-2', texto: 'Cria K grupos sem rótulos prévios ao redor de centróides', categoriaCorretaId: 'kmeans' },
                { id: 'm3p-3', texto: 'Árvores em sequência onde cada nova árvore corrige erros da anterior', categoriaCorretaId: 'xgboost' },
                { id: 'm3p-4', texto: 'Os clusters gerados exigem interpretação humana para receber nome', categoriaCorretaId: 'kmeans' },
              ],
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
      {
        id: 'e3-s11',
        cenario:
          'Uma imobiliária quer estimar o preço de venda de imóveis a partir de área, bairro e número de quartos, usando o histórico de vendas realizadas.',
        pergunta: 'Qual técnica de Machine Learning deve ser utilizada?',
        alternativas: [
          'Classificação binária',
          'Regressão',
          'Clustering com K-means',
          'Ranking',
        ],
        correta: 1,
        explicacao:
          'Por quê: a saída prevista é um valor numérico contínuo baseado em histórico rotulado. Palavra-chave: "estimar o preço".',
      },
      {
        id: 'e3-s12',
        cenario:
          'Um banco prefere bloquear mais transações suspeitas de fraude, mesmo que isso gere alguns alarmes falsos para análise.',
        pergunta: 'O que deve ser ajustado no classificador binário de fraude?',
        alternativas: [
          'Aumentar o K do K-means',
          'Aumentar o limiar de decisão',
          'Trocar por regressão linear',
          'Diminuir o limiar de decisão',
        ],
        correta: 3,
        explicacao:
          'Por quê: diminuir o limiar torna o classificador mais sensível, bloqueando mais suspeitas mesmo elevando alarmes falsos. Palavra-chave: "bloquear mais".',
      },
      {
        id: 'e3-s13',
        cenario:
          'Um help desk corporativo quer encaminhar automaticamente cada ticket recebido para financeiro, técnico ou comercial com base no texto.',
        pergunta: 'Qual técnica de classificação resolve esse cenário?',
        alternativas: [
          'Classificação multiclasse',
          'Classificação binária',
          'Regressão',
          'Clustering',
        ],
        correta: 0,
        explicacao:
          'Por quê: existem três categorias conhecidas e mutuamente exclusivas. Palavra-chave: "financeiro, técnico ou comercial".',
      },
      {
        id: 'e3-s14',
        cenario:
          'Uma rede de lojas quer dividir seus clientes em cinco perfis de compra, mas não existe nenhuma categoria prévia nos dados.',
        pergunta: 'Qual algoritmo atende corretamente a esse cenário?',
        alternativas: [
          'K-NN',
          'XGBoost',
          'K-means',
          'Regressão linear',
        ],
        correta: 2,
        explicacao:
          'Por quê: sem rótulos e buscando K = 5 grupos, usa-se K-means (K-NN é a armadilha supervisionada). Palavra-chave: "nenhuma categoria prévia".',
      },
      {
        id: 'e3-s15',
        cenario:
          'Uma operadora tem dados em tabela de 2 milhões de clientes, com a informação histórica de quem cancelou, e busca a maior precisão possível para prever cancelamentos.',
        pergunta: 'Qual técnica é a mais indicada para dados tabulares com foco em máxima precisão?',
        alternativas: [
          'XGBoost',
          'K-means',
          'Regressão linear',
          'Ranking',
        ],
        correta: 0,
        explicacao:
          'Por quê: dados tabulares rotulados que exigem alta precisão preditiva são o ponto forte do XGBoost. Palavra-chave: "maior precisão".',
      },
      {
        id: 'e3-s16',
        cenario:
          'Um modelo de triagem hospitalar para uma doença grave não pode deixar pacientes doentes passarem sem alerta.',
        pergunta: 'Qual métrica de classificação deve ser priorizada?',
        alternativas: [
          'Acurácia',
          'Precisão',
          'RMSE',
          'Recall',
        ],
        correta: 3,
        explicacao:
          'Por quê: Recall mede quantos dos casos positivos reais o modelo conseguiu detectar. Palavra-chave: "não pode deixar passar".',
      },
      {
        id: 'e3-s17',
        cenario:
          'Um analista quer prever o consumo de energia de amanhã com um modelo simples, rápido e fácil de explicar, sabendo que a relação com a temperatura é quase uma reta.',
        pergunta: 'Qual técnica oferece a melhor combinação de simplicidade e aderência?',
        alternativas: [
          'Regressão linear',
          'K-means',
          'Classificação binária',
          'Ranking com XGBoost',
        ],
        correta: 0,
        explicacao:
          'Por quê: saída numérica + relação linear + alta interpretabilidade apontam diretamente para Regressão Linear. Palavra-chave: "quase uma reta".',
      },
      {
        id: 'e3-s18',
        cenario:
          'Um e-commerce quer garantir que os produtos mais relevantes para a intenção do usuário apareçam no topo dos resultados de busca.',
        pergunta: 'Qual técnica de ML resolve esse problema?',
        alternativas: [
          'K-means',
          'Ranking com XGBoost',
          'Regressão linear',
          'Classificação binária',
        ],
        correta: 1,
        explicacao:
          'Por quê: ordenar itens por relevância caracteriza um problema de Ranking, suportado pelo XGBoost. Palavra-chave: "no topo".',
      },
      {
        id: 'e3-s19',
        cenario:
          'Um classificador K-NN configurado com K = 1 muda sua decisão por causa de um único ponto ruidoso isolado no conjunto de treino.',
        pergunta: 'O que deve ser feito para estabilizar as previsões?',
        alternativas: [
          'Trocar por K-means',
          'Reduzir os dados de treino',
          'Aumentar o K para um valor equilibrado',
          'Subir o limiar para 0,9',
        ],
        correta: 2,
        explicacao:
          'Por quê: K muito pequeno (como K = 1) torna o K-NN excessivamente sensível a ruído; aumentar K suaviza a fronteira de decisão. Palavra-chave: "K = 1", "ruidoso".',
      },
      {
        id: 'e3-s20',
        cenario:
          'Uma árvore de decisão muito profunda acerta 99% dos exemplos no conjunto de treinamento, mas apenas 70% em dados novos.',
        pergunta: 'Qual fenômeno está ocorrendo nesse modelo?',
        alternativas: [
          'Underfitting',
          'Overfitting',
          'Limiar alto demais',
          'K grande demais',
        ],
        correta: 1,
        explicacao:
          'Por quê: desempenho excelente no treino e ruim em dados inéditos indica que a árvore decorou o treino (Overfitting). Palavra-chave: "muito profunda".',
      },
      {
        id: 'e3-s21',
        cenario:
          'Uma gerente de vendas sem experiência em programação quer criar um modelo de previsão de vendas usando uma interface visual na AWS.',
        pergunta: 'Qual serviço AWS foi projetado especificamente para esse perfil?',
        alternativas: [
          'Amazon Rekognition',
          'Amazon Comprehend',
          'Amazon SageMaker Canvas',
          'Amazon Mechanical Turk',
        ],
        correta: 2,
        explicacao:
          'Por quê: o SageMaker Canvas permite criar modelos de ML tabular sem escrever código, por meio de interface visual. Palavra-chave: "sem programação", "interface visual".',
      },
      {
        id: 'e3-s22',
        cenario:
          'Antes de executar o algoritmo K-means, a equipe nota que a renda varia de 1.000 a 50.000 enquanto a idade varia de 18 a 80.',
        pergunta: 'Qual etapa de preparação de dados é indispensável antes do agrupamento?',
        alternativas: [
          'Aumentar o valor de K',
          'Adicionar rótulos manuais aos clientes',
          'Trocar o algoritmo por XGBoost',
          'Colocar as variáveis na mesma escala (normalização)',
        ],
        correta: 3,
        explicacao:
          'Por quê: sem normalizar, a variável renda dominaria completamente o cálculo de distância euclidiana. Palavra-chave: escalas muito diferentes.',
      },
    ],
  };
