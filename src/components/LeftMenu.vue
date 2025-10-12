<template>
  <div>
    <transition name="fade">
      <div
          v-if="isOpen"
          class="fixed inset-0 bg-black/50 z-40"
          @click="close"
      ></div>
    </transition>

    <transition name="slide">
      <div
          v-if="isOpen"
          class="fixed left-0 top-0 h-full w-72 bg-white z-50 shadow-2xl flex flex-col"
      >
        <div class="bg-blue-500 p-4 pb-6">
          <div class="flex items-start justify-between mb-4">
            <div
                class="w-16 h-16 rounded-full bg-gray-300 bg-cover bg-center"
                :style="{ backgroundImage: `url(${encodeURI(user.avatar_url)})` }"
            ></div>
            <button
                @click="toggleTheme"
                class="text-white/90 hover:text-white transition-colors mt-2"
            >
              <i class="fa-solid fa-moon text-xl"></i>
            </button>
          </div>

          <div class="text-white">
            <p class="font-semibold text-lg">{{ user.name }}</p>
            <p class="text-white/80 text-sm">{{ user.email }}</p>
          </div>
        </div>

        <!-- Menu Items -->
        <div class="flex-1 overflow-y-auto">
          <div class="py-2">
            <button
                v-for="(item, index) in menuItems"
                :key="index"
                @click="handleItemClick(item)"
                class="w-full flex items-center gap-6 px-6 py-3.5 hover:bg-gray-100 transition-colors"
                :class="{ 'border-b border-gray-100': item.divider }"
            >
              <i
                  :class="item.icon"
                  class="text-gray-600 text-xl w-6 text-center"
              ></i>
              <span class="text-gray-800 text-base">{{ item.label }}</span>

              <span
                  v-if="item.badge"
                  class="ml-auto bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full"
              >
                {{ item.badge }}
              </span>
            </button>
          </div>
        </div>

        <div class="border-t border-gray-200 p-4">
          <p class="text-gray-400 text-sm text-center">Версия 1.0.0</p>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'DrawerMenu',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    user: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      isOpen: false,
      menuItems: [
        {
          icon: 'fa-solid fa-user-group',
          label: 'Новая группа',
          action: 'new-group'
        },
        {
          icon: 'fa-solid fa-user-plus',
          label: 'Контакты',
          action: 'contacts'
        },
        {
          icon: 'fa-solid fa-phone',
          label: 'Звонки',
          action: 'calls',
          badge: '2'
        },
        {
          icon: 'fa-solid fa-bookmark',
          label: 'Избранное',
          action: 'saved',
          divider: true
        },
        {
          icon: 'fa-solid fa-gear',
          label: 'Настройки',
          action: 'settings',
          link: 'my-profile'
        },
        {
          icon: 'fa-solid fa-moon',
          label: 'Ночной режим',
          action: 'night-mode'
        },
        {
          icon: 'fa-solid fa-circle-question',
          label: 'Помощь',
          action: 'help'
        },
        {
          icon: 'fa-solid fa-right-from-bracket',
          label: 'Выйти',
          action: 'logout',
          divider: true
        }
      ]
    };
  },
  watch: {
    visible(val) {
      this.isOpen = val;
    },
    isOpen(val) {
      this.$emit('update:visible', val);

      if (val) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }
  },
  methods: {
    open() {
      this.isOpen = true;
    },
    close() {
      this.isOpen = false;
    },
    toggle() {
      this.isOpen = !this.isOpen;
    },
    handleItemClick(item) {
      this.$emit('menu-click', item.action);

      if (item.link) {
        this.$router.push(item.link);
      }

      this.close();
    },
    toggleTheme() {
      this.$emit('toggle-theme');
    }
  },
  mounted() {
    if (this.visible) {
      this.open();
    }

    console.log(this.user)
  },
  beforeDestroy() {
    document.body.style.overflow = '';
  }
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}

.slide-enter-to,
.slide-leave-from {
  transform: translateX(0);
}

* {
  -webkit-tap-highlight-color: transparent;
}

button {
  outline: none;
  -webkit-user-select: none;
  user-select: none;
}

.overflow-y-auto::-webkit-scrollbar {
  width: 4px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: transparent;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 2px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: #a0aec0;
}
</style>