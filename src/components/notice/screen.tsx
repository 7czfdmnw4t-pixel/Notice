"use client"

import { cn } from "cn"
import type { ReactNode } from "react"

export function Screen({
  children,
  className,
  narrow = false,
}: {
  children: ReactNode
  className?: string
  narrow?: boolean
}) {
  return (
    <div
      className={cn(
        "flex min-h-dvh w-full flex-col bg-[var(--notice-cream)] text-[var(--notice-ink)]",
        className
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full flex-1 flex-col",
          narrow ? "max-w-[520px]" : "max-w-[560px]"
        )}
      >
        {children}
      </div>
    </div>
  )
}

export function ScreenHeader({
  title,
  onBack,
  right,
}: {
  title: string
  onBack?: () => void
  right?: ReactNode
}) {
  return (
    <header className="sticky top-0 z-10 grid grid-cols-[minmax(4rem,auto)_1fr_minmax(4rem,auto)] items-center gap-2 border-b border-[var(--notice-divider)]/60 bg-[var(--notice-cream)]/95 px-4 py-3 backdrop-blur-sm">
      <div className="justify-self-start">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="text-[15px] font-medium text-[var(--notice-primary)]"
          >
            Back
          </button>
        ) : (
          <span className="block w-4" />
        )}
      </div>
      <h1 className="justify-self-center text-center font-[family-name:var(--font-notice-serif)] text-base font-semibold tracking-tight">
        {title}
      </h1>
      <div className="justify-self-end">{right}</div>
    </header>
  )
}
