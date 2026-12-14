"use client"

import { Info } from "lucide-react"

import { ActionButton } from "@/components/notice/action-button"
import { Screen } from "@/components/notice/screen"
import { withBasePath } from "@/lib/base-path"

export function HomeView({
  onNewExperience,
  onRevisit,
  onAbout,
  onPrivacy,
}: {
  onNewExperience: () => void
  onRevisit: () => void
  onAbout: () => void
  onPrivacy: () => void
}) {
  return (
    <Screen narrow className="px-7">
      <div className="flex flex-1 flex-col">
        <div className="min-h-6 flex-1" />

        <div className="notice-rise flex flex-col items-center gap-3.5 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath("/logo.png")}
            alt=""
            width={120}
            height={120}
            className="h-[120px] w-[120px] object-contain"
            aria-hidden
          />

          <div className="flex items-center gap-2">
            <h1 className="font-[family-name:var(--font-notice-serif)] text-4xl font-semibold tracking-tight text-[var(--notice-ink)] sm:text-5xl">
              Notice
            </h1>
            <button
              type="button"
              onClick={onAbout}
              className="text-[var(--notice-ink-muted)] transition hover:text-[var(--notice-ink)]"
              aria-label="About Notice"
            >
              <Info className="size-[18px]" strokeWidth={1.75} />
            </button>
          </div>

          <p className="text-[17px] leading-relaxed text-[var(--notice-ink-muted)]">
            Notice what’s good.
            <br />
            Remember how it felt.
          </p>
        </div>

        <div className="min-h-9 flex-1" />

        <div className="notice-rise flex flex-col gap-3 [animation-delay:80ms]">
          <ActionButton onClick={onNewExperience}>
            Enter a new experience
          </ActionButton>
          <ActionButton tone="secondary" onClick={onRevisit}>
            Revisit your experiences
          </ActionButton>
        </div>

        <p className="mt-4 text-center text-[13px] leading-relaxed text-[var(--notice-ink-muted)]">
          Notice keeps up to 10 experiences. When you add a new one, the oldest
          is replaced so revisiting often matters.
        </p>

        <div className="min-h-10 flex-1" />

        <div className="flex flex-col items-center gap-2.5 pb-7">
          <ActionButton tone="quiet" onClick={onPrivacy}>
            Privacy
          </ActionButton>
        </div>
      </div>
    </Screen>
  )
}
