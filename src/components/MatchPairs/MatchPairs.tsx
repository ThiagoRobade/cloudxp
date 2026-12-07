import { useMemo, useState, type KeyboardEvent } from 'react';
import { FiCheck, FiRefreshCw } from 'react-icons/fi';
import './MatchPairs.css';

export interface MatchPairItem {
  id: string;
  left: string;
  right: string;
}

interface MatchPairsProps {
  title?: string;
  pairs: MatchPairItem[];
  onComplete?: () => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MatchPairs({
  title = 'Associe os serviços AWS às suas funções',
  pairs,
  onComplete,
}: MatchPairsProps) {
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [errorPair, setErrorPair] = useState<{ leftId: string; rightId: string } | null>(null);
  const [feedback, setFeedback] = useState<string>('Selecione um item na Coluna A.');

  const rightColumn = useMemo(
    () => shuffleArray(pairs.map((p) => ({ id: p.id, label: p.right }))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pairs, shuffleSeed]
  );

  const isCompleted = pairs.length > 0 && matchedIds.length === pairs.length;

  const handleSelectLeft = (id: string) => {
    if (matchedIds.includes(id)) return;
    setErrorPair(null);
    setSelectedLeftId(id);
    setFeedback('Agora selecione o correspondente na Coluna B.');
  };

  const handleSelectRight = (rightId: string) => {
    if (matchedIds.includes(rightId) || !selectedLeftId) return;

    if (selectedLeftId === rightId) {
      const nextMatched = [...matchedIds, rightId];
      setMatchedIds(nextMatched);
      setSelectedLeftId(null);
      setErrorPair(null);

      if (nextMatched.length === pairs.length) {
        setFeedback('Parabéns! Todas as associações foram concluídas.');
        onComplete?.();
      } else {
        setFeedback('Combinação correta! Continue para o próximo par.');
      }
    } else {
      setErrorPair({ leftId: selectedLeftId, rightId });
      setFeedback('Combinação incorreta. Tente outro par.');
      window.setTimeout(() => {
        setErrorPair(null);
      }, 600);
    }
  };

  const handleReset = () => {
    setMatchedIds([]);
    setSelectedLeftId(null);
    setErrorPair(null);
    setShuffleSeed((prev) => prev + 1);
    setFeedback('Exercício reiniciado. Selecione um item na Coluna A.');
  };

  const handleGridKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && selectedLeftId) {
      setSelectedLeftId(null);
      setErrorPair(null);
      setFeedback('Seleção cancelada. Escolha um item na Coluna A.');
    }
  };

  return (
    <section
      className="match-pairs card"
      aria-label={title}
      onKeyDown={handleGridKeyDown}
    >
      <div className="match-pairs__header">
        <div>
          <h3>{title}</h3>
          <p className="match-pairs__feedback" aria-live="polite">
            {feedback}
          </p>
        </div>

        <button type="button" className="match-pairs__reset-btn" onClick={handleReset}>
          <FiRefreshCw size={18} aria-hidden="true" />
          Reiniciar
        </button>
      </div>

      <div className="match-pairs__grid">
        <div className="match-pairs__column" role="group" aria-label="Coluna A">
          <span className="match-pairs__col-title">Coluna A — Serviço</span>
          {pairs.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedLeftId === item.id;
            const isError = errorPair?.leftId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched}
                aria-pressed={isSelected}
                aria-label={`Coluna A: ${item.left}${isMatched ? ' (combinado)' : isSelected ? ' (selecionado)' : ''}`}
                onClick={() => handleSelectLeft(item.id)}
                className={[
                  'match-pairs__item',
                  isSelected ? 'match-pairs__item--selected' : '',
                  isMatched ? 'match-pairs__item--matched' : '',
                  isError ? 'match-pairs__item--error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <span>{item.left}</span>
                {isMatched && <FiCheck size={18} aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <div className="match-pairs__column" role="group" aria-label="Coluna B">
          <span className="match-pairs__col-title">Coluna B — Descrição</span>
          {rightColumn.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isError = errorPair?.rightId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                disabled={isMatched || !selectedLeftId}
                aria-label={`Coluna B: ${item.label}${isMatched ? ' (combinado)' : ''}`}
                onClick={() => handleSelectRight(item.id)}
                className={[
                  'match-pairs__item',
                  isMatched ? 'match-pairs__item--matched' : '',
                  isError ? 'match-pairs__item--error' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <span>{item.label}</span>
                {isMatched && <FiCheck size={18} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      {isCompleted && (
        <div className="match-pairs__complete" role="status">
          <FiCheck size={20} aria-hidden="true" />
          <span>Excelente! Você completou {pairs.length} de {pairs.length} pares.</span>
        </div>
      )}
    </section>
  );
}
