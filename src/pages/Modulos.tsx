import { FiArrowRight, FiCheckCircle, FiCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { MODULES } from '../data/modules';
import { useProgress } from '../utils/progress';
import './pages.css';

export function Modulos() {
  const { completedModules } = useProgress();
  const nextModule = MODULES.find((m) => !completedModules.includes(m.id));

  return (
    <div className="page">
      <section className="card">
        <span className="badge">Trilha de Aprendizado</span>
        <h1>Módulos</h1>
        <p>
          Estude no seu ritmo: cada módulo tem teoria curta, exercícios visuais, resumo e um
          checkpoint.
        </p>
        <ProgressBar
          value={completedModules.length}
          max={MODULES.length}
          label={`Módulos concluídos (${completedModules.length}/${MODULES.length})`}
        />
        {nextModule && (
          <Link to={`/modulo/${nextModule.id}`} className="btn btn--primary page-cta">
            {completedModules.length === 0 ? 'Começar a trilha' : 'Continuar de onde parei'}
            <FiArrowRight size={20} aria-hidden="true" />
          </Link>
        )}
      </section>

      <ol className="module-list">
        {MODULES.map((module, index) => {
          const done = completedModules.includes(module.id);
          return (
            <li key={module.id}>
              <Link
                to={`/modulo/${module.id}`}
                className={`module-list__item card ${done ? 'module-list__item--done' : ''}`}
              >
                <span className="module-list__number" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="module-list__text">
                  <strong>{module.titulo}</strong>
                  <small>{module.objetivo}</small>
                </span>
                <span className="module-list__status">
                  {done ? (
                    <FiCheckCircle size={24} aria-label="Concluído" />
                  ) : (
                    <FiCircle size={24} aria-label="Não concluído" />
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
