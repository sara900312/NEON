import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { InputField } from '../../components/ui/InputField'
import { useAuth } from '../../hooks/useAuth'

export function RegisterPage() {
  const { signUp, error } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      await signUp({ email, password, options: { data: { full_name: fullName } } })
      navigate('/', { replace: true })
    } catch (err) {
      console.error(err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-semibold text-gradient">Create your Neo account</h1>
        <p className="mt-3 text-sm text-muted">Unlock premium cinematic experiences across every screen.</p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <InputField
          type="text"
          label="Full name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          placeholder="Omar Al-Sayed"
          required
        />
        <InputField
          type="email"
          label="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />
        <InputField
          type="password"
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="new-password"
          required
        />
        {error && <p className="text-sm text-red-400">{error.message}</p>}
        <Button type="submit" disabled={isSubmitting} className="w-full justify-center">
          {isSubmitting ? 'Creating…' : 'Create account'}
        </Button>
      </form>
      <p className="text-center text-xs text-muted">
        Already have an account?{' '}
        <Link to="/login" className="text-gold hover:text-white">
          Login here
        </Link>
      </p>
    </div>
  )
}
