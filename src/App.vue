<template>
  <div class="h-screen w-screen relative">
    <transition name="fade" appear>
      <div
          v-if="loading"
          class="absolute inset-0 flex items-center justify-center bg-[#2b7fff] z-50"
      >
        <img :src="logo" alt="Logo" class="w-32 h-32 rounded-2xl" />
      </div>
    </transition>

    <div class="h-full w-full">
      <router-view />
    </div>
  </div>
</template>

<script>
import logoImg from '@/assets/logo.svg'

export default {
  name: "App",
  data() {
    return {
      loading: false,
      logo: logoImg
    }
  },
  methods: {
    updateUserStatus(status) {
      this.$api.post('/update-user-status', { status })
    }
  },
  mounted() {
    this.updateUserStatus('online');

    window.addEventListener('beforeunload', () => {
      this.$api.post('/update-user-status', { status })
    });
  },
  beforeUnmount() {
    this.updateUserStatus('offline');
  }
}
</script>

<style scoped>
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
.fade-enter-to, .fade-leave-from {
  opacity: 1;
}
</style>