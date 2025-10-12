<template>
  <div class="chat-input border-t border-gray-200 bg-white px-3 py-2 flex items-center gap-2">
    <!-- Emoji button -->
    <button class="flex items-center justify-center w-9 h-9 text-gray-500 hover:text-blue-500 transition">
      <i class="fa-regular fa-face-smile text-lg"></i>
    </button>

    <!-- Main input area -->
    <div class="flex-1 flex items-center bg-gray-100 rounded-full px-3 h-9" v-if="!isRecording">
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

    <!-- Recording interface -->
    <div class="flex-1 flex items-center bg-red-100 rounded-full px-3 h-9" v-else>
      <div class="flex items-center gap-2 flex-1">
        <div class="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
        <span class="text-red-600 text-sm font-medium">{{ formatTime(recordingDuration) }}</span>
        <div class="flex-1"></div>
        <span class="text-red-600 text-xs">Slide to cancel</span>
      </div>
    </div>

    <!-- File attachment button -->
    <button
        class="flex items-center justify-center w-9 h-9 text-gray-500 hover:text-blue-500 transition"
        @click="toggleAttachMenu"
    >
      <i class="fa-solid fa-paperclip text-lg"></i>
    </button>

    <!-- File attachment menu -->
    <div v-if="showAttachMenu" class="absolute bottom-full right-12 mb-2 bg-white rounded-lg shadow-lg border py-2 min-w-48">
      <button
          @click="selectFile('*')"
          class="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3"
      >
        <i class="fa-solid fa-image text-blue-500"></i>
        <span>Photo</span>
      </button>
      <button
          @click="selectFile('*')"
          class="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3"
      >
        <i class="fa-solid fa-video text-green-500"></i>
        <span>Video</span>
      </button>
      <button
          @click="selectFile('*')"
          class="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-3"
      >
        <i class="fa-solid fa-file text-gray-500"></i>
        <span>Document</span>
      </button>
    </div>

    <!-- Send/Mic button -->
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
            v-else-if="!isRecording"
            key="mic"
            class="flex items-center justify-center w-full h-full text-gray-500 hover:text-blue-500 transition text-lg"
            @mousedown="startRecording"
            @mouseup="stopRecording"
            @mouseleave="cancelRecording"
            @touchstart="startRecording"
            @touchend="stopRecording"
        >
          <i class="fa-solid fa-microphone"></i>
        </button>
        <button
            v-else
            key="stop"
            class="flex items-center justify-center w-full h-full text-red-500 hover:text-red-600 transition text-lg"
            @click="stopRecording"
        >
          <i class="fa-solid fa-stop"></i>
        </button>
      </transition>
    </div>

    <!-- Hidden file input -->
    <input
        ref="fileInput"
        type="file"
        class="hidden"
        @change="handleFileSelect"
        :accept="currentFileAccept"
    />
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
      },
      showAttachMenu: false,
      currentFileAccept: "*",
      // Voice recording
      isRecording: false,
      mediaRecorder: null,
      audioChunks: [],
      recordingDuration: 0,
      recordingTimer: null,
      recordingStartTime: null
    };
  },
  mounted() {
    // Close attach menu when clicking outside
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
    this.cleanupRecording();
  },
  methods: {
    sendMessage() {
      if (!this.message.content.trim()) return;

      const newMessage = { ...this.message };
      this.$emit("send", newMessage);

      this.message = { content: "", type: "text" };

      this.$nextTick(() => {
        this.$refs.messageInput?.focus();
      });
    },

    toggleAttachMenu() {
      this.showAttachMenu = !this.showAttachMenu;
    },

    handleClickOutside(event) {
      if (!this.$el.contains(event.target)) {
        this.showAttachMenu = false;
      }
    },

    selectFile(accept) {
      this.currentFileAccept = accept;
      this.showAttachMenu = false;
      this.$refs.fileInput.click();
    },

    handleFileSelect(event) {
      const file = event.target.files[0];
      if (!file) return;

      console.log('File selected:', {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified
      });

      // Validate file size (example: 50MB limit)
      const maxSize = 50 * 1024 * 1024; // 50MB
      if (file.size > maxSize) {
        alert('File is too large. Maximum size is 50MB.');
        return;
      }

      const fileMessage = {
        content: file.name,
        type: this.getFileType(file),
        file: file,
        size: file.size
      };

      console.log('About to emit fileMessage:', fileMessage);
      this.$emit('send', fileMessage);

      // Reset file input
      event.target.value = '';
    },

    getFileType(file) {
      if (file.type.startsWith('image/')) return 'photo';
      if (file.type.startsWith('video/')) return 'video';
      if (file.type.startsWith('audio/')) return 'audio';
      return 'file';
    },

    // Voice recording methods
    async startRecording() {
      if (this.isRecording) return;

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });

        this.mediaRecorder = new MediaRecorder(stream, {
          mimeType: 'audio/webm;codecs=opus'
        });

        this.audioChunks = [];
        this.isRecording = true;
        this.recordingStartTime = Date.now();
        this.recordingDuration = 0;

        this.mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            this.audioChunks.push(event.data);
          }
        };

        this.mediaRecorder.onstop = () => {
          this.processRecording();
        };

        this.mediaRecorder.start();
        this.startTimer();

      } catch (error) {
        console.error('Error starting recording:', error);
        this.isRecording = false;
      }
    },

    stopRecording() {
      if (!this.isRecording || !this.mediaRecorder) return;

      this.mediaRecorder.stop();
      this.mediaRecorder.stream.getTracks().forEach(track => track.stop());
      this.cleanupRecording();
    },

    cancelRecording() {
      if (!this.isRecording) return;

      this.mediaRecorder?.stop();
      this.mediaRecorder?.stream.getTracks().forEach(track => track.stop());
      this.audioChunks = [];
      this.cleanupRecording();
    },

    processRecording() {
      if (this.audioChunks.length === 0) return;

      const audioBlob = new Blob(this.audioChunks, { type: 'audio/webm;codecs=opus' });

      // Create a file-like object
      const audioFile = new File([audioBlob], `voice_${Date.now()}.webm`, {
        type: 'audio/webm;codecs=opus'
      });

      const duration = Math.floor((Date.now() - this.recordingStartTime) / 1000);

      const voiceMessage = {
        content: "Voice message",
        type: "audio",
        file: audioFile,
        duration: duration,
        size: audioBlob.size
      };

      this.$emit("send", voiceMessage);
    },

    startTimer() {
      this.recordingTimer = setInterval(() => {
        this.recordingDuration = Math.floor((Date.now() - this.recordingStartTime) / 1000);
      }, 100);
    },

    cleanupRecording() {
      this.isRecording = false;
      this.mediaRecorder = null;
      this.audioChunks = [];
      this.recordingDuration = 0;

      if (this.recordingTimer) {
        clearInterval(this.recordingTimer);
        this.recordingTimer = null;
      }
    },

    formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
  }
};
</script>

<style scoped>
.chat-input {
  position: sticky;
  bottom: 0;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.1s ease, transform 0.1s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-pulse {
  animation: pulse 1s infinite;
}
</style>