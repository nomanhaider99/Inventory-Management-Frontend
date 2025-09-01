import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import axios from 'axios'

interface User {
  id: string
  fullname: string
  email: string
  image: string
  role: 'buyer' | 'supplier',
  products: any[],
  stocks: any[],
  total_sales: number
}

interface SignUpData {
  fullname: string
  email: string
  password: string
  role: 'buyer' | 'supplier'
}

interface LoginData {
  email: string
  password: string
}

interface UseAuthState {
  user: User | null
  signup: (data: SignUpData) => Promise<any>
  login: (data: LoginData) => Promise<any>
  logout: () => Promise<any>
  me: () => Promise<any>
}

export const useAuthStore = create<UseAuthState>()(
  persist(
    (set) => ({
      user: null,
      signup: async (data: SignUpData) => {
        const response = await axios.post(`${import.meta.env.VITE_API_URL}/auth/signup`, data)
        return response
      },
      login: async (data: LoginData) => {
        const response = await axios.post(
          `${import.meta.env.VITE_API_URL}/auth/signin`,
          data,
          { withCredentials: true }
        )
        set({ user: response.data.data })
        return response
      },
      logout: async () => {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/auth/logout`, {
          withCredentials: true,
        })
        set({ user: null })
        // clear from localStorage (persisted store)
        localStorage.removeItem('auth-storage')
        return response
      },
      me: async () => {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/auth/me`, {
          withCredentials: true,
        })
        set({ user: response.data.data })
        return response
      },
    }),
    {
      name: 'auth-storage',
    }
  )
)
