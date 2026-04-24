export function DetailsSkeleton() {
  return (
    <div className="max-w-4xl mx-auto p-6 animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-32 mb-6" /> {/* Botão Voltar */}
      
      <div className="grid md:grid-cols-2 gap-8 bg-white p-8 rounded-2xl shadow-sm">
        <div className="aspect-square bg-gray-200 rounded-xl" /> {/* Imagem */}
        
        <div className="flex flex-col">
          <div className="h-4 bg-gray-200 rounded w-24 mb-4" /> {/* Categoria */}
          <div className="h-10 bg-gray-200 rounded w-full mb-6" /> {/* Título */}
          <div className="h-4 bg-gray-200 rounded w-full mb-2" /> {/* Descrição linha 1 */}
          <div className="h-4 bg-gray-200 rounded w-full mb-2" /> {/* Descrição linha 2 */}
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-10" /> {/* Descrição linha 3 */}
          <div className="h-10 bg-gray-200 rounded w-32 mt-auto" /> {/* Preço */}
        </div>
      </div>
    </div>
  )
}