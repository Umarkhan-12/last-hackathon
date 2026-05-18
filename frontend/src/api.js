import axios from 'axios';

// Backend port 5000 par chal raha hai
const API = axios.create({
    baseURL: 'http://localhost:5000/api'
});

// Har request se pehle check karega agar localStorage mein token hai toh use attach kar dega
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default API;