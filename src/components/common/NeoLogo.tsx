import { Link } from 'react-router-dom'

export function NeoLogo() {
  return (
    <Link to="/" className="flex items-center gap-3 text-white">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent via-accent to-gold text-2xl font-semibold text-black shadow-glow">
        N
      </span>
      <div className="flex flex-col leading-tight">
        <span className="text-xl font-semibold uppercase tracking-[0.3em] text-gradient">Neo</span>
        <span className="text-xs uppercase tracking-[0.5em] text-gold/70">Streaming Without Limits</span>
      </div>
    </Link>
  )
}
