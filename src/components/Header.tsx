export const Header = ({ onSignOut }: { onSignOut: () => void }) => (
  <div className="flex justify-between items-center mb-6">
    <h1 className="text-3xl font-bold">Produtos</h1>
    <button
      onClick={onSignOut}
      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
    >
      Sair
    </button>
  </div>
);