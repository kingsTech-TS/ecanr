"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { site } from "@/lib/site"

type Props = {
  categories: string[]
  counts: Record<string, number>
  selected: string
  onSelect: (category: string) => void
}

/** Desktop-only discipline rail. The logo sits directly on the light surface — no tile behind it. */
export default function Sidebar({ categories, counts, selected, onSelect }: Props) {
  return (
    <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 hidden h-screen flex-col border-r border-charcoal/10 bg-ivory/70 backdrop-blur-xl lg:flex"
    >
      <div className="px-7 pb-6 pt-8">
        <Link href="/" className="group inline-block">
          <motion.img
            src={site.logo}
            alt={`${site.name} logo`}
            className="h-24 w-auto object-contain"
            whileHover={{ rotate: -3, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
          />
        </Link>
        <p className="mt-5 text-lg font-semibold leading-snug text-forest">{site.name}</p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">{site.tagline}</p>
      </div>

      <div className="mx-7 h-px bg-gradient-to-r from-gold/70 via-charcoal/10 to-transparent" />

      <nav className="no-scrollbar flex-1 overflow-y-auto px-4 py-6" aria-label="Disciplines">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/60">Disciplines</p>
        <ul className="space-y-0.5">
          {categories.map((category, i) => {
            const active = category === selected
            return (
              <motion.li
                key={category}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.03 }}
              >
                <button
                  type="button"
                  onClick={() => onSelect(category)}
                  aria-current={active ? "true" : undefined}
                  className={`group relative flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                    active ? "text-ivory" : "text-charcoal/80 hover:bg-ivory-200 hover:text-forest"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sidebar-active"
                      className="absolute inset-0 rounded-xl bg-forest shadow-[0_8px_20px_-10px_rgba(44,78,60,0.8)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    >
                      <span className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-gold" />
                    </motion.span>
                  )}
                  <span className="relative truncate font-medium">{category}</span>
                  <span
                    className={`relative ml-2 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums transition-colors ${
                      active ? "bg-gold text-forest" : "bg-ivory-200 text-charcoal/60 group-hover:bg-gold-100 group-hover:text-gold-700"
                    }`}
                  >
                    {counts[category] ?? 0}
                  </span>
                </button>
              </motion.li>
            )
          })}
        </ul>
      </nav>

      <div className="border-t border-charcoal/10 p-5">
        <motion.a
          href={site.universityUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="group relative flex items-center justify-between overflow-hidden rounded-2xl bg-forest px-5 py-3.5 text-sm font-semibold text-ivory"
        >
          <span className="absolute inset-0 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-y-100" />
          <span className="relative transition-colors group-hover:text-forest">University Website</span>
          <ArrowUpRight className="relative h-4 w-4 text-gold transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest" />
        </motion.a>
      </div>
    </motion.aside>
  )
}
