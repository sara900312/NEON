import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { NeoLogo } from '../common/NeoLogo'

export function ProtectedRoute() {
  const { isAuthenticated, status, error } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background">
        <NeoLogo />
        <p className="text-muted">Loading your Neo experience…</p>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background text-center text-sm text-muted">
        <NeoLogo />
        <p>We could not connect to Supabase. {error?.message}</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
