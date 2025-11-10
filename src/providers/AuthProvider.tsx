import { PropsWithChildren, useCallback, useEffect, useMemo, useState } from 'react'
import type {
  AuthError,
  Session,
  SignInWithPasswordCredentials,
  SignUpWithPasswordCredentials,
} from '@supabase/supabase-js'
import { AuthContext, type AuthContextValue, type AuthStatus } from '../contexts/AuthContext'
import { supabase } from '../lib/supabaseClient'

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null)
  const [status, setStatus] = useState<AuthStatus>('loading')
  const [error, setError] = useState<AuthError | Error | null>(null)

  useEffect(() => {
    if (!supabase) {
      setStatus('error')
      setError(new Error('Supabase client is not configured.'))
      return
    }

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (error) {
          setError(error)
        }
        setSession(data.session ?? null)
        setStatus('ready')
      })
      .catch((err) => {
        setError(err)
        setStatus('error')
      })

    const { data: listener } = supabase.auth.onAuthStateChange((_, nextSession) => {
      setSession(nextSession)
    })

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  const signIn = useCallback(async (credentials: SignInWithPasswordCredentials) => {
    if (!supabase) {
      const missingClientError = new Error('Supabase client is not configured.')
      setError(missingClientError)
      throw missingClientError
    }

    setError(null)
    const { error } = await supabase.auth.signInWithPassword(credentials)
    if (error) {
      setError(error)
      throw error
    }
  }, [])

  const signUp = useCallback(async (credentials: SignUpWithPasswordCredentials) => {
    if (!supabase) {
      const missingClientError = new Error('Supabase client is not configured.')
      setError(missingClientError)
      throw missingClientError
    }

    setError(null)
    const { error } = await supabase.auth.signUp(credentials)
    if (error) {
      setError(error)
      throw error
    }
  }, [])

  const signOut = useCallback(async () => {
    if (!supabase) {
      const missingClientError = new Error('Supabase client is not configured.')
      setError(missingClientError)
      throw missingClientError
    }

    setError(null)
    const { error } = await supabase.auth.signOut()
    if (error) {
      setError(error)
      throw error
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      session,
      status,
      error,
      isAuthenticated: Boolean(session?.user),
      signIn,
      signUp,
      signOut,
    }),
    [error, session, signIn, signOut, signUp, status],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
