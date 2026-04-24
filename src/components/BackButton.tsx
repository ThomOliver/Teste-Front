export const BackButton = ({ onClick }: { onClick: () => void }) => (
  <button
    onClick={onClick}
    className="mb-6 flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
  >
    ← Voltar para a lista
  </button>
);