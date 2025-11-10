import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/favorites', label: 'My List' },
  { to: '/notifications', label: 'Notifications' },
]

export function MainNavigation() {
  return (
    <nav className="hidden items-center gap-6 rounded-full bg-surface/60 px-6 py-3 text-sm uppercase tracking-[0.25em] text-muted backdrop-blur lg:flex">
      {links.map(({ to, label }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `relative transition ${isActive ? 'text-gold' : 'hover:text-white'}`
          }
        >
          {({ isActive }) => (
            <span className="flex items-center gap-2">
              {label}
              {isActive && (
                <span className="h-1 w-1 rounded-full bg-gold shadow-gold" aria-hidden="true"></span>
              )}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
