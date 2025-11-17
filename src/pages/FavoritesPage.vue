<template>
  <div class="container mt-4">
    <h2>Улюблені товари</h2>

    <div class="row mt-3">
      <div
        class="col-md-3 mb-4"
        v-for="p in fav.items"
        :key="p.id"
      >
        <ProductCard :product="p" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useFavoritesStore } from '../store/favoritesStore'
import ProductCard from '../components/ProductCard.vue'

const fav = useFavoritesStore()
</script>
