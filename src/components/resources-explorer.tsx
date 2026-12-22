"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, animate, motion, useInView } from "framer-motion"
import { Search, Sprout, X } from "lucide-react"
import { categories, databases, inCategory } from "@/data/databases"
import { site } from "@/lib/site"
import DatabaseCard from "@/components/database-card"
import SiteHeader from "@/components/site-header"
import Footer from "@/components/footer"
import { DatabaseGridSkeleton } from "@/components/skeletons"

const ease = [0.22, 1, 0.36, 1] as const

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 1.8, ease, onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString()}
      {suffix}
    </span>
  )
}

const almanac = [
  { to: 10, suffix: "M+", label: "Electronic volumes" },
  { to: 15000, suffix: "+", label: "Academic journals" },
  { to: 500, suffix: "+", label: "Databases" },
  { to: 24, suffix: "/7", label: "Remote access" },
]

/** Masked line-by-line reveal for the headline. */
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export default function ResourcesExplorer() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [ready, setReady] = useState(false)
  const catalogueRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Brief skeleton on first paint while logos/fonts settle.
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 900)
    return () => clearTimeout(t)
  }, [])

  // Press "/" anywhere to jump to search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (e.key !== "/" || target.closest("input, textarea, [contenteditable='true']")) return
      e.preventDefault()
      inputRef.current?.focus()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const counts = useMemo(
    () => Object.fromEntries(categories.map((c) => [c, databases.filter((db) => inCategory(db, c)).length])),
    [],
  )

  const filteredDatabases = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    return databases.filter(
      (db) =>
        inCategory(db, selectedCategory) &&
        (!q ||
          db.name.toLowerCase().includes(q) ||
          db.description.toLowerCase().includes(q) ||
          db.subjects.some((s) => s.toLowerCase().includes(q))),
    )
  }, [selectedCategory, searchTerm])

  const selectCategory = (c: string) => {
    setSelectedCategory(c)
    const el = catalogueRef.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedCategory("All")
  }

  const tickerNames = databases.map((d) => d.name)

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        {/* ---------------- Hero ---------------- */}
        <section className="mx-auto grid max-w-[90rem] gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pt-16">
          <div className="lg:col-span-8">
            <motion.p
              className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-forest-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Sprout className="h-4 w-4 text-gold-500" />
              A field guide to the {site.shortName} digital library
            </motion.p>

            <h1 className="mt-6 font-display text-[clamp(3.2rem,9vw,8rem)] font-light leading-[0.9] tracking-[-0.035em] text-forest">
              <Line delay={0.1}>Knowledge,</Line>
              <Line delay={0.25}>
                <span className="relative inline-block font-normal italic">
                  cultivated
                  <motion.svg
                    aria-hidden
                    viewBox="0 0 300 20"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1 left-0 h-[0.18em] w-full text-gold"
                  >
                    <motion.path
                      d="M2 14 C 60 4, 120 4, 170 10 S 260 18, 298 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.1, delay: 0.9, ease }}
                    />
                  </motion.svg>
                </span>
                <span className="text-gold-500">.</span>
              </Line>
            </h1>

            <motion.p
              className="mt-8 max-w-xl text-lg leading-relaxed text-forest-600"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease }}
            >
              Over ten million electronic volumes, gathered from the world&apos;s academic databases, journals and
              digital libraries, and planted here for every discipline we teach.
            </motion.p>

            <motion.label
              className="group mt-10 flex max-w-2xl items-center gap-4 border-b-2 border-forest pb-3 transition-colors focus-within:border-gold-500"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65, ease }}
            >
              <Search className="h-6 w-6 shrink-0 text-forest transition-colors group-focus-within:text-gold-600" />
              <span className="sr-only">Search databases</span>
              <input
                ref={inputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search a name, subject or keyword"
                className="w-full min-w-0 bg-transparent font-display text-xl text-forest placeholder:italic placeholder:text-forest-300 focus:outline-none sm:text-3xl"
              />
              <AnimatePresence mode="wait" initial={false}>
                {searchTerm ? (
                  <motion.button
                    key="clear"
                    type="button"
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    onClick={() => setSearchTerm("")}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest text-gold hover:bg-gold hover:text-forest"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                ) : (
                  <motion.kbd
                    key="kbd"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="hidden shrink-0 rounded border border-forest/30 px-2 py-0.5 font-mono text-xs text-forest-500 sm:block"
                  >
                    /
                  </motion.kbd>
                )}
              </AnimatePresence>
            </motion.label>
          </div>

          {/* Almanac: arched greenhouse window with a rising sun over furrows */}
          <motion.aside
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
          >
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-b-2xl rounded-t-[999px] bg-forest text-paper shadow-[0_40px_80px_-40px_rgba(19,36,27,0.8)] lg:max-w-none">
              <div className="relative h-36 overflow-hidden">
                <motion.div
                  className="absolute inset-x-0 top-12 mx-auto h-28 w-28 rounded-full bg-gold shadow-[0_0_80px_rgba(252,196,55,0.55)]"
                  initial={{ y: 90 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.6, delay: 0.6, ease }}
                />
              </div>
              <div className="h-px bg-gold/60" />
              <div className="bg-furrows h-8 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

              <div className="px-7 pb-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold-300">The Almanac</p>
                <dl className="mt-3">
                  {almanac.map(({ to, suffix, label }) => (
                    <div key={label} className="flex items-baseline justify-between gap-4 border-t border-white/10 py-3">
                      <dt className="text-sm text-forest-200">{label}</dt>
                      <dd className="font-display text-3xl font-light text-gold">
                        <CountUp to={to} suffix={suffix} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </motion.aside>
        </section>

        {/* ---------------- Ticker ---------------- */}
        <div className="overflow-hidden border-y border-forest bg-forest py-3 text-paper" aria-hidden>
          <div className="animate-marquee flex w-max gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.25em]">
            {[...tickerNames, ...tickerNames].map((name, i) => (
              <span key={i} className="flex items-center gap-8">
                {name}
                <span className="text-gold">✳</span>
              </span>
            ))}
          </div>
        </div>

        {/* ---------------- Catalogue ---------------- */}
        <div ref={catalogueRef} className="scroll-mt-0">
          {/* Index bar */}
          <div className="sticky top-0 z-40 border-b border-forest/15 bg-paper/90 backdrop-blur-md">
            <div className="mx-auto flex max-w-[90rem] items-center gap-4 px-4 sm:px-6 lg:px-10">
              <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.3em] text-forest-500 md:block">
                Index —
              </span>
              <nav className="no-scrollbar flex gap-1 overflow-x-auto py-3" aria-label="Disciplines">
                {categories.map((category) => {
                  const active = category === selectedCategory
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => selectCategory(category)}
                      aria-pressed={active}
                      className={`relative shrink-0 rounded-full px-4 py-1.5 text-sm transition-colors ${
                        active ? "text-paper" : "text-forest-600 hover:text-forest"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="active-index"
                          className="absolute inset-0 rounded-full bg-forest"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <span className="relative">
                        {category}
                        <sup className={`ml-1 font-mono text-[9px] ${active ? "text-gold" : "text-gold-600"}`}>
                          {counts[category] ?? 0}
                        </sup>
                      </span>
                    </button>
                  )
                })}
              </nav>
            </div>
          </div>

          <section className="mx-auto max-w-[90rem] px-4 pb-20 pt-12 sm:px-6 lg:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-forest/15 pb-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold-600">
                  Section II — The Catalogue
                </p>
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={selectedCategory}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="mt-3 font-display text-4xl font-light tracking-tight text-forest sm:text-6xl"
                  >
                    {selectedCategory === "All" ? (
                      <>
                        Every <span className="italic">collection</span>
                      </>
                    ) : (
                      selectedCategory
                    )}
                  </motion.h2>
                </AnimatePresence>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-wider text-forest-500">
                <p>
                  <span className="font-semibold text-forest">{String(filteredDatabases.length).padStart(2, "0")}</span>{" "}
                  {filteredDatabases.length === 1 ? "entry" : "entries"}
                  {searchTerm && (
                    <>
                      {" "}
                      for “<span className="font-semibold normal-case text-forest">{searchTerm}</span>”
                    </>
                  )}
                </p>
                {(selectedCategory !== "All" || searchTerm) && (
                  <button onClick={clearFilters} className="text-gold-600 underline-offset-4 hover:underline">
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="mt-10">
              {!ready ? (
                <DatabaseGridSkeleton />
              ) : (
                <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {filteredDatabases.map((database, index) => (
                      <DatabaseCard key={database.id} database={database} index={index} />
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}

              <AnimatePresence>
                {ready && filteredDatabases.length === 0 && (
                  <motion.div
                    className="mx-auto max-w-md py-16 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.div
                      className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full border border-dashed border-forest/40 text-gold-600"
                      animate={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Sprout className="h-9 w-9" />
                    </motion.div>
                    <h3 className="font-display text-3xl text-forest">Nothing growing here yet</h3>
                    <p className="mt-2 text-forest-500">Try another search term or discipline.</p>
                    <button
                      onClick={clearFilters}
                      className="mt-6 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-gold hover:text-forest"
                    >
                      Clear filters
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
