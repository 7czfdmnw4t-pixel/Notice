import type { Metadata, Viewport } from "next"
import { Source_Sans_3, Source_Serif_4 } from "next/font/google"

import "./globals.css"

const noticeSans = Source_Sans_3({
  variable: "--font-notice-sans",
  subsets: ["latin"],
})

const noticeSerif = Source_Serif_4({
  variable: "--font-notice-serif",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Notice",
  description: "Notice what’s good. Remember how it felt.",
  appleWebApp: {
    capable: true,
    title: "Notice",
    statusBarStyle: "default",
  },
}

export const viewport: Viewport = {
  themeColor: "#f5f0e3",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${noticeSans.variable} ${noticeSerif.variable} h-full`}
    >
      <body className="min-h-full font-[family-name:var(--font-notice-sans)]">
        {children}
      </body>
    </html>
  )
}
