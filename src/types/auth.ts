export interface AuthUser {
  id: string
  username: string
  email?: string
  name?: string
}

export interface AuthState {
  isAuthenticated: boolean
  user: AuthUser | null
  accessToken: string | null
  isLoading: boolean
}

export interface AuthContextType extends AuthState {
  login: (accessToken: string, refreshToken?: string, user?: AuthUser) => void
  logout: () => void
  refreshToken: () => Promise<void>
  checkAuth: () => Promise<boolean>
}