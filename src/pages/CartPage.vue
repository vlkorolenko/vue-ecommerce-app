<template>
  <div class="container mt-4">
    <h2>Кошик</h2>

    <div v-if="cart.items.length === 0">Порожньо</div>

    <div class="row" v-for="p in cart.items" :key="p.id">
      <div class="col-md-2">
        <img :src="p.images[0]" class="img-fluid"  alt="img"/>
      </div>
      <div class="col-md-10">
        <h4>{{ p.title }}</h4>
        <p>{{ p.price }} ₴</p>
        <button class="btn btn-danger" @click="cart.removeFromCart(p.id)">Видалити</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '../store/cartStore'
const cart = useCartStore()
</script>

