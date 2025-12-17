import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'
import api from '../Services/api'

interface AuthStore {
  token: string | null
  setToken: (token: string | null) => void
  logout: () => void
  user: User | null
  setUser: (user: User | null) => void
  isAuthenticated: () => boolean
}

interface User {
  id: string
  name: string
  email: string
}

const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      token: null,
      setToken: (token) => {
        set({ token })
        api.defaults.headers.common['Authorization'] = token ? `Bearer ${token}` : ''
      },
      logout: () => {
        set({ token: null, user: null })
        api.defaults.headers.common['Authorization'] = ''
      },
      user: null,
      setUser: (user) => set({ user }),
      isAuthenticated: () => !!get().token,
    }),
    {
      name: 'auth-storage:@hoagie',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (state) => {
        if (state?.token) {
          api.defaults.headers.common['Authorization'] = `Bearer ${state.token}`
        }
      },
    }
  )
)

export { useAuthStore }

