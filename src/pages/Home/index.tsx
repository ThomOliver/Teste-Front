import { useState, useEffect } from 'react'
import { useAuth } from '../../providers/AuthProvider'
import { useProducts } from '../../hooks/useProducts'
import { useCategories } from '../../hooks/useCategories'
import { useDebounce } from '../../hooks/useDebounce'

import ProductCard from '../../components/ProductCard'
import { Header } from '../../components/Header'
import { Filters } from '../../components/Filters'
import { Pagination } from '../../components/Pagination'
import { ProductSkeleton } from '../../components/ProductSkeleton'
import type { Product } from '../../types/product'

export default function HomePage() {
  const { signOut } = useAuth()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [page, setPage] = useState(0)

  const debouncedSearch = useDebounce(search)

  const { data, isLoading, isFetching, error } = useProducts({
    search: debouncedSearch,
    category,
    maxPrice: maxPrice ? Number(maxPrice) : undefined,
    page,
  })

  const { data: categories } = useCategories()

  useEffect(() => {
    setPage(0)
  }, [debouncedSearch, category, maxPrice])

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 font-medium">Erro ao carregar dados.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Header onSignOut={signOut} />

      <Filters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        categories={categories ?? []}
      />

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      ) : (
        <>
          {isFetching && (
            <p className="text-center text-gray-400 mb-4 animate-pulse text-xs">
              Sincronizando...
            </p>
          )}

          {!data?.products?.length ? (
            <div className="text-center py-20 text-gray-500">
              Nenhum produto encontrado.
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {data.products.map((product: Product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <Pagination
                page={page}
                setPage={setPage}
                hasMore={(data?.products?.length ?? 0) >= 12}
              />
            </>
          )}
        </>
      )}
    </div>
  )
}