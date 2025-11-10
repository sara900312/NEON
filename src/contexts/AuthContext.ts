import { createContext } from 'react'
import type {
  AuthError,
  Session,
  SignInWithPasswordCredentials,
  SignUpWithPasswordCredentials,
  User,
} from '@supabase/supabase-js'

export type AuthStatus = 'loading' | 'ready' | 'error'

export type AuthContextValue = {
  user: User | null
  session: Session | null
  status: AuthStatus
  error: AuthError | Error | null
  isAuthenticated: boolean
  signIn: (credentials: SignInWithPasswordCredentials) => Promise<void>
  signUp: (credentials: SignUpWithPasswordCredentials) => Promise<void>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
