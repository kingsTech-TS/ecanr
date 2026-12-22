"use client"

import Link from "next/link"
import { motion, useScroll, useSpring } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { site } from "@/lib/site"

/** Newspaper-style masthead with a reading-progress line. */
export default function SiteHeader() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const year = new Date().getFullYear()

  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gold" style={{ scaleX }} />

      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[90rem] px-4 pt-5 sm:px-6 lg:px-10"
      >
        {/* top line */}
        <div className="hidden items-center justify-between pb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-forest-500 md:flex">
          <span>{site.shortName} Library · Est. for research &amp; learning</span>
          <span>Vol. {year} · Open 24 hours, anywhere</span>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-forest/80 py-4">
          <Link href="/" className="group flex min-w-0 items-center gap-4">
            <motion.img
              src={site.logo}
              alt={`${site.name} logo`}
              className="h-14 w-auto shrink-0 object-contain sm:h-16"
              whileHover={{ rotate: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 14 }}
            />
            <span className="min-w-0 leading-tight">
              <span className="line-clamp-2 font-display text-base font-medium text-forest sm:text-xl">{site.name}</span>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.25em] text-gold-600">
                {site.tagline}
              </span>
            </span>
          </Link>

          <a
            href={site.universityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex shrink-0 items-center gap-2 overflow-hidden rounded-full border border-forest px-4 py-2.5 text-sm font-semibold text-forest"
          >
            <span className="absolute inset-0 translate-y-full bg-forest transition-transform duration-500 ease-out group-hover:translate-y-0" />
            <span className="relative transition-colors group-hover:text-paper">
              <span className="sm:hidden">University</span>
              <span className="hidden sm:inline">University website</span>
            </span>
            <ArrowUpRight className="relative h-4 w-4 transition-all group-hover:rotate-45 group-hover:text-gold" />
          </a>
        </div>

        <div className="rule-double" />
      </motion.header>
    </>
  )
}
