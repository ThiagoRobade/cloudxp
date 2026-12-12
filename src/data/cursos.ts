import { modulo1 } from './modulos/modulo1';
import { modulo2 } from './modulos/modulo2';
import { modulo3 } from './modulos/modulo3';
import { modulo4 } from './modulos/modulo4';
import { modulo6 } from './modulos/modulo6';
import {
  modulo11,
  modulo12,
  modulo13,
  modulo14,
  modulo15,
} from './modulos/modulos11a15';
import {
  modulo5,
  modulo7,
  modulo8,
  modulo9,
  modulo10,
} from './modulos/modulos5e7a10';
import type { Encontro } from './modulos/types';

export type {
  BlocoAnalogia,
  BlocoConteudo,
  BlocoDestaque,
  BlocoDiagramaInterativo,
  BlocoDiagramaPassoAPasso,
  BlocoExercicioVisual,
  BlocoImagemPlaceholder,
  BlocoSimulacaoVisual,
  BlocoTabelaDados,
  BlocoTexto,
  Encontro,
  EncontroIcone,
  ExercicioVisualPayload,
  FlashcardData,
  Licao,
  SimuladoQuestao,
} from './modulos/types';

export const encontros: Encontro[] = [
  modulo1,
  modulo2,
  modulo3,
  modulo4,
  modulo5,
  modulo6,
  modulo7,
  modulo8,
  modulo9,
  modulo10,
  modulo11,
  modulo12,
  modulo13,
  modulo14,
  modulo15,
];

export function getEncontroById(id: string | undefined): Encontro | undefined {
  return encontros.find((e) => e.id === id);
}
