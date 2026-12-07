import type { IconType } from 'react-icons';
import {
  FiActivity,
  FiAward,
  FiCloud,
  FiCpu,
  FiEye,
  FiGrid,
  FiLayers,
  FiLock,
  FiMessageSquare,
  FiMic,
  FiSearch,
  FiServer,
  FiShield,
  FiSliders,
  FiTrendingUp,
} from 'react-icons/fi';
import type { EncontroIcone } from '../data/cursos';

const ICON_MAP: Record<EncontroIcone, IconType> = {
  FiCpu,
  FiLayers,
  FiSliders,
  FiActivity,
  FiServer,
  FiMessageSquare,
  FiEye,
  FiMic,
  FiGrid,
  FiSearch,
  FiTrendingUp,
  FiCloud,
  FiAward,
  FiShield,
  FiLock,
};

export function getEncontroIcon(icone: EncontroIcone): IconType {
  return ICON_MAP[icone] ?? FiCpu;
}
