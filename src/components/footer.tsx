"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { site } from "@/lib/site"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-forest text-paper">
      <div className="h-px bg-gold" />
      <motion.div
        className="relative mx-auto max-w-[90rem] px-4 pb-8 pt-14 sm:px-6 lg:px-10"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-5">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-paper p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.logo} alt="" className="max-h-full w-auto object-contain" />
            </span>
            <div>
              <p className="max-w-md font-display text-xl leading-snug sm:text-2xl">{site.name}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-gold">{site.tagline}</p>
            </div>
          </div>

          <a
            href={site.universityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start font-display text-2xl italic text-gold transition-colors hover:text-paper md:self-auto"
          >
            ecanr.edu.ng
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <p
          aria-hidden
          className="text-outline-paper mt-12 select-none font-display text-[22vw] font-black leading-[0.8] tracking-tighter lg:text-[16rem]"
        >
          {site.shortName}
        </p>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/15 pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-forest-200 sm:flex-row sm:justify-between">
          <span>
            © {currentYear} {site.shortName} Library E-Resources
          </span>
          <span>All rights reserved</span>
        </div>
      </motion.div>
    </footer>
  )
}
