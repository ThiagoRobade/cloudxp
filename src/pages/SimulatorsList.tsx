import { FiArrowRight, FiAward, FiClock, FiHelpCircle, FiRepeat } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { SIMULATORS } from '../data/simulators';
import { PASSING_PERCENTAGE, useProgress } from '../utils/progress';
import './pages.css';

export function SimulatorsList() {
  const { simulators: results } = useProgress();

  return (
    <div className="page">
      <section className="card">
        <span className="badge">Prática de prova</span>
        <h1>Simulados</h1>
        <p>
          Treine com cenários reais. A nota de aprovação é <strong>{PASSING_PERCENTAGE}%</strong>.
          Sua melhor nota fica salva neste navegador.
        </p>
      </section>

      <div className="sim-card-grid">
        {SIMULATORS.map((sim) => {
          const progress = results[sim.id];
          const best = progress?.best ?? null;
          const passed = best ? best.percentage >= PASSING_PERCENTAGE : false;

          return (
            <article key={sim.id} className="card sim-card">
              <h2 className="sim-card__title">{sim.titulo}</h2>
              <p className="sim-card__desc">{sim.descricao}</p>

              <ul className="sim-card__stats">
                <li>
                  <FiHelpCircle size={20} aria-hidden="true" />
                  <span>
                    <strong>{sim.questoes.length}</strong> questões
                  </span>
                </li>
                <li>
                  <FiClock size={20} aria-hidden="true" />
                  <span>
                    <strong>{sim.tempoLimiteMinutos}</strong> min sugeridos
                  </span>
                </li>
                <li>
                  <FiRepeat size={20} aria-hidden="true" />
                  <span>
                    <strong>{progress?.attempts ?? 0}</strong> tentativa(s)
                  </span>
                </li>
              </ul>

              <div
                className={[
                  'sim-card__best',
                  best ? (passed ? 'sim-card__best--pass' : 'sim-card__best--fail') : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <FiAward size={22} aria-hidden="true" />
                {best ? (
                  <span>
                    Melhor nota: <strong>{best.percentage}%</strong> ({best.correct}/{best.total})
                    {passed ? ' — Aprovado' : ''}
                  </span>
                ) : (
                  <span>Ainda não realizado</span>
                )}
              </div>

              <Link to={`/simulados/${sim.id}`} className="btn btn--primary sim-card__cta">
                {best ? 'Refazer simulado' : 'Iniciar simulado'}
                <FiArrowRight size={20} aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
