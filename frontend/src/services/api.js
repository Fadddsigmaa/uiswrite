import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api',
});

// Menambahkan token ke header setiap request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const login = (credentials) => api.post('/login', credentials);
export const logout = () => api.post('/logout');
export const paraphraseText = (inputText, level, mode) => api.post('/paraphrase', { input_text: inputText, level, mode });
export const getHistory = (page = 1) => api.get(`/history?page=${page}`);
export const deleteHistory = (id) => api.delete(`/paraphrase/${id}`);
export const getDetail = (id) => api.get(`/paraphrase/${id}`);

export default api;
