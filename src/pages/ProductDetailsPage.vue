<template>
  <div class="container mt-4">

    <div v-if="store.loading">Завантаження...</div>
    <div v-if="store.error" class="text-danger">{{ store.error }}</div>

    <div v-if="store.product" class="row">
      <div class="col-md-6">
        <img :src="store.product.images[0]" class="img-fluid"  alt="img"/>
      </div>

      <div class="col-md-6">
        <h2>{{ store.product.title }}</h2>
        <p>{{ store.product.description }}</p>
        <p class="text-success fw-bold">{{ store.product.price }} ₴</p>

        <button class="btn btn-info me-2" @click="addCart">У кошик</button>
        <button class="btn btn-warning" @click="addFav">У улюблене</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '../store/productsStore'
import { useCartStore } from '../store/cartStore'
import { useFavoritesStore } from '../store/favoritesStore'

const route = useRoute()
const store = useProductsStore()
const cart = useCartStore()
const fav = useFavoritesStore()

onMounted(() => {
  store.loadProduct(Number(route.params.id))
})

const addCart = () => {
  cart.addToCart(store.product!)
}

const addFav = () => {
  fav.toggleFavorite(store.product!)
}
</script>
