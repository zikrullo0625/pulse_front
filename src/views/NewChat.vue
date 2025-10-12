<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Header -->
    <div class="sticky top-0 z-30 bg-white shadow-sm">
      <div class="flex items-center justify-between px-4 h-14">
        <button
            @click="goBack"
            class="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <i class="fa-solid fa-arrow-left text-gray-700 text-xl"></i>
        </button>

        <h1 class="text-lg font-semibold text-gray-900">
          {{ headerTitle }}
        </h1>

        <button
            v-if="currentStep === 'setup'"
            @click="createChat"
            :disabled="!chatName.trim()"
            class="text-blue-500 font-medium px-2 py-1 rounded-md transition-all"
            :class="chatName.trim() ? 'hover:bg-blue-50' : 'opacity-50 cursor-not-allowed'"
        >
          Создать
        </button>
        <div v-else class="w-10"></div>
      </div>
    </div>

    <!-- Content -->
    <div class="pb-6">
      <!-- Step 1: Choose Type (Group or Channel) -->
      <div v-if="currentStep === 'type'" class="mt-2 bg-white">
        <div class="px-4 py-2 border-b border-gray-100">
          <h2 class="text-sm font-medium text-blue-500">ВЫБЕРИТЕ ТИП ЧАТА</h2>
        </div>

        <div class="divide-y divide-gray-100">
          <!-- Group -->
          <button
              @click="selectType('group')"
              class="w-full py-4 px-4 flex items-center hover:bg-gray-50 transition-colors"
          >
            <div class="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
              <i class="fa-solid fa-users text-blue-500 text-xl"></i>
            </div>
            <div class="flex-1 ml-4 text-left">
              <div class="font-semibold text-gray-900">Группа</div>
              <div class="text-sm text-gray-500 mt-0.5">Создайте группу для общения с друзьями</div>
            </div>
            <i class="fa-solid fa-chevron-right text-gray-400 ml-3"></i>
          </button>

          <!-- Channel -->
          <button
              @click="selectType('channel')"
              class="w-full py-4 px-4 flex items-center hover:bg-gray-50 transition-colors"
          >
            <div class="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
              <i class="fa-solid fa-bullhorn text-green-500 text-xl"></i>
            </div>
            <div class="flex-1 ml-4 text-left">
              <div class="font-semibold text-gray-900">Канал</div>
              <div class="text-sm text-gray-500 mt-0.5">Создайте канал для публикаций</div>
            </div>
            <i class="fa-solid fa-chevron-right text-gray-400 ml-3"></i>
          </button>
        </div>
      </div>

      <!-- Step 2: Choose Privacy (Public or Private) -->
      <div v-else-if="currentStep === 'privacy'">
        <div class="mt-2 bg-white">
          <div class="px-4 py-2 border-b border-gray-100">
            <h2 class="text-sm font-medium text-blue-500">ВЫБЕРИТЕ ТИП ПРИВАТНОСТИ</h2>
          </div>

          <div class="divide-y divide-gray-100">
            <!-- Public -->
            <button
                @click="selectPrivacy('public')"
                class="w-full py-4 px-4 flex items-center hover:bg-gray-50 transition-colors"
            >
              <div class="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                <i class="fa-solid fa-globe text-green-500 text-xl"></i>
              </div>
              <div class="flex-1 ml-4 text-left">
                <div class="font-semibold text-gray-900">
                  {{ isGroup ? 'Публичная группа' : 'Публичный канал' }}
                </div>
                <div class="text-sm text-gray-500 mt-0.5">
                  {{ isGroup
                    ? 'Любой может найти и присоединиться к группе'
                    : 'Любой может найти и подписаться на канал'
                  }}
                </div>
              </div>
              <i class="fa-solid fa-chevron-right text-gray-400 ml-3"></i>
            </button>

            <!-- Private -->
            <button
                @click="selectPrivacy('private')"
                class="w-full py-4 px-4 flex items-center hover:bg-gray-50 transition-colors"
            >
              <div class="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
                <i class="fa-solid fa-lock text-orange-500 text-xl"></i>
              </div>
              <div class="flex-1 ml-4 text-left">
                <div class="font-semibold text-gray-900">
                  {{ isGroup ? 'Приватная группа' : 'Приватный канал' }}
                </div>
                <div class="text-sm text-gray-500 mt-0.5">
                  {{ isGroup
                    ? 'Присоединиться можно только по приглашению'
                    : 'Подписаться можно только по приглашению'
                  }}
                </div>
              </div>
              <i class="fa-solid fa-chevron-right text-gray-400 ml-3"></i>
            </button>
          </div>
        </div>

        <!-- Info Block -->
        <div class="mt-4 mx-4 p-4 bg-blue-50 rounded-lg">
          <div class="flex items-start">
            <i class="fa-solid fa-info-circle text-blue-500 mt-0.5"></i>
            <div class="ml-3 text-sm text-gray-700">
              <span v-if="isGroup">
                В группе участники могут свободно общаться. Администраторы могут управлять участниками и настройками.
              </span>
              <span v-else>
                В канале только администраторы могут публиковать сообщения. Подписчики могут только читать и комментировать.
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Step 3: Setup Name and Photo -->
      <div v-else-if="currentStep === 'setup'">
        <!-- Avatar Section -->
        <div class="bg-white">
          <div class="flex flex-col items-center py-6">
            <div class="relative group">
              <div class="w-32 h-32 rounded-full overflow-hidden bg-gray-200 ring-4 ring-white shadow-lg">
                <img
                    v-if="chatAvatar"
                    :src="chatAvatar"
                    class="w-full h-full object-cover"
                />
                <div v-else class="w-full h-full flex items-center justify-center bg-gray-100">
                  <i :class="selectedType === 'group' ? 'fa-solid fa-users' : 'fa-solid fa-bullhorn'" class="text-gray-400 text-4xl"></i>
                </div>
              </div>

              <!-- Camera overlay -->
              <label
                  for="avatar-input"
                  class="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/40 flex items-center justify-center cursor-pointer transition-all duration-200"
              >
                <div class="opacity-0 group-hover:opacity-100 transition-opacity">
                  <i class="fa-solid fa-camera text-white text-2xl"></i>
                </div>
              </label>

              <!-- Delete button -->
              <button
                  v-if="chatAvatar"
                  @click="removeAvatar"
                  class="absolute -bottom-1 -right-1 w-9 h-9 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200"
              >
                <i class="fa-solid fa-trash text-red-500 text-sm"></i>
              </button>

              <input
                  id="avatar-input"
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change="handleAvatarChange"
              />
            </div>

            <p class="text-blue-500 text-sm mt-3 font-medium">Добавить фото</p>
          </div>
        </div>

        <!-- Form Fields -->
        <div class="mt-2 bg-white">
          <div class="px-4 divide-y divide-gray-100">
            <!-- Name -->
            <div class="py-3">
              <label class="text-xs text-gray-500 font-medium">
                {{ isGroup ? 'Название группы' : 'Название канала' }}
              </label>
              <input
                  v-model="chatName"
                  type="text"
                  :placeholder="isGroup ? 'Введите название группы' : 'Введите название канала'"
                  class="w-full mt-1 text-base text-gray-900 outline-none placeholder-gray-400"
              />
            </div>

            <!-- Description -->
            <div class="py-3">
              <label class="text-xs text-gray-500 font-medium">Описание</label>
              <textarea
                  v-model="chatDescription"
                  placeholder="Добавьте описание (необязательно)"
                  rows="3"
                  class="w-full mt-1 text-base text-gray-900 outline-none placeholder-gray-400 resize-none"
              ></textarea>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading overlay -->
    <transition name="fade">
      <div v-if="loading" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
        <div class="bg-white rounded-2xl p-6 shadow-xl">
          <div class="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: "NewChat",
  data() {
    return {
      currentStep: 'type', // 'type', 'privacy', 'setup'
      selectedType: null,  // 'group' или 'channel'
      selectedPrivacy: null, // 'public' или 'private'
      chatName: '',
      chatDescription: '',
      chatAvatar: null,
      avatarFile: null,
      loading: false
    };
  },
  computed: {
    isGroup() {
      return this.selectedType === 'group';
    },
    headerTitle() {
      if (this.currentStep === 'type') return 'Новый чат';
      if (this.currentStep === 'privacy') {
        return this.isGroup ? 'Новая группа' : 'Новый канал';
      }
      return this.isGroup ? 'Новая группа' : 'Новый канал';
    }
  },
  methods: {
    goBack() {
      if (this.currentStep === 'setup') {
        this.currentStep = 'privacy';
      } else if (this.currentStep === 'privacy') {
        this.currentStep = 'type';
        this.selectedType = null;
      } else {
        this.$router.back();
      }
    },
    selectType(type) {
      this.selectedType = type;
      this.currentStep = 'privacy';
    },
    selectPrivacy(privacy) {
      this.selectedPrivacy = privacy;
      this.currentStep = 'setup';
    },
    handleAvatarChange(e) {
      const file = e.target.files[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          this.$toast?.error("Размер файла не должен превышать 5 МБ");
          return;
        }
        this.avatarFile = file;
        this.chatAvatar = URL.createObjectURL(file);
      }
    },
    removeAvatar() {
      this.chatAvatar = null;
      this.avatarFile = null;
    },
    createChat() {
      if (!this.chatName.trim()) {
        this.$toast?.error('Введите название');
        return;
      }

      this.loading = true;

      const formData = new FormData();
      formData.append('type', this.selectedType);
      formData.append('privacy', this.selectedPrivacy);
      formData.append('name', this.chatName);
      if (this.chatDescription) {
        formData.append('description', this.chatDescription);
      }
      if (this.avatarFile) {
        formData.append('avatar', this.avatarFile);
      }

      this.$api.post('/conversation', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      }).then(response => {
        this.$toast?.success(this.isGroup ? 'Группа создана' : 'Канал создан');
        this.$router.push(`/chat/${response.data.id}`);
      }).catch(error => {
        console.error('Ошибка создания чата:', error);
        this.$toast?.error('Не удалось создать чат');
      }).finally(() => {
        this.loading = false;
      });
    }
  }
};
</script>

<style scoped>
* {
  -webkit-tap-highlight-color: transparent;
}

button {
  -webkit-tap-highlight-color: transparent;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>