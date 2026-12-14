"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"

import { allAnswersComplete, type ReflectionAnswers } from "@/lib/prompts"
import {
  MAXIMUM_ENTRIES,
  STORAGE_KEY,
  type Experience,
  type PersistedState,
} from "@/lib/types"

type ExperienceStoreValue = {
  experiences: Experience[]
  oldestFirst: Experience[]
  experience: (id: string) => Experience | undefined
  experienceAfter: (id: string) => Experience | undefined
  add: (answers: ReflectionAnswers) => Experience
  edit: (id: string, answers: ReflectionAnswers) => void
  remove: (id: string) => void
  completeRevisit: (id: string) => void
}

const ExperienceStoreContext = createContext<ExperienceStoreValue | null>(null)

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { experiences: [], nextSequenceNumber: 1 }
    }

    const parsed = JSON.parse(raw) as PersistedState
    let experiences = Array.isArray(parsed.experiences)
      ? [...parsed.experiences].sort(
          (a, b) => a.sequenceNumber - b.sequenceNumber
        )
      : []

    if (experiences.length > MAXIMUM_ENTRIES) {
      experiences = experiences.slice(experiences.length - MAXIMUM_ENTRIES)
    }

    const nextSequenceNumber = Math.max(
      Number(parsed.nextSequenceNumber) || 1,
      (experiences.map((item) => item.sequenceNumber).sort((a, b) => b - a)[0] ??
        0) + 1
    )

    return { experiences, nextSequenceNumber }
  } catch {
    return { experiences: [], nextSequenceNumber: 1 }
  }
}

function persistState(state: PersistedState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function ExperienceStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState())

  const commit = useCallback((next: PersistedState) => {
    const trimmedExperiences =
      next.experiences.length > MAXIMUM_ENTRIES
        ? next.experiences.slice(next.experiences.length - MAXIMUM_ENTRIES)
        : next.experiences

    const persisted = {
      experiences: trimmedExperiences,
      nextSequenceNumber: next.nextSequenceNumber,
    }
    persistState(persisted)
    setState(persisted)
  }, [])

  const oldestFirst = useMemo(
    () =>
      [...state.experiences].sort((a, b) => a.sequenceNumber - b.sequenceNumber),
    [state.experiences]
  )

  const experience = useCallback(
    (id: string) => state.experiences.find((item) => item.id === id),
    [state.experiences]
  )

  const experienceAfter = useCallback(
    (id: string) => {
      const ordered = [...state.experiences].sort(
        (a, b) => a.sequenceNumber - b.sequenceNumber
      )
      const index = ordered.findIndex((item) => item.id === id)
      if (index === -1) {
        return ordered[0]
      }
      return ordered[index + 1] ?? ordered[0]
    },
    [state.experiences]
  )

  const add = useCallback(
    (answers: ReflectionAnswers) => {
      if (!allAnswersComplete(answers)) {
        throw new Error("allFourAnswersRequired")
      }

      const now = new Date().toISOString()
      const created: Experience = {
        id: crypto.randomUUID(),
        createdAt: now,
        sequenceNumber: state.nextSequenceNumber,
        updatedAt: now,
        answers: {
          answer1: answers.answer1.trim(),
          answer2: answers.answer2.trim(),
          answer3: answers.answer3.trim(),
          answer4: answers.answer4.trim(),
        },
        lastCompletedRevisitAt: null,
        completedRevisitCount: 0,
      }

      const nextExperiences = [...state.experiences, created].sort(
        (a, b) => a.sequenceNumber - b.sequenceNumber
      )
      commit({
        experiences: nextExperiences,
        nextSequenceNumber: state.nextSequenceNumber + 1,
      })
      return created
    },
    [commit, state.experiences, state.nextSequenceNumber]
  )

  const edit = useCallback(
    (id: string, answers: ReflectionAnswers) => {
      if (!allAnswersComplete(answers)) {
        throw new Error("allFourAnswersRequired")
      }

      const index = state.experiences.findIndex((item) => item.id === id)
      if (index === -1) {
        throw new Error("experienceNotFound")
      }

      const next = [...state.experiences]
      next[index] = {
        ...next[index],
        answers: {
          answer1: answers.answer1.trim(),
          answer2: answers.answer2.trim(),
          answer3: answers.answer3.trim(),
          answer4: answers.answer4.trim(),
        },
        updatedAt: new Date().toISOString(),
      }
      commit({
        experiences: next,
        nextSequenceNumber: state.nextSequenceNumber,
      })
    },
    [commit, state.experiences, state.nextSequenceNumber]
  )

  const remove = useCallback(
    (id: string) => {
      if (!state.experiences.some((item) => item.id === id)) {
        throw new Error("experienceNotFound")
      }
      commit({
        experiences: state.experiences.filter((item) => item.id !== id),
        nextSequenceNumber: state.nextSequenceNumber,
      })
    },
    [commit, state.experiences, state.nextSequenceNumber]
  )

  const completeRevisit = useCallback(
    (id: string) => {
      const index = state.experiences.findIndex((item) => item.id === id)
      if (index === -1) {
        throw new Error("experienceNotFound")
      }

      const next = [...state.experiences]
      next[index] = {
        ...next[index],
        lastCompletedRevisitAt: new Date().toISOString(),
        completedRevisitCount: next[index].completedRevisitCount + 1,
      }
      commit({
        experiences: next,
        nextSequenceNumber: state.nextSequenceNumber,
      })
    },
    [commit, state.experiences, state.nextSequenceNumber]
  )

  const value = useMemo<ExperienceStoreValue>(
    () => ({
      experiences: state.experiences,
      oldestFirst,
      experience,
      experienceAfter,
      add,
      edit,
      remove,
      completeRevisit,
    }),
    [
      state.experiences,
      oldestFirst,
      experience,
      experienceAfter,
      add,
      edit,
      remove,
      completeRevisit,
    ]
  )

  return (
    <ExperienceStoreContext.Provider value={value}>
      {children}
    </ExperienceStoreContext.Provider>
  )
}

export function useExperienceStore() {
  const value = useContext(ExperienceStoreContext)
  if (!value) {
    throw new Error("useExperienceStore must be used within ExperienceStoreProvider")
  }
  return value
}
