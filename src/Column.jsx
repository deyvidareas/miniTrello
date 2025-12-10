import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";

import Card from "./Card";
import Modal from "./Modal";

function Column({ title, cards, addCard, columnId, openModal }) {
  // Área "soltável" da coluna
  const { setNodeRef } = useDroppable({
    id: `column-${columnId}`, // ex: "column-todo"
  });

  /*function handleAddCard() {
    const text = prompt("Digite o texto do Card:");
    if (!text) return;
    addCard(text);
  }*/

  return (
    <div
      ref={setNodeRef}
      className="
      bg-white shadow-sm p-4 w-80
      flex flex-col
      items-center
      rounded-3xl
      min-h-[150px]
      gap-8
      "
    >
      <div className="">
        <h2 className={
          columnId === "todo"
            ? "text-xl font-bold text-gray-600"
            : columnId === "doing"
            ? "text-xl font-bold text-gray-600"
            : "text-xl font-bold text-gray-600"
          }
        >{title}</h2>

        <button
          onClick={openModal}
          className="
            mb-3 px-3 py-2 
            rounded-md 
            bg-gradient-to-r from-blue-500 to-blue-900 
            text-white text-sm font-medium
            shadow-sm hover:opacity-90 active:scale-[0.98]
          "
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
    </div>
  );
}

export default Column;
