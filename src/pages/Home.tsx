import { FiAward, FiBookOpen, FiZap } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { MODULES } from '../data/modules';
import { useProgress } from '../utils/progress';
import '../pages/pages.css';

export function Home() {
  const { completedModules } = useProgress();
  const totalXp = completedModules.length * 150;

  return (
    <div className="page">
      <section className="card home-hero">
        <div className="home-hero__top">
          <span className="badge">CloudXP · Gamificação &amp; Foco</span>
          {totalXp > 0 && (
            <span className="xp-pill" aria-label={`Total acumulado: ${totalXp} XP`}>
              <FiZap size={16} aria-hidden="true" /> {totalXp} XP acumulados
            </span>
          )}
        </div>

        <h1>Bem-vindo ao CloudXP</h1>
        <p className="home-hero__subtitle">
          Sua jornada gamificada para a certificação AWS. Estude no seu ritmo, sem distrações.
        </p>

        <div className="home-hero__actions">
          <Link to="/modulos" className="btn btn--primary btn--large">
            <FiZap size={20} aria-hidden="true" /> Ganhar XP Agora
          </Link>
          <Link to="/simulados" className="btn btn--secondary btn--large">
            <FiAward size={20} aria-hidden="true" /> Praticar Simulados
          </Link>
        </div>

        <div className="home-hero__progress">
          <ProgressBar
            value={completedModules.length}
            max={MODULES.length}
            label={`Progresso na trilha AWS (${completedModules.length}/${MODULES.length} módulos)`}
            size="lg"
          />
        </div>
      </section>

      <section className="card home-tips">
        <h2 className="home-tips__title">
          <FiBookOpen size={22} aria-hidden="true" /> Como funciona o CloudXP
        </h2>
        <ul className="module-summary__list">
          <li>
            <FiZap size={20} aria-hidden="true" />
            <span>
              <strong>Módulos curtos:</strong> teoria direta, flashcards, pares e checkpoint valendo{' '}
              <strong>+ 150 XP</strong> cada.
            </span>
          </li>
          <li>
            <FiAward size={20} aria-hidden="true" />
            <span>
              <strong>Simulados reais:</strong> pratique com 20, 40 ou 60 questões e ganhe até{' '}
              <strong>+ 250 XP</strong> ao concluir.
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
}
