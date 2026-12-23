"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, animate, motion, useInView } from "framer-motion"
import { BookOpen, Clock, Database as DatabaseIcon, Library, Search, X } from "lucide-react"
import { categories, databases, inCategory } from "@/data/databases"
import { site } from "@/lib/site"
import DatabaseCard from "@/components/database-card"
import Sidebar from "@/components/sidebar"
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

const tile = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
}

const miniStats = [
  { to: 15000, suffix: "+", label: "Academic journals", icon: Library },
  { to: 500, suffix: "+", label: "Databases", icon: DatabaseIcon },
  { to: 24, suffix: "/7", label: "Remote access", icon: Clock },
]

export default function ResourcesExplorer() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [ready, setReady] = useState(false)
  const catalogueRef = useRef<HTMLDivElement>(null)

  // Brief skeleton on first paint while logos/fonts settle.
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 900)
    return () => clearTimeout(t)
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

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] xl:grid-cols-[20rem_minmax(0,1fr)]">
      <Sidebar categories={categories} counts={counts} selected={selectedCategory} onSelect={selectCategory} />

      <div className="relative min-w-0">
        <div className="bg-grid-forest pointer-events-none absolute inset-x-0 top-0 h-[40rem] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <SiteHeader />

        <main className="relative px-4 pb-10 pt-4 sm:px-6 lg:px-10 lg:pt-10">
          {/* ---------------- Bento hero ---------------- */}
          <motion.section
            className="grid gap-4 md:grid-cols-6"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          >
            {/* Main tile */}
            <motion.div
              variants={tile}
              className="relative overflow-hidden rounded-[1.75rem] bg-forest p-6 text-ivory sm:p-8 md:col-span-4 md:row-span-2"
            >
              <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_10%,transparent_70%)]" />
              <motion.div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/25 blur-3xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="pointer-events-none absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-forest-500/50 blur-3xl"
                animate={{ x: [0, 40, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="relative flex h-full flex-col">
                <span className="inline-flex w-fit items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-300">
                  <span className="h-px w-8 bg-gold" />
                  {site.shortName} Library
                </span>

                <h1 className="mt-4 text-3xl font-bold leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl">
                  Electronic
                  <br />
                  <span className="text-gold-gradient">Resources.</span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-forest-200">
                  Access over 10 million electronic volumes through our curated collection of academic databases,
                  journals and digital libraries supporting research across every discipline.
                </p>

                <label className="group relative mt-6 flex max-w-xl items-center rounded-xl border border-white/15 bg-white/10 backdrop-blur-md transition-all focus-within:border-gold/70 focus-within:bg-white/15 focus-within:ring-4 focus-within:ring-gold/20 md:mt-auto md:translate-y-0">
                  <Search className="ml-5 h-5 w-5 shrink-0 text-forest-200 transition-colors group-focus-within:text-gold" />
                  <span className="sr-only">Search databases</span>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search databases, subjects or keywords…"
                    className="h-12 w-full bg-transparent px-4 text-sm sm:text-base text-ivory placeholder:text-forest-300 focus:outline-none"
                  />
                  <AnimatePresence>
                    {searchTerm && (
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        onClick={() => setSearchTerm("")}
                        className="mr-3 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-forest-100 hover:bg-gold hover:text-forest"
                        aria-label="Clear search"
                      >
                        <X className="h-4 w-4" />
                      </motion.button>
                    )}
                  </AnimatePresence>
                </label>
              </div>
            </motion.div>

            {/* Gold tile */}
            <motion.div
              variants={tile}
              whileHover={{ rotate: -1, y: -4 }}
              className="relative overflow-hidden rounded-[1.75rem] bg-gold p-6 text-forest md:col-span-2"
            >
              <motion.div
                className="absolute -bottom-14 -right-14 h-40 w-40 rounded-full border-[16px] border-forest/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              <BookOpen className="relative h-6 w-6" />
              <div className="relative mt-5 text-4xl font-black tracking-tight sm:text-5xl">
                <CountUp to={10} suffix="M+" />
              </div>
              <p className="relative mt-1 text-sm font-medium text-forest/80">Electronic volumes at your fingertips</p>
            </motion.div>

            {/* Stats tile */}
            <motion.div
              variants={tile}
              className="rounded-[1.75rem] border border-charcoal/10 bg-ivory-50 p-5 shadow-[0_20px_40px_-30px_rgba(44,78,60,0.5)] md:col-span-2"
            >
              <ul className="divide-y divide-charcoal/10">
                {miniStats.map(({ to, suffix, label, icon: Icon }) => (
                  <li key={label} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-ivory-200 text-forest">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex-1 text-sm text-charcoal/70">{label}</span>
                    <span className="text-base font-bold text-forest">
                      <CountUp to={to} suffix={suffix} />
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.section>

          {/* ---------------- Catalogue ---------------- */}
          <div ref={catalogueRef} className="scroll-mt-20 pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-600">
                  <span className="h-px w-8 bg-gold" />
                  The Catalogue
                </p>
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={selectedCategory}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl"
                  >
                    {selectedCategory === "All" ? "All databases" : selectedCategory}
                  </motion.h2>
                </AnimatePresence>
              </div>
              <div className="flex items-center gap-4 text-sm text-charcoal/70">
                <p>
                  <span className="font-semibold text-forest">{filteredDatabases.length}</span>{" "}
                  {filteredDatabases.length === 1 ? "result" : "results"}
                  {searchTerm && (
                    <>
                      {" "}
                      for “<span className="font-semibold text-forest">{searchTerm}</span>”
                    </>
                  )}
                </p>
                {(selectedCategory !== "All" || searchTerm) && (
                  <button onClick={clearFilters} className="font-medium text-gold-600 underline-offset-4 hover:underline">
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Mobile / tablet discipline chips (sidebar takes over on lg) */}
            <div className="no-scrollbar sticky top-[88px] z-30 -mx-4 mt-5 flex gap-2 overflow-x-auto bg-ivory/85 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 lg:hidden">
              {categories.map((category) => {
                const active = category === selectedCategory
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active ? "text-ivory" : "border border-charcoal/10 bg-ivory-50 text-charcoal/70"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="active-chip"
                        className="absolute inset-0 rounded-full bg-forest"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{category}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-6">
              {!ready ? (
                <DatabaseGridSkeleton />
              ) : (
                <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-3">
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
                      className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-3xl bg-forest text-gold"
                      animate={{ rotate: [0, -6, 6, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <DatabaseIcon className="h-9 w-9" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-charcoal">No databases found</h3>
                    <p className="mt-2 text-charcoal/60">Try adjusting your search terms or discipline.</p>
                    <button
                      onClick={clearFilters}
                      className="mt-6 rounded-xl bg-forest px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-gold hover:text-forest"
                    >
                      Clear filters
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  )
}
