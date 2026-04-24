import type { Category } from './category'

export interface FiltersProps {
  search: string
  setSearch: (value: string) => void

  category: string
  setCategory: (value: string) => void

  maxPrice: string
  setMaxPrice: (value: string) => void

  categories: Category[]
}