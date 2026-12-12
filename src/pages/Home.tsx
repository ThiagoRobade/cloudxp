import { FiArrowRight, FiAward, FiClock, FiZap } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { encontros } from '../data/cursos';
import { getEncontroIcon } from '../utils/encontroIcons';
import { useProgress } from '../utils/progress';
import './pages.css';

export function Home() {
  const { completedLessons } = useProgress();

  return (
    <div className="page home-showcase">
      <section className="card home-hero">
        <span className="badge">CloudXP · Estudo Visual &amp; Foco</span>
        <h1 className="home-hero__title">CloudXP</h1>

        <p className="home-hero__subtitle">
          Transforme a preparação para a certificação AWS de IA Generativa em uma jornada visual,
          prática e sem sobrecarga: módulos curtos, diagramas interativos e simulados com
          feedback imediato.
        </p>

        <div className="home-hero__actions">
          <Link to="/encontro/encontro-1" className="btn btn--primary btn--large">
            <FiZap size={20} aria-hidden="true" /> Começar Módulo 1
          </Link>
          <Link to="/simulados" className="btn btn--secondary btn--large">
            <FiAward size={20} aria-hidden="true" /> Praticar Simulados
          </Link>
        </div>
      </section>

      <section aria-labelledby="encontros-heading" className="encontros-section">
        <div className="encontros-section__header">
          <h2 id="encontros-heading">Sua Jornada de Aprendizado</h2>
          <p className="module-section__hint">
            Escolha um módulo abaixo para abrir as lições interativas daquele conteúdo.
          </p>
        </div>

        <div className="encontros-grid">
          {encontros.map((encontro) => {
            const Icon = getEncontroIcon(encontro.icone);
            const total = encontro.licoes.length || encontro.totalLicoes;
            const concluidas = encontro.licoes.filter((l) =>
              completedLessons.includes(l.id)
            ).length;
            const isAvailable = encontro.licoes.length > 0;
            const progressPercent = total > 0 ? Math.round((concluidas / total) * 100) : 0;

            return (
              <article
                key={encontro.id}
                className={`card encontro-card ${!isAvailable ? 'encontro-card--soon' : ''}`}
                style={{ borderTopColor: encontro.corDestaque }}
              >
                <div className="encontro-card__top">
                  <span
                    className="encontro-card__icon"
                    style={{
                      color: encontro.corDestaque,
                      borderColor: `${encontro.corDestaque}55`,
                      backgroundColor: `${encontro.corDestaque}1A`,
                    }}
                    aria-hidden="true"
                  >
                    <Icon size={24} />
                  </span>

                  <span className="encontro-card__meta">
                    {isAvailable ? (
                      `${total} ${total === 1 ? 'lição' : 'lições'} · 10q`
                    ) : encontro.simulado?.length ? (
                      <>
                        <FiAward size={14} aria-hidden="true" /> Simulado {encontro.simulado.length}q
                      </>
                    ) : (
                      <>
                        <FiClock size={14} aria-hidden="true" /> Em breve
                      </>
                    )}
                  </span>
                </div>

                <h3 className="encontro-card__title">{encontro.titulo}</h3>
                <p className="encontro-card__desc">{encontro.descricao}</p>

                <div className="encontro-card__progress">
                  <ProgressBar
                    value={progressPercent}
                    max={100}
                    label="Progresso"
                    size="sm"
                  />
                </div>

                <Link
                  to={`/encontro/${encontro.id}`}
                  className={`btn ${isAvailable ? 'btn--primary' : 'btn--secondary'} encontro-card__cta`}
                  aria-label={`Acessar conteúdo de ${encontro.titulo}`}
                >
                  Acessar Conteúdo
                  <FiArrowRight size={18} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
