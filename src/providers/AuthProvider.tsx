import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../api'
import { getToken, removeTokens, saveStorageData } from '../storage/auth'

interface AuthContextData {
  isAuthenticated: boolean
  loading: boolean
  signIn: (username: string, password: string) => Promise<void>
  signOut: () => void
}

export const AuthContext = createContext<AuthContextData>({} as AuthContextData)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const token = getToken()
    if (token) {
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  async function signIn(username: string, password: string) {
    const response = await api.post('/auth/login', {
      username,
      password,
      expiresInMins: 30,
    })

    const { accessToken, refreshToken } = response.data

    saveStorageData(accessToken, refreshToken)
    setIsAuthenticated(true)
  }

  function signOut() {
    removeTokens()
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider
      value={{
        loading,
        isAuthenticated,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextData {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}