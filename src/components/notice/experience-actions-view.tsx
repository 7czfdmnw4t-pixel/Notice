"use client"

import { useState } from "react"

import { ActionButton } from "@/components/notice/action-button"
import { Screen, ScreenHeader } from "@/components/notice/screen"
import { useExperienceStore } from "@/lib/experience-store"
import { formatCompleteDate } from "@/lib/format"
import { PROMPTS } from "@/lib/prompts"

export function ExperienceActionsView({
  experienceId,
  onBack,
  onEdit,
  onComplete,
}: {
  experienceId: string
  onBack: () => void
  onEdit: () => void
  onComplete: () => void
}) {
  const store = useExperienceStore()
  const experience = store.experience(experienceId)
  const [revealedCount, setRevealedCount] = useState(1)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const primaryTitle =
    revealedCount === 1
      ? "Reflect on this"
      : revealedCount === 4
        ? "Finish"
        : "Continue"

  function advance() {
    if (!experience) return

    if (revealedCount < 4) {
      setRevealedCount((count) => count + 1)
      setErrorMessage(null)
      return
    }

    try {
      store.completeRevisit(experience.id)
      onComplete()
    } catch {
      setErrorMessage("This revisit could not be saved. Please try again.")
    }
  }

  if (!experience) {
    return (
      <Screen>
        <ScreenHeader title="Experience" onBack={onBack} />
        <div className="flex flex-1 items-center justify-center px-6">
          <p className="text-[var(--notice-ink)]">
            This experience is no longer available.
          </p>
        </div>
      </Screen>
    )
  }

  return (
    <Screen>
      <ScreenHeader title="Experience" onBack={onBack} />

      <div className="flex flex-1 flex-col">
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="flex flex-col gap-[22px]">
            <p className="text-sm font-medium text-[var(--notice-ink-muted)]">
              {formatCompleteDate(experience.createdAt)}
            </p>

            <p className="text-sm leading-relaxed text-[var(--notice-ink-muted)]">
              Think back to this experience. THINK and FEEL the gratitude,
              success, or reward. Talk yourself through it with positivity, and
              treat yourself as you would someone you love.
            </p>

            {PROMPTS.slice(0, revealedCount).map((prompt) => (
              <div key={prompt.id} className="notice-reveal flex flex-col gap-2">
                <p className="text-[13px] font-semibold tracking-[0.6px] text-[var(--notice-ink-muted)] uppercase">
                  {prompt.revisitHeading}
                </p>
                <p className="text-[22px] leading-snug text-[var(--notice-ink)]">
                  {experience.answers[prompt.answerKey]}
                </p>
              </div>
            ))}

            {errorMessage ? (
              <p className="text-sm text-red-600">{errorMessage}</p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-3 px-6 pb-6 pt-2">
          <ActionButton onClick={advance}>{primaryTitle}</ActionButton>
          <ActionButton tone="secondary" onClick={onEdit}>
            Edit experience
          </ActionButton>
        </div>
      </div>
    </Screen>
  )
}
