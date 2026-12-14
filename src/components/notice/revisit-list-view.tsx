"use client"

import { ActionButton } from "@/components/notice/action-button"
import { Screen, ScreenHeader } from "@/components/notice/screen"
import { useExperienceStore } from "@/lib/experience-store"
import { formatAbbreviatedDate } from "@/lib/format"

export function RevisitListView({
  onBack,
  onOpenExperience,
}: {
  onBack: () => void
  onOpenExperience: (id: string) => void
}) {
  const { oldestFirst } = useExperienceStore()

  return (
    <Screen>
      <ScreenHeader title="Revisit" onBack={onBack} />

      {oldestFirst.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-7 text-center">
          <h2 className="font-[family-name:var(--font-notice-serif)] text-xl font-semibold text-[var(--notice-ink)]">
            Nothing to revisit yet
          </h2>
          <p className="text-[17px] leading-relaxed text-[var(--notice-ink-muted)]">
            Enter an experience first. It will show up here, oldest at the top.
          </p>
          <p className="text-[17px] leading-relaxed text-[var(--notice-ink-muted)]">
            Tap on an experience to start your reflection
          </p>
          <ActionButton tone="secondary" onClick={onBack}>
            Home
          </ActionButton>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="flex flex-col gap-4">
            <p className="text-[17px] leading-relaxed text-[var(--notice-ink-muted)]">
              Tap on an experience to start your reflection
            </p>
            <p className="text-sm leading-relaxed text-[var(--notice-ink-muted)]">
              Intentionally revisiting positive experiences AND remembering HOW
              IT FELT will positively alter your perception of situations,
              events and yourself. Just remember to FEEL what it was like, even
              if only for a few seconds.
            </p>
            <p className="text-sm leading-relaxed text-[var(--notice-ink-muted)]">
              Review these experiences as often as you can. Ideally, revisit
              each experience at least once a day. You really want to hard-wire
              the memory into your brain before the experience drops off the
              list of 10.
            </p>

            <div className="flex flex-col gap-2.5">
              {oldestFirst.map((experience) => (
                <button
                  key={experience.id}
                  type="button"
                  onClick={() => onOpenExperience(experience.id)}
                  className="rounded-2xl border border-[var(--notice-divider)] bg-[var(--notice-card)] px-[18px] py-[18px] text-left transition hover:border-[var(--notice-primary)]/40"
                >
                  <p className="mb-2 text-[13px] font-medium text-[var(--notice-ink-muted)]">
                    {formatAbbreviatedDate(experience.createdAt)}
                  </p>
                  <p className="line-clamp-3 text-[17px] leading-snug text-[var(--notice-ink)]">
                    {experience.answers.answer1}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </Screen>
  )
}
