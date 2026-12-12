import { useState, type KeyboardEvent } from 'react';
import { FiRotateCw } from 'react-icons/fi';
import './FlashcardFlip.css';

interface FlashcardFlipProps {
  frontTitle: string;
  frontSubtitle?: string;
  backTitle: string;
  backContent: string;
  tag?: string;
}

export function FlashcardFlip({
  frontTitle,
  frontSubtitle,
  backTitle,
  backContent,
  tag = 'Conceito AWS',
}: FlashcardFlipProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleFlip = () => setIsFlipped((prev) => !prev);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleFlip();
    }
  };

  return (
    <div
      className="flashcard"
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${frontTitle}. Clique ou pressione Enter para virar o cartão`}
      onClick={toggleFlip}
      onKeyDown={handleKeyDown}
    >
      <div className={`flashcard__inner ${isFlipped ? 'flashcard__inner--flipped' : ''}`}>
        <div className="flashcard__face flashcard__face--front">
          <span className="badge">{tag}</span>
          <h3 className="flashcard__title">{frontTitle}</h3>
          {frontSubtitle && frontSubtitle.trim().toLowerCase() !== 'clique para virar' && (
            <p className="flashcard__subtitle">{frontSubtitle}</p>
          )}
          <span className="flashcard__hint">
            <FiRotateCw size={15} aria-hidden="true" />
            Clique para ver a resposta
          </span>
        </div>

        <div className="flashcard__face flashcard__face--back">
          <span className="flashcard__back-label">{backTitle}</span>
          <p className="flashcard__content">{backContent}</p>
          <span className="flashcard__hint">
            <FiRotateCw size={16} aria-hidden="true" />
            Clique para voltar
          </span>
        </div>
      </div>
    </div>
  );
}
