"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import type { Database } from "@/data/databases"

function labelFor(key: string) {
  return key.replace(/([a-z])([A-Z])/g, "$1 $2")
}

/** A numbered "catalogue entry" card. */
export default function DatabaseCard({ database, index }: { database: Database; index: number }) {
  const number = String(index + 1).padStart(2, "0")

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
      transition={{ duration: 0.55, delay: Math.min(index, 8) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-charcoal/10 bg-ivory-50 transition-[border-color,box-shadow] duration-500 hover:border-gold/60 hover:shadow-[0_30px_60px_-30px_rgba(44,78,60,0.55)]"
    >
      {/* Top band: catalogue number + logo */}
      <div className="relative flex items-start justify-between px-6 pt-5">
        <span className="text-outline-gold select-none text-6xl font-black leading-none tracking-tighter transition-colors duration-500 group-hover:text-gold">
          {number}
        </span>
        <motion.div
          className="grid h-16 w-24 place-items-center"
          whileHover={{ scale: 1.08, rotate: 2 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={database.logo}
            alt={`${database.name} logo`}
            className="max-h-full max-w-full object-contain"
            loading="lazy"
          />
        </motion.div>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
        <h3 className="text-xl font-bold tracking-tight text-charcoal">{database.name}</h3>
        <p
          className="mt-1 line-clamp-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-gold-600"
          title={database.category}
        >
          {database.category.replace(/,\s*$/, "")}
        </p>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-charcoal/70">{database.description}</p>

        {/* Stats: inline, ruled */}
        <dl className="mt-5 grid grid-cols-3 divide-x divide-charcoal/10 border-y border-charcoal/10 py-3">
          {Object.entries(database.stats).map(([key, value]) => (
            <div key={key} className="min-w-0 px-2 text-center first:pl-0 last:pr-0">
              <dd className="truncate text-base font-bold text-forest" title={String(value)}>
                {String(value)}
              </dd>
              <dt className="truncate text-[10px] font-medium uppercase tracking-wider text-charcoal/60">{labelFor(key)}</dt>
            </div>
          ))}
        </dl>

        {/* Subjects */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {database.subjects.slice(0, 4).map((subject) => (
            <span key={subject} className="rounded-md bg-ivory-200 px-2 py-1 text-xs font-medium text-charcoal/80">
              {subject}
            </span>
          ))}
          {database.subjects.length > 4 && (
            <span className="rounded-md bg-gold-50 px-2 py-1 text-xs font-semibold text-gold-700">
              +{database.subjects.length - 4} more
            </span>
          )}
        </div>

        {/* CTA */}
        <a
          href={database.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/cta mt-auto flex items-center justify-between pt-6 text-sm font-semibold text-forest focus-visible:outline-none"
        >
          <span className="relative">
            Access database
            <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover/cta:scale-x-100" />
          </span>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-gold transition-all duration-500 group-hover:rotate-45 group-hover:bg-gold group-hover:text-forest group-focus-visible/cta:ring-2 group-focus-visible/cta:ring-gold group-focus-visible/cta:ring-offset-2">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </a>
      </div>
    </motion.article>
  )
}
