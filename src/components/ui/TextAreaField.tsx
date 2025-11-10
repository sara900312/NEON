import type { PropsWithChildren, TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type TextAreaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
  hint?: string
}

export function TextAreaField({ label, hint, className, ...props }: PropsWithChildren<TextAreaFieldProps>) {
  return (
    <label className="flex w-full flex-col gap-2 text-sm text-muted">
      <span className="font-semibold uppercase tracking-[0.3em] text-[0.65rem] text-gold/80">{label}</span>
      <textarea
        className={cn(
          'min-h-[120px] w-full rounded-xl border border-transparent bg-surface/80 px-4 py-3 text-base text-white outline-none transition focus:border-accent focus:shadow-glow focus:bg-surface',
          className,
        )}
        {...props}
      />
      {hint && <span className="text-xs text-muted">{hint}</span>}
    </label>
  )
}
