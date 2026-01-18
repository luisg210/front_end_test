import axios from 'axios';

const API_URL = 'https://front-end-test-s46e.onrender.com/api';

export const axiosInstance = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },

});

axiosInstance.interceptors.response.use(
    (response: any) => response,
    (error: any) => {
        console.error('API Error:', error.response?.data || error.message);
        const rejectionReason = error instanceof Error ? error : new Error(error.response?.data || error.message || 'Unknown error');
        return Promise.reject(rejectionReason);
    }
);
