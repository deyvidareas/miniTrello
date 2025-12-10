import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

function Card({ card }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition
  } = useSortable({
    id: card.id, // mesmo id usado no estado
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    /*background: "white",
    padding: "8px",
    margin: "8px 0",
    borderRadius: "6px",
    cursor: "grab",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",*/
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={style}
      className="
        bg-white 
        p-3 mb-2 
        rounded-lg shadow 
        cursor-grab active:cursor-grabbing
        border border-gray-100
        text-gray-700 text-sm
      "  
    >
      {card.text}
    </div>
  );
}

export default Card;
