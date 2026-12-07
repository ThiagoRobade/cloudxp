import './ProgressBar.css';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ProgressBar({
  value,
  max = 100,
  label = 'Progresso',
  showPercentage = true,
  size = 'md',
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const percentage = Math.round((clamped / safeMax) * 100);
  const isComplete = percentage === 100;

  return (
    <div className="progress-bar">
      <div className="progress-bar__header">
        <span className="progress-bar__label">{label}</span>
        {showPercentage && (
          <span className="progress-bar__value" aria-live="polite">
            {percentage}%
          </span>
        )}
      </div>

      <div
        className={`progress-bar__track progress-bar__track--${size}`}
        role="progressbar"
        aria-label={label}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={safeMax}
      >
        <div
          className={[
            'progress-bar__fill',
            isComplete ? 'progress-bar__fill--complete' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
