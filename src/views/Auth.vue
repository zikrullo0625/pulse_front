<template>
  <i v-if="step !== 'first' && step !== 'email'" class="fa-solid fa-chevron-left text-[1.7rem] absolute m-5" @click="step = 'email'"></i>

  <div class="h-screen w-screen py-25 flex flex-col items-center justify-center bg-white text-black px-10">
    <div v-if="step === 'first'" class="h-screen w-full flex flex-col justify-between p-">
      <div class="flex flex-col items-center mt-10">
        <img src="@/assets/logo_blue.svg" alt="Pulse" class="w-47 h-47 rounded-2xl" />
        <h1 class="text-4xl font-bold mb-4 text-center text-gray-900">Pulse</h1>
        <p class="text-center mb-8 text-md text-black/70">
          The world's fastest messaging app. <br> It's free and secure
        </p>
      </div>

      <button
          @click="nextStep('email')"
          class="w-full bg-blue-500 text-white font-bold px-3 py-3 rounded-lg hover:bg-blue-600 transition"
      >
    <span class="opacity-90">
      Start messaging
    </span>
      </button>
    </div>

    <div v-if="step === 'email'" class="h-screen flex flex-col justify-between w-full bg-white">
        <div class="flex flex-col mt-10 space-y-4">
          <h1 class="text-xl font-semibold text-gray-900 text-center">Your email</h1>
          <p class="text-center text-gray-500 text-sm">
            Please enter your email to continue
          </p>

          <input
              type="email"
              placeholder="Email"
              v-model="email"
              class="mt-4 w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <p v-if="error" class="text-red-500">{{ error }}</p>

          <label class="flex items-center space-x-2">
            <input type="checkbox" class="w-4 h-4 text-blue-500 rounded focus:ring-2 focus:ring-blue-400" v-model="remember" />
            <span class="text-gray-700 text-sm">Remember me</span>
          </label>
        </div>

      <button
          @click="nextStep('password')"
          class="w-full bg-blue-500 text-white font-bold px-3 py-3 rounded-lg hover:bg-blue-600 transition"
      >
    <span class="opacity-90">
      Next
    </span>
      </button>
    </div>

    <div v-if="step === 'password'" class="h-screen flex flex-col justify-between w-full bg-white">
      <div class="flex flex-col mt-10 space-y-4">
        <h1 class="text-xl font-semibold text-gray-900 text-center">Your password</h1>
        <p class="text-center text-gray-500 text-sm">
          Enter or create a new password
        </p>

        <input v-if="showPassword"
            type="text"
            placeholder="Password"
            v-model="password"
            class="mt-4 w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input v-else
            type="password"
            placeholder="Password"
            v-model="password"
            class="mt-4 w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <p v-if="error" class="text-red-500">{{ error }}</p>


        <label class="flex items-center space-x-2">
          <input type="checkbox" class="w-4 h-4 text-blue-500 rounded focus:ring-2 focus:ring-blue-400" v-model="showPassword" />
          <span class="text-gray-700 text-sm">Show password</span>
        </label>
      </div>

      <button
          @click="auth()"
          class="w-full bg-blue-500 text-white font-bold px-3 py-3 rounded-lg hover:bg-blue-600 transition"
      >
    <span class="opacity-90">
      Finish
    </span>
      </button>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Login",
  data() {
    return {
      step: "first",
      email: "",
      password: "",
      showPassword: false,
      error: null,
      remember: false,
    };
  },
  methods: {
    nextStep(step) {
      if (this.step === 'email' && !this.email) {
        this.error = "Введите почту";
        return;
      }
      this.error = null;
      this.step = step;
    },
    async auth() {
      if (!this.password) {
        this.error = "Введите пароль";
        return;
      }

      try {
        const res = await this.$api.post("/auth", {
          email: this.email,
          password: this.password,
          remember: this.remember,
        });

        localStorage.setItem("api_token", res.data.token);
        localStorage.setItem("current_user_id", res.data.user.id);

        this.$router.push("/");
      } catch (err) {
        this.error = err.response?.data?.message || "Ошибка авторизации";
      }
    },
  },
};
</script>

<style scoped>
body {
  font-family: 'Plus Jakarta Sans', sans-serif;
}
</style>
