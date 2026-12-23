"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { site } from "@/lib/site"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative mt-10 border-t border-charcoal/10 bg-ivory-50">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <motion.div
        className="flex flex-col items-center gap-6 px-4 py-10 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-10"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logo} alt="" className="h-14 w-auto object-contain" />
          <div className="leading-tight">
            <p className="font-semibold text-forest">{site.name}</p>
            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-600">{site.tagline}</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 md:items-end">
          <a
            href={site.universityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-forest transition-colors hover:text-gold-600"
          >
            ecanr.edu.ng
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <p className="text-xs text-charcoal/60">
            © {currentYear} {site.name} Library E-Resources. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  )
}
