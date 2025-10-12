<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Header -->
    <div class="sticky top-0 z-30 bg-white shadow-sm">
      <div class="flex items-center justify-between px-4 h-14">
        <button
            @click="$router.back()"
            class="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <i class="fa-solid fa-arrow-left text-gray-700 text-xl"></i>
        </button>

        <h1 class="text-lg font-semibold text-gray-900">Редактировать профиль</h1>

        <button
            @click="saveProfile"
            :disabled="!hasChanges"
            class="text-blue-500 font-medium px-2 py-1 rounded-md transition-all"
            :class="hasChanges ? 'hover:bg-blue-50' : 'opacity-50 cursor-not-allowed'"
        >
          Готово
        </button>
      </div>
    </div>

    <!-- Content -->
    <div class="pb-6">
      <!-- Avatar Section -->
      <div class="bg-white">
        <div class="flex flex-col items-center py-6">
          <div class="relative group">
            <div class="w-32 h-32 rounded-full overflow-hidden bg-gray-200 ring-4 ring-white shadow-lg">
              <img
                  :src="avatarUrl"
                  class="w-full h-full object-cover"
                  @error="handleImageError"
              />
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
                v-if="avatarUrl !== defaultAvatar"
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

          <p class="text-blue-500 text-sm mt-3 font-medium">Изменить фото</p>
        </div>
      </div>

      <!-- Form Fields -->
      <div class="mt-2 bg-white">
        <div class="px-4 divide-y divide-gray-100">
          <!-- Name -->
          <div class="py-3">
            <label class="text-xs text-gray-500 font-medium">Имя</label>
            <input
                v-model="name"
                type="text"
                placeholder="Введите ваше имя"
                class="w-full mt-1 text-base text-gray-900 outline-none placeholder-gray-400"
                @input="trackChanges"
            />
          </div>

          <!-- Username -->
          <div class="py-3">
            <label class="text-xs text-gray-500 font-medium">Имя пользователя</label>
            <div class="flex items-center mt-1">
              <span class="text-gray-400 mr-1">@</span>
              <input
                  v-model="username"
                  type="text"
                  placeholder="username"
                  class="flex-1 text-base text-gray-900 outline-none placeholder-gray-400"
                  @input="trackChanges"
              />
            </div>
            <p v-if="usernameError" class="text-red-500 text-xs mt-1">{{ usernameError }}</p>
          </div>

          <!-- Bio -->
          <div class="py-3">
            <label class="text-xs text-gray-500 font-medium">О себе</label>
            <textarea
                v-model="description"
                placeholder="Расскажите немного о себе"
                rows="3"
                class="w-full mt-1 text-base text-gray-900 outline-none placeholder-gray-400 resize-none"
                @input="trackChanges"
            ></textarea>
            <p class="text-xs text-gray-400 mt-1 text-right">{{ description.length }}/70</p>
          </div>
        </div>
      </div>

      <!-- Additional Info -->
      <div class="mt-6 bg-white">
        <div class="px-4 py-2 border-b border-gray-100">
          <h2 class="text-sm font-medium text-blue-500">ДОПОЛНИТЕЛЬНАЯ ИНФОРМАЦИЯ</h2>
        </div>

        <div class="px-4 divide-y divide-gray-100">
          <!-- Date of Birth -->
          <div class="py-3 flex items-center justify-between">
            <div class="flex-1">
              <label class="text-xs text-gray-500 font-medium">Дата рождения</label>
              <input
                  v-model="date_of_birth"
                  type="date"
                  class="w-full mt-1 text-base text-gray-900 outline-none"
                  @change="trackChanges"
              />
            </div>
            <i class="fa-solid fa-calendar text-gray-400 ml-3"></i>
          </div>

          <!-- Country -->
          <div class="py-3 flex items-center justify-between">
            <div class="flex-1">
              <label class="text-xs text-gray-500 font-medium">Страна</label>
              <input
                  v-model="country"
                  type="text"
                  placeholder="Выберите страну"
                  class="w-full mt-1 text-base text-gray-900 outline-none placeholder-gray-400"
                  @input="trackChanges"
              />
            </div>
            <i class="fa-solid fa-globe text-gray-400 ml-3"></i>
          </div>

          <!-- Gender -->
          <div class="py-3">
            <label class="text-xs text-gray-500 font-medium">Пол</label>
            <div class="flex gap-3 mt-3">
              <button
                  v-for="option in genderOptions"
                  :key="option.value"
                  @click="selectGender(option.value)"
                  class="flex-1 py-2.5 px-4 rounded-lg border-2 transition-all"
                  :class="gender === option.value
                  ? 'border-blue-500 bg-blue-50 text-blue-600'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'"
              >
                <i :class="option.icon" class="mr-2"></i>
                {{ option.label }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Privacy Settings -->
      <div class="mt-6 bg-white">
        <div class="px-4 py-2 border-b border-gray-100">
          <h2 class="text-sm font-medium text-blue-500">НАСТРОЙКИ ПРИВАТНОСТИ</h2>
        </div>

        <div class="px-4 divide-y divide-gray-100">
          <button class="w-full py-3 flex items-center justify-between hover:bg-gray-50 -mx-4 px-4 transition-colors">
            <div class="flex items-center">
              <i class="fa-solid fa-phone text-gray-400 w-6"></i>
              <span class="ml-3 text-gray-900">Номер телефона</span>
            </div>
            <div class="flex items-center">
              <span class="text-gray-500 text-sm mr-2">Все</span>
              <i class="fa-solid fa-chevron-right text-gray-400 text-sm"></i>
            </div>
          </button>

          <button class="w-full py-3 flex items-center justify-between hover:bg-gray-50 -mx-4 px-4 transition-colors">
            <div class="flex items-center">
              <i class="fa-solid fa-clock text-gray-400 w-6"></i>
              <span class="ml-3 text-gray-900">Последняя активность</span>
            </div>
            <div class="flex items-center">
              <span class="text-gray-500 text-sm mr-2">Никто</span>
              <i class="fa-solid fa-chevron-right text-gray-400 text-sm"></i>
            </div>
          </button>
        </div>
      </div>

      <!-- Delete Account -->
      <div class="mt-6 bg-white">
        <button class="w-full py-4 text-red-500 hover:bg-red-50 transition-colors">
          Удалить аккаунт
        </button>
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
import defaultAvatar from "@/assets/avatar.png";

export default {
  name: "EditProfile",
  data() {
    return {
      defaultAvatar,
      avatarUrl: defaultAvatar,
      avatarFile: null,
      name: "",
      username: "",
      description: "",
      date_of_birth: "",
      country: "",
      gender: "",

      // Original values for change tracking
      originalData: {},
      hasChanges: false,
      loading: false,
      usernameError: "",

      genderOptions: [
        { value: "male", label: "Мужской", icon: "fa-solid fa-mars" },
        { value: "female", label: "Женский", icon: "fa-solid fa-venus" },
        { value: "other", label: "Другой", icon: "fa-solid fa-genderless" }
      ]
    };
  },
  created() {
    this.fetchUser();
  },
  methods: {
    fetchUser() {
      this.loading = true;
      this.$api
          .get("/user")
          .then((res) => {
            const user = res.data;
            this.name = user.name || "";
            this.username = user.username?.username || "";
            this.description = user.description || "";
            this.date_of_birth = user.date_of_birth || "";
            this.country = user.country || "";
            this.gender = user.gender || "";
            this.avatarUrl = user.avatar_url || defaultAvatar;

            // Save original data
            this.originalData = {
              name: this.name,
              username: this.username,
              description: this.description,
              date_of_birth: this.date_of_birth,
              country: this.country,
              gender: this.gender,
              avatarUrl: this.avatarUrl
            };
          })
          .catch((err) => {
            console.error("Ошибка при получении данных пользователя:", err);
            this.$toast?.error("Не удалось загрузить данные профиля");
          })
          .finally(() => {
            this.loading = false;
          });
    },

    handleAvatarChange(e) {
      const file = e.target.files[0];
      if (file) {
        if (file.size > 5 * 1024 * 1024) {
          this.$toast?.error("Размер файла не должен превышать 5 МБ");
          return;
        }

        this.avatarFile = file;
        this.avatarUrl = URL.createObjectURL(file);
        this.trackChanges();
      }
    },

    removeAvatar() {
      this.avatarUrl = defaultAvatar;
      this.avatarFile = null;
      this.trackChanges();
    },

    handleImageError() {
      this.avatarUrl = defaultAvatar;
    },

    selectGender(value) {
      this.gender = value;
      this.trackChanges();
    },

    trackChanges() {
      // Validate username
      if (this.username && !/^[a-zA-Z0-9_]{3,20}$/.test(this.username)) {
        this.usernameError = "Используйте только буквы, цифры и _ (3-20 символов)";
      } else {
        this.usernameError = "";
      }

      // Check for changes
      this.hasChanges =
          this.name !== this.originalData.name ||
          this.username !== this.originalData.username ||
          this.description !== this.originalData.description ||
          this.date_of_birth !== this.originalData.date_of_birth ||
          this.country !== this.originalData.country ||
          this.gender !== this.originalData.gender ||
          this.avatarUrl !== this.originalData.avatarUrl ||
          this.avatarFile !== null;
    },

    saveProfile() {
      if (!this.hasChanges || this.usernameError) return;

      this.loading = true;
      const formData = new FormData();
      formData.append("name", this.name);
      formData.append("username", this.username);
      formData.append("description", this.description);
      formData.append("date_of_birth", this.date_of_birth);
      formData.append("country", this.country);
      formData.append("gender", this.gender);

      if (this.avatarFile) {
        formData.append("avatar", this.avatarFile);
      }

      this.$api
          .post("/update-profile", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          })
          .then((response) => {
            console.log("Профиль обновлён", response.data);
            this.$toast?.success("Профиль успешно обновлен");

            // Update original data
            this.originalData = {
              name: this.name,
              username: this.username,
              description: this.description,
              date_of_birth: this.date_of_birth,
              country: this.country,
              gender: this.gender,
              avatarUrl: this.avatarUrl
            };
            this.hasChanges = false;

            // Navigate back after short delay
            setTimeout(() => {
              this.$router.back();
            }, 500);
          })
          .catch((error) => {
            console.error("Ошибка при обновлении профиля", error);
            this.$toast?.error("Не удалось обновить профиль");
          })
          .finally(() => {
            this.loading = false;
          });
    }
  }
};
</script>

<style scoped>
/* Animation for loading overlay */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Убираем стандартные стили */
input[type="text"],
input[type="date"],
textarea {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
}

/* Выравнивание текста и отступов */
input,
textarea {
  padding: 0.5rem 0.75rem;
  border-radius: 0.375rem;
  box-sizing: border-box;
}

/* Исправляем неровности у placeholder */
::placeholder {
  color: #9ca3af; /* placeholder-gray-400 */
  opacity: 1;
}

/* Чуть увеличим hit-area у иконок */
button i {
  line-height: 1;
  vertical-align: middle;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 5px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 2px;
}

/* Убираем подсветку при нажатии */
* {
  -webkit-tap-highlight-color: transparent;
}

/* Loading animation */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

/* Выравнивание кнопок выбора пола */
button.flex-1 {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

/* Немного подровняем нижний отступ для секций */
.bg-white + .bg-white {
  margin-top: 0.5rem;
}

</style>