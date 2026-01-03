/**
 * Samiksha Dashboard - API Service
 */
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://poc5.osipl.dev/api/v1';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('samiksha_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('samiksha_token');
            localStorage.removeItem('samiksha_user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth APIs
export const authAPI = {
    login: (username, password) =>
        api.post('/auth/login', { username, password }),
    logout: () =>
        api.post('/auth/logout'),
    getMe: () =>
        api.get('/auth/me'),
};

// Dashboard APIs
export const dashboardAPI = {
    getOverview: () =>
        api.get('/dashboard/overview'),
    getBlocks: () =>
        api.get('/dashboard/blocks'),
    getTrend: (kpiCode, days = 7) =>
        api.get(`/dashboard/trends/${kpiCode}`, { params: { days } }),
    getScorecard: () =>
        api.get('/dashboard/scorecard'),
};

// Grievance APIs
export const grievanceAPI = {
    getStats: () =>
        api.get('/grievances/stats'),
    getByDepartment: () =>
        api.get('/grievances/by-department'),
    getByBlock: () =>
        api.get('/grievances/by-block'),
    getTrend: (days = 7) =>
        api.get('/grievances/trend', { params: { days } }),
    getSLABreaches: () =>
        api.get('/grievances/sla-breaches'),
};

// Health APIs
export const healthAPI = {
    getStats: () =>
        api.get('/health/stats'),
    getFacilities: () =>
        api.get('/health/facilities'),
    getOPDTrend: (days = 7) =>
        api.get('/health/opd-trend', { params: { days } }),
    getAlerts: () =>
        api.get('/health/alerts'),
};

// Weather APIs
export const weatherAPI = {
    getCurrent: () =>
        api.get('/weather/current'),
    getAlerts: () =>
        api.get('/weather/alerts'),
    getForecast: (days = 5) =>
        api.get('/weather/forecast', { params: { days } }),
    getRisk: () =>
        api.get('/weather/risk'),
};

// Data Upload APIs
export const dataAPI = {
    getTemplates: () =>
        api.get('/data/templates'),
    uploadData: (dataType, file) => {
        const formData = new FormData();
        formData.append('file', file);
        return api.post(`/data/upload/${dataType}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
    },
    getUploadHistory: () =>
        api.get('/data/upload-history'),
    getFreshness: () =>
        api.get('/data/freshness'),
};

export default api;
