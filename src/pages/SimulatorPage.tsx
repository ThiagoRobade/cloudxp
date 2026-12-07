import { useMemo, useState } from 'react';
import {
  FiAlertCircle,
  FiArrowLeft,
  FiAward,
  FiCheckCircle,
  FiClock,
  FiFlag,
  FiMinusCircle,
  FiPlay,
  FiRefreshCw,
  FiXCircle,
  FiZap,
} from 'react-icons/fi';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import {
  SimulatorRunner,
  type SimulatorFinishPayload,
} from '../components/SimulatorRunner/SimulatorRunner';
import { DOMAINS, getQuestionDomain, type DomainId } from '../data/domains';
import {
  SIMULATORS,
  toSimulatorQuestions,
  type SimulatorQuestion,
  type SimulatorSet,
} from '../data/simulators';
import { PASSING_PERCENTAGE, saveSimulatorResult, useProgress } from '../utils/progress';
import './pages.css';

const OPTION_IDS = ['a', 'b', 'c', 'd'] as const;
const LETTERS = ['A', 'B', 'C', 'D'] as const;

type Phase = 'intro' | 'running' | 'result';

interface FinishedAttempt extends SimulatorFinishPayload {
  correct: number;
  total: number;
  isNewBest: boolean;
}

function formatDuration(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins} min ${String(secs).padStart(2, '0')} s`;
}

export function SimulatorPage() {
  const { id } = useParams<{ id: string }>();
  const simulator = SIMULATORS.find((s) => s.id === id);

  if (!simulator) {
    return <Navigate to="/simulados" replace />;
  }
  return <SimulatorFlow key={simulator.id} simulator={simulator} />;
}

function SimulatorFlow({ simulator }: { simulator: SimulatorSet }) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [attemptKey, setAttemptKey] = useState(0);
  const [attempt, setAttempt] = useState<FinishedAttempt | null>(null);
  const questions = useMemo(() => toSimulatorQuestions(simulator.questoes), [simulator]);
  const progress = useProgress().simulators[simulator.id];

  const handleFinish = (payload: SimulatorFinishPayload) => {
    const correct = simulator.questoes.filter(
      (q) => payload.answers[q.id] === OPTION_IDS[q.respostaCorreta]
    ).length;
    const total = simulator.questoes.length;
    const { isNewBest } = saveSimulatorResult(simulator.id, correct, total);
    setAttempt({ ...payload, correct, total, isNewBest });
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setAttempt(null);
    setAttemptKey((k) => k + 1);
    setPhase('running');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (phase === 'intro') {
    return (
      <div className="page">
        <Link to="/simulados" className="page-link">
          <FiArrowLeft size={18} aria-hidden="true" /> Voltar aos simulados
        </Link>
        <section className="card sim-intro">
          <span className="badge">Antes de começar</span>
          <h1>{simulator.titulo}</h1>
          <p>{simulator.descricao}</p>
          <ul className="sim-intro__tips">
            <li>
              <FiClock size={20} aria-hidden="true" /> Você terá{' '}
              <strong>{simulator.tempoLimiteMinutos} minutos</strong> para{' '}
              <strong>{simulator.questoes.length} questões</strong>.
            </li>
            <li>
              <FiFlag size={20} aria-hidden="true" /> Em dúvida? Marque para revisão e volte depois
              pelo mapa de questões.
            </li>
            <li>
              <FiAward size={20} aria-hidden="true" /> Aprovação com{' '}
              <strong>{PASSING_PERCENTAGE}%</strong> ou mais.
              {progress?.best && <> Sua melhor nota: <strong>{progress.best.percentage}%</strong>.</>}
            </li>
          </ul>
          <button type="button" className="btn btn--primary btn--large" onClick={() => setPhase('running')}>
            <FiPlay size={20} aria-hidden="true" /> Começar agora
          </button>
        </section>
      </div>
    );
  }

  if (phase === 'running' || !attempt) {
    return (
      <SimulatorRunner
        key={attemptKey}
        title={simulator.titulo}
        questions={questions}
        durationMinutes={simulator.tempoLimiteMinutos}
        onFinish={handleFinish}
      />
    );
  }

  return <SimulatorResult simulator={simulator} attempt={attempt} onRestart={handleRestart} />;
}

/* ------------------------------------------------------------------ */
/* Tela de resultado                                                   */
/* ------------------------------------------------------------------ */

interface DomainStat {
  id: DomainId;
  name: string;
  color: string;
  correct: number;
  total: number;
  percentage: number;
}

type ReviewFilter = 'todas' | 'erradas' | 'corretas' | 'marcadas';

function SimulatorResult({
  simulator,
  attempt,
  onRestart,
}: {
  simulator: SimulatorSet;
  attempt: FinishedAttempt;
  onRestart: () => void;
}) {
  const [filter, setFilter] = useState<ReviewFilter>('todas');
  const { correct, total, answers, flaggedIds } = attempt;
  const rawPercentage = total > 0 ? (correct / total) * 100 : 0;
  const percentage = Math.round(rawPercentage);
  const passed = rawPercentage >= PASSING_PERCENTAGE;
  const unanswered = simulator.questoes.filter((q) => !answers[q.id]).length;

  const domainStats = useMemo<DomainStat[]>(() => {
    return DOMAINS.map((domain) => {
      const domainQuestions = simulator.questoes.filter(
        (q) => getQuestionDomain(q.id) === domain.id
      );
      const domainCorrect = domainQuestions.filter(
        (q) => answers[q.id] === OPTION_IDS[q.respostaCorreta]
      ).length;
      return {
        id: domain.id,
        name: domain.nome,
        color: domain.cor,
        correct: domainCorrect,
        total: domainQuestions.length,
        percentage: domainQuestions.length
          ? Math.round((domainCorrect / domainQuestions.length) * 100)
          : 0,
      };
    }).filter((d) => d.total > 0);
  }, [simulator, answers]);

  const chartData = domainStats.filter((d) => d.correct > 0);

  const reviewItems = simulator.questoes
    .map((question, index) => ({ question, index }))
    .filter(({ question }) => {
      const isRight = answers[question.id] === OPTION_IDS[question.respostaCorreta];
      if (filter === 'erradas') return !isRight;
      if (filter === 'corretas') return isRight;
      if (filter === 'marcadas') return flaggedIds.includes(question.id);
      return true;
    });

  const filters: { id: ReviewFilter; label: string; count: number }[] = [
    { id: 'todas', label: 'Todas', count: total },
    { id: 'erradas', label: 'Erradas / em branco', count: total - correct },
    { id: 'corretas', label: 'Corretas', count: correct },
    { id: 'marcadas', label: 'Marcadas', count: flaggedIds.length },
  ];

  return (
    <div className="page sim-result">
      {/* Placar */}
      <section
        className={`card sim-result__score ${passed ? 'sim-result__score--pass' : 'sim-result__score--fail'}`}
        role="status"
        aria-live="polite"
      >
        <div className="sim-result__score-main">
          {passed ? (
            <FiCheckCircle size={48} aria-hidden="true" />
          ) : (
            <FiAlertCircle size={48} aria-hidden="true" />
          )}
          <div>
            <div className="sim-result__badges">
              <span className="badge">{simulator.titulo}</span>
              <span className="xp-pill">
                <FiZap size={16} aria-hidden="true" /> + {passed ? 250 : 100} XP
              </span>
            </div>
            <h1 className="sim-result__status">{passed ? 'Aprovado!' : 'Simulado concluído!'}</h1>
            <p className="sim-result__grade">
              <strong>
                {correct}/{total}
              </strong>{' '}
              acertos — <strong>{percentage}%</strong> (mínimo {PASSING_PERCENTAGE}%)
            </p>
          </div>
        </div>

        <ul className="sim-result__facts">
          <li>
            <FiClock size={18} aria-hidden="true" /> Tempo usado: {formatDuration(attempt.secondsUsed)}
            {attempt.timedOut && ' (tempo esgotado)'}
          </li>
          <li>
            <FiMinusCircle size={18} aria-hidden="true" /> Em branco: {unanswered}
          </li>
          <li>
            <FiFlag size={18} aria-hidden="true" /> Marcadas para revisão: {flaggedIds.length}
          </li>
          {attempt.isNewBest && (
            <li className="sim-result__new-best">
              <FiAward size={18} aria-hidden="true" /> Nova melhor nota salva!
            </li>
          )}
        </ul>

        <div className="sim-result__actions">
          <button type="button" className="btn btn--primary" onClick={onRestart}>
            <FiRefreshCw size={18} aria-hidden="true" /> Refazer simulado
          </button>
          <Link to="/simulados" className="btn btn--secondary">
            <FiArrowLeft size={18} aria-hidden="true" /> Voltar aos simulados
          </Link>
        </div>
      </section>

      {/* Desempenho por domínio */}
      <section className="card" aria-labelledby="domain-title">
        <h2 id="domain-title">Desempenho por domínio</h2>
        <p className="module-section__hint">
          O gráfico mostra como seus acertos se distribuem entre os domínios. A tabela mostra o
          aproveitamento em cada um.
        </p>

        <div className="sim-result__domains">
          <div className="sim-result__chart">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="correct"
                    nameKey="name"
                    innerRadius={60}
                    outerRadius={110}
                    paddingAngle={2}
                    animationDuration={400}
                  >
                    {chartData.map((entry) => (
                      <Cell key={entry.id} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<DomainTooltip />} />
                  <Legend verticalAlign="bottom" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="sim-result__empty">Nenhum acerto para exibir no gráfico ainda.</p>
            )}
          </div>

          <ul className="domain-table">
            {domainStats.map((d) => (
              <li key={d.id} className="domain-table__row">
                <span className="domain-table__dot" style={{ background: d.color }} aria-hidden="true" />
                <span className="domain-table__name">{d.name}</span>
                <span className="domain-table__value">
                  {d.correct}/{d.total} · <strong>{d.percentage}%</strong>
                </span>
                <span className="domain-table__bar" aria-hidden="true">
                  <span style={{ width: `${d.percentage}%`, background: d.color }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gabarito comentado */}
      <section className="card" aria-labelledby="review-title">
        <h2 id="review-title">Gabarito comentado</h2>

        <div className="review-filters" role="group" aria-label="Filtrar questões">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              className={`review-filters__btn ${filter === f.id ? 'review-filters__btn--active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label} ({f.count})
            </button>
          ))}
        </div>

        {reviewItems.length === 0 ? (
          <p className="sim-result__empty">Nenhuma questão neste filtro.</p>
        ) : (
          <ol className="review-list">
            {reviewItems.map(({ question, index }) => (
              <ReviewItem
                key={question.id}
                question={question}
                number={index + 1}
                userAnswer={answers[question.id]}
                flagged={flaggedIds.includes(question.id)}
              />
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

function DomainTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: unknown }>;
}) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload as DomainStat | undefined;
  if (!data) return null;
  return (
    <div className="chart-tooltip">
      <strong>{data.name}</strong>
      <span>
        {data.correct} de {data.total} acertos ({data.percentage}%)
      </span>
    </div>
  );
}

function ReviewItem({
  question,
  number,
  userAnswer,
  flagged,
}: {
  question: SimulatorQuestion;
  number: number;
  userAnswer?: string;
  flagged: boolean;
}) {
  const correctId = OPTION_IDS[question.respostaCorreta];
  const isRight = userAnswer === correctId;
  const status = !userAnswer ? 'blank' : isRight ? 'right' : 'wrong';
  const domain = DOMAINS.find((d) => d.id === getQuestionDomain(question.id));

  return (
    <li className={`review-item review-item--${status}`}>
      <details open={status !== 'right'}>
        <summary className="review-item__summary">
          <span className="review-item__icon" aria-hidden="true">
            {status === 'right' && <FiCheckCircle size={22} />}
            {status === 'wrong' && <FiXCircle size={22} />}
            {status === 'blank' && <FiMinusCircle size={22} />}
          </span>
          <span className="review-item__heading">
            <strong>Questão {number}</strong>
            <small>
              {status === 'right' ? 'Correta' : status === 'wrong' ? 'Incorreta' : 'Em branco'}
              {domain && ` · ${domain.nome}`}
              {flagged && ' · Marcada'}
            </small>
          </span>
        </summary>

        <div className="review-item__body">
          <p className="review-item__scenario">{question.cenario}</p>
          <p className="review-item__question">
            <strong>{question.pergunta}</strong>
          </p>

          <ul className="review-item__options">
            {question.alternativas.map((text, i) => {
              const optionId = OPTION_IDS[i];
              const isCorrectOption = optionId === correctId;
              const isUserOption = optionId === userAnswer;
              return (
                <li
                  key={optionId}
                  className={[
                    'review-item__option',
                    isCorrectOption ? 'review-item__option--correct' : '',
                    isUserOption && !isCorrectOption ? 'review-item__option--wrong' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <span className="review-item__letter">{LETTERS[i]}</span>
                  <span>{text}</span>
                  {isCorrectOption && <em className="review-item__tag">Gabarito</em>}
                  {isUserOption && !isCorrectOption && (
                    <em className="review-item__tag">Sua resposta</em>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="review-item__explanation">
            <strong>Por quê?</strong> {question.explicacao}
          </div>
        </div>
      </details>
    </li>
  );
}

export default SimulatorPage;
