import { useState } from 'react';
import {
  FiArrowLeft,
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiRefreshCw,
  FiXCircle,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { Encontro, SimuladoQuestao } from '../../data/cursos';
import { saveSimulatorResult } from '../../utils/progress';
import { ProgressBar } from '../ProgressBar/ProgressBar';
import './SimuladoModule.css';

interface SimuladoModuleProps {
  encontro: Encontro;
  questoes: SimuladoQuestao[];
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;
const PASSING_SCORE_PERCENT = 70;

export function SimuladoModule({ encontro, questoes }: SimuladoModuleProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  if (questoes.length === 0) {
    return (
      <section className="card">
        <p>Nenhuma questão disponível para este módulo ainda.</p>
        <Link to={`/encontro/${encontro.id}`} className="btn btn--secondary">
          <FiArrowLeft size={18} aria-hidden="true" /> Voltar para o Módulo
        </Link>
      </section>
    );
  }

  const total = questoes.length;
  const currentQuestion = questoes[currentIndex];
  const isCorrect = confirmed && selectedIndex === currentQuestion.correta;
  const isLastQuestion = currentIndex === total - 1;

  const handleConfirm = () => {
    if (selectedIndex === null || confirmed) return;
    setConfirmed(true);
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: selectedIndex }));
  };

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
      setConfirmed(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const finalAnswers = { ...answers, [currentQuestion.id]: selectedIndex ?? -1 };
    const correctCount = questoes.filter((q) => finalAnswers[q.id] === q.correta).length;
    saveSimulatorResult(`modulo-${encontro.id}`, correctCount, total);
    setIsFinished(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setConfirmed(false);
    setAnswers({});
    setIsFinished(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (isFinished) {
    const correctCount = questoes.filter((q) => answers[q.id] === q.correta).length;
    const wrongCount = total - correctCount;
    const percentage = Math.round((correctCount / total) * 100);
    const passed = percentage >= PASSING_SCORE_PERCENT;

    const chartData = [
      { name: 'Acertos', value: correctCount, color: '#1E8E3E' },
      { name: 'Erros', value: wrongCount, color: '#D93025' },
    ].filter((d) => d.value > 0);

    return (
      <section
        className={`card sim-mod-result ${passed ? 'sim-mod-result--pass' : 'sim-mod-result--fail'}`}
        role="status"
        aria-live="polite"
      >
        <div className="sim-mod-result__header">
          <span className="badge">{encontro.titulo}</span>
          <h1 className="sim-mod-result__title">Resultado do Simulado</h1>
          <p className="sim-mod-result__score">
            <strong>
              {correctCount}/{total} - {percentage}%
            </strong>
          </p>
          <p className="sim-mod-result__message">
            <FiAward size={20} aria-hidden="true" />
            {passed
              ? 'Parabéns, você passou! Excelente domínio dos conceitos do módulo.'
              : 'Continue estudando, revise os pontos fracos e tente novamente!'}
          </p>
        </div>

        <div className="sim-mod-result__chart" aria-label="Gráfico de acertos e erros">
          <ResponsiveContainer width="100%" height={270}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={58}
                outerRadius={96}
                paddingAngle={3}
                animationDuration={350}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="sim-mod-result__actions">
          <button type="button" className="btn btn--primary btn--large" onClick={handleRestart}>
            <FiRefreshCw size={18} aria-hidden="true" /> Refazer Simulado
          </button>
          <Link to={`/encontro/${encontro.id}`} className="btn btn--secondary btn--large">
            <FiArrowLeft size={18} aria-hidden="true" /> Voltar para o Módulo
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="sim-mod" aria-label={`Simulado: ${encontro.titulo}`}>
      <header className="card sim-mod__topbar">
        <div className="sim-mod__meta">
          <Link to={`/encontro/${encontro.id}`} className="page-link">
            <FiArrowLeft size={18} aria-hidden="true" /> {encontro.titulo}
          </Link>
          <span className="badge">
            Questão {currentIndex + 1}/{total}
          </span>
        </div>

        <ProgressBar
          value={currentIndex + (confirmed ? 1 : 0)}
          max={total}
          label={`Progresso (${currentIndex + 1}/${total})`}
          size="md"
        />
      </header>

      <article className="card sim-mod__card">
        <div className="sim-mod__scenario">
          <span className="sim-mod__scenario-label">Cenário</span>
          <p>{currentQuestion.cenario}</p>
        </div>

        <h2 className="sim-mod__question">{currentQuestion.pergunta}</h2>

        <div className="sim-mod__options" role="radiogroup" aria-label={currentQuestion.pergunta}>
          {currentQuestion.alternativas.map((alt, idx) => {
            const isSelected = selectedIndex === idx;
            const isRightOption = confirmed && idx === currentQuestion.correta;
            const isWrongSelected = confirmed && isSelected && idx !== currentQuestion.correta;

            return (
              <button
                key={idx}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`Alternativa ${LETTERS[idx]}: ${alt}`}
                disabled={confirmed}
                onClick={() => setSelectedIndex(idx)}
                className={[
                  'sim-mod__option',
                  isSelected && !confirmed ? 'sim-mod__option--selected' : '',
                  isRightOption ? 'sim-mod__option--correct' : '',
                  isWrongSelected ? 'sim-mod__option--wrong' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <span className="sim-mod__letter">{LETTERS[idx]}</span>
                <span className="sim-mod__option-text">{alt}</span>
                {isRightOption && (
                  <FiCheckCircle className="sim-mod__icon" size={22} aria-hidden="true" />
                )}
                {isWrongSelected && (
                  <FiXCircle className="sim-mod__icon" size={22} aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {confirmed && (
          <div
            className={`sim-mod__feedback ${
              isCorrect ? 'sim-mod__feedback--correct' : 'sim-mod__feedback--wrong'
            }`}
            role="status"
            aria-live="polite"
          >
            <div className="sim-mod__feedback-title">
              {isCorrect ? (
                <>
                  <FiCheckCircle size={20} aria-hidden="true" />
                  <strong>Resposta correta!</strong>
                </>
              ) : (
                <>
                  <FiXCircle size={20} aria-hidden="true" />
                  <strong>
                    Resposta incorreta — alternativa correta: {LETTERS[currentQuestion.correta]}
                  </strong>
                </>
              )}
            </div>
            <p>{currentQuestion.explicacao}</p>
          </div>
        )}

        <div className="sim-mod__actions">
          {!confirmed ? (
            <button
              type="button"
              className="btn btn--primary btn--large sim-mod__action-btn"
              disabled={selectedIndex === null}
              onClick={handleConfirm}
            >
              Confirmar Resposta
            </button>
          ) : (
            <button
              type="button"
              className="btn btn--primary btn--large sim-mod__action-btn"
              onClick={handleNext}
            >
              {isLastQuestion ? 'Ver Resultado' : 'Próxima Questão'}
              <FiArrowRight size={20} aria-hidden="true" />
            </button>
          )}
        </div>
      </article>
    </section>
  );
}
