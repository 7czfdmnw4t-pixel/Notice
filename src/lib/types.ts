import type { ReflectionAnswers } from "@/lib/prompts"

export type Experience = {
  id: string
  createdAt: string
  sequenceNumber: number
  updatedAt: string
  answers: ReflectionAnswers
  lastCompletedRevisitAt: string | null
  completedRevisitCount: number
}

export type PersistedState = {
  experiences: Experience[]
  nextSequenceNumber: number
}

export const MAXIMUM_ENTRIES = 10
export const STORAGE_KEY = "notice_experiences_v1"

export type AppRoute =
  | { kind: "home" }
  | { kind: "revisit" }
  | { kind: "experience"; id: string; session: string }
  | { kind: "complete"; id: string }
  | { kind: "new" }
  | { kind: "edit"; id: string }
