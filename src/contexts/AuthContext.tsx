import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { AuthContextType, AuthState, AuthUser } from '@/types/auth'
import { getAccessToken, getRefreshToken, getStoredUser, setAccessToken, setRefreshToken, setStoredUser, performLogout, validateToken, refreshAccessToken } from '@/lib/auth'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    accessToken: null,
    isLoading: true,
  })

  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = getAccessToken()
      const refreshToken = getRefreshToken()
      const user = getStoredUser()

      if (token && user) {
        const isValid = await validateToken(token)
        if (isValid) {
          setState({
            isAuthenticated: true,
            user,
            accessToken: token,
            isLoading: false,
          })
        } else {
          // Token is invalid, try to refresh
          if (refreshToken) {
            try {
              const refreshResult = await refreshAccessToken(refreshToken)
              const newAccessToken = refreshResult.accessToken
              setAccessToken(newAccessToken)
              setState({
                isAuthenticated: true,
                user,
                accessToken: newAccessToken,
                isLoading: false,
              })
            } catch (error) {
              console.error('Token refresh failed:', error)
              performLogout()
              setState({
                isAuthenticated: false,
                user: null,
                accessToken: null,
                isLoading: false,
              })
            }
          } else {
            performLogout()
            setState({
              isAuthenticated: false,
              user: null,
              accessToken: null,
              isLoading: false,
            })
          }
        }
      } else if (refreshToken && user) {
        // No access token but have refresh token, try to refresh
        try {
          const refreshResult = await refreshAccessToken(refreshToken)
          const newAccessToken = refreshResult.accessToken
          setAccessToken(newAccessToken)
          setState({
            isAuthenticated: true,
            user,
            accessToken: newAccessToken,
            isLoading: false,
          })
        } catch (error) {
          console.error('Token refresh failed:', error)
          performLogout()
          setState({
            isAuthenticated: false,
            user: null,
            accessToken: null,
            isLoading: false,
          })
        }
      } else {
        setState({
          isAuthenticated: false,
          user: null,
          accessToken: null,
          isLoading: false,
        })
      }
    }

    checkAuthStatus()
  }, [])

  const login = (accessToken: string, refreshToken?: string, user?: AuthUser) => {
    setAccessToken(accessToken)
    if (refreshToken) {
      setRefreshToken(refreshToken)
    }
    if (user) {
      setStoredUser(user)
    }
    setState({
      isAuthenticated: true,
      user: user || null,
      accessToken,
      isLoading: false,
    })
  }

  const logout = () => {
    performLogout()
    setState({
      isAuthenticated: false,
      user: null,
      accessToken: null,
      isLoading: false,
    })
  }

  const refreshToken = async (): Promise<void> => {
    const storedRefreshToken = getRefreshToken()
    if (!storedRefreshToken) {
      logout()
      return
    }

    try {
      const refreshResult = await refreshAccessToken(storedRefreshToken)
      const newAccessToken = refreshResult.accessToken
      setAccessToken(newAccessToken)
      setState(prev => ({
        ...prev,
        accessToken: newAccessToken,
      }))
    } catch (error) {
      console.error('Token refresh failed:', error)
      logout()
    }
  }

  const checkAuth = async (): Promise<boolean> => {
    const token = getAccessToken()
    if (!token) return false
    
    const isValid = await validateToken(token)
    if (!isValid) {
      logout()
      return false
    }
    
    return true
  }

  const contextValue: AuthContextType = {
    ...state,
    login,
    logout,
    refreshToken,
    checkAuth,
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}