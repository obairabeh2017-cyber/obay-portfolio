"use client"

import { ArrowUpRight, Youtube } from "lucide-react"
import { VIDEOS } from "./content"
import { useLang } from "./lang"
import { SeedField, SunflowerIcon } from "./sunflower"
import { pad, Reveal, SectionLabel, SplitWords } from "./ui"

export function Work() {
  const { t } = useLang()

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

        {/* the original YouTube embeds, each in a card frame */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:mt-20 md:grid-cols-2 md:gap-6">
          {VIDEOS.map((id, i) => (
            <Reveal key={id} delay={(i % 2) * 0.08} className="min-w-0">
              <figure className="group overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-cream/10 transition-[box-shadow] duration-500 hover:ring-sun/60 md:rounded-[1.6rem]">
                <div className="relative aspect-video bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${id}`}
                    title={`${t.work.item} ${pad(i + 1)}`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 px-4 py-3.5 md:px-5">
                  <span className="font-display text-xl uppercase leading-none text-cream md:text-2xl">
                    {t.work.item} — {pad(i + 1)}
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[11px] text-cream/45" dir="ltr">
                    {pad(i + 1)} / {pad(VIDEOS.length)}
                    <SunflowerIcon className="h-4 w-4 text-sun transition-transform duration-700 group-hover:rotate-180" />
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
