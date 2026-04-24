import type { PaginationProps } from '../types/pagination'

export const Pagination = ({ page, setPage, hasMore }: PaginationProps) => (
  <div className="flex justify-center gap-4 mt-8">
    <button
      disabled={page === 0}
      onClick={() => setPage((p) => p - 1)}
      className="bg-gray-300 disabled:opacity-50 px-4 py-2 rounded-lg"
    >
      Anterior
    </button>

    <button
      disabled={!hasMore}
      onClick={() => setPage((p) => p + 1)}
      className="bg-blue-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg"
    >
      Próxima
    </button>
  </div>
)