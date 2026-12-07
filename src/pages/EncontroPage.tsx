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
import { encontros, getEncontroById } from '../data/cursos';
import { getEncontroIcon } from '../utils/encontroIcons';
import { useProgress } from '../utils/progress';
import './pages.css';

type LessonStatus = 'concluida' | 'disponivel' | 'bloqueada';

export function EncontroPage() {
  const { id } = useParams<{ id: string }>();
  const encontro = getEncontroById(id);
  const { completedLessons } = useProgress();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  if (!encontro) {
    return <Navigate to="/" replace />;
  }

  const encontroIndex = encontros.findIndex((e) => e.id === encontro.id);
  const Icon = getEncontroIcon(encontro.icone);

  const totalLicoes = encontro.licoes.length;
  const concluidasCount = encontro.licoes.filter((l) => completedLessons.includes(l.id)).length;

  const getStatus = (index: number, licaoId: string): LessonStatus => {
    if (completedLessons.includes(licaoId)) return 'concluida';
    if (index === 0) return 'disponivel';
    const prevId = encontro.licoes[index - 1].id;
    return completedLessons.includes(prevId) ? 'disponivel' : 'bloqueada';
  };

  return (
    <div className="page module-trail">
      <header
        className="card module-trail__header"
        style={{ borderTop: `4px solid ${encontro.corDestaque}` }}
      >
        <Link to="/" className="page-link">
          <FiArrowLeft size={18} aria-hidden="true" /> Voltar para a vitrine de módulos
        </Link>

        <div className="module-trail__title-row">
          <span
            className="module-trail__icon"
            style={{
              color: encontro.corDestaque,
              borderColor: `${encontro.corDestaque}55`,
              backgroundColor: `${encontro.corDestaque}1A`,
            }}
            aria-hidden="true"
          >
            <Icon size={28} />
          </span>
          <div>
            <span className="badge">
              Módulo {encontroIndex + 1} de {encontros.length}
            </span>
            <h1 className="module-trail__title">{encontro.titulo}</h1>
          </div>
        </div>

        <p className="module-trail__desc">{encontro.descricao}</p>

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
            As lições interativas deste módulo serão publicadas em breve. Você já pode explorar o
            Módulo 1 ou treinar nos simulados.
          </p>
          <Link to="/" className="btn btn--secondary">
            <FiArrowLeft size={18} aria-hidden="true" /> Voltar aos módulos
          </Link>
        </section>
      ) : (
        <section aria-labelledby="licoes-encontro-heading">
          <h2 id="licoes-encontro-heading" className="module-trail__section-title">
            Lições deste módulo
          </h2>

          <div className="lesson-grid">
            {encontro.licoes.map((licao, index) => {
              const status = getStatus(index, licao.id);
              const isLocked = status === 'bloqueada';
              const isDone = status === 'concluida';

              return (
                <article key={licao.id} className={`card lesson-card lesson-card--${status}`}>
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
                        to={`/encontro/${encontro.id}/licao/${licao.id}`}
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
