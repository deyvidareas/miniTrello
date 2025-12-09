import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";

import Card from "./Card";

function Column({ title, cards, addCard, columnId }) {
  // Área "soltável" da coluna
  const { setNodeRef } = useDroppable({
    id: `column-${columnId}`, // ex: "column-todo"
  });

  function handleAddCard() {
    const text = prompt("Digite o texto do Card:");
    if (!text) return;
    addCard(text);
  }

  return (
    <div
      ref={setNodeRef}
      style={{
        alignItems: "center",
        width: "300px",
        padding: "16px",
        background: "#f0f0f0ff",
        borderRadius: "50px",
        minHeight: "150px",
      }}
    >
      <h2 style={{ marginBottom: "12px" }}>{title}</h2>

      <button
        onClick={handleAddCard}
        style={{
          marginBottom: "12px",
          padding: "6px 10px",
          borderRadius: "4px",
          border: "none",
          background: "#0f5ba7ff",
          color: "white",
          cursor: "pointer",
        }}
      >
        + Adicionar Card
      </button>

      <SortableContext
        items={cards.map(card => card.id)}
        strategy={verticalListSortingStrategy}
      >
        {cards.map(card => (
          <Card key={card.id} card={card} />
        ))}
      </SortableContext>
    </div>
  );
}

export default Column;
