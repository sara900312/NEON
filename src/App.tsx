import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/routing/ProtectedRoute'
import { AuthProvider } from './providers/AuthProvider'
import { AuthLayout } from './layouts/AuthLayout'
import { RootLayout } from './layouts/RootLayout'
import { DashboardPage } from './pages/dashboard/DashboardPage'
import { HomePage } from './pages/home/HomePage'
import { LoginPage } from './pages/auth/LoginPage'
import { RegisterPage } from './pages/auth/RegisterPage'

function AuthRoutes() {
  return (
    <AuthLayout>
      <Outlet />
    </AuthLayout>
  )
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <section className="neo-card flex flex-col items-start gap-4">
      <h1 className="text-3xl font-semibold text-gradient">{title}</h1>
      <p className="text-sm text-muted">
        This section is part of Neo&apos;s roadmap. Integrate Supabase collections and AI recommendations here to unlock the full
        cinematic experience.
      </p>
    </section>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<AuthRoutes />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route element={<RootLayout />}>
            <Route index element={<HomePage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="favorites" element={<PlaceholderPage title="Favorites & Watch Later" />} />
            <Route path="notifications" element={<PlaceholderPage title="Notifications" />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
