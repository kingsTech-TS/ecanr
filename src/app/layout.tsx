// app/layout.tsx
import type { Metadata, Viewport } from "next"
import { Fraunces, Instrument_Sans, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { site } from "@/lib/site"
import MotionProvider from "@/components/motion-provider"

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
})

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
})

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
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
    <html lang="en" className={`${fraunces.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body className="bg-grain bg-paper font-sans text-forest-900 antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  )
}
