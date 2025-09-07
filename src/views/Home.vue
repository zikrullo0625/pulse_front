<template>
  <div class="h-screen bg-gray-100 flex flex-col relative">
    <!-- Верхний бар -->
    <header class="bg-[#35ace1] p-4 shadow-md flex justify-between items-center text-white">
      <i class="fa-solid fa-bars text-2xl"></i>
      <div class="flex flex-row items-center">
        <img class="w-7 h-7" src="@/assets/logo.svg">
        <span class="font-extrabold text-lg">Pulse</span>
      </div>
      <i class="fa-solid fa-magnifying-glass text-2xl"></i>
    </header>

    <div class="flex-1 overflow-y-auto bg-white">
      <div
          v-for="chat in chats"
          :key="chat.id"
          class="flex items-center p-3 hover:bg-gray-100 cursor-pointer"
          @click="redirectTo('/chat/' + chat.id)"
      >
        <img :src="chat.avatar" class="w-12 h-12 rounded-full mr-4" />

        <div class="flex-1 flex flex-col border-b border-gray-200 pb-3 relative">
          <div class="flex justify-between items-start">
            <span class="font-semibold text-gray-900">{{ chat.name }}</span>
            <span class="text-xs text-gray-400 ml-2 mt-1">
              {{ formatDate(chat.timestamp) }}
            </span>
          </div>
          <span class="font-normal text-gray-700 text-sm">{{ chat.last_message }}</span>
        </div>
      </div>
    </div>

    <button
        class="absolute bottom-6 right-6 bg-blue-500 text-white w-14 h-14 rounded-full flex justify-center items-center text-2xl shadow-lg"
    >
      <i class="fa-solid fa-plus"></i>
    </button>
  </div>
</template>

<script>
export default {
  name: "Home",
  data() {
    return {
      chats: [
        { id: 1, name: "Мухамад", last_message: 'Ту дурустми?', avatar: "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?cs=srgb&dl=pexels-souvenirpixels-414612.jpg&fm=jpg", timestamp: 1694000400000 },
        { id: 2, name: "Muhammadali", last_message: 'Чхе ту?', avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtF1Gz_Xsh2r_DfO5JaLspe4oKYcEGo-myBg&s", timestamp: 1694086800000 },
        { id: 3, name: "Абду", last_message: 'Мерими имруз', avatar: "https://i0.wp.com/picjumbo.com/wp-content/uploads/beautiful-fall-nature-scenery-free-image.jpeg?w=2210&quality=70", timestamp: 1694173200000 }
      ]
    }
  },
  methods: {
    redirectTo(url) {
      this.$router.push(url);
    },
    formatDate(ts) {
      const date = new Date(ts)
      const now = new Date()
      // Если сегодня, показываем только время
      if (
          date.getDate() === now.getDate() &&
          date.getMonth() === now.getMonth() &&
          date.getFullYear() === now.getFullYear()
      ) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      // Иначе показываем день и месяц
      return date.toLocaleDateString([], { day: 'numeric', month: 'short' })
    }
  }
}
</script>

<style scoped>
.flex-1 {
  -webkit-overflow-scrolling: touch;
}
</style>
