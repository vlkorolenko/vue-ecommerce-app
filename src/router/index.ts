import { createRouter, createWebHistory } from 'vue-router';

import Home from '@/pages/HomePage.vue';
import ProductsPage from '@/pages/ProductsPage.vue';
import ProductDetailsPage from '@/pages/ProductDetailsPage.vue';
import CartPage from '@/pages/CartPage.vue';
import FavoritesPage from '@/pages/FavoritesPage.vue';
import NotFoundPage from '@/pages/NotFoundPage.vue';

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/products', name: 'products', component: ProductsPage },
  { path: '/products/:id', name: 'product-details', component: ProductDetailsPage },

  { path: '/cart', name: 'cart', component: CartPage },
  { path: '/favorites', name: 'favorites', component: FavoritesPage },

  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
});

export default router;
