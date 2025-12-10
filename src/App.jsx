import { useState } from "react";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import { closestCenter } from "@dnd-kit/core";

import Column from "./Column";
import Modal from "./Modal";

function App() {
  // Sensores para arrastar com o mouse (ou toque)
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 }, // evita arrastar sem querer
    })
  );

  // Controlador do Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalColumnId, setModalColumnId] = useState(null);

  function openModal(columnId) {
    setModalColumnId(columnId);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setModalColumnId(null);
  }

  // Estado das colunas
  const [columns, setColumns] = useState([
    { id: "todo", title: "A Fazer", cards: [] },
    { id: "doing", title: "Fazendo", cards: [] },
    { id: "done", title: "Concluído", cards: [] }
  ]);

  // Estado do card atualmente sendo arrastado (para o DragOverlay)
  const [activeCard, setActiveCard] = useState(null);

  // Adicionar card em uma coluna específica
  function addCardToColumn(columnId, text) {
    setColumns(prev =>
      prev.map(col =>
        col.id === columnId
          ? {
              ...col,
              cards: [
                ...col.cards,
                {
                  id: Date.now(), // id numérico simples
                  text,
                },
              ],
            }
          : col
      )
    );
  }

  // Quando começa a arrastar
  function handleDragStart({ active }) {
    const activeId = active.id;

    // Procurar o card pelo id
    for (const col of columns) {
      const found = col.cards.find(card => card.id === activeId);
      if (found) {
        setActiveCard(found);
        break;
      }
    }
  }

  // Quando solta o card
  function handleDragEnd({ active, over }) {
    if (!over) {
      setActiveCard(null);
      return;
    }

    const activeId = active.id;
    const overId = over.id;

    // Se soltou no mesmo lugar, não faz nada
    if (activeId === overId) {
      setActiveCard(null);
      return;
    }

    setColumns(prev => {
      // 1) Encontrar coluna e índice de origem
      let originColIndex = -1;
      let originCardIndex = -1;

      prev.forEach((col, colIndex) => {
        const idx = col.cards.findIndex(card => card.id === activeId);
        if (idx !== -1) {
          originColIndex = colIndex;
          originCardIndex = idx;
        }
      });

      // Se não achou o card, não faz nada
      if (originColIndex === -1 || originCardIndex === -1) return prev;

      // 2) Copiar estrutura
      const newColumns = prev.map(col => ({
        ...col,
        cards: [...col.cards],
      }));

      const card = newColumns[originColIndex].cards[originCardIndex];

      // 3) Remover da coluna de origem
      newColumns[originColIndex].cards.splice(originCardIndex, 1);

      // 4) Descobrir coluna e posição de destino

      let targetColIndex = originColIndex;
      let targetCardIndex = -1;

      // 🌟 CASO A: soltou sobre uma COLUNA (id: "column-todo")
      if (typeof overId === "string" && overId.startsWith("column-")) {
        const colId = overId.replace("column-", "");
        targetColIndex = newColumns.findIndex(col => col.id === colId);

        if (targetColIndex === -1) return newColumns;

        // coloca no final da coluna
        targetCardIndex = newColumns[targetColIndex].cards.length;
      }
      // 🌟 CASO B: soltou sobre um CARD (id numérico)
      else {
        // Encontrar em qual coluna está o card sobre o qual soltou
        newColumns.forEach((col, colIndex) => {
          const idx = col.cards.findIndex(c => c.id === overId);
          if (idx !== -1) {
            targetColIndex = colIndex;
            targetCardIndex = idx;
          }
        });

        if (targetColIndex === -1 || targetCardIndex === -1) {
          // não achou destino válido, devolve estrutura apenas com remoção
          return newColumns;
        }
      }

      // 5) Inserir card na nova posição
      newColumns[targetColIndex].cards.splice(targetCardIndex, 0, card);

      return newColumns;
    });

    // limpar o card ativo
    setActiveCard(null);
  }

  // Se cancelar o drag (esc, soltar fora, etc)
  function handleDragCancel() {
    setActiveCard(null);
  }

  // Estilo do card no overlay (fantasminha)
  const overlayStyle = {
    background: "white",
    padding: "8px",
    borderRadius: "6px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    cursor: "grabbing",
  };

  return (

    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >

      <div className="justify-center flex mt-0 p-4 max-w bg-white"><h1 className="text-2xl font-bold text-gray-700">Meu Quadro de Tarefas - Kanban</h1></div>

      <div className="
        max-w-screen-2xl
        mx-auto px-10 py-12
        justify-center
        items-start
        flex gap-10
        bg-gray-50
        min-h-screen">
        {columns.map(col => (
          <Column
            key={col.id}
            title={col.title}
            cards={col.cards}
            openModal={() => openModal(col.id)}
            addCard={text => addCardToColumn(col.id, text)}
            columnId={col.id}
          />
        ))}
      </div>

      {/* Fantasminha que segue o mouse enquanto arrasta */}
      <DragOverlay>
        {activeCard && (
          <div style={overlayStyle}>
            {activeCard.text}
          </div>
        )}
      </DragOverlay>

      <Modal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(text) => addCardToColumn(modalColumnId, text)}
      ></Modal>

    </DndContext>

  );
}

export default App;
