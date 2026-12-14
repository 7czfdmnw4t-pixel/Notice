"use client"

import { useState } from "react"

import { ActionButton } from "@/components/notice/action-button"
import { Screen } from "@/components/notice/screen"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Textarea } from "@/components/ui/textarea"
import { useExperienceStore } from "@/lib/experience-store"
import type { Experience } from "@/lib/types"
import { PROMPTS } from "@/lib/prompts"

export function EditExperienceView({
  experience,
  onClose,
  onDeleted,
}: {
  experience: Experience
  onClose: () => void
  onDeleted: () => void
}) {
  const store = useExperienceStore()
  const [answers, setAnswers] = useState({ ...experience.answers })
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [showingDelete, setShowingDelete] = useState(false)

  function save() {
    try {
      store.edit(experience.id, answers)
      onClose()
    } catch (error) {
      if (error instanceof Error && error.message === "allFourAnswersRequired") {
        setErrorMessage("Please fill in all four answers before saving.")
        return
      }
      setErrorMessage("Your changes could not be saved. Please try again.")
    }
  }

  function deleteExperience() {
    try {
      store.remove(experience.id)
      setShowingDelete(false)
      onDeleted()
    } catch {
      setErrorMessage("The experience could not be deleted. Please try again.")
    }
  }

  return (
    <Screen>
      <header className="sticky top-0 z-10 grid grid-cols-[auto_1fr_auto] items-center gap-2 border-b border-[var(--notice-divider)]/60 bg-[var(--notice-cream)]/95 px-4 py-3 backdrop-blur-sm">
        <button
          type="button"
          onClick={onClose}
          className="text-[15px] font-medium text-[var(--notice-ink-muted)]"
        >
          Cancel
        </button>
        <h1 className="justify-self-center text-center font-[family-name:var(--font-notice-serif)] text-base font-semibold tracking-tight">
          Edit experience
        </h1>
        <button
          type="button"
          onClick={save}
          className="text-[15px] font-semibold text-[var(--notice-primary)]"
        >
          Save
        </button>
      </header>

      <div className="flex flex-1 flex-col">
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="flex flex-col gap-[22px]">
            {PROMPTS.map((prompt) => (
              <div key={prompt.id} className="flex flex-col gap-2">
                <p className="text-[13px] font-semibold tracking-[0.6px] text-[var(--notice-ink-muted)] uppercase">
                  {prompt.revisitHeading}
                </p>
                <Textarea
                  value={answers[prompt.answerKey]}
                  onChange={(event) =>
                    setAnswers((prev) => ({
                      ...prev,
                      [prompt.answerKey]: event.target.value,
                    }))
                  }
                  className="min-h-[110px] rounded-[14px] border-[var(--notice-divider)] bg-[var(--notice-card)] px-3 py-3 text-[17px] text-[var(--notice-ink)] shadow-none focus-visible:border-[var(--notice-primary)] focus-visible:ring-[var(--notice-primary)]/20"
                />
              </div>
            ))}

            {errorMessage ? (
              <p className="text-sm text-red-600">{errorMessage}</p>
            ) : null}
          </div>
        </div>

        <div className="px-6 pb-6 pt-2">
          <ActionButton tone="danger" onClick={() => setShowingDelete(true)}>
            Delete experience
          </ActionButton>
        </div>
      </div>

      <AlertDialog open={showingDelete} onOpenChange={setShowingDelete}>
        <AlertDialogContent className="border-[var(--notice-divider)] bg-[var(--notice-cream)]">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-[family-name:var(--font-notice-serif)] text-[var(--notice-ink)]">
              Delete this experience?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[var(--notice-ink-muted)]">
              This permanently deletes the experience. This can’t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-[#9E382E] text-white hover:bg-[#7f2d25]"
              onClick={deleteExperience}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Screen>
  )
}
