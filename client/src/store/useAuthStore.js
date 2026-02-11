import { create } from 'zustand';
import API from '../services/api';

const useAuthStore = create((set) => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    isLoading: false,
    error: null,

    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const response = await API.post('/auth/login', { email, password });
            localStorage.setItem('user', JSON.stringify(response.data));
            set({ user: response.data, isLoading: false });
        } catch (error) {
            set({ error: error.response?.data?.message || 'Login failed', isLoading: false });
        }
    },

    register: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            const response = await API.post('/auth', { email, password });
            localStorage.setItem('user', JSON.stringify(response.data));
            set({ user: response.data, isLoading: false });
        } catch (error) {
            set({ error: error.response?.data?.message || 'Registration failed', isLoading: false });
        }
    },

    logout: () => {
        localStorage.removeItem('user');
        set({ user: null });
    },
}));

export default useAuthStore;
