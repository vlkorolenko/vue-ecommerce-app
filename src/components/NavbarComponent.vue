<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark px-3">
    <router-link class="navbar-brand" to="/">VueShop</router-link>

    <div>
      <router-link class="btn btn-outline-light me-2" to="/products">Продукти</router-link>
      <router-link class="btn btn-outline-warning me-2" to="/favorites">Улюблене</router-link>
      <router-link class="btn btn-outline-info" to="/cart">Кошик</router-link>
    </div>
  </nav>
</template>

<script setup lang="ts"></script>
