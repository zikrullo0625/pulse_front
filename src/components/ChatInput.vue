<template>
  <div class="chat-input border-t border-gray-200 bg-white px-3 py-2 flex items-center gap-2">
    <button class="flex items-center justify-center w-9 h-9 text-gray-500 hover:text-blue-500 transition">
      <i class="fa-regular fa-face-smile text-lg"></i>
    </button>

    <div class="flex-1 flex items-center bg-gray-100 rounded-full px-3 h-9">
      <input
          ref="messageInput"
          v-model="message.content"
          type="text"
          placeholder="Message"
          class="flex-1 bg-transparent focus:outline-none text-sm"
          :class="message.content.trim() !== '' ? 'text-black' : 'text-gray-700'"
          @keyup.enter="sendMessage"
      />
    </div>

    <button class="flex items-center justify-center w-9 h-9 text-gray-500 hover:text-blue-500 transition">
      <i class="fa-solid fa-paperclip text-lg"></i>
    </button>

    <div class="relative w-9 h-9 flex items-center justify-center">
      <transition name="fade" mode="out-in">
        <button
            v-if="message.content.trim()"
            key="send"
            class="flex items-center justify-center w-full h-full text-blue-500 hover:text-blue-600 transition text-lg"
            @click="sendMessage"
        >
          <i class="fa-solid fa-paper-plane"></i>
        </button>
        <button
            v-else
            key="mic"
            class="flex items-center justify-center w-full h-full text-gray-500 hover:text-blue-500 transition text-lg"
        >
          <i class="fa-solid fa-microphone"></i>
        </button>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  name: "ChatInput",
  data() {
    return {
      message: {
        content: "",
        type: "text"
      }
    };
  },
  methods: {
    sendMessage() {
      if (!this.message.content.trim()) return;

      const newMessage = { ...this.message };
      this.$emit("send", newMessage);

      this.message = { content: "", type: "text" };

      this.$nextTick(() => {
        this.$refs.messageInput.focus();
      });
    }
  }
};
</script>

<style scoped>
.chat-input {
  position: sticky;
  bottom: 0;
}

/* Анимация плавного перехода */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.1s ease, transform 0.1s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
