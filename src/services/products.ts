import { api } from '../api'
import type { Product } from '../types/product'
import type { Category } from '../types/category'

interface GetProductsParams {
  search?: string
  category?: string
  maxPrice?: number
  limit?: number
  skip?: number
}

export async function getProducts({
  search = '',
  category = '',
  maxPrice,
  limit = 12,
  skip = 0,
}: GetProductsParams) {
  let endpoint = search
    ? `/products/search?q=${search}&limit=100&skip=0`
    : `/products?limit=100&skip=0`

  if (category) {
    endpoint = `/products/category/${category}?limit=100&skip=0`
  }

  const response = await api.get(endpoint)

  let products = response.data.products

  if (maxPrice) {
    products = products.filter(
      (product: Product) => product.price <= maxPrice
    )
  }

  const paginatedProducts = products.slice(
    skip,
    skip + limit
  )

  return {
    ...response.data,
    total: products.length,
    products: paginatedProducts,
  }
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetch('https://dummyjson.com/products/categories')
  const data = await response.json()
  
  return data.map((cat: any) =>
    typeof cat === 'string'
      ? { slug: cat, name: cat }
      : cat
  )
}

export async function getProductById(
  id: string
) {
  const response =
    await api.get(`/products/${id}`)

  return response.data
}