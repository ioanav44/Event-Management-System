import { createRouter, createWebHistory } from 'vue-router'

import EventsListView from '@/views/EventsListView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'events', component: EventsListView },
    // Orice alta adresa. Pagina se incarca doar cand este nevoie de ea.
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

export default router
