import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
  FiArrowLeft,
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiRotateCcw,
  FiTarget,
  FiZap,
} from 'react-icons/fi';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ConteudoRenderer } from '../components/ConteudoRenderer/ConteudoRenderer';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { encontros, getEncontroById } from '../data/cursos';
import { setLessonCompleted, setModuleCompleted, useProgress } from '../utils/progress';
import './pages.css';

export function LessonPage() {
  const { encontroId, licaoId } = useParams<{ encontroId: string; licaoId: string }>();
  const navigate = useNavigate();
  const encontro = getEncontroById(encontroId);
  const { completedLessons } = useProgress();
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    setShowCelebration(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [encontroId, licaoId]);

  if (!encontro) {
    return <Navigate to="/" replace />;
  }

  const licaoIndex = encontro.licoes.findIndex((l) => l.id === licaoId);
  if (licaoIndex === -1) {
    return <Navigate to={`/encontro/${encontro.id}`} replace />;
  }

  const licao = encontro.licoes[licaoIndex];
  const prevLicao = licaoIndex > 0 ? encontro.licoes[licaoIndex - 1] : null;
  const nextLicao = licaoIndex < encontro.licoes.length - 1 ? encontro.licoes[licaoIndex + 1] : null;
  const isCompleted = completedLessons.includes(licao.id);

  const encontroIndex = encontros.findIndex((e) => e.id === encontro.id);
  const nextEncontro = encontroIndex < encontros.length - 1 ? encontros[encontroIndex + 1] : null;

  const handleCompleteAndNext = () => {
    setLessonCompleted(licao.id, true);

    if (nextLicao) {
      navigate(`/encontro/${encontro.id}/licao/${nextLicao.id}`);
    } else {
      setModuleCompleted(encontro.id, true);
      setShowCelebration(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (showCelebration) {
    return (
      <section
        className="page celebration-page"
        aria-labelledby="lesson-celebration-title"
        role="status"
        aria-live="polite"
      >
        <motion.div
          className="card celebration-card"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <motion.div
            className="celebration-card__badge"
            initial={{ scale: 0.85, rotate: -6 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            aria-hidden="true"
          >
            <FiAward size={48} />
          </motion.div>

          <span className="xp-pill celebration-card__xp">
            <FiZap size={18} aria-hidden="true" /> + {licao.xpRecompensa} XP
          </span>

          <h1 id="lesson-celebration-title" className="celebration-card__title">
            Módulo Concluído!
          </h1>

          <p className="celebration-card__subtitle">
            Você completou todas as lições de <strong>{encontro.titulo}</strong>.
          </p>

          <div className="celebration-card__actions">
            {encontro.simulado && encontro.simulado.length > 0 && (
              <Link
                to={`/encontro/${encontro.id}/simulado`}
                className="btn btn--primary btn--large celebration-card__cta"
              >
                <FiAward size={20} aria-hidden="true" /> Fazer Simulado de {encontro.simulado.length}{' '}
                Questões
                <FiArrowRight size={20} aria-hidden="true" />
              </Link>
            )}

            {nextEncontro ? (
              <Link
                to={`/encontro/${nextEncontro.id}`}
                className={`btn ${
                  encontro.simulado?.length ? 'btn--secondary' : 'btn--primary'
                } btn--large celebration-card__cta`}
              >
                Continuar para o Próximo Módulo
                <FiArrowRight size={20} aria-hidden="true" />
              </Link>
            ) : (
              <Link
                to="/simulados"
                className="btn btn--secondary btn--large celebration-card__cta"
              >
                Ir para os Simulados Completos
                <FiArrowRight size={20} aria-hidden="true" />
              </Link>
            )}

            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => setShowCelebration(false)}
            >
              <FiRotateCcw size={18} aria-hidden="true" /> Revisar esta lição
            </button>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <article className="page lesson-page">
      <header className="card lesson-page__header">
        <div className="module-page__header-top">
          <Link to={`/encontro/${encontro.id}`} className="page-link">
            <FiArrowLeft size={18} aria-hidden="true" /> {encontro.titulo}
          </Link>
          {isCompleted && (
            <span className="status-pill status-pill--success">
              <FiCheckCircle size={16} aria-hidden="true" /> Concluída
            </span>
          )}
        </div>

        <span className="badge">
          Lição {licaoIndex + 1} de {encontro.licoes.length}
        </span>

        <h1 className="lesson-page__title">{licao.titulo}</h1>

        <div className="module-page__objective">
          <FiTarget size={22} aria-hidden="true" />
          <p>
            <strong>Objetivo:</strong> {licao.objetivo}
          </p>
        </div>

        <ProgressBar
          value={licaoIndex + 1}
          max={encontro.licoes.length}
          label={`Progresso neste módulo (Lição ${licaoIndex + 1} de ${encontro.licoes.length})`}
          size="sm"
        />
      </header>

      <ConteudoRenderer blocos={licao.blocos} />

      <nav className="lesson-nav" aria-label="Navegação da lição">
        {prevLicao ? (
          <Link
            to={`/encontro/${encontro.id}/licao/${prevLicao.id}`}
            className="btn btn--secondary lesson-nav__btn"
          >
            <FiArrowLeft size={20} aria-hidden="true" /> Anterior
          </Link>
        ) : (
          <Link to={`/encontro/${encontro.id}`} className="btn btn--secondary lesson-nav__btn">
            <FiArrowLeft size={20} aria-hidden="true" /> Voltar ao módulo
          </Link>
        )}

        <button
          type="button"
          className="btn btn--primary lesson-nav__btn lesson-nav__btn--next"
          onClick={handleCompleteAndNext}
        >
          <span>
            {nextLicao
              ? `Próxima Lição (+${licao.xpRecompensa} XP)`
              : `Concluir Módulo (+${licao.xpRecompensa} XP)`}
          </span>
          <FiArrowRight size={20} aria-hidden="true" />
        </button>
      </nav>
    </article>
  );
}
