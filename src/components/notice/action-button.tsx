"use client"

import { cn } from "cn"
import type { ButtonHTMLAttributes, ReactNode } from "react"

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  tone?: "primary" | "secondary" | "quiet" | "danger"
}

export function ActionButton({
  children,
  className,
  tone = "primary",
  disabled,
  ...props
}: ActionButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        "w-full rounded-2xl px-5 py-4 text-[17px] font-semibold transition disabled:cursor-not-allowed",
        tone === "primary" &&
          "bg-[var(--notice-primary)] text-white hover:bg-[var(--notice-primary)]/90 disabled:bg-[var(--notice-primary)]/40",
        tone === "secondary" &&
          "border-[1.5px] border-[color-mix(in_srgb,var(--notice-primary)_55%,transparent)] bg-[var(--notice-card)] text-[var(--notice-primary)] hover:bg-[var(--notice-card)]/70",
        tone === "quiet" &&
          "bg-transparent py-2 text-sm font-normal text-[var(--notice-ink-muted)] underline hover:text-[var(--notice-ink-muted)]/70",
        tone === "danger" &&
          "bg-transparent py-3 text-base font-medium text-[#9E382E] hover:text-[#7f2d25]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
