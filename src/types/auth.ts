export interface AuthContextData {
  isAuthenticated: boolean
  loading: boolean
  signIn: (username: string, password: string) => Promise<void>
  signOut: () => void
}
