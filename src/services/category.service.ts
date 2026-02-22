import api from './api';

export const categoryService = {
    async getCategories() {
        try {
            const response = await api.get('/categories');
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error;
        }
    },

    async createCategory(data: { name: string }) {
        try {
            const response = await api.post('/categories', data);
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error;
        }
    },

    async updateCategory(id: number, data: { name: string }) {
        try {
            const response = await api.patch(`/categories/${id}`, data);
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error;
        }
    },

    async deleteCategory(id: number) {
        try {
            const response = await api.delete(`/categories/${id}`);
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error;
        }
    }
};
