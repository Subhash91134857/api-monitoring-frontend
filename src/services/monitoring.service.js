import api from './api';

export const monitoringService = {
    // Get all monitored APIs
    getAllApis: async (params = {}) => {
        const response = await api.get('/monitoring/apis', { params });
        return response.data;
    },

    // Get API by ID
    getApiById: async (id) => {
        const response = await api.get(`/monitoring/apis/${id}`);
        return response.data;
    },

    // Create new API
    createApi: async (apiData) => {
        const response = await api.post('/monitoring/apis', apiData);
        return response.data;
    },

    // Update API
    updateApi: async (id, apiData) => {
        const response = await api.put(`/monitoring/apis/${id}`, apiData);
        return response.data;
    },

    // Delete API
    deleteApi: async (id) => {
        const response = await api.delete(`/monitoring/apis/${id}`);
        return response.data;
    },

    // Toggle API status
    toggleApiStatus: async (id, active) => {
        const response = await api.patch(`/monitoring/apis/${id}/toggle?active=${active}`);
        return response.data;
    },

    // Get health check history
    getHealthHistory: async (id, limit = 100) => {
        const response = await api.get(`/monitoring/apis/${id}/history`, { params: { limit } });
        return response.data;
    },

    // Get monitoring statistics
    getStats: async () => {
        const response = await api.get('/monitoring/stats');
        return response.data;
    },

    // Get API uptime report
    getUptimeReport: async (id, period = '7d') => {
        const response = await api.get(`/monitoring/apis/${id}/uptime`, { params: { period } });
        return response.data;
    },
};