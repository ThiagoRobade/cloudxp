import { useState, type DragEvent, type KeyboardEvent } from 'react';
import { FiCheck, FiMove, FiRefreshCw, FiX } from 'react-icons/fi';
import './DragAndDrop.css';

export interface DragCategory {
  id: string;
  titulo: string;
}

export interface DragItem {
  id: string;
  texto: string;
  categoriaCorretaId: string;
}

export interface DragAndDropProps {
  titulo?: string;
  instrucao?: string;
  categorias: DragCategory[];
  itens: DragItem[];
  onComplete?: () => void;
}

export function DragAndDrop({
  titulo = 'Arraste ou clique para categorizar',
  instrucao = 'Arraste cada item para a categoria correta — ou clique no item e depois na categoria.',
  categorias,
  itens,
  onComplete,
}: DragAndDropProps) {
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [overCategoryId, setOverCategoryId] = useState<string | null>(null);
  const [wrongFeedback, setWrongFeedback] = useState<string | null>(null);

  const remainingItems = itens.filter((item) => !placed[item.id]);
  const isCompleted = itens.length > 0 && remainingItems.length === 0;

  const assignItemToCategory = (itemId: string, categoryId: string) => {
    const item = itens.find((i) => i.id === itemId);
    if (!item) return;

    if (item.categoriaCorretaId === categoryId) {
      const nextPlaced = { ...placed, [itemId]: categoryId };
      setPlaced(nextPlaced);
      setSelectedItemId(null);
      setWrongFeedback(null);
      if (Object.keys(nextPlaced).length === itens.length) {
        onComplete?.();
      }
    } else {
      const targetCat = categorias.find((c) => c.id === categoryId);
      setWrongFeedback(
        `"${item.texto}" não pertence a "${targetCat?.titulo ?? 'esta categoria'}". Tente novamente.`
      );
    }
  };

  const handleDragStart = (event: DragEvent<HTMLButtonElement>, itemId: string) => {
    event.dataTransfer.setData('text/plain', itemId);
    event.dataTransfer.effectAllowed = 'move';
    setDraggedItemId(itemId);
    setSelectedItemId(itemId);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>, categoryId: string) => {
    event.preventDefault();
    const itemId = event.dataTransfer.getData('text/plain') || draggedItemId;
    setOverCategoryId(null);
    setDraggedItemId(null);
    if (itemId) {
      assignItemToCategory(itemId, categoryId);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape' && selectedItemId) {
      setSelectedItemId(null);
      setWrongFeedback(null);
    }
  };

  const handleReset = () => {
    setPlaced({});
    setSelectedItemId(null);
    setDraggedItemId(null);
    setOverCategoryId(null);
    setWrongFeedback(null);
  };

  return (
    <section className="dnd card" aria-label={titulo} onKeyDown={handleKeyDown}>
      <div className="dnd__header">
        <div>
          <h3 className="dnd__title">{titulo}</h3>
          <p className="dnd__hint">{instrucao}</p>
        </div>
        <button
          type="button"
          className="dnd__reset-btn"
          onClick={handleReset}
          aria-label="Reiniciar exercício de arrastar e soltar"
        >
          <FiRefreshCw size={18} aria-hidden="true" /> Reiniciar
        </button>
      </div>

      {wrongFeedback && (
        <div className="dnd__error" role="alert">
          <FiX size={18} aria-hidden="true" />
          <span>{wrongFeedback}</span>
        </div>
      )}

      {!isCompleted && (
        <div className="dnd__pool" role="group" aria-label="Itens disponíveis para categorizar">
          {remainingItems.map((item) => {
            const isSelected = selectedItemId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                draggable
                aria-pressed={isSelected}
                aria-label={`Item: ${item.texto}${isSelected ? ' (selecionado)' : ''}`}
                onDragStart={(e) => handleDragStart(e, item.id)}
                onDragEnd={() => {
                  setDraggedItemId(null);
                  setOverCategoryId(null);
                }}
                onClick={() => {
                  setWrongFeedback(null);
                  setSelectedItemId((prev) => (prev === item.id ? null : item.id));
                }}
                className={`dnd__chip ${isSelected ? 'dnd__chip--selected' : ''}`}
              >
                <FiMove size={16} aria-hidden="true" />
                <span>{item.texto}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="dnd__zones">
        {categorias.map((cat) => {
          const catItems = itens.filter((i) => placed[i.id] === cat.id);
          const isOver = overCategoryId === cat.id;

          return (
            <div
              key={cat.id}
              className={`dnd__zone ${isOver ? 'dnd__zone--over' : ''} ${
                selectedItemId ? 'dnd__zone--ready' : ''
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setOverCategoryId(cat.id);
              }}
              onDragLeave={() => setOverCategoryId(null)}
              onDrop={(e) => handleDrop(e, cat.id)}
            >
              <button
                type="button"
                className="dnd__zone-header"
                disabled={!selectedItemId}
                aria-label={`Colocar item selecionado em ${cat.titulo}`}
                onClick={() => {
                  if (selectedItemId) assignItemToCategory(selectedItemId, cat.id);
                }}
              >
                <strong>{cat.titulo}</strong>
                {selectedItemId && <span className="dnd__zone-action">Soltar aqui</span>}
              </button>

              <ul className="dnd__zone-list">
                {catItems.length === 0 ? (
                  <li className="dnd__zone-empty">Nenhum item ainda</li>
                ) : (
                  catItems.map((item) => (
                    <li key={item.id} className="dnd__placed-item">
                      <FiCheck size={16} aria-hidden="true" />
                      <span>{item.texto}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          );
        })}
      </div>

      {isCompleted && (
        <div className="dnd__complete" role="status">
          <FiCheck size={20} aria-hidden="true" />
          <span>Parabéns! Todos os {itens.length} itens foram categorizados corretamente.</span>
        </div>
      )}
    </section>
  );
}
