<template>
  <div>
    <NavbarComponent />

    <div class="container mt-4">
      <router-view />
    </div>

    <FooterComponent />
  </div>
</template>

<script setup lang="ts">
import NavbarComponent from "@/components/NavbarComponent.vue";
import FooterComponent from "@/components/FooterComponent.vue";
</script>


<style>

</style>
<script setup lang="ts">
</script>
