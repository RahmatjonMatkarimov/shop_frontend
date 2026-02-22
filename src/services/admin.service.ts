import api from './api';

export const adminService = {
    async getShops() {
        const response = await api.get('/users');
        return response.data;
    },
    async createShop(data: any) {
        const response = await api.post('/users', data);
        return response.data;
    },
    async updateShop(id: number, data: any) {
        const response = await api.patch(`/users/${id}`, data);
        return response.data;
    },
    async deleteShop(id: number) {
        const response = await api.delete(`/users/${id}`);
        return response.data;
    }
};
