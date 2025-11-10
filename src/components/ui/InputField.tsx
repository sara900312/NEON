import type { InputHTMLAttributes, PropsWithChildren, ReactNode } from 'react'
import { cn } from '../../lib/cn'

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string
  icon?: ReactNode
}

export function InputField({ label, hint, icon, className, ...props }: PropsWithChildren<InputFieldProps>) {
  return (
    <label className="flex w-full flex-col gap-2 text-sm text-muted">
      <span className="font-semibold uppercase tracking-[0.3em] text-[0.65rem] text-gold/80">{label}</span>
      <div className="relative flex items-center">
        {icon && <span className="pointer-events-none absolute left-4 text-gold/70">{icon}</span>}
        <input
          className={cn(
            'w-full rounded-xl border border-transparent bg-surface/80 px-4 py-3 text-base text-white outline-none transition focus:border-accent focus:shadow-glow focus:bg-surface',
            icon ? 'pl-12' : '',
            className,
          )}
          {...props}
        />
      </div>
      {hint && <span className="text-xs text-muted">{hint}</span>}
    </label>
  )
}
