"use client"

import dynamic from "next/dynamic"

const NoticeApp = dynamic(
  () =>
    import("@/components/notice/notice-app").then((module) => module.NoticeApp),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-dvh items-center justify-center bg-[var(--notice-cream)] px-7 text-[var(--notice-ink-muted)]">
        Loading Notice…
      </div>
    ),
  }
)

export default function HomePage() {
  return <NoticeApp />
}
