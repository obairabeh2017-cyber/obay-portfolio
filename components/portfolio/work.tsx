"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowUpRight, Youtube } from "lucide-react"
import { cn } from "@/lib/utils"
import { CLIENTS, VIDEOS, type Category } from "./content"
import { useLang } from "./lang"
import { SeedField } from "./sunflower"
import { EASE, pad, Reveal, SectionLabel, SplitWords } from "./ui"

type Filter = "all" | Category
const FILTERS: Filter[] = ["all", "gaming", "squad"]
const channelName = (id: string) => CLIENTS.find((c) => c.id === id)?.name ?? id

export function Work() {
  const { t } = useLang()
  const [filter, setFilter] = useState<Filter>("all")
  const shown = VIDEOS.filter((v) => filter === "all" || v.category === filter)

  return (
    <section id="work" className="relative overflow-hidden bg-ink pb-28 pt-36 text-cream md:pb-36 md:pt-48">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(50%_60%_at_80%_0%,rgb(246_185_30/0.12),transparent_70%)]" />
        <SeedField className="spin-slow absolute -end-[18%] top-[6%] w-[70vw] max-w-[900px] text-sun/[0.045] [--spin:320s]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <div>
            <SectionLabel className="text-sun">{t.work.label}</SectionLabel>
            <h2 className="mt-5 font-display text-[clamp(3.4rem,11vw,9.5rem)] uppercase leading-display">
              <SplitWords text={t.work.title} />
            </h2>
          </div>
          <Reveal className="flex items-center gap-4 pb-2 sm:gap-6" delay={0.2}>
            <p className="flex items-baseline gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-cream/50 rtl:text-sm">
              <span className="font-display text-6xl leading-none tracking-normal text-sun">{pad(VIDEOS.length)}</span>
              {t.work.projects}
            </p>
            <a
              href="https://www.youtube.com/@OB4Y"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-cream/20 py-3 pe-4 ps-5 text-sm font-medium transition-colors duration-300 hover:border-sun hover:bg-sun hover:text-ink"
            >
              <Youtube className="h-4 w-4" />
              {t.work.channel}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45 rtl:-scale-x-100 rtl:group-hover:-rotate-45" />
            </a>
          </Reveal>
        </header>

        {/* category filter */}
        <Reveal className="mt-12 md:mt-16">
          <div role="tablist" aria-label={t.work.label} className="inline-flex flex-wrap gap-1.5 rounded-full bg-cream/[0.06] p-1.5 ring-1 ring-cream/10">
            {FILTERS.map((f) => {
              const count = f === "all" ? VIDEOS.length : VIDEOS.filter((v) => v.category === f).length
              const active = filter === f
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300",
                    active ? "text-ink" : "text-cream/65 hover:text-cream",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-0 rounded-full bg-sun"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{t.work.filters[f]}</span>
                  <span
                    className={cn(
                      "relative grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[11px] tabular-nums",
                      active ? "bg-ink/15" : "bg-cream/10",
                    )}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* the original YouTube embeds, each in a card frame */}
        <motion.div layout className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-2 md:gap-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((v) => (
              <motion.figure
                key={v.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="group min-w-0 overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-cream/10 transition-[box-shadow] duration-500 hover:ring-sun/60 md:rounded-[1.6rem]"
              >
                <div className="relative aspect-video bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${v.id}`}
                    title={v.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <figcaption className="flex items-start justify-between gap-4 px-4 py-4 md:px-5">
                  <div className="min-w-0">
                    <p dir="rtl" className="truncate text-start text-base font-semibold leading-snug text-cream md:text-lg">
                      {v.title}
                    </p>
                    <p className="mt-1.5 flex items-center gap-2 text-xs text-cream/50">
                      <Youtube className="h-3.5 w-3.5 text-crimson" />
                      <span dir="ltr">{channelName(v.channel)}</span>
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold",
                      v.category === "gaming" ? "bg-crimson/20 text-[#ff8a8f]" : "bg-sun/15 text-sun",
                    )}
                  >
                    {t.work.filters[v.category]}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
