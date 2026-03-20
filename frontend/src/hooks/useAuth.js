// Auth state: user, login, logout, register
import { create } from 'zustand'
import api from '@/utils/api'
const useAuth = create((set) => ({
  user: null,
  token: localStorage.getItem('rd_token') || null,
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    localStorage.setItem('rd_token', data.token)
    set({ user: data.user, token: data.token })
  },
  logout: () => { localStorage.removeItem('rd_token'); set({ user: null, token: null }) },
  register: async (payload) => {
    const { data } = await api.post('/auth/register', payload)
    localStorage.setItem('rd_token', data.token)
    set({ user: data.user, token: data.token })
  },
}))
export default useAuth
