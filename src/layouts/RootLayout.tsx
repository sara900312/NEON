import { Outlet } from 'react-router-dom'
import { NeoLogo } from '../components/common/NeoLogo'
import { MainNavigation } from '../components/navigation/MainNavigation'
import { LanguageToggle } from '../components/common/LanguageToggle'
import { useAuth } from '../hooks/useAuth'

export function RootLayout() {
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-background/95">
      <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-white/5 bg-background/80 px-6 py-4 backdrop-blur">
        <NeoLogo />
        <MainNavigation />
        <div className="flex items-center gap-4">
          <LanguageToggle />
          <button
            type="button"
            className="flex items-center gap-3 rounded-full bg-surface/60 px-5 py-3 text-left text-xs uppercase tracking-[0.25em] text-muted transition hover:text-gold"
            onClick={() => {
              void signOut().catch((error) => {
                console.error('Failed to sign out', error)
              })
            }}
          >
            <span>
              {user?.user_metadata?.full_name ?? user?.email ?? 'Viewer'}
            </span>
            <span className="hidden font-bold text-gold lg:inline">Logout</span>
          </button>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 lg:px-6">
        <Outlet />
      </main>
    </div>
  )
}
