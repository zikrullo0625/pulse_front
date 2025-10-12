<template>
  <div class="h-screen bg-gray-50 flex flex-col relative">
    <leftMenu
        v-if="currentUser && leftMenuOpen"
        v-model:visible="leftMenuOpen"
        v-model:user="currentUser"
    />

    <header class="bg-[#24A1DE] shadow-md flex justify-between items-center px-5 py-4 text-white">
      <i class="fa-solid fa-bars text-2xl active:scale-95" @click="toggleLeftMenu"></i>
      <div class="flex flex-row items-center space-x-2">
        <img class="w-7 h-7" src="@/assets/logo.svg" alt="logo" />
        <span class="font-bold text-lg tracking-wide">Pulse</span>
      </div>
      <i class="fa-solid fa-magnifying-glass text-2xl active:scale-95" @click="redirectTo('/search')"></i>
    </header>

    <div class="flex-1 overflow-y-auto bg-white divide-y divide-gray-100">
      <div
          v-for="chat in conversations"
          :key="chat.id"
          class="flex items-center p-4 cursor-pointer hover:bg-gray-50 active:bg-gray-100 transition-colors"
          @click="redirectTo('/chat/' + chat.id)"
      >
        <img
            :src="getAvatar(chat)"
            class="w-12 h-12 rounded-full mr-4 shadow-sm object-cover"
            alt="avatar"
        />

        <div class="flex-1 flex flex-col justify-center overflow-hidden">
          <div class="flex justify-between items-start">
            <span class="font-semibold text-gray-900 truncate text-base">
              {{ chat.type === 'private' ? chat.users.filter(usr => usr.id !== currentUserId)[0]?.name : chat.name }}
            </span>
            <span class="text-xs text-gray-400 ml-2 shrink-0">
              {{ chat.last_message ? formatDate(chat.last_message.created_at) : '' }}
            </span>
          </div>
          <span class="text-sm text-gray-600 truncate mt-0.5">
            {{ lastMessage(chat) }}
          </span>
        </div>
      </div>
    </div>

    <button
        class="absolute bottom-6 right-6 bg-[#24A1DE] text-white w-14 h-14 rounded-full flex justify-center items-center text-2xl shadow-lg hover:bg-[#1e8dc3] active:scale-95 transition-transform"
        @click="redirectTo('/new-chat')"
    >
      <i class="fa-solid fa-plus"></i>
    </button>
  </div>
</template>

<script>
import LeftMenu from "@/components/LeftMenu.vue";

export default {
  name: "Home",
  components: { LeftMenu },
  data() {
    return {
      currentUserId: parseInt(localStorage.getItem("current_user_id")),
      conversations: [],
      leftMenuOpen: false,
      currentUser: null,
    };
  },
  mounted() {
    this.getUserConversations();
    this.me();
  },
  methods: {
    lastMessage(chat) {
      if (chat.last_message){
        if (chat.last_message.content) {
          if (chat.last_message.type === 'text') {
            return chat.last_message.content;
          }
          return chat.last_message.type;
        }
      } else {
        return 'Начните общение...'
      }
    },
    me() {
      this.$api.get("user").then((response) => {
        this.currentUser = response.data;
      });
    },
    toggleLeftMenu() {
      this.leftMenuOpen = !this.leftMenuOpen;
    },
    redirectTo(url) {
      this.$router.push(url);
    },
    getUserConversations() {
      this.$api.get("/get-user-conversations").then((res) => {
        this.conversations = res.data.conversations;
      });
    },
    formatDate(ts) {
      const date = new Date(ts);
      const now = new Date();
      if (
          date.getDate() === now.getDate() &&
          date.getMonth() === now.getMonth() &&
          date.getFullYear() === now.getFullYear()
      ) {
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      }
      return date.toLocaleDateString([], { day: "numeric", month: "short" });
    },
    getAvatar(chat) {
      if (chat.type === "private") {
        const other = chat.users?.find((u) => u.id !== this.currentUserId);
        return other?.avatar_url || new URL('@/assets/avatar.png', import.meta.url).href;
      } else {
        return chat.avatar_url || new URL('@/assets/avatar.png', import.meta.url).href;
      }
    }
  },
};
</script>

<style scoped>
.flex-1 {
  -webkit-overflow-scrolling: touch;
}
</style>
