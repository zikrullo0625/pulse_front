import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 10000,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("api_token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.data instanceof FormData && !config.headers['Content-Type']) {
        config.headers['Content-Type'] = 'multipart/form-data';
    }

    return config;
});

export default {
    get(url, params = {}, config = {}) {
        return api.get(url, { params, ...config });
    },

    post(url, data = {}, config = {}) {
        return api.post(url, data, config);
    },

    put(url, data = {}, config = {}) {
        return api.put(url, data, config);
    },

    delete(url, config = {}) {
        return api.delete(url, config);
    },
};
