import api from './api';

export const incidentService = {
    // Get all incidents
    getAllIncidents: async (params = {}) => {
        const response = await api.get('/incidents', { params });
        return response.data;
    },

    // Get active incidents
    getActiveIncidents: async () => {
        const response = await api.get('/incidents/active');
        return response.data;
    },

    // Get incident by ID
    getIncidentById: async (id) => {
        const response = await api.get(`/incidents/${id}`);
        return response.data;
    },

    // Get incidents by API
    getIncidentsByApi: async (apiId) => {
        const response = await api.get(`/incidents/api/${apiId}`);
        return response.data;
    },

    // Create incident
    createIncident: async (incidentData) => {
        const response = await api.post('/incidents', incidentData);
        return response.data;
    },

    // Acknowledge incident
    acknowledgeIncident: async (id) => {
        const response = await api.post(`/incidents/${id}/acknowledge`);
        return response.data;
    },

    // Start investigating
    startInvestigating: async (id) => {
        const response = await api.post(`/incidents/${id}/investigate`);
        return response.data;
    },

    // Resolve incident
    resolveIncident: async (id, resolution) => {
        const response = await api.post(`/incidents/${id}/resolve?resolution=${resolution}`);
        return response.data;
    },

    // Close incident
    closeIncident: async (id, notes) => {
        const response = await api.post(`/incidents/${id}/close?notes=${notes}`);
        return response.data;
    },

    // Update root cause
    updateRootCause: async (id, rootCause) => {
        const response = await api.put(`/incidents/${id}/root-cause?rootCause=${rootCause}`);
        return response.data;
    },

    // Get incident timeline
    getTimeline: async (id) => {
        const response = await api.get(`/incidents/${id}/timeline`);
        return response.data;
    },

    // Get incident statistics
    getStats: async () => {
        const response = await api.get('/incidents/stats');
        return response.data;
    },
};