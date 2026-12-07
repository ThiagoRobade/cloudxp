import { useRef, useState, type KeyboardEvent } from 'react';
import { FiCheckCircle, FiHelpCircle, FiXCircle } from 'react-icons/fi';
import './MultipleChoiceQuestion.css';

export type QuestionState = 'idle' | 'selected' | 'correct' | 'wrong';

export interface QuestionOption {
  id: string;
  text: string;
}

export interface QuestionData {
  id: string;
  prompt: string;
  options: QuestionOption[];
  correctOptionId: string;
  explanation: string;
}

interface MultipleChoiceQuestionProps {
  question: QuestionData;
  /** Modo controlado opcional (usado pelo SimulatorRunner) */
  selectedOptionId?: string | null;
  onSelectOption?: (optionId: string) => void;
  /** Quando true, exibe correção (correct/wrong) e explicação imediatamente */
  showFeedback?: boolean;
  /** Oculta o botão interno de confirmar quando controlado externamente */
  hideConfirmButton?: boolean;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function MultipleChoiceQuestion({
  question,
  selectedOptionId: controlledSelectedId,
  onSelectOption,
  showFeedback: controlledShowFeedback,
  hideConfirmButton = false,
}: MultipleChoiceQuestionProps) {
  const [internalSelectedId, setInternalSelectedId] = useState<string | null>(null);
  const [internalSubmitted, setInternalSubmitted] = useState(false);

  const isControlled = controlledSelectedId !== undefined;
  const activeSelectedId = isControlled ? controlledSelectedId : internalSelectedId;
  const isEvaluated =
    controlledShowFeedback !== undefined ? controlledShowFeedback : internalSubmitted;

  const getOptionState = (optionId: string): QuestionState => {
    if (!isEvaluated) {
      return activeSelectedId === optionId ? 'selected' : 'idle';
    }
    if (optionId === question.correctOptionId) {
      return 'correct';
    }
    if (activeSelectedId === optionId && optionId !== question.correctOptionId) {
      return 'wrong';
    }
    return 'idle';
  };

  const overallState: QuestionState = !isEvaluated
    ? activeSelectedId
      ? 'selected'
      : 'idle'
    : activeSelectedId === question.correctOptionId
      ? 'correct'
      : 'wrong';

  const handleOptionClick = (optionId: string) => {
    if (isEvaluated) return;
    if (onSelectOption) {
      onSelectOption(optionId);
    }
    if (!isControlled) {
      setInternalSelectedId(optionId);
    }
  };

  const handleConfirm = () => {
    if (!activeSelectedId) return;
    setInternalSubmitted(true);
  };

  const handleReset = () => {
    setInternalSelectedId(null);
    setInternalSubmitted(false);
  };

  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleOptionKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    const visibleCount = Math.min(question.options.length, 4);
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const next = (index + 1) % visibleCount;
      optionRefs.current[next]?.focus();
      if (!isEvaluated) handleOptionClick(question.options[next].id);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = (index - 1 + visibleCount) % visibleCount;
      optionRefs.current[prev]?.focus();
      if (!isEvaluated) handleOptionClick(question.options[prev].id);
    }
  };

  return (
    <div className="mcq" data-state={overallState}>
      <h3 className="mcq__prompt">{question.prompt}</h3>

      <div className="mcq__options" role="radiogroup" aria-label={question.prompt}>
        {question.options.slice(0, 4).map((option, index) => {
          const state = getOptionState(option.id);
          const letter = LETTERS[index];

          return (
            <button
              key={option.id}
              ref={(el) => {
                optionRefs.current[index] = el;
              }}
              type="button"
              role="radio"
              aria-checked={activeSelectedId === option.id}
              aria-label={`Alternativa ${letter}: ${option.text}`}
              disabled={isEvaluated}
              onClick={() => handleOptionClick(option.id)}
              onKeyDown={(e) => handleOptionKeyDown(index, e)}
              className={`mcq__option mcq__option--${state}`}
            >
              <span className="mcq__letter">{letter}</span>
              <span className="mcq__option-text">{option.text}</span>
              {state === 'correct' && (
                <FiCheckCircle className="mcq__status-icon" size={22} aria-hidden="true" />
              )}
              {state === 'wrong' && (
                <FiXCircle className="mcq__status-icon" size={22} aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {!hideConfirmButton && !isEvaluated && (
        <div className="mcq__actions">
          <button
            type="button"
            className="mcq__confirm-btn"
            disabled={!activeSelectedId}
            onClick={handleConfirm}
          >
            Confirmar resposta
          </button>
        </div>
      )}

      {!hideConfirmButton && isEvaluated && !isControlled && (
        <div className="mcq__actions">
          <button type="button" className="mcq__retry-btn" onClick={handleReset}>
            Tentar novamente
          </button>
        </div>
      )}

      {isEvaluated && (
        <div
          className={`mcq__explanation mcq__explanation--${overallState}`}
          role="status"
          aria-live="polite"
        >
          <div className="mcq__explanation-header">
            <FiHelpCircle size={20} aria-hidden="true" />
            <strong>
              {overallState === 'correct'
                ? 'Resposta correta!'
                : 'Resposta incorreta — veja a explicação:'}
            </strong>
          </div>
          <p>{question.explanation}</p>
        </div>
      )}
    </div>
  );
}
