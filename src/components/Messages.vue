<template>
  <div class="space-y-2 p-4">
    <div v-if="!messages.length" class="flex items-center justify-center h-full ">
      <span class="text-gray-400 italic">Сообщений пока нет</span>
    </div>

    <div v-else>
    <div v-for="(group, groupIndex) in messageGroups" :key="groupIndex" class="message-group">
      <div
          v-if="group.showDate"
          class="date-divider px-4 py-1 rounded-xl border border-gray-300/50 bg-white/60 relative"
      >
        <span class="relative z-9 text-gray-700 font-semibold">
          {{ formatDate(group.date) }}
        </span>
      </div>

      <div :class="groupClass(group.isMine)">
        <div
            v-for="(message, messageIndex) in group.messages"
            :key="message.id || messageIndex"
            :class="messageBubbleClass(message, group.isMine, messageIndex, group.messages.length)"
        >
          <template v-if="message.type === 'text'">
            {{ message.content }}
          </template>

          <template v-else-if="message.files && message.type === 'photo'">
            <img
                :src="message.files?.[0]?.url"
                class="media-image"
                @click="downloadFile(message.files?.[0])"
            />
          </template>

          <template v-else-if="message.files && message.type === 'video'">
            <video :src="message.files?.[0]?.url" class="media-video" controls autoplay muted />
          </template>

          <template v-else-if="message.files && message.type === 'audio'">
            <audio
                :src="message.files?.[0]?.url"
                controls
                :class="[
                  'media-audio',
                  message.user_id === currentUserId ? 'my' : 'him'
                ]"
            />
          </template>

          <template v-else-if="message.files && message.type === 'file'">
            <div
                @click="downloadFile(message.files?.[0])"
                class="file-message flex items-center space-x-2 rounded-lg cursor-pointer"
            >
              <i class="fa-solid fa-file text-gray-600 text-lg"></i>
              <span class="text-gray-800 truncate max-w-xs">{{ message.files?.[0]?.name }}</span>
            </div>
          </template>


          <template v-else>
            <span>Unsupported type</span>
          </template>
        </div>


        <div v-if="group.messages.length" :class="timeClass(group.isMine)">
          {{ formatTime(group.messages[group.messages.length - 1].created_at) }}
        </div>
      </div>
    </div>
    </div>
    <div ref="scrollAnchor"></div>
  </div>
</template>

<script>
export default {
  name: "Messages",
  props: {
    messages: {
      type: Array,
      required: true
    },
    currentUserId: {
      type: Number,
      required: true
    }
  },
  computed: {
    messageGroups() {
      if (!this.messages.length) return [];

      const msgs = [...this.messages].sort((a, b) => a.created_at - b.created_at);

      const groups = [];
      let currentGroup = null;
      let lastDateKey = null;

      for (const message of msgs) {
        const isMine = message.user_id === this.currentUserId;

        const ts = typeof message.created_at === 'number' && String(message.created_at).length === 10
            ? message.created_at * 1000
            : message.created_at;

        const d = new Date(ts);

        const dateKey = d.toDateString();
        const minuteKey =
            d.getFullYear() + '-' +
            String(d.getMonth() + 1).padStart(2, '0') + '-' +
            String(d.getDate()).padStart(2, '0') + ' ' +
            String(d.getHours()).padStart(2, '0') + ':' +
            String(d.getMinutes()).padStart(2, '0');

        const showDate = dateKey !== lastDateKey;

        const needNewGroup =
            !currentGroup ||
            currentGroup.isMine !== isMine ||
            currentGroup.minuteKey !== minuteKey ||
            showDate;

        if (needNewGroup) {
          currentGroup = {
            isMine,
            messages: [message],
            lastTimestamp: ts,
            date: d,
            showDate,
            minuteKey
          };
          groups.push(currentGroup);
        } else {
          currentGroup.messages.push(message);
          currentGroup.lastTimestamp = ts;
        }

        if (showDate) lastDateKey = dateKey;
      }

      return groups;
    }
  },
  mounted() {
    this.scrollToDown()
  },
  updated() {
    this.scrollToDown()
  },
  methods: {
    async downloadFile(file) {
      try {
        const res = await fetch(file.url, { mode: 'cors' });
        const blob = await res.blob();
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(link.href);
      } catch (e) {
        console.error('Не удалось скачать файл:', e);
      }
    },
    messageBubbleClass(message, isMine, messageIndex, totalInGroup) {
      if (['image', 'video', 'audio'].includes(message.type)) {
        return "my-1";
      }

      let base = "px-4 py-2 max-w-xs break-words text-base leading-snug shadow-sm transition";

      if (isMine) {
        base += " bg-blue-500 text-white ";
      } else {
        base += " bg-white text-black shadow-md ";
      }

      if (totalInGroup === 1) {
        base += " rounded-2xl";
      } else if (messageIndex === 0) {
        base += isMine ? " rounded-2xl rounded-br-sm" : " rounded-2xl rounded-bl-sm";
      } else if (messageIndex === totalInGroup - 1) {
        base += isMine ? " rounded-2xl rounded-tr-sm" : " rounded-2xl rounded-tl-sm";
      } else {
        base += isMine ? " rounded-2xl rounded-r-sm" : " rounded-2xl rounded-l-sm";
      }

      if (messageIndex > 0) {
        base += " mt-1";
      }

      return base;
    },
    scrollToDown() {
      this.$nextTick(() => {
        const anchor = this.$refs.scrollAnchor;
        if (anchor) {
          anchor.scrollIntoView({ behavior: 'smooth' });
        }
      });
    },

    getDateKey(date) {
      return date.toDateString();
    },

    isTimeGapTooLarge(lastTimestamp, currentTimestamp) {
      const diff = new Date(currentTimestamp) - new Date(lastTimestamp);
      return diff > 60 * 1000;
    },

    formatDate(date) {
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      const messageDate = new Date(date);

      if (messageDate.toDateString() === today.toDateString()) {
        return 'Сегодня';
      } else if (messageDate.toDateString() === yesterday.toDateString()) {
        return 'Вчера';
      } else {
        return messageDate.toLocaleDateString('ru-RU', {
          day: 'numeric',
          month: 'long',
          year: messageDate.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
        });
      }
    },

    formatTime(timestamp) {
      const date = new Date(timestamp);
      date.setHours(date.getHours() + 19);

      return date.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
      });
    },

    groupClass(isMine) {
      return `message-group-container ${isMine ? 'mine' : 'theirs'}`;
    },

    messageClass(message, isMine, messageIndex, totalInGroup) {
      let base =
          "px-4 py-2 max-w-xs break-words text-base leading-snug shadow-sm transition";

      if (isMine) {
        base += " bg-blue-500 text-white ";
      } else {
        base += " bg-white text-black shadow-md ";
      }

      if (totalInGroup === 1) {
        base += " rounded-2xl";
      } else if (messageIndex === 0) {
        base += isMine
            ? " rounded-2xl rounded-br-sm"
            : " rounded-2xl rounded-bl-sm";
      } else if (messageIndex === totalInGroup - 1) {
        base += isMine
            ? " rounded-2xl rounded-tr-sm"
            : " rounded-2xl rounded-tl-sm";
      } else {
        base += isMine ? " rounded-2xl rounded-r-sm" : " rounded-2xl rounded-l-sm";
      }

      if (messageIndex > 0) {
        base += " mt-1";
      }

      return base;
    },

    timeClass(isMine) {
      return `text-xs text-gray-400 mt-1 px-1 ${
          isMine ? "text-right" : "text-left"
      }`;
    }
  }
};
</script>

<style scoped>
.message-group {
  display: flex;
  flex-direction: column;
}

.date-divider {
  text-align: center;
  color: black;
  font-size: 0.875rem;
  margin: 16px auto 8px auto;
  position: relative;
  display: inline-block;
  overflow: hidden;
}
.media-image,
.media-video {
  max-width: 250px;
  display: block;
}
.file-message {
  display: flex;
  align-items: center;
  max-width: 250px;
  padding: 6px 10px;
  transition: background 0.2s;
}

.file-message:hover {
  background-color: #e5e7eb;
}

.file-message svg {
  flex-shrink: 0;
}

.media-audio {
  width: 250px;
  margin-top: 4px;
}

.my::-webkit-media-controls-play-button,
.my::-webkit-media-controls-panel {
  background-color: #2b7fff;
}

.him::-webkit-media-controls-play-button,
.him::-webkit-media-controls-panel {
  background-color: #fff;
}

.date-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background-color: #e5e5e5;
  z-index: -2;
}

.message-group-container {
  display: flex;
  flex-direction: column;
  max-width: 75%;
}

.message-group-container.mine {
  align-self: flex-end;
  align-items: flex-end;
}

.message-group-container.theirs {
  align-self: flex-start;
  align-items: flex-start;
}

img, video {
  max-width: 250px;
  border-radius: 12px;
}

audio {
  width: 200px;
}
</style>
