"use client"

import { ActionButton } from "@/components/notice/action-button"
import { Screen, ScreenHeader } from "@/components/notice/screen"
import { useExperienceStore } from "@/lib/experience-store"

export function ReflectionCompleteView({
  experienceId,
  onHome,
  onNext,
}: {
  experienceId: string
  onHome: () => void
  onNext: (nextId: string | null) => void
}) {
  const store = useExperienceStore()

  return (
    <Screen narrow className="px-7">
      <ScreenHeader title="Done" />

      <div className="flex flex-1 flex-col">
        <div className="min-h-5 flex-1" />

        <div className="notice-rise flex flex-col gap-3.5 text-center">
          <h2 className="font-[family-name:var(--font-notice-serif)] text-4xl font-semibold tracking-tight text-[var(--notice-ink)]">
            That’s it.
          </h2>
          <p className="text-lg leading-relaxed text-[var(--notice-ink-muted)]">
            You’ve revisited the experience and helped to build self-esteem and
            look for the positives.
          </p>
        </div>

        <div className="min-h-5 flex-1" />

        <div className="flex flex-col gap-3 pb-7">
          <ActionButton
            onClick={() => {
              const next = store.experienceAfter(experienceId)
              onNext(next?.id ?? null)
            }}
          >
            Next experience
          </ActionButton>
          <ActionButton tone="secondary" onClick={onHome}>
            Home
          </ActionButton>
        </div>
      </div>
    </Screen>
  )
}
