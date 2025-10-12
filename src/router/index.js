import { createRouter, createWebHistory } from 'vue-router'
import Chat from "@/views/Chat.vue";
import Home from "@/views/Home.vue";
import Auth from "@/views/Auth.vue";
import Search from "@/views/Search.vue";
import MyProfile from "@/views/MyProfile.vue";
import NewChat from "@/views/NewChat.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/chat/:conversation_id',
      name: 'chat',
      component: Chat,
      props: true
    },
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/auth',
      name: 'auth',
      component: Auth,
    },
    {
      path: '/search',
      name: 'search',
      component: Search,
    },
    {
      path: '/my-profile',
      name: 'my-profile',
      component: MyProfile,
    },
    {
      path: '/new-chat',
      name: 'NewChat',
      component: NewChat
    },
  ],
})

export default router
