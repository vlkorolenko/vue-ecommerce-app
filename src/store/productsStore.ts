import { defineStore } from 'pinia'
import { fetchProducts, fetchProductById } from '../api/products'
import type { Product } from '../types/Product'
import type {Filters} from "@/types/Filters.ts";

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [] as Product[],
    product: null as Product | null,
    loading: false,
    error: ''
  }),

  actions: {
    async loadProducts(offset = 0, limit = 12, filters?: Filters) {
      this.loading = true
      try {
        const { data } = await fetchProducts(offset, limit, filters)
        this.products = data
        this.error = ''
      } catch {
        this.error = 'Помилка завантаження продуктів'
      }
      this.loading = false
    },

    async loadProduct(id: number) {
      this.loading = true
      try {
        const { data } = await fetchProductById(id)
        this.product = data
        this.error = ''
      } catch {
        this.error = 'Продукт не знайдено'
      }
      this.loading = false
    }
  }
})
