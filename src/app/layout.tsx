// app/layout.tsx
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { site } from "@/lib/site"
import MotionProvider from "@/components/motion-provider"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Library E-Resources`,
    template: `%s | ${site.name}`,
  },
  description: `Explore ${site.name} digital resources — books, journals, research tools, and academic databases.`,
  // Favicon + apple touch icon come from src/app/icon.png and src/app/apple-icon.png (generated from public/logo/logo.png).
}

export const viewport: Viewport = {
  themeColor: "#2C4E3C",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased bg-white text-forest-900">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
