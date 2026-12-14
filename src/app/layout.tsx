import type { Metadata, Viewport } from "next"
import { Source_Sans_3, Source_Serif_4 } from "next/font/google"

import { withBasePath } from "@/lib/base-path"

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
  applicationName: "Notice",
  manifest: withBasePath("/manifest.webmanifest"),
  appleWebApp: {
    capable: true,
    title: "Notice",
    statusBarStyle: "default",
  },
  icons: {
    icon: [{ url: withBasePath("/icons/icon-192.png"), sizes: "192x192" }],
    apple: [{ url: withBasePath("/apple-touch-icon.png"), sizes: "180x180" }],
  },
}

export const viewport: Viewport = {
  themeColor: "#f5f0e3",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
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
