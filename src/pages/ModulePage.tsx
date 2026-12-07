import { useEffect, useState } from 'react';
import {
  FiArrowLeft,
  FiArrowRight,
  FiBookOpen,
  FiCheckCircle,
  FiList,
  FiTarget,
  FiZap,
} from 'react-icons/fi';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FlashcardFlip } from '../components/FlashcardFlip/FlashcardFlip';
import { MatchPairs } from '../components/MatchPairs/MatchPairs';
import {
  MultipleChoiceQuestion,
  type QuestionData,
} from '../components/MultipleChoiceQuestion/MultipleChoiceQuestion';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { MODULE_EXERCISES } from '../data/moduleExercises';
import { MODULES, type ModuleItem } from '../data/modules';
import { setModuleCompleted, useProgress } from '../utils/progress';
import './pages.css';

const OPTION_IDS = ['a', 'b', 'c', 'd'];

function checkpointToQuestion(module: ModuleItem): QuestionData {
  const { checkpoint } = module;
  return {
    id: `${module.id}-checkpoint`,
    prompt: checkpoint.pergunta,
    options: checkpoint.opcoes.map((text, index) => ({ id: OPTION_IDS[index], text })),
    correctOptionId: OPTION_IDS[checkpoint.respostaCorreta],
    explanation: checkpoint.explicacao,
  };
}

export function ModulePage() {
  const { id } = useParams<{ id: string }>();
  const index = MODULES.findIndex((m) => m.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  if (index === -1) {
    return <Navigate to="/modulos" replace />;
  }

  // `key` reinicia todo o estado interno ao trocar de módulo
  return <ModuleContent key={MODULES[index].id} index={index} />;
}

function ModuleContent({ index }: { index: number }) {
  const module = MODULES[index];
  const prevModule = index > 0 ? MODULES[index - 1] : null;
  const nextModule = index < MODULES.length - 1 ? MODULES[index + 1] : null;
  const exercises = MODULE_EXERCISES[module.id];
  const question = checkpointToQuestion(module);

  const { completedModules } = useProgress();
  const isCompleted = completedModules.includes(module.id);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const isCorrect = submitted && selectedId === question.correctOptionId;

  const handleConfirm = () => {
    if (!selectedId) return;
    setSubmitted(true);
    if (selectedId === question.correctOptionId) {
      setModuleCompleted(module.id, true);
    }
  };

  const handleRetry = () => {
    setSelectedId(null);
    setSubmitted(false);
  };

  return (
    <article className="page module-page">
      {/* Cabeçalho */}
      <header className="card module-page__header">
        <div className="module-page__header-top">
          <Link to="/modulos" className="page-link">
            <FiList size={18} aria-hidden="true" /> Todos os módulos
          </Link>
          {isCompleted && (
            <span className="status-pill status-pill--success">
              <FiCheckCircle size={16} aria-hidden="true" /> Concluído
            </span>
          )}
        </div>
        <span className="badge">
          Módulo {index + 1} de {MODULES.length}
        </span>
        <h1 className="module-page__title">{module.titulo}</h1>
        <div className="module-page__objective">
          <FiTarget size={22} aria-hidden="true" />
          <p>
            <strong>Objetivo:</strong> {module.objetivo}
          </p>
        </div>
        <ProgressBar
          value={completedModules.length}
          max={MODULES.length}
          label={`Trilha concluída (${completedModules.length}/${MODULES.length})`}
          size="sm"
        />
      </header>

      {/* 1. Teoria */}
      <section className="card module-section" aria-labelledby="sec-teoria">
        <h2 id="sec-teoria" className="module-section__title">
          <span className="module-section__step">1</span>
          <FiBookOpen size={22} aria-hidden="true" /> Teoria
        </h2>
        <div className="module-theory">
          {module.teoria.map((paragraph, i) => (
            <p key={i} className="module-theory__paragraph">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* 2. Exercícios visuais */}
      {exercises && (
        <section className="module-section module-section--plain" aria-labelledby="sec-pratica">
          <h2 id="sec-pratica" className="module-section__title">
            <span className="module-section__step">2</span>
            <FiZap size={22} aria-hidden="true" /> Pratique
          </h2>

          <div className="flashcard-grid">
            {exercises.flashcards.map((card) => (
              <FlashcardFlip
                key={card.frente}
                tag="Flashcard"
                frontTitle={card.frente}
                frontSubtitle={card.subtitulo}
                backTitle="Resposta"
                backContent={card.verso}
              />
            ))}
          </div>

          <MatchPairs title="Associe cada conceito à sua definição" pairs={exercises.pares} />
        </section>
      )}

      {/* 3. Resumo */}
      <section className="card module-section module-summary" aria-labelledby="sec-resumo">
        <h2 id="sec-resumo" className="module-section__title">
          <span className="module-section__step">3</span>
          <FiList size={22} aria-hidden="true" /> Resumo
        </h2>
        <ul className="module-summary__list">
          {module.resumo.map((item, i) => (
            <li key={i}>
              <FiCheckCircle size={20} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Checkpoint */}
      <section className="card module-section" aria-labelledby="sec-checkpoint">
        <h2 id="sec-checkpoint" className="module-section__title">
          <span className="module-section__step">4</span>
          <FiTarget size={22} aria-hidden="true" /> Checkpoint
        </h2>
        <p className="module-section__hint">
          Acerte a questão para marcar o módulo como concluído.
        </p>

        <MultipleChoiceQuestion
          question={question}
          selectedOptionId={selectedId}
          onSelectOption={setSelectedId}
          showFeedback={submitted}
          hideConfirmButton
        />

        <div className="module-checkpoint__actions">
          {!submitted && (
            <button
              type="button"
              className="btn btn--primary"
              disabled={!selectedId}
              onClick={handleConfirm}
            >
              Confirmar resposta
            </button>
          )}
          {submitted && !isCorrect && (
            <button type="button" className="btn btn--secondary" onClick={handleRetry}>
              Tentar novamente
            </button>
          )}
          {submitted && isCorrect && (
            <div className="module-checkpoint__reward" role="status">
              <p className="module-checkpoint__success">
                <FiCheckCircle size={20} aria-hidden="true" /> Módulo Concluído!
              </p>
              <span className="xp-pill">
                <FiZap size={16} aria-hidden="true" /> + 150 XP
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Navegação */}
      <nav className="module-nav" aria-label="Navegação entre módulos">
        {prevModule ? (
          <Link to={`/modulo/${prevModule.id}`} className="btn btn--secondary module-nav__btn">
            <FiArrowLeft size={20} aria-hidden="true" />
            <span>
              <small>Anterior</small>
              {prevModule.titulo}
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextModule ? (
          <Link
            to={`/modulo/${nextModule.id}`}
            className="btn btn--primary module-nav__btn module-nav__btn--next"
          >
            <span>
              <small>Próximo</small>
              {nextModule.titulo}
            </span>
            <FiArrowRight size={20} aria-hidden="true" />
          </Link>
        ) : (
          <Link to="/simulados" className="btn btn--primary module-nav__btn module-nav__btn--next">
            <span>
              <small>Trilha finalizada</small>
              Ir para os simulados
            </span>
            <FiArrowRight size={20} aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}
