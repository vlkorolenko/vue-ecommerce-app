<template>
  <div class="card h-100" @click="goToDetails">
    <img
      v-if="product.images && product.images[0]"
      :src="product.images[0]"
      class="card-img-top product-card-image"
      @error="onImageError"
     alt="image"/>
    <div
      v-else
      class="card-img-top product-card-image d-flex align-items-center justify-content-center bg-light"
    >
      <span class="text-muted small">Немає фото</span>
    </div>

    <div class="card-body d-flex flex-column">
      <h5>{{ product.title }}</h5>
      <p class="text-success fw-bold">{{ product.price }} ₴</p>

      <button @click.stop="goToDetails" class="btn btn-primary w-100 mt-auto">
        Деталі
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '../types/Product'
import { useRouter } from 'vue-router'

const props = defineProps<{ product: Product }>()
const router = useRouter()

const goToDetails = () => {
  router.push(`/products/${props.product.id}`)
}

const onImageError = (event: Event) => {
  const imgElement = event.target as HTMLImageElement
  imgElement.src = 'https://via.placeholder.com/400x300.png?text=Image+Not+Found'
}
</script>

<style scoped>
.card {
  transition:
    transform 0.2s ease-in-out,
    box-shadow 0.2s ease-in-out;
  cursor: pointer;
}

.card:hover {
  transform: scale(1.03);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.product-card-image {
  width: 100%;
  /* 3. Збільшуємо висоту зображення (було 220px) */
  height: 260px;
  object-fit: cover;
}
</style>
