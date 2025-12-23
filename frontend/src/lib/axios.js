'use client'

import axios from 'axios'
import Cookies from 'js-cookie'

const axiosAuth = axios.create({
  baseURL: process.env.NEXT_PUBLIC_USER_ENDPOINT
})

// Add token to every request automatically
axiosAuth.interceptors.request.use(
  config => {
    if (typeof window !== 'undefined') {
      const token = Cookies.get('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
    }
    return config
  },
  error => Promise.reject(error)
)

export default axiosAuth
