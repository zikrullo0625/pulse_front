<template>
  <div class="w-full h-16 bg-white flex flex-row items-center px-4 pl-5 gap-4">
    <i class="fa-solid fa-chevron-left text-[1.2rem]" @click="redirectTo('/')"></i>

    <div class="w-10 h-10 rounded-full bg-cover bg-center" :style="{ backgroundImage: `url(${this.user.avatar})` }"></div>

    <div>
      <p class="text-md text-gray-900 leading-tight font-bold">{{ this.user.name }}</p>
      <p class="text-sm text-gray-700 leading-tight">{{ this.user.status }}</p>
    </div>

      <div class="rounded-full w-10 h-10 ml-auto flex items-center justify-center">
        <div class="flex flex-col justify-between gap-y-0.5">
          <span class="w-1.5 h-1.5 bg-black rounded-full"></span>
          <span class="w-1.5 h-1.5 bg-black rounded-full"></span>
          <span class="w-1.5 h-1.5 bg-black rounded-full"></span>
        </div>
      </div>
  </div>
</template>

<script>
import avatar from "@/assets/avatar.jpg";

export default {
  props: {
    user: {
      type: [Array, Object],
      required: true
    }
  },
  mounted () {
    console.log(this.user);
  },
  data() {
    return {
      avatar,
    };
  },
  methods: {
    redirectTo(url) {
      this.$router.push(url);
    }
  }
};
</script>
