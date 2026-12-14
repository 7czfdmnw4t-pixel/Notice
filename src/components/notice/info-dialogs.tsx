"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export function AboutDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85dvh] overflow-y-auto border-[var(--notice-divider)] bg-[var(--notice-cream)] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-[family-name:var(--font-notice-serif)] text-[var(--notice-ink)]">
            About
          </DialogTitle>
          <DialogDescription className="sr-only">
            About Notice
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 text-base leading-relaxed text-[var(--notice-ink)]">
          <p>
            Processing positive experiences means really noticing them, writing
            them down, and remembering how they felt. This helps rewire how you
            see yourself and builds self-esteem from real moments, not empty
            affirmations.
          </p>
          <p>
            Notice guides you through capturing what happened, why it mattered,
            what you’d say to someone else, and what it shows about you. Then
            you revisit those moments so the feeling sticks.
          </p>
          <p>
            The app keeps up to 10 experiences. When you add a new one, the
            oldest is replaced with the newest. Revisiting often matters before
            an experience drops off the list.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function PrivacyDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-[var(--notice-divider)] bg-[var(--notice-cream)] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-[family-name:var(--font-notice-serif)] text-[var(--notice-ink)]">
            Privacy
          </DialogTitle>
          <DialogDescription className="sr-only">
            Privacy information for Notice
          </DialogDescription>
        </DialogHeader>
        <p className="text-base leading-relaxed text-[var(--notice-ink)]">
          The experiences you enter are stored only locally in this browser,
          inside Notice. They are not shared, stored or sent anywhere else.
        </p>
      </DialogContent>
    </Dialog>
  )
}
