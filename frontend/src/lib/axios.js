'use client';

import axios from 'axios';

const axiosAuth = axios.create({
  baseURL: process.env.NEXT_PUBLIC_USER_ENDPOINT,
});


// Add token to every request automatically
axiosAuth.interceptors.request.use(
  config => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;

      }
    }
    return config;
  },
  error => Promise.reject(error)
);

export default axiosAuth;
