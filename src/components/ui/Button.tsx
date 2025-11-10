import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'
import { cn } from '../../lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  glow?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-gold/90 via-accent/90 to-gold/90 text-black font-semibold shadow-gold hover:shadow-glow transition-shadow',
  secondary: 'bg-surface/80 text-white hover:bg-surface',
  ghost: 'bg-transparent text-white hover:text-gold',
}

export function Button({
  children,
  className,
  variant = 'primary',
  glow = false,
  ...props
}: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={cn(
        'relative inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm uppercase tracking-[0.2em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60',
        glow ? 'animate-pulse-glow' : '',
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
