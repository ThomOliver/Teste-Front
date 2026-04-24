import { useQuery } from '@tanstack/react-query'
import { getCategories } from '../services/products'
import type { Category } from '../types/category'

export function useCategories() {
  return useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: getCategories,
    staleTime: 1000 * 60 * 5,
  })
}