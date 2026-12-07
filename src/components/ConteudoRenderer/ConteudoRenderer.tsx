import { FaLightbulb } from 'react-icons/fa';
import { FiAlertCircle, FiImage, FiTable } from 'react-icons/fi';
import type { BlocoConteudo } from '../../data/cursos';
import { DragAndDrop } from '../DragAndDrop/DragAndDrop';
import { FlashcardFlip } from '../FlashcardFlip/FlashcardFlip';
import { MatchPairs } from '../MatchPairs/MatchPairs';
import { MultipleChoiceQuestion } from '../MultipleChoiceQuestion/MultipleChoiceQuestion';
import './ConteudoRenderer.css';

interface ConteudoRendererProps {
  blocos: BlocoConteudo[];
}

export function ConteudoRenderer({ blocos }: ConteudoRendererProps) {
  return (
    <div className="conteudo-renderer">
      {blocos.map((bloco, index) => {
        switch (bloco.tipo) {
          case 'texto':
            return (
              <section key={index} className="bloco bloco--texto">
                {bloco.titulo && <h2 className="bloco__title">{bloco.titulo}</h2>}
                <p className="bloco__paragraph">{bloco.conteudo}</p>
              </section>
            );

          case 'destaque':
            return (
              <aside key={index} className="bloco bloco--destaque" aria-label={bloco.titulo ?? 'Destaque AWS'}>
                <div className="bloco__header">
                  <FiAlertCircle size={20} aria-hidden="true" />
                  <strong>{bloco.titulo ?? 'Destaque AWS'}</strong>
                </div>
                <p className="bloco__paragraph">{bloco.conteudo}</p>
              </aside>
            );

          case 'analogia':
            return (
              <aside key={index} className="bloco bloco--analogia" aria-label={bloco.titulo ?? 'Analogia'}>
                <div className="bloco__header">
                  <span className="bloco__icon-badge" aria-hidden="true">
                    <FaLightbulb size={18} />
                  </span>
                  <strong>{bloco.titulo ?? 'Analogia'}</strong>
                </div>
                <p className="bloco__paragraph">{bloco.conteudo}</p>
              </aside>
            );

          case 'imagem_placeholder':
            return (
              <figure
                key={index}
                className="bloco bloco--imagem"
                aria-label={`${bloco.legenda}: ${bloco.descricaoDiagrama}`}
              >
                {bloco.urlImagem ? (
                  <img
                    src={bloco.urlImagem}
                    alt={bloco.descricaoDiagrama}
                    className="bloco__img"
                    loading="lazy"
                  />
                ) : (
                  <div className="bloco__placeholder">
                    <span className="bloco__placeholder-icon" aria-hidden="true">
                      <FiImage size={32} />
                    </span>
                    <strong className="bloco__placeholder-title">{bloco.legenda}</strong>
                    <figcaption className="bloco__placeholder-desc">
                      {bloco.descricaoDiagrama}
                    </figcaption>
                  </div>
                )}
              </figure>
            );

          case 'tabela_dados':
            return (
              <section key={index} className="bloco bloco--tabela">
                {bloco.titulo && (
                  <div className="bloco__header">
                    <FiTable size={20} aria-hidden="true" />
                    <strong>{bloco.titulo}</strong>
                  </div>
                )}
                <div className="bloco__table-wrap">
                  <table className="bloco__table">
                    <thead>
                      <tr>
                        {bloco.colunas.map((col, colIdx) => (
                          <th key={colIdx} scope="col">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bloco.linhas.map((linha, rowIdx) => (
                        <tr key={rowIdx}>
                          {linha.map((celula, cellIdx) => (
                            <td key={cellIdx}>{celula}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            );

          case 'exercicio_visual': {
            const { exercicio } = bloco;

            if (exercicio.variante === 'quiz') {
              return (
                <div key={index} className="bloco bloco--exercicio card">
                  <MultipleChoiceQuestion question={exercicio.questao} />
                </div>
              );
            }

            if (exercicio.variante === 'match_pairs') {
              return (
                <div key={index} className="bloco bloco--exercicio">
                  <MatchPairs title={exercicio.titulo} pairs={exercicio.pares} />
                </div>
              );
            }

            if (exercicio.variante === 'flashcards') {
              return (
                <section key={index} className="bloco bloco--exercicio">
                  {exercicio.titulo && <h2 className="bloco__title">{exercicio.titulo}</h2>}
                  <div className="flashcard-grid">
                    {exercicio.cards.map((card, cardIdx) => (
                      <FlashcardFlip
                        key={cardIdx}
                        tag={card.tag}
                        frontTitle={card.frontTitle}
                        frontSubtitle={card.frontSubtitle}
                        backTitle={card.backTitle}
                        backContent={card.backContent}
                      />
                    ))}
                  </div>
                </section>
              );
            }

            return (
              <div key={index} className="bloco bloco--exercicio">
                <DragAndDrop
                  titulo={exercicio.titulo}
                  instrucao={exercicio.instrucao}
                  categorias={exercicio.categorias}
                  itens={exercicio.itens}
                />
              </div>
            );
          }
        }
      })}
    </div>
  );
}
