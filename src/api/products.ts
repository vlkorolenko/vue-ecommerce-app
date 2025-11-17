// src/api/products.ts
import { api } from './axios'
import type { Filters } from '../types/Filters' // Переконайся, що цей тип є

// Створюємо тип для API-фільтрів, щоб було чистіше
type ApiFilters = {
  title?: string
  price_min?: number
  price_max?: number
  categoryId?: number
}

export const fetchProducts = (offset = 0, limit = 12, filters: Filters = {}) => {
  // Конвертуємо твої фільтри у формат, який очікує API
  const apiFilters: ApiFilters = {}

  if (filters.q) apiFilters.title = filters.q
  if (filters.min) apiFilters.price_min = filters.min
  if (filters.max) apiFilters.price_max = filters.max
  if (filters.cat) apiFilters.categoryId = Number(filters.cat)

  return api.get('/products', {
    params: {
      offset,
      limit,
      ...apiFilters // Передаємо очищені фільтри
    }
  })
}

export const fetchProductById = (id: number) => {
  return api.get(`/products/${id}`)
}
