import type { PropsWithChildren } from 'react'
import { NeoLogo } from '../components/common/NeoLogo'

export function AuthLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background/95 px-6 py-12 text-white">
      <NeoLogo />
      <div className="mt-10 w-full max-w-md rounded-3xl bg-neo-card/90 p-10 shadow-[0_25px_90px_rgba(111,0,255,0.35)]">
        {children}
      </div>
      <p className="mt-10 text-center text-xs uppercase tracking-[0.4em] text-muted">
        Watch. Discover. Belong.
      </p>
    </div>
  )
}
