import './assets/main.css'
import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fortawesome/fontawesome-free/css/all.css';
import axios from 'axios';
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import api from "./api.js";

const app = createApp(App)

app.config.globalProperties.$api = api;

app.use(router)

app.mount('#app')


let token = document.head.querySelector('meta[name="csrf-token"]');
if (token) {
    axios.defaults.headers.common['X-CSRF-TOKEN'] = token.content;
} else {
    console.log('CSRF token not found');
}

window.axios = axios;
window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';