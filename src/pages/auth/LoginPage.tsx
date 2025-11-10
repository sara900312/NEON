import { FormEvent, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import type { Location } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { InputField } from '../../components/ui/InputField'
import { useAuth } from '../../hooks/useAuth'

interface LocationState {
  from?: Location
}

export function LoginPage() {
  const { signIn, error } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as LocationState | undefined

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      await signIn({ email, password })
      navigate(state?.from?.pathname ?? '/', { replace: true })
    } catch (err) {
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-semibold text-gradient">مرحباً بك في Neo</h1>
        <p className="mt-3 text-sm text-muted">Sign in to continue streaming without limits.</p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <InputField
          type="email"
          label="Email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <InputField
          type="password"
          label="Password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        {error && <p className="text-sm text-red-400">{error.message}</p>}
        <Button type="submit" disabled={isSubmitting} glow className="w-full justify-center">
          {isSubmitting ? 'Connecting…' : 'Login'}
        </Button>
      </form>
      <p className="text-center text-xs text-muted">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="text-gold hover:text-white">
          Create one now
        </Link>
      </p>
    </div>
  )
}
