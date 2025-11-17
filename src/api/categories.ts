import { api } from './axios'

export const fetchCategories = () => {
  return api.get('/categories')
}
