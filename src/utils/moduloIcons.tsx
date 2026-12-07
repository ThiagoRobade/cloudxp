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
import type { ModuloIcone } from '../data/trilhas';

const ICON_MAP: Record<ModuloIcone, IconType> = {
  cpu: FiCpu,
  layers: FiLayers,
  sliders: FiSliders,
  activity: FiActivity,
  server: FiServer,
  message: FiMessageSquare,
  eye: FiEye,
  mic: FiMic,
  grid: FiGrid,
  search: FiSearch,
  trending: FiTrendingUp,
  cloud: FiCloud,
  shield: FiShield,
  lock: FiLock,
  award: FiAward,
};

export function getModuloIcon(icone: ModuloIcone): IconType {
  return ICON_MAP[icone] ?? FiCpu;
}
