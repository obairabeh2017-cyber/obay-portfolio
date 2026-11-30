"use client"

import { cn } from "@/lib/utils"
import { CLIENTS } from "./content"
import { useLang } from "./lang"
import { SeedField, SunflowerIcon } from "./sunflower"
import { pad, Reveal, SectionLabel, SplitWords } from "./ui"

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

        <div className="mt-14 grid grid-cols-2 gap-3 md:mt-20 md:gap-4 lg:grid-cols-4">
          {CLIENTS.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${c.alt} — YouTube`}
                className={cn(
                  "group relative grid aspect-[5/4] place-items-center focus-visible:outline-sun overflow-hidden rounded-[1.6rem] ring-1 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2",
                  TILE[c.tile],
                )}
              >
                <img
                  src={c.src}
                  alt={c.alt}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]",
                    c.logo,
                  )}
                />
                <span dir="ltr" className="absolute start-4 top-4 font-mono text-[10px] tracking-[0.2em] opacity-55">
                  {pad(i + 1)}
                </span>
                <SunflowerIcon
                  className={cn(
                    "absolute bottom-4 end-4 h-5 w-5 opacity-80 transition-transform duration-700 group-hover:rotate-180",
                    c.tile === "paper" ? "text-petal" : "text-sun",
                  )}
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
