<template>
  <div class="w-full h-16 bg-white flex items-center px-4 gap-4">
    <!-- Кнопка назад -->
    <i class="fa-solid fa-chevron-left text-[1.2rem] cursor-pointer" @click="redirectTo('/')"></i>

    <!-- Аватар -->
    <div
        class="w-10 h-10 rounded-full bg-cover bg-center"
        :style="{ backgroundImage: `url(${displayAvatar})` }"
    ></div>

    <!-- Имя и статус / количество участников -->
    <div>
      <p class="text-md text-gray-900 leading-tight font-bold">{{ displayName }}</p>
      <p class="text-sm text-gray-700 leading-tight">{{ displayStatus }}</p>
    </div>

    <!-- Меню ⋮ -->
    <div class="ml-auto rounded-full w-10 h-10 flex items-center justify-center cursor-pointer">
      <div class="flex flex-col justify-between gap-y-0.5">
        <span class="w-1.5 h-1.5 bg-black rounded-full"></span>
        <span class="w-1.5 h-1.5 bg-black rounded-full"></span>
        <span class="w-1.5 h-1.5 bg-black rounded-full"></span>
      </div>
    </div>
  </div>
</template>

<script>
import defaultAvatar from '@/assets/avatar.png';

export default {
  name: 'ChatHeader',
  props: {
    conversation: {
      type: [Object, Array],
      required: true
    }
  },
  data() {
    return {
      defaultAvatar
    };
  },
  computed: {
    isUser() {
      return this.conversation.type === 'private';
    },
    isGroup() {
      return this.conversation.type !== 'private';
    },
    displayName() {
      return this.conversation.name || 'Без имени';
    },
    displayAvatar() {
      return this.conversation.avatar_url || this.defaultAvatar;
    },
    displayStatus() {
      if (this.isUser) {
        return this.conversation.status === 'online' ? 'В сети' : 'Не в сети';
      }
      if (this.isGroup) {
        return `${this.conversation.users?.length || 0} участников`;
      }
      return '';
    }
  },
  methods: {
    redirectTo(url) {
      this.$router.push(url);
    }
  },
  mounted() {
    console.log(this.conversation);
  }
};
</script>

<style scoped>
/* Можно добавить курсор и анимацию при наведении */
.cursor-pointer {
  cursor: pointer;
}
</style>