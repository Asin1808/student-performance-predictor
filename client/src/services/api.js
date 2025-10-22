import axios from 'axios'
import { toast } from 'react-toastify'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message = error?.response?.data?.message || error.message || 'Request failed'
    toast.error(message)
    return Promise.reject(error)
  },
)

// Auth APIs
export const register = (data) => api.post('/register', data)
export const verifyOtp = (data) => api.post('/verify-otp', data)
export const login = (data) => api.post('/login', data)
export const forgotPassword = (data) => api.post('/forgot-password', data)
export const resetPassword = (data) => api.post('/reset-password', data)

// Student
export const getStudentProfile = () => api.get('/student/profile')
export const updateStudentProfile = (data) => api.put('/student/profile', data)
export const addPerformance = (data) => api.post('/performance/add', data)
export const predictPerformance = (data) => api.post('/predict', data)
export const getReports = (params) => api.get('/reports', { params })
