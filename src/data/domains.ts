/**
 * Classificação das questões dos simulados por domínio de conhecimento.
 * Agrupa os temas dos encontros em 5 domínios para o gráfico de desempenho.
 */

export type DomainId = 'fundamentos-ml' | 'ia-generativa' | 'modelos-fundacao' | 'ia-responsavel' | 'seguranca';

export interface Domain {
  id: DomainId;
  nome: string;
  cor: string;
}

export const DOMAINS: Domain[] = [
  { id: 'fundamentos-ml', nome: 'Fundamentos de IA, ML e serviços AWS', cor: '#FF9900' },
  { id: 'ia-generativa', nome: 'Fundamentos de IA Generativa', cor: '#1A73E8' },
  { id: 'modelos-fundacao', nome: 'Prompts, Bedrock e modelos de fundação', cor: '#1E8E3E' },
  { id: 'ia-responsavel', nome: 'IA Responsável', cor: '#9334E6' },
  { id: 'seguranca', nome: 'Segurança, conformidade e governança', cor: '#D93025' },
];

/** Números das questões (por simulado) que pertencem a cada domínio não-padrão. */
const DOMAIN_MAP: Record<string, Partial<Record<DomainId, number[]>>> = {
  s1: {
    'ia-generativa': [5, 6, 7, 14],
    'modelos-fundacao': [8, 15, 20],
    'ia-responsavel': [13],
  },
  s2: {
    'ia-generativa': [1, 2, 3],
    'modelos-fundacao': [4, 7, 22, 23, 24, 33, 35, 40],
    'ia-responsavel': [39],
    seguranca: [27],
  },
  s3: {
    'ia-generativa': [31, 37, 38, 50, 52],
    'modelos-fundacao': [2, 3, 5, 8, 9, 10, 11, 12, 13, 32, 33, 39, 40],
    'ia-responsavel': [14, 15, 16, 17, 18, 19, 55],
    seguranca: [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 56, 57, 58, 59],
  },
};

const DEFAULT_DOMAIN: DomainId = 'fundamentos-ml';

/** Recebe um id no formato `s{simulado}-q{numero}` e devolve o domínio. */
export function getQuestionDomain(questionId: string): DomainId {
  const match = /^(s\d+)-q(\d+)$/.exec(questionId);
  if (!match) return DEFAULT_DOMAIN;

  const [, simKey, numStr] = match;
  const number = Number(numStr);
  const simMap = DOMAIN_MAP[simKey];
  if (!simMap) return DEFAULT_DOMAIN;

  for (const [domainId, numbers] of Object.entries(simMap)) {
    if (numbers?.includes(number)) return domainId as DomainId;
  }
  return DEFAULT_DOMAIN;
}
