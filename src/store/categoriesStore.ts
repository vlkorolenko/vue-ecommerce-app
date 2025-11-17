// src/store/categoriesStore.ts
import { defineStore } from 'pinia'
import { fetchCategories } from '../api/categories'
import type { Category } from '../types/Category'

export const useCategoriesStore = defineStore('categories', {
  state: () => ({
    categories: [] as Category[],
    loading: false, // <-- Додано
    error: ''
  }),

  actions: {
    async loadCategories() {
      this.loading = true // <-- Додано
      this.error = '' // <-- Додано
      try {
        const { data } = await fetchCategories()
        this.categories = data
      } catch {
        this.error = 'Помилка завантаження категорій'
      }
      this.loading = false // <-- Додано
    }
  }
})
