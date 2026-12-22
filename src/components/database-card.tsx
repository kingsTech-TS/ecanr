"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import type { Database } from "@/data/databases"

function labelFor(key: string) {
  return key.replace(/([a-z])([A-Z])/g, "$1 $2")
}

/** A "specimen tag" card: punched hole, folded corner, mounted logo plate and a dotted ledger of stats. */
export default function DatabaseCard({ database, index }: { database: Database; index: number }) {
  const number = String(index + 1).padStart(2, "0")
  const category = database.category.replace(/,\s*$/, "")

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ duration: 0.55, delay: Math.min(index, 8) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <div className="group relative flex h-full flex-col border border-forest/15 bg-paper-50 shadow-[0_1px_0_rgba(44,78,60,0.06),0_20px_40px_-30px_rgba(44,78,60,0.5)] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:-rotate-[0.6deg] hover:shadow-[0_2px_0_rgba(44,78,60,0.06),0_36px_60px_-30px_rgba(44,78,60,0.6)]">
        {/* folded corner */}
        <span
          aria-hidden
          className="absolute -right-px -top-px h-7 w-7 border-b border-l border-forest/15 bg-[linear-gradient(225deg,var(--color-paper)_50%,var(--color-paper-200)_50%)]"
        />

        {/* tag header */}
        <div className="flex items-center gap-3 px-6 pt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-forest-500">
          <span
            aria-hidden
            className="h-3.5 w-3.5 shrink-0 rounded-full border border-forest/30 bg-paper shadow-[inset_0_1px_2px_rgba(44,78,60,0.35)]"
          />
          <span>Specimen № {number}</span>
        </div>

        {/* mounted logo plate */}
        <div className="corner-marks relative mx-6 mt-4 grid h-32 place-items-center bg-paper">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={database.logo}
            alt={`${database.name} logo`}
            className="max-h-16 max-w-[65%] object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        <div className="flex flex-1 flex-col px-6 pt-5">
          <h3 className="font-display text-[1.65rem] font-medium leading-tight tracking-tight text-forest">
            {database.name}
          </h3>
          <p className="mt-1 line-clamp-1 font-display text-sm italic text-gold-700" title={category}>
            {category}
          </p>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-forest-600">{database.description}</p>

          {/* ledger */}
          <dl className="mt-5 space-y-1.5 font-mono text-xs">
            {Object.entries(database.stats).map(([key, value]) => (
              <div key={key} className="flex items-baseline gap-2">
                <dt className="shrink-0 uppercase tracking-wider text-forest-500">{labelFor(key)}</dt>
                <span aria-hidden className="flex-1 -translate-y-[3px] border-b border-dotted border-forest/30" />
                <dd className="shrink-0 font-semibold text-forest">{String(value)}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-forest-500">
            {database.subjects.slice(0, 4).map((subject) => (
              <li key={subject}>
                <span className="text-gold-600">#</span>
                {subject}
              </li>
            ))}
            {database.subjects.length > 4 && (
              <li className="font-semibold text-gold-700">+{database.subjects.length - 4} more</li>
            )}
          </ul>
        </div>

        <a
          href={database.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/cta relative mt-6 flex items-center justify-between overflow-hidden border-t border-forest/15 px-6 py-4 text-sm font-semibold text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
        >
          <span className="absolute inset-0 origin-left scale-x-0 bg-forest transition-transform duration-500 ease-out group-hover/cta:scale-x-100" />
          <span className="relative transition-colors duration-300 group-hover/cta:text-paper">Open collection</span>
          <ArrowUpRight className="relative h-5 w-5 text-gold-600 transition-all duration-500 group-hover/cta:rotate-45 group-hover/cta:text-gold" />
        </a>
      </div>
    </motion.article>
  )
}
