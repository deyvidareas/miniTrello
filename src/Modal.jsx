export default function Modal({ isOpen, onClose, onSubmit }) {
  if (!isOpen) return null;

  let inputText = "";

  function handleSubmit() {
    if (inputText.trim() === "") return;
    onSubmit(inputText);
    onClose();
  }

  return (
    <div className="
        fixed inset-0 z-50 
        bg-black/40 backdrop-blur-sm
        flex items-center justify-center
        animate-fadeIn
    ">
      
      <div 
        className="
          bg-white 
          p-6 
          rounded-2xl 
          shadow-2xl 
          w-full max-w-2xl  /* AQUI VOCÊ AUMENTA O TAMANHO */
          animate-scaleIn
        "
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-700">
            Criar novo Card
          </h2>

          <button
            className="text-gray-400 hover:text-gray-700 text-xl"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {/* Campo de texto */}
        <textarea
          className="
            w-full h-32 
            border border-gray-300 
            rounded-lg 
            p-3 
            focus:outline-none focus:ring-2 focus:ring-blue-500
            resize-none
          "
          placeholder="Descreva o card..."
          onChange={e => (inputText = e.target.value)}
        />

        {/* Botões */}
        <div className="flex justify-end gap-3 mt-4">
          <button
            className="
              px-4 py-2 rounded-lg 
              bg-gray-200 text-gray-700 
              hover:bg-gray-300
            "
            onClick={onClose}
          >
            Cancelar
          </button>

          <button
            className="
              px-5 py-2 rounded-lg 
              bg-blue-600 text-white 
              hover:bg-blue-700
              shadow
            "
            onClick={handleSubmit}
          >
            Criar Card
          </button>
        </div>

      </div>
    </div>
  );
}
