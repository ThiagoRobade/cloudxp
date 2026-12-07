import { FaFire } from 'react-icons/fa';
import {
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiLock,
  FiStar,
  FiZap,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { encontros } from '../data/cursos';
import { SIMULATORS } from '../data/simulators';
import { PASSING_PERCENTAGE, useProgress } from '../utils/progress';
import './pages.css';

interface BadgeItem {
  id: string;
  titulo: string;
  descricao: string;
  desbloqueado: boolean;
}

export function Perfil() {
  const { completedModules, completedLessons, simulators } = useProgress();

  const simulatorEntries = Object.values(simulators);
  const completedSimulators = simulatorEntries.filter((s) => s.attempts > 0).length;
  const passedSimulators = simulatorEntries.filter(
    (s) => s.best && s.best.percentage >= PASSING_PERCENTAGE
  ).length;

  const lessonXp = encontros
    .flatMap((e) => e.licoes)
    .filter((l) => completedLessons.includes(l.id))
    .reduce((acc, l) => acc + l.xpRecompensa, 0);
  const moduleXp = lessonXp > 0 ? lessonXp : completedModules.length * 200;
  const simulatorXp = simulatorEntries.reduce((acc, s) => {
    if (!s.best) return acc;
    return acc + (s.best.percentage >= PASSING_PERCENTAGE ? 250 : 100);
  }, 0);
  const totalXp = moduleXp + simulatorXp;

  // Sequência baseada nas datas únicas de atividade recente ou módulos concluídos
  const activityDays = new Set(
    simulatorEntries
      .map((s) => s.last?.date?.slice(0, 10))
      .filter((d): d is string => Boolean(d))
  );
  const streakDays = activityDays.size > 0 ? activityDays.size : completedModules.length > 0 ? 1 : 0;

  const badges: BadgeItem[] = [
    {
      id: 'primeiro-modulo',
      titulo: 'Primeiro Passo',
      descricao: 'Concluiu o primeiro módulo da trilha AWS.',
      desbloqueado: completedModules.length >= 1,
    },
    {
      id: 'metade-trilha',
      titulo: 'Meio Caminho',
      descricao: 'Completou pelo menos metade dos módulos.',
      desbloqueado: completedModules.length >= Math.ceil(encontros.length / 2),
    },
    {
      id: 'trilha-completa',
      titulo: 'Mestre da Trilha',
      descricao: `Concluiu todos os ${encontros.length} módulos do CloudXP.`,
      desbloqueado: completedModules.length >= encontros.length,
    },
    {
      id: 'primeiro-simulado',
      titulo: 'Treino de Prova',
      descricao: 'Finalizou o primeiro simulado completo.',
      desbloqueado: completedSimulators >= 1,
    },
    {
      id: 'aprovado-simulado',
      titulo: 'Pronto para a AWS',
      descricao: `Alcançou ${PASSING_PERCENTAGE}% ou mais em um simulado.`,
      desbloqueado: passedSimulators >= 1,
    },
  ];

  const unlockedCount = badges.filter((b) => b.desbloqueado).length;

  return (
    <div className="page perfil-page">
      <section className="card">
        <span className="badge">Meu Progresso</span>
        <h1>Perfil &amp; Conquistas</h1>
        <p>
          Acompanhe seu XP acumulado, sua sequência de estudos e os badges conquistados na sua
          jornada AWS.
        </p>

        <div className="perfil-stats">
          <div className="perfil-stat">
            <span className="perfil-stat__icon perfil-stat__icon--xp" aria-hidden="true">
              <FiZap size={24} />
            </span>
            <div>
              <strong className="perfil-stat__value">{totalXp} XP</strong>
              <span className="perfil-stat__label">Experiência total</span>
            </div>
          </div>

          <div className="perfil-stat">
            <span className="perfil-stat__icon perfil-stat__icon--streak" aria-hidden="true">
              <FaFire size={24} />
            </span>
            <div>
              <strong className="perfil-stat__value">
                {streakDays} {streakDays === 1 ? 'dia' : 'dias'}
              </strong>
              <span className="perfil-stat__label">Sequência (Streak)</span>
            </div>
          </div>

          <div className="perfil-stat">
            <span className="perfil-stat__icon perfil-stat__icon--badges" aria-hidden="true">
              <FiAward size={24} />
            </span>
            <div>
              <strong className="perfil-stat__value">
                {unlockedCount}/{badges.length}
              </strong>
              <span className="perfil-stat__label">Badges desbloqueados</span>
            </div>
          </div>
        </div>

        <ProgressBar
          value={completedModules.length}
          max={encontros.length}
          label={`Módulos concluídos (${completedModules.length}/${encontros.length})`}
          size="lg"
        />
      </section>

      <section className="card" aria-labelledby="badges-title">
        <h2 id="badges-title" className="perfil-section-title">
          <FiStar size={22} aria-hidden="true" /> Badges
        </h2>
        <div className="badges-grid">
          {badges.map((badge) => (
            <article
              key={badge.id}
              className={`badge-card ${badge.desbloqueado ? 'badge-card--unlocked' : 'badge-card--locked'}`}
            >
              <span className="badge-card__icon" aria-hidden="true">
                {badge.desbloqueado ? <FiCheckCircle size={24} /> : <FiLock size={22} />}
              </span>
              <div>
                <h3 className="badge-card__title">{badge.titulo}</h3>
                <p className="badge-card__desc">{badge.descricao}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="card" aria-labelledby="sim-history-title">
        <h2 id="sim-history-title" className="perfil-section-title">
          <FiBookOpen size={22} aria-hidden="true" /> Histórico de Simulados
        </h2>
        <ul className="perfil-sim-list">
          {SIMULATORS.map((sim) => {
            const best = simulators[sim.id]?.best;
            const passed = best ? best.percentage >= PASSING_PERCENTAGE : false;
            return (
              <li key={sim.id} className="perfil-sim-item">
                <div>
                  <strong>{sim.titulo}</strong>
                  <small>
                    {best
                      ? `Melhor nota: ${best.percentage}% (${best.correct}/${best.total})`
                      : 'Ainda não realizado'}
                  </small>
                </div>
                {best ? (
                  <span
                    className={`status-pill ${passed ? 'status-pill--success' : 'status-pill--neutral'}`}
                  >
                    {passed ? 'Aprovado' : 'Em progresso'}
                  </span>
                ) : (
                  <Link to={`/simulados/${sim.id}`} className="btn btn--secondary">
                    Iniciar
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
