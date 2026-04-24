import { useQuery } from '@tanstack/react-query'

import { getProducts } from '../services/products'

interface Props {
  search: string
  category: string
  maxPrice?: number
  page: number
}

import {
  getProductById,
} from '../services/products'

export function useProduct(
  id: string
) {
  return useQuery({
    queryKey: ['product', id],

    queryFn: () =>
      getProductById(id),

    retry: false,
  })
}

export function useProducts({
  search,
  category,
  maxPrice,
  page,
}: Props) {
  return useQuery({
    queryKey: [
      'products',
      search,
      category,
      maxPrice,
      page,
    ],

    queryFn: () =>
      getProducts({
        search,
        category,
        maxPrice,
        skip: page * 12,
      }),
  })
}