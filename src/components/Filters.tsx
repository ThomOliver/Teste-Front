import type { FiltersProps } from "../types/filtersProps"

export const Filters = ({
  search,
  setSearch,
  category,
  setCategory,
  maxPrice,
  setMaxPrice,
  categories
}: FiltersProps) => (
  <div className="grid md:grid-cols-3 gap-4 mb-6">
    
    <input
      placeholder="Buscar produto"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="border bg-white p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
    />

    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      className="border bg-white p-3 rounded-lg"
    >
      <option value="">Todas categorias</option>

      {(categories ?? []).map((cat) => (
        <option key={cat.slug} value={cat.slug}>
          {cat.name}
        </option>
      ))}

    </select>

    <input
      type="number"
      placeholder="Preço máximo"
      value={maxPrice}
      onChange={(e) => setMaxPrice(e.target.value)}
      className="border bg-white p-3 rounded-lg"
    />
  </div>
)