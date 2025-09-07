<template>
  <div
      class="w-full min-h-screen bg-fixed bg-cover bg-center"
      :style="{ backgroundImage: `url(${bg1})` }"
  >
    <ChatHeader class="fixed top-0 left-0 z-10" :user="chatWith" />

    <div class="pt-20">
      <Messages :messages="messages" :current-user-id="1" ref="messagesRef" />
    </div>

    <ChatInput class="z-10" @send="handleSendMessage" />
  </div>
</template>



<script>
import ChatHeader from "@/components/ChatHeader.vue";
import bg1 from "@/assets/bg1.jpg";
import Messages from "@/components/Messages.vue";
import ChatInput from "@/components/ChatInput.vue";

export default {
  components: {ChatInput, Messages, ChatHeader },
  data() {
    return {
      bg1,
      chatWith: {
        name: 'Muhammadali',
        status: 'Online',
        avatar: 'https://t4.ftcdn.net/jpg/02/01/78/01/360_F_201780104_hetXS26W8alnsbDKbpnr4sVizJfiO12w.jpg  ',
      },
      messages: [
        // Вчерашние текстовые сообщения
        { content: 'Привет! Как дела?', type: 'text', timestamp: new Date(new Date().setDate(new Date().getDate() - 1)).getTime() - 3600000, user: {id: 1} },
        { content: 'Привет! Всё отлично, а у тебя?', type: 'text', timestamp: new Date(new Date().setDate(new Date().getDate() - 1)).getTime() - 3500000, user: {id: 2} },
        { content: 'Нормально, спасибо!', type: 'text', timestamp: new Date(new Date().setDate(new Date().getDate() - 1)).getTime() - 3400000, user: {id: 1} },

        // Текущие текстовые и медиа-сообщения
        { content: 'Смотри, какая фотка!', type: 'text', timestamp: Date.now() - 600000, user: {id: 1} },
        { content: { name: 'photo1.jpg', url: 'https://t4.ftcdn.net/jpg/02/01/78/01/360_F_201780104_hetXS26W8alnsbDKbpnr4sVizJfiO12w.jpg' }, type: 'image', timestamp: Date.now() - 590000, user: {id: 1} },
        { content: 'А это короткое видео', type: 'text', timestamp: Date.now() - 580000, user: {id: 2} },
        { content: { name: 'video1.mp4', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' }, type: 'video', timestamp: Date.now() - 570000, user: {id: 2} },
        { content: 'Вот аудио сообщение', type: 'text', timestamp: Date.now() - 560000, user: {id: 1} },
        { content: { name: 'audio1.mp3', url: 'https://github.com/rafaelreis-hotmart/Audio-Sample-files/raw/master/sample.mp3' }, type: 'audio', timestamp: Date.now() - 550000, user: {id: 1} },
        { content: { name: 'audio2.mp3', url: 'https://github.com/rafaelreis-hotmart/Audio-Sample-files/raw/master/sample.mp3' }, type: 'audio', timestamp: Date.now() - 550000, user: {id: 2} },

        // Совсем новое сообщение
        { content: 'Хаха, круто!', type: 'text', timestamp: Date.now() - 300000, user: {id: 2} },
        { content: { name: 'photo2.jpg', url: 'https://t4.ftcdn.net/jpg/02/01/78/01/360_F_201780104_hetXS26W8alnsbDKbpnr4sVizJfiO12w.jpg' }, type: 'image', timestamp: Date.now() - 290000, user: {id: 2} },
        {
          type: "file",
          content: {
            name: "example.jpeg",
            url: "https://t4.ftcdn.net/jpg/02/01/78/01/360_F_201780104_hetXS26W8alnsbDKbpnr4sVizJfiO12w.jpg"
          },
          user: { id: 2 },
          timestamp: "2025-09-07T09:00:00Z"
        }
      ]
    };
  },
  methods: {
    handleSendMessage(message) {
      this.messages.push({
        content: message.content,
        timestamp: new Date(),
        user: {id: 1},
        type: message.type
      })
    },
  }
};
</script>
