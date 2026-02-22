import api from './api';

export const statisticsService = {
    async getDashboardStats(startDate?: string, endDate?: string) {
        try {
            const response = await api.get('/statistics/dashboard', {
                params: { startDate, endDate }
            });
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error;
        }
    },

    async getSalesStats(startDate?: string, endDate?: string) {
        try {
            const response = await api.get('/statistics/sales', {
                params: { startDate, endDate }
            });
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error;
        }
    },

    async getTopSelling(limit = 5) {
        try {
            const response = await api.get('/statistics/top-selling', {
                params: { limit }
            });
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error;
        }
    },

    async getCategoryStats() {
        try {
            const response = await api.get('/statistics/categories');
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error;
        }
    },

    async exportSales() {
        try {
            const response = await api.get('/statistics/export', {
                responseType: 'blob'
            });
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error;
        }
    }
};
