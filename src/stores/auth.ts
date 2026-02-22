import { defineStore } from 'pinia';
import api from '../services/api';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as any | null,
        token: localStorage.getItem('userToken') || null,
    }),
    getters: {
        isAuthenticated: (state) => !!state.token,
        isAdmin: (state) => state.user?.role === 'ADMIN',
    },
    actions: {
        async login(credentials: any) {
            const response = await api.post('/auth/login', credentials);
            this.token = response.data.access_token || response.data.token;
            this.user = response.data.user;
            localStorage.setItem('userToken', this.token || '');
            localStorage.setItem('user', JSON.stringify(this.user));
        },
        async register(userData: any) {
            const response = await api.post('/auth/register', userData);
            return response.data;
        },
        logout() {
            this.token = null;
            this.user = null;
            localStorage.removeItem('userToken');
            localStorage.removeItem('user');
        },
        initialize() {
            const userStr = localStorage.getItem('user');
            if (userStr) {
                try {
                    this.user = JSON.parse(userStr);
                } catch (e) {
                    console.error(e);
                }
            }
        }
    },
});
