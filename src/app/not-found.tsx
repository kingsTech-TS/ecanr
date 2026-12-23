"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowUpRight, BookOpen, BookX, FileQuestion, Library, Search } from "lucide-react"
import { site } from "@/lib/site"

const floating = [
  { Icon: BookOpen, x: "8%", y: "18%", d: 7, r: -12 },
  { Icon: Library, x: "86%", y: "22%", d: 9, r: 10 },
  { Icon: FileQuestion, x: "14%", y: "72%", d: 8, r: 8 },
  { Icon: Search, x: "80%", y: "74%", d: 10, r: -8 },
  { Icon: BookOpen, x: "50%", y: "88%", d: 11, r: 14 },
]

const digit = {
  hidden: { opacity: 0, y: 80, rotateX: -90 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: 0.15 + i * 0.12, type: "spring" as const, stiffness: 160, damping: 14 },
  }),
}

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-ivory-50 text-forest">
      {/* backdrop */}
      <div className="bg-grid-forest absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {floating.map(({ Icon, x, y, d, r }, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute hidden h-14 w-14 place-items-center rounded-2xl border border-charcoal/10 bg-ivory-50 text-gold-500 shadow-[0_12px_30px_-15px_rgba(44,78,60,0.4)] sm:grid"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1, y: [0, -22, 0], rotate: [0, r, 0] }}
          transition={{
            opacity: { delay: 0.6 + i * 0.1 },
            scale: { delay: 0.6 + i * 0.1, type: "spring" },
            y: { duration: d, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: d, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <Icon className="h-6 w-6" />
        </motion.div>
      ))}

      {/* header */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logo} alt={`${site.name} logo`} className="h-12 w-auto object-contain" />
          <span className="text-sm font-semibold sm:text-base">{site.name}</span>
        </Link>
      </header>

      {/* body */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pb-20 text-center">
        <motion.div
          className="flex items-center gap-2 [perspective:800px] sm:gap-4"
          initial="hidden"
          animate="show"
        >
          <motion.span custom={0} variants={digit} className="text-[7rem] font-black leading-none text-forest sm:text-[12rem]">
            4
          </motion.span>

          <motion.span custom={1} variants={digit} className="relative grid place-items-center">
            <motion.span
              className="absolute h-[5.5rem] w-[5.5rem] rounded-full border-2 border-dashed border-gold sm:h-[9.5rem] sm:w-[9.5rem]"
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            />
            <motion.span
              className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full bg-gold text-forest shadow-[0_0_60px_rgba(252,196,55,0.55)] sm:h-32 sm:w-32"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.span
                animate={{ rotate: [0, -12, 12, -6, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2 }}
              >
                <BookX className="h-9 w-9 sm:h-14 sm:w-14" />
              </motion.span>
            </motion.span>
          </motion.span>

          <motion.span custom={2} variants={digit} className="text-[7rem] font-black leading-none text-forest sm:text-[12rem]">
            4
          </motion.span>
        </motion.div>

        <motion.h1
          className="mt-6 text-2xl font-bold sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          This page is checked out
        </motion.h1>
        <motion.p
          className="mx-auto mt-3 max-w-md text-charcoal/70"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
        >
          We searched every shelf but couldn&apos;t find the page you were looking for. It may have been moved or no
          longer exists.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3 text-sm font-semibold text-ivory shadow-[0_10px_30px_-10px_rgba(44,78,60,0.8)] transition-colors hover:bg-gold hover:text-forest"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to E-Resources
            </Link>
          </motion.div>
          <motion.a
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            href={site.universityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-charcoal/15 bg-ivory-50 px-6 py-3 text-sm font-semibold text-forest transition-colors hover:border-gold hover:text-gold-600"
          >
            University Website
            <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </motion.div>
      </main>
    </div>
  )
}
