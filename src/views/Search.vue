<template>
  <div class="h-screen flex flex-col bg-white">
    <!-- Шапка с поиском -->
    <header class="bg-[#24A1DE] p-4 px-5 shadow-md flex items-center gap-x-3 text-white">
      <button @click="$router.push('/')" class="flex items-center justify-center text-xl">
        <i class="fa-solid fa-arrow-left"></i>
      </button>

      <input
          v-model="query"
          type="text"
          placeholder="Search"
          class="flex-1 bg-transparent focus:outline-none placeholder-white/80 text-white text-lg"
          ref="searchInput"
          @keyup.enter="doSearch"
      />

      <button @click="doSearch">
        <i class="fa-solid fa-magnifying-glass text-xl"></i>
      </button>
    </header>

    <div class="flex justify-around bg-white border-b border-gray-200">
      <button
          v-for="t in tabs"
          :key="t"
          @click="setActiveTab(t)"
          class="flex-1 py-2 font-medium"
          :class="activeTab === t ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'"
      >
        {{ t }}
      </button>
    </div>

    <div class="flex-1 overflow-y-auto">
      <template v-if="activeTab === 'Users'">
        <div
            v-for="user in users"
            :key="user.id"
            @click="openConversation(user.owner.id)"
            class="flex items-center p-3 hover:bg-gray-100 cursor-pointer border-b-1 border-gray-200"
        >
          <img :src="user.owner.avatar_url" class="w-12 h-12 rounded-full mr-4" />
          <div class="flex flex-col">
            <span class="font-semibold text-gray-900">{{ user.owner.name }}</span>
            <span class="text-sm text-blue-500">@{{ user.username }}</span>
          </div>
        </div>
        <button
            v-if="usersNext"
            @click="loadMore('users')"
            class="w-full py-2 text-blue-500 hover:bg-gray-50"
        >
          Load more
        </button>
      </template>

      <template v-else-if="activeTab === 'Groups'">
        <div
            v-for="group in groups"
            :key="group.id"
            class="p-3 hover:bg-gray-100 cursor-pointer border-b border-gray-200"
        >
          <div class="flex items-center">
            <img :src="group.owner.avatar_url" class="w-12 h-12 rounded-full mr-4" />
            <div class="flex flex-col">
              <span class="font-semibold text-gray-900">{{ group.owner.name }}</span>
              <span class="text-sm text-blue-500">@{{ group.username }}</span>
            </div>
          </div>
        </div>
        <button
            v-if="groupsNext"
            @click="loadMore('groups')"
            class="w-full py-2 text-blue-500 hover:bg-gray-50"
        >
          Load more
        </button>
      </template>

      <template v-else-if="activeTab === 'Channels'">
        <div
            v-for="channel in channels"
            :key="channel.id"
            class="p-3 hover:bg-gray-100 cursor-pointer border-b border-gray-200"
        >
          <div class="flex items-center">
            <img :src="channel.owner.avatar_url" class="w-12 h-12 rounded-full mr-4" />
            <div class="flex flex-col">
              <span class="font-semibold text-gray-900">{{ channel.owner.name }}</span>
              <span class="text-sm text-blue-500">@{{ channel.username }}</span>
            </div>
          </div>
        </div>
        <button
            v-if="channelsNext"
            @click="loadMore('channels')"
            class="w-full py-2 text-blue-500 hover:bg-gray-50"
        >
          Load more
        </button>
      </template>

      <div v-if="searched && !hasResults" class="text-center text-gray-500 mt-6">
        No results found
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Search",
  data() {
    return {
      query: "hoji",
      searched: false,
      tabs: ["Users", "Groups", "Channels"],
      activeTab: "Users",
      users: [],
      groups: [],
      channels: [],
      usersNext: null,
      groupsNext: null,
      channelsNext: null
    };
  },
  computed: {
    hasResults() {
      return this.users.length || this.groups.length || this.channels.length;
    }
  },
  mounted() {
    this.$refs.searchInput.focus();
  },
  methods: {
    setActiveTab(tab) {
      this.activeTab = tab;
      console.log('Active tab changed to:', tab);
      console.log('Users:', this.users.length);
      console.log('Groups:', this.groups.length);
      console.log('Channels:', this.channels.length);
    },
    doSearch() {
      this.searched = true;
      if (!this.query) {
        this.users = [];
        this.groups = [];
        this.channels = [];
        return;
      }

      this.$api.get(`/search`, { username: this.query })
          .then((res) => {
            console.log('Search response:', res.data);

            this.users = [...res.data.users?.data || []];
            this.groups = [...res.data.groups?.data || []];
            this.channels = [...res.data.channels?.data || []];

            this.usersNext = res.data.users?.next_page_url || null;
            this.groupsNext = res.data.groups?.next_page_url || null;
            this.channelsNext = res.data.channels?.next_page_url || null;

            console.log('Users loaded:', this.users.length);
            console.log('Groups loaded:', this.groups.length);
            console.log('Channels loaded:', this.channels.length);
          })
          .catch((error) => {
            console.error('Search error:', error);
          });
    },
    loadMore(type) {
      let url = this[`${type}Next`];
      if (!url) return;

      const urlObj = new URL(url);
      urlObj.searchParams.set('username', this.query);
      urlObj.searchParams.set('type', type.toLowerCase().slice(0, -1));

      this.$api.get(urlObj.toString()).then((res) => {
        this[type] = [...this[type], ...res.data.data];
        this[`${type}Next`] = res.data.next_page_url;
        console.log(`${type} loaded more:`, this[type].length);
      }).catch((error) => {
        console.error(`Load more ${type} error:`, error);
      });
    },
    async openConversation(id) {
      try {
        const res = await this.$api.post(`/conversation`, { target_id: id });
        this.$router.push(`/chat/${res.data.conversation_id}`);
      } catch (e) {
        console.error('Open conversation error:', e);
      }
    }
  }
};
</script>