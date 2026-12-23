"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion, useScroll, useSpring } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { site } from "@/lib/site"

/** Reading-progress bar (all sizes) + compact top bar (below lg, where the sidebar is hidden). */
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-forest via-gold to-gold-300"
        style={{ scaleX }}
      />

      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`sticky top-0 z-50 transition-all duration-300 lg:hidden ${
          scrolled ? "border-b border-charcoal/10 bg-ivory/80 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.logo} alt={`${site.name} logo`} className="h-14 w-auto shrink-0 object-contain" />
            <span className="min-w-0 leading-tight">
              <span className="line-clamp-2 text-sm font-semibold text-forest sm:text-base">{site.name}</span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">{site.tagline}</span>
            </span>
          </Link>
          <a
            href={site.universityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-gold hover:text-forest"
          >
            University
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </motion.header>
    </>
  )
}
