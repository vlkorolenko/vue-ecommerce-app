<template>
  <div class="container mt-4">
    <h2>Товари</h2>

    <div class="row g-3 mb-4 p-3 border rounded bg-light">
      <div class="col-md-6">
        <label for="title" class="form-label">Назва</label>
        <input
          v-model="filters.q"
          type="text"
          class="form-control"
          id="title"
          placeholder="Шукати за назвою..."
        />
      </div>
      <div class="col-md-6">
        <label for="category" class="form-label">Категорія</label>
        <select v-model="filters.cat" id="category" class="form-select">
          <option value="">Усі категорії</option>
          <option v-for="c in categoriesStore.categories" :key="c.id" :value="c.id">
            {{ c.name }}
          </option>
        </select>
      </div>
      <div class="col-md-3">
        <label for="minPrice" class="form-label">Мін. ціна</label>
        <input v-model.number="filters.min" type="number" class="form-control" id="minPrice" />
      </div>
      <div class="col-md-3">
        <label for="maxPrice" class="form-label">Макс. ціна</label>
        <input v-model.number="filters.max" type="number" class="form-control" id="maxPrice" />
      </div>
      <div class="col-12 d-flex justify-content-end">
        <button @click="applyFilters" class="btn btn-primary">Застосувати</button>
      </div>
    </div>
    <div class="row mt-3">
      <div v-if="store.loading">Завантаження...</div>
      <div v-if="store.error" class="text-danger">{{ store.error }}</div>

      <div
        class="col-md-3 mb-4"
        v-for="product in store.products"
        :key="product.id"
      >
        <ProductCard :product="product" />
      </div>

      <div v.if="!store.loading && store.products.length === 0">
        <p class="text-center">Товарів не знайдено.</p>
      </div>
    </div>

    <PaginationComponent
      :limit="limit"
      :last-batch-size="store.products.length"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '../store/productsStore'
import { useCategoriesStore } from '../store/categoriesStore' // <-- Імпорт
import ProductCard from '../components/ProductCard.vue'
import PaginationComponent from '../components/PaginationComponent.vue' // <-- Імпорт
import type { Filters } from '../types/Filters' // <-- Імпорт

const store = useProductsStore()
const categoriesStore = useCategoriesStore() // <-- Ініціалізація
const route = useRoute()
const router = useRouter()

const limit = 12 // Ліміт продуктів на сторінку

// Локальний стан для полів вводу фільтрів
const filters = ref<Filters>({
  q: '',
  cat: '',
  min: undefined,
  max: undefined
})

// Функція для завантаження продуктів на основі URL
const loadDataFromUrl = () => {
  const query = route.query

  // 1. Оновлюємо поля вводу (filters.value) на основі URL
  filters.value.q = (query.q as string) || ''
  filters.value.cat = (query.cat as string) || ''
  filters.value.min = query.min ? Number(query.min) : undefined
  filters.value.max = query.max ? Number(query.max) : undefined

  // 2. Розраховуємо пагінацію
  const page = query.page ? Number(query.page) : 1
  const offset = (page - 1) * limit

  // 3. Формуємо об'єкт фільтрів для API
  const apiFilters: Filters = {
    q: query.q as string,
    cat: query.cat as string,
    min: query.min ? Number(query.min) : undefined,
    max: query.max ? Number(query.max) : undefined
  }

  // 4. Завантажуємо продукти
  store.loadProducts(offset, limit, apiFilters)
}

// Функція, яку викликає кнопка "Застосувати"
const applyFilters = () => {
  const newQuery: any = {
    page: '1' // Завжди скидаємо на першу сторінку при новій фільтрації
  }

  // Додаємо в URL тільки ті фільтри, які заповнені
  if (filters.value.q) newQuery.q = filters.value.q
  if (filters.value.cat) newQuery.cat = filters.value.cat
  if (filters.value.min) newQuery.min = String(filters.value.min)
  if (filters.value.max) newQuery.max = String(filters.value.max)

  router.push({ query: newQuery })
}

// Завантажуємо категорії при першому завантаженні сторінки
onMounted(() => {
  categoriesStore.loadCategories()
})

// Слідкуємо за змінами в URL (зміна сторінки, фільтрів)
// і перезавантажуємо дані
watch(
  () => route.query,
  () => {
    loadDataFromUrl()
  },
  { immediate: true } // "immediate: true" запускає це при першому завантаженні
)
</script>
