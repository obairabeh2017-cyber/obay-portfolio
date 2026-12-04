"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { ObayCharacter, SpeechBubble } from "./character"
import { SOCIALS, type Mood } from "./content"
import { useLang } from "./lang"
import { SocialIcon } from "./social-icon"
import { Scribble } from "./extras"
import { Sunflower } from "./sunflower"
import { Reveal, SectionLabel, SplitWords } from "./ui"

/* Obay's own video playing on the monitor he drew (position measured from the drawing).
   It plays only while on screen; with reduced motion it shows a still frame. */
function MonitorScreen() {
  const ref = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" })
  const reduce = useReducedMotion()

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (inView && !reduce) v.play().catch(() => {})
    else v.pause()
  }, [inView, reduce])

  return (
    <div
      ref={ref}
      className="absolute overflow-hidden rounded-[2px] bg-black shadow-[inset_0_0_18px_rgb(0_0_0/0.8)]"
      style={{
        left: "44.67%",
        top: "39.52%",
        width: "15.75%",
        height: "16.35%",
        transform: "translate(-50%, -50%) skewX(2deg) rotate(-0.6deg)",
      }}
    >
      <video
        ref={video}
        src="/videos/setup-screen.mp4"
        poster="/videos/setup-screen-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* a touch of glass so it sits in the drawing */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgb(255_255_255/0.10),transparent_40%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(255_255_255/0.035)_0_1px,transparent_1px_3px)]" />
    </div>
  )
}

export function Contact() {
  const { t } = useLang()
  const [mood, setMood] = useState<Mood>("neutral")
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const spinA = useTransform(scrollYProgress, [0, 1], [-60, 120])
  const spinB = useTransform(scrollYProgress, [0, 1], [40, -120])

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden bg-cream pb-28 pt-28 md:pb-36 md:pt-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center text-center">
          <SectionLabel className="text-petal" scene={4}>{t.contact.cta}</SectionLabel>
          <h2 className="mt-6 font-display text-[clamp(3.1rem,11vw,9.8rem)] uppercase leading-display">
            <SplitWords text={t.contact.title} className="block" />
            <SplitWords text={t.contact.title2} className="block text-crimson" delay={0.15} />
          </h2>
          <Scribble className="mx-auto mt-3" />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-7 max-w-xl text-lg text-ink/70 md:text-xl">{t.contact.desc}</p>
          </Reveal>
        </div>

        {/* the studio scene */}
        <Reveal className="relative mx-auto mt-16 max-w-6xl md:mt-24">
          <motion.div aria-hidden="true" style={{ rotate: spinA }} className="absolute -start-8 -top-10 z-20 w-24 sm:-start-16 sm:-top-20 sm:w-56 lg:w-64">
            <Sunflower seeds={240} className="w-full drop-shadow-[0_20px_26px_rgb(122_58_8/0.3)]" />
          </motion.div>
          <motion.div aria-hidden="true" style={{ rotate: spinB }} className="absolute -bottom-10 -end-6 z-20 w-24 sm:-bottom-16 sm:-end-12 sm:w-44">
            <Sunflower seeds={200} className="w-full drop-shadow-[0_20px_26px_rgb(122_58_8/0.3)]" />
          </motion.div>

          <div
            className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#8a87a1] shadow-[0_60px_120px_-50px_rgb(23_17_12/0.7)] ring-1 ring-ink/10 sm:aspect-[2561/1440] md:rounded-[2.5rem]"
            onPointerEnter={(e) => e.pointerType === "mouse" && setMood("happy")}
            onPointerLeave={(e) => e.pointerType === "mouse" && setMood("neutral")}
          >
            {/* the drawing keeps its own aspect ratio so the monitor overlay stays aligned;
                on small screens it is zoomed in around the desk */}
            <div className="@container absolute inset-y-0 left-[-12%] w-[133.4%] sm:left-0 sm:w-full">
              <img
                src="/cozy-workspace-bg.png"
                alt={t.contact.deskAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <MonitorScreen />
              <div
                aria-hidden="true"
                className="monitor-glow pointer-events-none absolute h-[46%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(246_200_60/0.38),transparent)] mix-blend-screen"
                style={{ left: "44.67%", top: "46%" }}
              />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_10%,transparent_55%,rgb(23_17_12/0.35))]" />

            <button
              type="button"
              onClick={() => setMood((m) => (m === "coffee" ? "neutral" : m === "neutral" ? "happy" : "coffee"))}
              aria-label={t.contact.bubble[mood]}
              className="absolute bottom-0 right-[-6%] aspect-square h-[88%] cursor-pointer sm:right-[1%] sm:h-[84%]"
            >
              <ObayCharacter mood={mood} alt="" className="h-full w-full" />
            </button>
            <SpeechBubble
              text={t.contact.bubble[mood]}
              tail="right"
              className="absolute right-[43%] top-[6%] z-30 sm:right-[39%] sm:top-[15%]"
            />
          </div>
        </Reveal>

        {/* channels */}
        <div className="mx-auto mt-12 grid max-w-6xl gap-3 sm:grid-cols-2 md:mt-16 md:gap-4 lg:grid-cols-4">
          {SOCIALS.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={() => setMood("coffee")}
                onPointerLeave={() => setMood("neutral")}
                onFocus={() => setMood("coffee")}
                onBlur={() => setMood("neutral")}
                className="group relative flex items-center gap-4 overflow-hidden rounded-[1.5rem] bg-ink p-4 text-cream md:p-5"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-sun transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream/10 text-sun transition-colors duration-300 group-hover:bg-ink md:h-14 md:w-14">
                  <SocialIcon id={s.id} className="h-5 w-5 md:h-6 md:w-6" />
                </span>
                <span className="relative flex min-w-0 flex-col">
                  <span className="font-display text-2xl uppercase leading-none transition-colors duration-300 group-hover:text-ink md:text-[1.75rem]">
                    {s.label}
                  </span>
                  <span
                    dir={s.handle ? "ltr" : undefined}
                    className="mt-1.5 truncate text-start font-mono text-xs text-cream/55 transition-colors duration-300 group-hover:text-ink/70"
                  >
                    {s.handle ?? t.contact.wa}
                  </span>
                </span>
                <ArrowUpRight className="relative ms-auto h-6 w-6 shrink-0 transition-[transform,color] duration-500 group-hover:rotate-45 group-hover:text-ink rtl:-scale-x-100 rtl:group-hover:-rotate-45" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
