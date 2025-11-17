<template>
  <div class="pagination-container" v-if="show">
    <button
      class="page-arrow"
      @click.prevent="goto(page - 1)"
      :disabled="page <= 1"
      aria-label="Попередня сторінка"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
    </button>

    <span class="page-number">{{ page }}</span>

    <button
      class="page-arrow"
      @click.prevent="goto(page + 1)"
      :disabled="isLast"
      aria-label="Наступна сторінка"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
      </svg>
    </button>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { defineProps } from 'vue'

// --- Логіка лишається та сама ---
const props = defineProps({
  limit: { type: Number, default: 12 },
  lastBatchSize: { type: Number, default: 0 },
  showAlways: { type: Boolean, default: false }
})

const route = useRoute()
const router = useRouter()

const page = computed(() => {
  const p = Number(route.query.page || '1')
  return Number.isNaN(p) || p < 1 ? 1 : p
})

const isLast = computed(() => props.lastBatchSize < props.limit)

// Покращена логіка: показувати пагінацію,
// тільки якщо вона потрібна (є більше 1 сторінки)
const show = computed(() => props.showAlways || page.value > 1 || !isLast.value)

function goto(newPage: number) {
  if (newPage < 1) return
  if (isLast.value && newPage > page.value) return
  const nextQuery = { ...route.query, page: String(newPage) }
  router.push({ query: nextQuery })
}
</script>

<style scoped>
/* 5. Повністю нові стилі, що відповідають твоєму фото */
.pagination-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px; /* Відстань між елементами */
  margin: 40px 0;
}

.page-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  /* Колір рамки з твого прикладу */
  border: 2px solid #e09a3c;
  border-radius: 50%;
  background-color: transparent;
  color: #e09a3c;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;
}

.page-arrow:hover:not(:disabled) {
  background-color: #fffaf0; /* Дуже світлий помаранчевий при наведенні */
}

.page-arrow:disabled {
  border-color: #d1d1d1;
  color: #d1d1d1;
  cursor: not-allowed;
  opacity: 0.7;
}

.page-number {
  font-size: 22px;
  font-weight: 600;
  /* Колір поточної сторінки, як на фото */
  color: #e09a3c;
  /* Для того, щоб "Сторінка 1" не стрибало при зміні на "Сторінка 10" */
  min-width: 120px;
  text-align: center;
}
</style>
