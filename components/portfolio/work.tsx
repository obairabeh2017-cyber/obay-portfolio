"use client"

import { ArrowUpRight, Play, Youtube } from "lucide-react"
import { cn } from "@/lib/utils"
import { ARTWORK, VIDEOS } from "./content"
import { useLang } from "./lang"
import { useMedia, type MediaItem } from "./media-modal"
import { SeedField } from "./sunflower"
import { pad, Reveal, SectionLabel, SplitWords, YtThumb } from "./ui"

/* bento layout on large screens: one hero cut + a rhythm of 2 / 3 / 2 */
const SPAN = [
  "sm:col-span-2 lg:col-span-4 lg:row-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "sm:col-span-2 lg:col-span-3",
]

export function Work() {
  const { t } = useLang()
  const { open } = useMedia()
  const items: MediaItem[] = VIDEOS.map((id, i) => ({ kind: "youtube", id, title: `${t.work.item} — ${pad(i + 1)}` }))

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

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-20 md:gap-5 lg:grid-cols-6">
          {VIDEOS.map((id, i) => (
            <Reveal key={id} delay={(i % 3) * 0.07} className={cn("min-w-0", SPAN[i])}>
              <button
                type="button"
                onClick={() => open(items, i)}
                data-cursor="play"
                data-cursor-label={t.work.play}
                aria-label={`${t.work.play}: ${t.work.item} ${pad(i + 1)}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl bg-ink-2 text-start ring-1 ring-cream/10 transition-[box-shadow,transform] duration-500 hover:ring-sun/70 md:rounded-[1.6rem]"
              >
                <div className={cn("relative w-full overflow-hidden", i === 0 ? "aspect-video lg:aspect-auto lg:h-full" : "aspect-video")}>
                  <YtThumb
                    id={id}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent transition-opacity duration-500 group-hover:opacity-70" />

                  <span
                    dir="ltr"
                    className="absolute start-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-cream/90 ring-1 ring-cream/10 backdrop-blur md:start-4 md:top-4"
                  >
                    {pad(i + 1)} / {pad(VIDEOS.length)}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
                    <span
                      className={cn(
                        "font-display uppercase leading-none text-cream",
                        i === 0 ? "text-3xl md:text-5xl" : "text-2xl md:text-[1.7rem]",
                      )}
                    >
                      {t.work.item} — {pad(i + 1)}
                    </span>
                    <span
                      className={cn(
                        "grid shrink-0 place-items-center rounded-full bg-sun text-ink shadow-[0_10px_30px_-8px_rgb(246_185_30/0.6)] transition-transform duration-500 group-hover:scale-110",
                        i === 0 ? "h-14 w-14 md:h-16 md:w-16" : "h-11 w-11 md:h-12 md:w-12",
                      )}
                    >
                      <Play className="ml-[6%] h-[38%] w-[38%] fill-current" />
                    </span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <ArtworkStrip />
      </div>
    </section>
  )
}

function ArtworkStrip() {
  const { t, lang } = useLang()
  const { open } = useMedia()
  const items: MediaItem[] = ARTWORK.map((a) => ({ kind: "image", src: a.src, alt: a.alt[lang], w: a.w, h: a.h }))

  return (
    <div className="mt-28 md:mt-36">
      <SectionLabel className="text-sun">{t.work.thumbs.label}</SectionLabel>
      <h3 className="mt-5 font-display text-[clamp(2.6rem,7.5vw,6rem)] uppercase leading-display">
        <SplitWords text={t.work.thumbs.title} />
      </h3>

      <Reveal className="mt-10 rounded-[1.6rem] bg-[#0d0906] p-2.5 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] ring-1 ring-cream/10 md:mt-14 md:p-3.5">
        <div aria-hidden="true" className="sprockets h-3 rounded-full" />
        <div className="my-2.5 grid grid-cols-2 gap-2.5 md:my-3.5 md:gap-3.5 lg:grid-cols-4">
          {items.map((it, i) =>
            it.kind === "image" ? (
              <button
                key={it.src}
                type="button"
                onClick={() => open(items, i)}
                data-cursor="view"
                data-cursor-label={t.work.thumbs.open}
                aria-label={`${t.work.thumbs.open}: ${it.alt}`}
                className="group relative overflow-hidden rounded-xl ring-1 ring-cream/10 transition-[box-shadow] duration-500 hover:ring-sun/70 md:rounded-2xl"
              >
                <img
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                <span
                  dir="ltr"
                  className="absolute bottom-2 start-2 rounded-full bg-ink/75 px-2 py-0.5 font-mono text-[10px] tracking-[0.18em] text-cream/85 backdrop-blur"
                >
                  {pad(i + 1)}
                </span>
              </button>
            ) : null,
          )}
        </div>
        <div aria-hidden="true" className="sprockets h-3 rounded-full" />
      </Reveal>
    </div>
  )
}
