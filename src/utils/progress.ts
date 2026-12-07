import { useSyncExternalStore } from 'react';

/**
 * Persistência do progresso do aluno no localStorage.
 * - Módulos concluídos
 * - Resultados dos simulados (melhor nota, última nota, tentativas)
 */

const STORAGE_KEY = 'cloudxp:progress:v1';
const CHANGE_EVENT = 'cloudxp:progress-change';

export interface SimulatorAttempt {
  correct: number;
  total: number;
  percentage: number;
  date: string;
}

export interface SimulatorProgress {
  best: SimulatorAttempt | null;
  last: SimulatorAttempt | null;
  attempts: number;
}

export interface ProgressState {
  completedModules: string[];
  completedLessons: string[];
  simulators: Record<string, SimulatorProgress>;
}

const EMPTY_STATE: ProgressState = {
  completedModules: [],
  completedLessons: [],
  simulators: {},
};

let cachedRaw: string | null | undefined;
let cachedState: ProgressState = EMPTY_STATE;

function readState(): ProgressState {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    raw = null;
  }

  // Mantém a mesma referência enquanto nada mudar (exigência do useSyncExternalStore)
  if (raw === cachedRaw) return cachedState;
  cachedRaw = raw;

  if (!raw) {
    cachedState = EMPTY_STATE;
    return cachedState;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    cachedState = {
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      simulators:
        parsed.simulators && typeof parsed.simulators === 'object' ? parsed.simulators : {},
    };
  } catch {
    cachedState = EMPTY_STATE;
  }
  return cachedState;
}

function writeState(next: ProgressState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // localStorage indisponível (modo privado, cota cheia): ignora silenciosamente
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener('storage', onStorage);
  };
}

/** Hook reativo: re-renderiza quando o progresso muda (inclusive em outras abas). */
export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, readState, () => EMPTY_STATE);
}

export function setModuleCompleted(moduleId: string, completed = true) {
  const state = readState();
  const has = state.completedModules.includes(moduleId);
  if (completed === has) return;

  writeState({
    ...state,
    completedModules: completed
      ? [...state.completedModules, moduleId]
      : state.completedModules.filter((id) => id !== moduleId),
  });
}

export function setLessonCompleted(lessonId: string, completed = true) {
  const state = readState();
  const has = state.completedLessons.includes(lessonId);
  if (completed === has) return;

  writeState({
    ...state,
    completedLessons: completed
      ? [...state.completedLessons, lessonId]
      : state.completedLessons.filter((id) => id !== lessonId),
  });
}

export function saveSimulatorResult(simulatorId: string, correct: number, total: number) {
  const state = readState();
  const attempt: SimulatorAttempt = {
    correct,
    total,
    percentage: total > 0 ? Math.round((correct / total) * 100) : 0,
    date: new Date().toISOString(),
  };
  const previous = state.simulators[simulatorId] ?? { best: null, last: null, attempts: 0 };
  const isNewBest = !previous.best || attempt.percentage > previous.best.percentage;

  writeState({
    ...state,
    simulators: {
      ...state.simulators,
      [simulatorId]: {
        best: isNewBest ? attempt : previous.best,
        last: attempt,
        attempts: previous.attempts + 1,
      },
    },
  });

  return { attempt, isNewBest };
}

export function resetProgress() {
  writeState(EMPTY_STATE);
}

/** Nota mínima para aprovação (72%). */
export const PASSING_PERCENTAGE = 72;
