"use client"

import { Youtube } from "lucide-react"
import { CLIENTS, VIDEOS } from "./content"
import { useLang } from "./lang"
import { Scribble } from "./extras"
import { SeedField } from "./sunflower"
import { CountUp, Reveal, SectionLabel, SplitWords } from "./ui"
import { VideoPlayer } from "./video"

type Channel = (typeof CLIENTS)[number]

/* A YouTube-style channel header: picture, name, handle · subscribers · videos, red button */
function ChannelHeader({ c, compact = false }: { c: Channel; compact?: boolean }) {
  const { t, lang } = useLang()
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
      <a href={c.href} target="_blank" rel="noopener noreferrer" className="shrink-0" aria-label={c.name}>
        <img
          src={c.avatar}
          alt=""
          loading="lazy"
          decoding="async"
          className={
            compact
              ? "h-14 w-14 rounded-full object-cover ring-2 ring-cream/10 transition-[box-shadow] duration-300 hover:ring-sun"
              : "h-16 w-16 rounded-full object-cover ring-2 ring-cream/10 transition-[box-shadow] duration-300 hover:ring-sun md:h-20 md:w-20"
          }
        />
      </a>
      <div className="min-w-0 flex-1">
        <a href={c.href} target="_blank" rel="noopener noreferrer" className="block hover:underline">
          <p className={compact ? "truncate text-lg font-bold text-cream" : "truncate text-xl font-bold text-cream md:text-2xl"}>
            {c.name}
          </p>
        </a>
        <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-sm text-cream/55">
          <span dir="ltr">{c.handle}</span>
          <span aria-hidden="true">·</span>
          <span>{c.subs[lang]}</span>
          <span aria-hidden="true">·</span>
          <span>{c.total[lang]}</span>
        </p>
      </div>
      <a
        href={c.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex basis-full items-center justify-center gap-2 rounded-full bg-cream px-4 py-2.5 sm:basis-auto text-sm font-semibold text-ink transition-colors duration-200 hover:bg-[#ff0033] hover:text-white"
      >
        <Youtube className="h-4 w-4" />
        {t.clients.visit}
      </a>
    </div>
  )
}

export function Clients() {
  const { t } = useLang()
  const withVideos = CLIENTS.filter((c) => VIDEOS.some((v) => v.channel === c.id))
  const others = CLIENTS.filter((c) => !VIDEOS.some((v) => v.channel === c.id))

  return (
    <section id="clients" className="relative overflow-hidden bg-ink py-28 text-cream md:py-40">
      <div aria-hidden="true" className="sprocket-edge pointer-events-none absolute inset-x-0 top-3 h-3" />
      <div aria-hidden="true" className="sprocket-edge pointer-events-none absolute inset-x-0 bottom-3 h-3" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SeedField className="spin-slow absolute -start-[22%] top-1/2 w-[70vw] max-w-[860px] -translate-y-1/2 text-sun/[0.05] [--spin:300s]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(50%_70%_at_50%_100%,rgb(180_35_42/0.16),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <SectionLabel className="text-sun" scene={3}>{t.clients.label}</SectionLabel>
          <h2 className="mt-5 max-w-5xl text-balance font-display text-[clamp(2.6rem,7vw,6.2rem)] uppercase leading-display">
            <SplitWords text={t.clients.title} />
          </h2>
          <Scribble className="mx-auto mt-3" />
        </div>

        {/* the numbers behind the names */}
        <Reveal className="mx-auto mt-12 grid max-w-3xl grid-cols-3 divide-x divide-cream/10 rounded-[1.4rem] bg-cream/[0.04] py-5 ring-1 ring-cream/10 rtl:divide-x-reverse md:mt-14 md:py-6">
          {[
            { node: <CountUp to={CLIENTS.length} />, label: t.clients.stats.channels },
            {
              node: (
                <CountUp
                  to={Math.round(CLIENTS.reduce((a, c) => a + c.subCount, 0) / 100000)}
                  format={(n) => `${(n / 10).toFixed(1)}M+`}
                />
              ),
              label: t.clients.stats.subs,
            },
            { node: <CountUp to={VIDEOS.length} />, label: t.clients.stats.videos },
          ].map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-1 px-2 text-center">
              <span dir="ltr" className="font-display text-4xl leading-none text-sun md:text-6xl">
                {s.node}
              </span>
              <span className="text-xs text-cream/55 md:text-sm">{s.label}</span>
            </div>
          ))}
        </Reveal>

        {/* channels with their videos underneath, like a YouTube channel page */}
        <div className="mt-14 space-y-6 md:mt-20">
          {withVideos.map((c) => {
            const vids = VIDEOS.filter((v) => v.channel === c.id)
            return (
              <Reveal key={c.id}>
                <article className="rounded-[1.6rem] bg-[#0f0f0f] p-5 ring-1 ring-cream/10 md:p-7">
                  <ChannelHeader c={c} />
                  <div className="mt-6 border-t border-cream/10 pt-5">
                    <p className="text-base font-bold text-cream">
                      {t.clients.edited} <span className="font-normal text-cream/45">· {vids.length}</span>
                    </p>
                    <div className="-mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-x-4 sm:gap-y-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-5">
                      {vids.map((v) => (
                        <div key={v.id} className="w-[80%] min-w-0 shrink-0 snap-start sm:w-auto">
                          <VideoPlayer id={v.id} title={v.title} playLabel={t.clients.play} size="sm" className="rounded-xl" />
                          <div className="mt-3 flex gap-3">
                            <img src={c.avatar} alt="" loading="lazy" className="h-9 w-9 shrink-0 rounded-full object-cover" />
                            <div className="min-w-0">
                              <p dir="rtl" className="line-clamp-2 text-start text-sm font-semibold leading-snug text-cream">
                                {v.title}
                              </p>
                              <p className="mt-1 truncate text-xs text-cream/50">{c.name}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}

          {/* channels without videos on this page yet */}
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((c) => (
              <Reveal key={c.id}>
                <article className="h-full rounded-[1.6rem] bg-[#0f0f0f] p-5 ring-1 ring-cream/10 md:p-6">
                  <ChannelHeader c={c} compact />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
