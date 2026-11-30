"use client"

import { ArrowUpRight, Youtube } from "lucide-react"
import { cn } from "@/lib/utils"
import { CLIENTS, VIDEOS } from "./content"
import { useLang } from "./lang"
import { SeedField } from "./sunflower"
import { Reveal, SectionLabel, SplitWords } from "./ui"

const TILE: Record<(typeof CLIENTS)[number]["tile"], string> = {
  crimson: "bg-crimson text-cream ring-cream/10",
  paper: "bg-paper text-ink ring-ink/10",
  ink: "bg-ink-2 text-cream ring-cream/12",
  maroon: "bg-maroon text-cream ring-cream/10",
}

export function Clients() {
  const { t } = useLang()
  return (
    <section id="clients" className="relative overflow-hidden bg-ink py-28 text-cream md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SeedField className="spin-slow absolute -start-[22%] top-1/2 w-[70vw] max-w-[860px] -translate-y-1/2 text-sun/[0.05] [--spin:300s]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(50%_70%_at_50%_100%,rgb(180_35_42/0.16),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <SectionLabel className="text-sun">{t.clients.label}</SectionLabel>
          <h2 className="mt-5 max-w-5xl text-balance font-display text-[clamp(2.6rem,7vw,6.2rem)] uppercase leading-display">
            <SplitWords text={t.clients.title} />
          </h2>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {CLIENTS.map((c, i) => {
            const count = VIDEOS.filter((v) => v.channel === c.id).length
            return (
              <Reveal key={c.id} delay={i * 0.08}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-ink-2 ring-1 ring-cream/10 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:ring-sun/60 focus-visible:outline-sun"
                >
                  {/* logo on the colour it was drawn for */}
                  <div className={cn("relative grid aspect-[16/7] place-items-center overflow-hidden sm:aspect-[16/10]", TILE[c.tile])}>
                    <img
                      src={c.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={cn(
                        "object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]",
                        c.logo,
                      )}
                    />
                    <span className="absolute end-3 top-3 flex items-center gap-1.5 rounded-full bg-[#ff0033] px-2.5 py-1 text-[11px] font-semibold text-white shadow-[0_6px_16px_-6px_rgb(255_0_51/0.7)]">
                      <Youtube className="h-3.5 w-3.5" />
                      YouTube
                    </span>
                  </div>

                  {/* channel details */}
                  <div className="flex flex-1 flex-col gap-4 p-5">
                    <div className="min-w-0">
                      <p className="truncate font-display text-2xl uppercase leading-tight text-cream">{c.name}</p>
                      <p dir="ltr" className="mt-1 text-start text-sm text-cream/50 rtl:text-end">
                        {c.handle}
                      </p>
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-3">
                      <span className="text-xs text-cream/45">
                        {count > 0 ? (
                          <>
                            <span className="font-semibold tabular-nums text-sun">{count}</span> {t.clients.videos}
                          </>
                        ) : null}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-cream/10 py-2 pe-2.5 ps-4 text-sm font-semibold text-cream transition-colors duration-300 group-hover:bg-sun group-hover:text-ink">
                        {t.clients.visit}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45 rtl:-scale-x-100 rtl:group-hover:-rotate-45" />
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
