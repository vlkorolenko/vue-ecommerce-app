<template>
  <div>
    <NavbarComponent />

    <div class="container mt-4">
      <router-view />
    </div>

    <FooterComponent />
  </div>
</template>

<script setup>
import NavbarComponent from "@/components/NavbarComponent.vue";
import FooterComponent from "@/components/FooterComponent.vue";
</script>

<style>
/* Можеш додати стилі або лишити порожнім */
</style>
