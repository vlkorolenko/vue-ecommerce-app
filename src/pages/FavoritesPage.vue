<template>
  <div class="container mt-4">
    <h2>Улюблені товари</h2>

    <div v-if="fav.items.length === 0" class="alert alert-info mt-3">
      Список улюблених товарів порожній.
    </div>

    <div class="row mt-3">
      <div
        class="col-md-3 mb-4"
        v-for="p in fav.items"
        :key="p.id"
      >
        <div class="favorite-card-wrapper">

          <button
            class="btn btn-danger btn-sm remove-favorite-btn"
            @click="fav.toggleFavorite(p)"
            title="Видалити з улюбленого"
          >
            &times;
          </button>

          <ProductCard :product="p" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useFavoritesStore } from '../store/favoritesStore'
import ProductCard from '../components/ProductCard.vue'

const fav = useFavoritesStore()
</script>

<style scoped>
.favorite-card-wrapper {
  position: relative;
}

.remove-favorite-btn {
  position: absolute;
  top: 10px; /* Відступ зверху */
  right: 10px; /* Відступ зправо */
  z-index: 10; /* Щоб була поверх картки */

  /* Робимо її круглою */
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  line-height: 1;
  padding: 0;
}
</style>
