"use client"

import { useState, type ReactNode } from "react"

import { EditExperienceView } from "@/components/notice/edit-experience-view"
import { ExperienceActionsView } from "@/components/notice/experience-actions-view"
import { HomeView } from "@/components/notice/home-view"
import { AboutDialog, PrivacyDialog } from "@/components/notice/info-dialogs"
import { NewExperienceView } from "@/components/notice/new-experience-view"
import { ReflectionCompleteView } from "@/components/notice/reflection-complete-view"
import { RevisitListView } from "@/components/notice/revisit-list-view"
import {
  ExperienceStoreProvider,
  useExperienceStore,
} from "@/lib/experience-store"
import type { AppRoute } from "@/lib/types"

function NoticeAppShell() {
  const store = useExperienceStore()
  const [route, setRoute] = useState<AppRoute>({ kind: "home" })
  const [showingAbout, setShowingAbout] = useState(false)
  const [showingPrivacy, setShowingPrivacy] = useState(false)

  let content: ReactNode = null

  switch (route.kind) {
    case "home":
      content = (
        <HomeView
          onNewExperience={() => setRoute({ kind: "new" })}
          onRevisit={() => setRoute({ kind: "revisit" })}
          onAbout={() => setShowingAbout(true)}
          onPrivacy={() => setShowingPrivacy(true)}
        />
      )
      break
    case "new":
      content = (
        <NewExperienceView onClose={() => setRoute({ kind: "home" })} />
      )
      break
    case "revisit":
      content = (
        <RevisitListView
          onBack={() => setRoute({ kind: "home" })}
          onOpenExperience={(id) =>
            setRoute({
              kind: "experience",
              id,
              session: crypto.randomUUID(),
            })
          }
        />
      )
      break
    case "experience":
      content = (
        <ExperienceActionsView
          key={route.session}
          experienceId={route.id}
          onBack={() => setRoute({ kind: "revisit" })}
          onEdit={() => setRoute({ kind: "edit", id: route.id })}
          onComplete={() => setRoute({ kind: "complete", id: route.id })}
        />
      )
      break
    case "edit": {
      const experience = store.experience(route.id)
      content = experience ? (
        <EditExperienceView
          experience={experience}
          onClose={() =>
            setRoute({
              kind: "experience",
              id: route.id,
              session: crypto.randomUUID(),
            })
          }
          onDeleted={() => setRoute({ kind: "revisit" })}
        />
      ) : (
        <RevisitListView
          onBack={() => setRoute({ kind: "home" })}
          onOpenExperience={(id) =>
            setRoute({
              kind: "experience",
              id,
              session: crypto.randomUUID(),
            })
          }
        />
      )
      break
    }
    case "complete":
      content = (
        <ReflectionCompleteView
          experienceId={route.id}
          onHome={() => setRoute({ kind: "home" })}
          onNext={(nextId) => {
            if (!nextId) {
              setRoute({ kind: "revisit" })
              return
            }
            setRoute({
              kind: "experience",
              id: nextId,
              session: crypto.randomUUID(),
            })
          }}
        />
      )
      break
  }

  return (
    <>
      {content}
      <AboutDialog open={showingAbout} onOpenChange={setShowingAbout} />
      <PrivacyDialog open={showingPrivacy} onOpenChange={setShowingPrivacy} />
    </>
  )
}

export function NoticeApp() {
  return (
    <ExperienceStoreProvider>
      <NoticeAppShell />
    </ExperienceStoreProvider>
  )
}
