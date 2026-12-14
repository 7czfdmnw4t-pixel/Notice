"use client"

import { useState } from "react"

import { ActionButton } from "@/components/notice/action-button"
import { Screen, ScreenHeader } from "@/components/notice/screen"
import { Textarea } from "@/components/ui/textarea"
import { useExperienceStore } from "@/lib/experience-store"
import { PROMPTS, trimAnswer } from "@/lib/prompts"

export function NewExperienceView({ onClose }: { onClose: () => void }) {
  const store = useExperienceStore()
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState({
    answer1: "",
    answer2: "",
    answer3: "",
    answer4: "",
  })
  const [saveError, setSaveError] = useState<string | null>(null)

  const prompt = PROMPTS[step - 1]
  const currentKey = prompt.answerKey
  const currentAnswer = answers[currentKey]
  const currentComplete = trimAnswer(currentAnswer) !== ""

  function updateCurrent(value: string) {
    setAnswers((prev) => ({ ...prev, [currentKey]: value }))
  }

  function continueOrSave() {
    if (!currentComplete) return

    if (step < 4) {
      setStep((prev) => prev + 1)
      setSaveError(null)
      return
    }

    try {
      store.add(answers)
      onClose()
    } catch {
      setSaveError("Your experience could not be saved. Please try again.")
    }
  }

  return (
    <Screen>
      <ScreenHeader
        title="New experience"
        right={
          <button
            type="button"
            onClick={onClose}
            className="text-[15px] font-medium text-[var(--notice-primary)]"
          >
            Cancel
          </button>
        }
      />

      <div className="flex flex-1 flex-col">
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="flex flex-col gap-4">
            <p className="text-sm text-[var(--notice-ink-muted)]">
              Step {step}
            </p>
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--notice-divider)]"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={4}
              aria-valuenow={step}
              aria-label={`Step ${step} of 4`}
            >
              <div
                className="h-full rounded-full bg-[var(--notice-primary)] transition-all"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>

            <h2 className="font-[family-name:var(--font-notice-serif)] text-xl font-semibold leading-snug text-[var(--notice-ink)]">
              {prompt.entryQuestion}
            </h2>

            <p className="text-[15px] leading-relaxed text-[var(--notice-ink-muted)]">
              {prompt.entryGuidance}
            </p>

            <p className="text-sm italic leading-relaxed text-[var(--notice-ink-muted)]">
              {prompt.entryExamples}
            </p>

            <Textarea
              value={currentAnswer}
              onChange={(event) => updateCurrent(event.target.value)}
              placeholder="Write whatever comes to mind..."
              className="min-h-40 rounded-[14px] border-[var(--notice-divider)] bg-[var(--notice-card)] px-3 py-3 text-[17px] text-[var(--notice-ink)] shadow-none focus-visible:border-[var(--notice-primary)] focus-visible:ring-[var(--notice-primary)]/20"
            />

            {saveError ? (
              <p className="text-sm text-red-600">{saveError}</p>
            ) : null}
          </div>
        </div>

        <div className="flex gap-3 px-6 pb-6 pt-2">
          {step > 1 ? (
            <ActionButton
              tone="secondary"
              className="w-auto shrink-0 px-6"
              onClick={() => {
                setStep((prev) => prev - 1)
                setSaveError(null)
              }}
            >
              Back
            </ActionButton>
          ) : null}
          <ActionButton
            disabled={!currentComplete}
            onClick={continueOrSave}
          >
            {step === 4 ? "Save experience" : "Continue"}
          </ActionButton>
        </div>
      </div>
    </Screen>
  )
}
