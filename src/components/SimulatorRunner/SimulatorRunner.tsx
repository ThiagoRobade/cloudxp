import { useEffect, useRef, useState } from 'react';
import {
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiFlag,
  FiRefreshCw,
} from 'react-icons/fi';
import {
  MultipleChoiceQuestion,
  type QuestionData,
} from '../MultipleChoiceQuestion/MultipleChoiceQuestion';
import { ProgressBar } from '../ProgressBar/ProgressBar';
import './SimulatorRunner.css';

export interface SimulatorFinishPayload {
  answers: Record<string, string>;
  flaggedIds: string[];
  secondsUsed: number;
  timedOut: boolean;
}

interface SimulatorRunnerProps {
  title?: string;
  questions: QuestionData[];
  durationMinutes?: number;
  /** Quando informado, é chamado uma única vez ao finalizar (botão ou tempo esgotado). */
  onFinish?: (payload: SimulatorFinishPayload) => void;
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function SimulatorRunner({
  title = 'Simulado AWS Cloud Practitioner',
  questions,
  durationMinutes = 10,
  onFinish,
}: SimulatorRunnerProps) {
  const initialSeconds = durationMinutes * 60;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (isFinished) return;

    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isFinished]);

  // Notifica o componente pai uma única vez por tentativa
  const hasReportedRef = useRef(false);
  const latestRef = useRef({ answers, flaggedIds, secondsLeft, onFinish });
  latestRef.current = { answers, flaggedIds, secondsLeft, onFinish };

  useEffect(() => {
    if (!isFinished) {
      hasReportedRef.current = false;
      return;
    }
    if (hasReportedRef.current) return;
    hasReportedRef.current = true;
    const latest = latestRef.current;
    latest.onFinish?.({
      answers: latest.answers,
      flaggedIds: latest.flaggedIds,
      secondsUsed: initialSeconds - latest.secondsLeft,
      timedOut: latest.secondsLeft <= 0,
    });
  }, [isFinished, initialSeconds]);

  if (questions.length === 0) {
    return (
      <section className="card">
        <p>Nenhuma questão disponível neste simulado.</p>
      </section>
    );
  }

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const isFlagged = flaggedIds.includes(currentQuestion.id);
  const isLowTime = !isFinished && secondsLeft <= 60;

  const correctCount = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctOptionId ? acc + 1 : acc),
    0
  );

  const handleSelectOption = (optionId: string) => {
    if (isFinished) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
  };

  const handleToggleFlag = () => {
    setFlaggedIds((prev) =>
      prev.includes(currentQuestion.id)
        ? prev.filter((id) => id !== currentQuestion.id)
        : [...prev, currentQuestion.id]
    );
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers({});
    setFlaggedIds([]);
    setSecondsLeft(initialSeconds);
    setIsFinished(false);
  };

  return (
    <section className="simulator" aria-label={title}>
      <header className="simulator__topbar card">
        <div className="simulator__title-group">
          <h2 className="simulator__title">{title}</h2>
          <span className="simulator__counter">
            Questão {currentIndex + 1} de {questions.length}
          </span>
        </div>

        <div
          className={`simulator__timer ${isLowTime ? 'simulator__timer--low' : ''}`}
          aria-live="off"
          aria-label={`Tempo restante: ${formatTime(secondsLeft)}`}
        >
          <FiClock size={20} aria-hidden="true" />
          <span>{formatTime(secondsLeft)}</span>
        </div>
      </header>

      <div className="simulator__progress">
        <ProgressBar
          value={answeredCount}
          max={questions.length}
          label={`Respondidas (${answeredCount}/${questions.length})`}
          size="md"
        />
      </div>

      {isFinished && (
        <div className="simulator__result card" role="status">
          <div className="simulator__result-info">
            <FiCheckCircle size={24} aria-hidden="true" />
            <div>
              <strong>
                Simulado finalizado! Você acertou {correctCount} de {questions.length} questões (
                {Math.round((correctCount / questions.length) * 100)}%).
              </strong>
              <p>Navegue pelas questões abaixo para revisar as explicações.</p>
            </div>
          </div>

          <button type="button" className="simulator__restart-btn" onClick={handleRestart}>
            <FiRefreshCw size={18} aria-hidden="true" />
            Refazer simulado
          </button>
        </div>
      )}

      <div className="simulator__workspace">
        <div className="simulator__question-card card">
          <div className="simulator__question-meta">
            <span className="badge">Questão {currentIndex + 1}</span>
            {!isFinished && (
              <button
                type="button"
                onClick={handleToggleFlag}
                aria-pressed={isFlagged}
                className={`simulator__flag-btn ${isFlagged ? 'simulator__flag-btn--active' : ''}`}
              >
                <FiFlag size={17} aria-hidden="true" />
                {isFlagged ? 'Marcada para revisão' : 'Marcar para revisão'}
              </button>
            )}
          </div>

          <MultipleChoiceQuestion
            question={currentQuestion}
            selectedOptionId={answers[currentQuestion.id] ?? null}
            onSelectOption={handleSelectOption}
            showFeedback={isFinished}
            hideConfirmButton
          />

          <nav className="simulator__nav" aria-label="Navegação entre questões">
            <button
              type="button"
              className="simulator__nav-btn"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => prev - 1)}
            >
              <FiChevronLeft size={20} aria-hidden="true" />
              Anterior
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                className="simulator__nav-btn simulator__nav-btn--primary"
                onClick={() => setCurrentIndex((prev) => prev + 1)}
              >
                Próxima
                <FiChevronRight size={20} aria-hidden="true" />
              </button>
            ) : (
              !isFinished && (
                <button
                  type="button"
                  className="simulator__nav-btn simulator__nav-btn--finish"
                  onClick={() => setIsFinished(true)}
                >
                  Finalizar simulado
                </button>
              )
            )}
          </nav>
        </div>

        <aside className="simulator__sidebar card" aria-label="Mapa de questões">
          <h3 className="simulator__sidebar-title">Questões</h3>
          <div className="simulator__grid">
            {questions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(answers[q.id]);
              const isItemFlagged = flaggedIds.includes(q.id);
              const isCorrect = isFinished && answers[q.id] === q.correctOptionId;
              const isWrong = isFinished && isAnswered && answers[q.id] !== q.correctOptionId;

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Ir para questão ${idx + 1}${isItemFlagged ? ' (marcada para revisão)' : ''}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={[
                    'simulator__grid-btn',
                    isCurrent ? 'simulator__grid-btn--current' : '',
                    !isFinished && isAnswered ? 'simulator__grid-btn--answered' : '',
                    isItemFlagged ? 'simulator__grid-btn--flagged' : '',
                    isCorrect ? 'simulator__grid-btn--correct' : '',
                    isWrong ? 'simulator__grid-btn--wrong' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <ul className="simulator__legend">
            <li>
              <span className="simulator__dot simulator__dot--answered" /> Respondida
            </li>
            <li>
              <span className="simulator__dot simulator__dot--flagged" /> Revisão
            </li>
          </ul>

          {!isFinished && (
            <button
              type="button"
              className="simulator__finish-side-btn"
              onClick={() => setIsFinished(true)}
            >
              Finalizar agora
            </button>
          )}
        </aside>
      </div>
    </section>
  );
}
