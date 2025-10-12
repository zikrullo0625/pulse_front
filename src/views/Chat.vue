<template>
  <div
      class="w-full h-screen flex flex-col bg-fixed bg-cover bg-center"
      :style="{ backgroundImage: `url(${bg1})` }"
  >
    <ChatHeader
        v-if="headerConversation"
        class="fixed top-0 left-0 z-10 w-full"
        :conversation="headerConversation"
    />

    <div class="flex-1 overflow-y-auto pt-20  px-2">
      <Messages :messages="messages" :current-user-id="currentUserId" ref="messagesRef"/>
    </div>

    <ChatInput
        class="fixed bottom-0 left-0 w-full z-10"
        @send="handleSendMessage"
    />
  </div>
</template>

<script>
import ChatHeader from "@/components/ChatHeader.vue";
import bg1 from "@/assets/bg1.jpg";
import Messages from "@/components/Messages.vue";
import ChatInput from "@/components/ChatInput.vue";
import {echo} from "@/echo.js";

export default {
  components: { ChatInput, Messages, ChatHeader },
  props: ["conversation_id"],
  data() {
    return {
      bg1,
      chatWith: {},
      messages: [],
      conversation: {},
      currentUserId: parseInt(localStorage.getItem("current_user_id")),
    };
  },
  mounted() {
    this.initializePusher();
    this.getConversation();
  },
  computed: {
    headerConversation() {
      if (this.conversation && this.conversation.type && this.conversation.type !== 'private') {
        return this.conversation;
      }
      if (this.chatWith && this.chatWith.id) {
        return this.chatWith;
      }
      return null;
    }
  },
  methods: {
    initializePusher() {
      echo.private('chat.' + this.conversation_id)
          .listen('.message-event', (e) => {
              if (typeof this[e.message.event_type] === 'function') {
                this[e.message.event_type](e.message);
              } else {
                console.warn(`Handler ${e.message.event_type} not found`, e);
              }
          });
      echo.channel('users')
          .listen('UserStatusUpdated', (e) => {
            if (e.user.id === this.chatWith.id) {
              console.log(this.chatWith.status = e.user.status);
            }
          });
    },
    updateSendMessage(message) {
      this.messages.push(message)
    },
    getConversation() {
      this.$api.get(`/get-conversation`, { conversation_id: this.conversation_id })
          .then((res) => {
            this.conversation = res.data.conversation;
            this.chatWith = res.data.conversation.users
                .find(u => u.id !== parseInt(this.currentUserId));
            console.log(this.chatWith)
            console.log(res.data.conversation)

            this.messages = res.data.conversation.messages;
          });
    },
    async handleSendMessage(message) {
      try {
        console.log('Sending message:', message);

        const formData = new FormData();
        formData.append('conversation_id', this.conversation_id);
        formData.append('content', message.content);
        formData.append('type', message.type);
        formData.append('event_type', 'updateSendMessage');

        // File handling with better validation
        if (message.file && message.file instanceof File) {
          console.log('Appending file:', {
            name: message.file.name,
            size: message.file.size,
            type: message.file.type
          });
          formData.append('file', message.file, message.file.name);
        }

        if (message.duration) {
          formData.append('duration', message.duration);
        }

        if (message.size) {
          formData.append('size', message.size);
        }

        for (const [k, v] of formData.entries()) {
          console.log('FormData entry:', k, v);
        }

        const response = await this.$api.post(`/send-message`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
        });

        this.messages.push(response.data.message);

      } catch (error) {
        console.error('Error sending message:', error);
        if (error.response) {
          console.error('Error response:', error.response.data);
        }
      }
    },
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
