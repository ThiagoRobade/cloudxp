import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useFocusMode } from '../../context/FocusModeContext';
import './FocusModeToggle.css';

export function FocusModeToggle() {
  const { isFocusMode, toggleFocusMode } = useFocusMode();

  return (
    <button
      type="button"
      className={`focus-toggle ${isFocusMode ? 'focus-toggle--active' : ''}`}
      onClick={toggleFocusMode}
      aria-pressed={isFocusMode}
      aria-label={isFocusMode ? 'Sair do Modo Foco' : 'Ativar Modo Foco'}
      title={isFocusMode ? 'Mostrar menu lateral e distrações' : 'Ocultar menu lateral para focar'}
    >
      {isFocusMode ? (
        <FiEyeOff size={18} aria-hidden="true" />
      ) : (
        <FiEye size={18} aria-hidden="true" />
      )}
      <span className="focus-toggle__label">
        {isFocusMode ? 'Sair do Foco' : 'Modo Foco'}
      </span>
    </button>
  );
}
