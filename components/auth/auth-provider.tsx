"use client"

import { createContext, useContext, useEffect, useState } from 'react'

interface User {
  id: string
  email: string
  name: string
  role: 'user' | 'admin'
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored auth token
    const token = localStorage.getItem('auth_token')
    const userData = localStorage.getItem('user_data')
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData))
      } catch (error) {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('user_data')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock authentication logic
      if (email === 'admin@foodie.com' && password === 'admin123') {
        const adminUser = {
          id: '1',
          email: 'admin@foodie.com',
          name: 'Admin User',
          role: 'admin' as const
        }
        setUser(adminUser)
        localStorage.setItem('auth_token', 'mock_admin_token')
        localStorage.setItem('user_data', JSON.stringify(adminUser))
        return true
      } else if (email && password) {
        const regularUser = {
          id: '2',
          email,
          name: email.split('@')[0],
          role: 'user' as const
        }
        setUser(regularUser)
        localStorage.setItem('auth_token', 'mock_user_token')
        localStorage.setItem('user_data', JSON.stringify(regularUser))
        return true
      }
      return false
    } catch (error) {
      return false
    }
  }

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newUser = {
        id: Date.now().toString(),
        email,
        name,
        role: 'user' as const
      }
      setUser(newUser)
      localStorage.setItem('auth_token', 'mock_user_token')
      localStorage.setItem('user_data', JSON.stringify(newUser))
      return true
    } catch (error) {
      return false
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user_data')
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
