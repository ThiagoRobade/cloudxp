import { FiArrowRight, FiCheckCircle, FiCircle, FiClock } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { encontros } from '../data/cursos';
import { getEncontroIcon } from '../utils/encontroIcons';
import { useProgress } from '../utils/progress';
import './pages.css';

export function Modulos() {
  const { completedModules, completedLessons } = useProgress();
  const firstAvailable =
    encontros.find((e) => e.licoes.length > 0 && !completedModules.includes(e.id)) ??
    encontros.find((e) => e.licoes.length > 0);

  return (
    <div className="page">
      <section className="card">
        <span className="badge">Trilha de Aprendizado · 15 Módulos</span>
        <h1>Módulos</h1>
        <p>
          Escolha um módulo para abrir a trilha de lições interativas e avançar passo a passo.
        </p>
        <ProgressBar
          value={completedModules.length}
          max={encontros.length}
          label={`Módulos concluídos (${completedModules.length}/${encontros.length})`}
        />
        {firstAvailable && (
          <Link to={`/encontro/${firstAvailable.id}`} className="btn btn--primary page-cta">
            {completedModules.length === 0 ? 'Começar pelo Módulo 1' : 'Continuar trilha'}
            <FiArrowRight size={20} aria-hidden="true" />
          </Link>
        )}
      </section>

      <ol className="module-list">
        {encontros.map((encontro) => {
          const Icon = getEncontroIcon(encontro.icone);
          const totalLicoes = encontro.licoes.length;
          const doneLicoes = encontro.licoes.filter((l) => completedLessons.includes(l.id)).length;
          const isDone =
            completedModules.includes(encontro.id) ||
            (totalLicoes > 0 && doneLicoes === totalLicoes);
          const isPlaceholder = totalLicoes === 0;

          return (
            <li key={encontro.id}>
              <Link
                to={`/encontro/${encontro.id}`}
                className={`module-list__item card ${isDone ? 'module-list__item--done' : ''} ${
                  isPlaceholder ? 'module-list__item--placeholder' : ''
                }`}
              >
                <span
                  className="module-list__number"
                  style={{ color: encontro.corDestaque }}
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </span>
                <span className="module-list__text">
                  <strong>{encontro.titulo}</strong>
                  <small>{encontro.descricao}</small>
                  <span className="module-list__meta">
                    {isPlaceholder
                      ? 'Em breve'
                      : `${doneLicoes}/${totalLicoes} lições concluídas`}
                  </span>
                </span>
                <span className="module-list__status">
                  {isDone ? (
                    <FiCheckCircle size={24} aria-label="Concluído" />
                  ) : isPlaceholder ? (
                    <FiClock size={22} aria-label="Em breve" />
                  ) : (
                    <FiCircle size={24} aria-label="Disponível" />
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
