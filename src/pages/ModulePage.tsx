import { useEffect } from 'react';
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiLock,
  FiPlay,
  FiZap,
} from 'react-icons/fi';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { getModuloById, TRILHAS } from '../data/trilhas';
import { getModuloIcon } from '../utils/moduloIcons';
import { useProgress } from '../utils/progress';
import './pages.css';

type LessonStatus = 'concluida' | 'disponivel' | 'bloqueada';

export function ModulePage() {
  const { id } = useParams<{ id: string }>();
  const modulo = getModuloById(id);
  const { completedLessons } = useProgress();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  if (!modulo) {
    return <Navigate to="/modulos" replace />;
  }

  const moduloIndex = TRILHAS.findIndex((m) => m.id === modulo.id);
  const Icon = getModuloIcon(modulo.icone);

  const totalLicoes = modulo.licoes.length;
  const concluidasCount = modulo.licoes.filter((l) => completedLessons.includes(l.id)).length;

  const getStatus = (index: number, licaoId: string): LessonStatus => {
    if (completedLessons.includes(licaoId)) return 'concluida';
    if (index === 0) return 'disponivel';
    const prevId = modulo.licoes[index - 1].id;
    return completedLessons.includes(prevId) ? 'disponivel' : 'bloqueada';
  };

  return (
    <div className="page module-trail">
      <header className="card module-trail__header">
        <Link to="/modulos" className="page-link">
          <FiArrowLeft size={18} aria-hidden="true" /> Todos os módulos
        </Link>

        <div className="module-trail__title-row">
          <span className="module-trail__icon" aria-hidden="true">
            <Icon size={28} />
          </span>
          <div>
            <span className="badge">
              Encontro {moduloIndex + 1} de {TRILHAS.length}
            </span>
            <h1 className="module-trail__title">{modulo.titulo}</h1>
          </div>
        </div>

        <p className="module-trail__desc">{modulo.descricao}</p>

        {totalLicoes > 0 && (
          <ProgressBar
            value={concluidasCount}
            max={totalLicoes}
            label={`Progresso do módulo (${concluidasCount}/${totalLicoes} lições)`}
            size="md"
          />
        )}
      </header>

      {totalLicoes === 0 ? (
        <section className="card module-trail__empty" role="status">
          <FiClock size={32} aria-hidden="true" />
          <h2>Conteúdo em preparação</h2>
          <p>
            As lições interativas deste encontro serão adicionadas em breve. Enquanto isso, explore
            os módulos disponíveis ou pratique nos simulados.
          </p>
          <Link to="/modulos" className="btn btn--secondary">
            <FiArrowLeft size={18} aria-hidden="true" /> Voltar para a trilha
          </Link>
        </section>
      ) : (
        <section aria-labelledby="licoes-heading">
          <h2 id="licoes-heading" className="module-trail__section-title">
            Lições deste módulo
          </h2>

          <div className="lesson-grid">
            {modulo.licoes.map((licao, index) => {
              const status = getStatus(index, licao.id);
              const isLocked = status === 'bloqueada';
              const isDone = status === 'concluida';

              return (
                <article
                  key={licao.id}
                  className={`card lesson-card lesson-card--${status}`}
                >
                  <div className="lesson-card__top">
                    <span className="lesson-card__step">Lição {index + 1}</span>
                    <span className={`status-pill lesson-card__status--${status}`}>
                      {isDone && (
                        <>
                          <FiCheckCircle size={15} aria-hidden="true" /> Concluída
                        </>
                      )}
                      {status === 'disponivel' && (
                        <>
                          <FiPlay size={14} aria-hidden="true" /> Disponível
                        </>
                      )}
                      {isLocked && (
                        <>
                          <FiLock size={14} aria-hidden="true" /> Bloqueada
                        </>
                      )}
                    </span>
                  </div>

                  <h3 className="lesson-card__title">{licao.titulo}</h3>
                  <p className="lesson-card__objective">{licao.objetivo}</p>

                  <div className="lesson-card__footer">
                    <span className="lesson-card__xp">
                      <FiZap size={16} aria-hidden="true" /> +{licao.xpRecompensa} XP
                    </span>

                    {isLocked ? (
                      <button
                        type="button"
                        className="btn btn--secondary lesson-card__btn"
                        disabled
                        aria-label={`Lição ${index + 1} bloqueada. Conclua a lição anterior primeiro.`}
                      >
                        <FiLock size={16} aria-hidden="true" /> Bloqueada
                      </button>
                    ) : (
                      <Link
                        to={`/modulo/${modulo.id}/licao/${licao.id}`}
                        className={`btn ${isDone ? 'btn--secondary' : 'btn--primary'} lesson-card__btn`}
                      >
                        {isDone ? 'Revisar lição' : 'Estudar lição'}
                        <FiArrowRight size={18} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
