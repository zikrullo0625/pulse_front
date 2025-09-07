import { createRouter, createWebHistory } from 'vue-router'
import Chat from "@/views/Chat.vue";
import Home from "@/views/Home.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/chat/:id',
      name: 'chat',
      component: Chat,
      props: true
    },
    {
      path: '/',
      name: 'home',
      component: Home,
    },
  ],
})

export default router
