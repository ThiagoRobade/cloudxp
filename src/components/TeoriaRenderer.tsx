import { FaChartBar, FaCheckCircle, FaLightbulb, FaPuzzlePiece } from 'react-icons/fa';
import { FiImage } from 'react-icons/fi';
import type { ConteudoBloco, ConteudoTipo } from '../data/modules';
import './TeoriaRenderer.css';

interface TeoriaRendererProps {
  blocos: ConteudoBloco[];
}

const TIPO_CONFIG: Record<
  Exclude<ConteudoTipo, 'imagem'>,
  { label: string; Icon: typeof FaLightbulb }
> = {
  conceito: { label: 'Conceito', Icon: FaLightbulb },
  analogia: { label: 'Analogia', Icon: FaPuzzlePiece },
  exemplo_visual: { label: 'Exemplo visual', Icon: FaChartBar },
  resumo: { label: 'Ponto-chave', Icon: FaCheckCircle },
};

export function TeoriaRenderer({ blocos }: TeoriaRendererProps) {
  return (
    <div className="teoria-renderer" role="list" aria-label="Blocos de conteúdo do módulo">
      {blocos.map((bloco, index) => {
        if (bloco.tipo === 'imagem') {
          return (
            <figure
              key={index}
              role="listitem"
              className="teoria-block teoria-block--imagem"
              aria-label={`Diagrama ilustrativo: ${bloco.texto}`}
            >
              {bloco.urlImagem ? (
                <img
                  src={bloco.urlImagem}
                  alt={bloco.texto}
                  className="teoria-block__img"
                  loading="lazy"
                />
              ) : (
                <div className="teoria-block__placeholder">
                  <span className="teoria-block__placeholder-icon" aria-hidden="true">
                    <FiImage size={32} />
                  </span>
                  <strong className="teoria-block__placeholder-title">
                    Diagrama Ilustrativo
                  </strong>
                  <figcaption className="teoria-block__placeholder-text">
                    {bloco.texto}
                  </figcaption>
                </div>
              )}
            </figure>
          );
        }

        const { label, Icon } = TIPO_CONFIG[bloco.tipo];

        return (
          <div
            key={index}
            role="listitem"
            className={`teoria-block teoria-block--${bloco.tipo}`}
          >
            <div className="teoria-block__header">
              <span className="teoria-block__icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <span className="teoria-block__tag">{label}</span>
            </div>
            <p className="teoria-block__text">{bloco.texto}</p>
          </div>
        );
      })}
    </div>
  );
}
