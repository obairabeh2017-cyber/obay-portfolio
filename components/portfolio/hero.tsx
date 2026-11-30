"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react"
import { ArrowDown, ArrowRight, Instagram, Pointer } from "lucide-react"
import { cn } from "@/lib/utils"
import { ObayCharacter, SpeechBubble } from "./character"
import { copy, type Mood } from "./content"
import { useLang } from "./lang"
import { RotatingBadge, SeedField, Sunflower } from "./sunflower"
import { EASE, Magnetic, Timecode, Waveform } from "./ui"

const NEXT_MOOD: Record<Mood, Mood> = { happy: "coffee", coffee: "neutral", neutral: "happy" }

/* The big name. Rendered twice on wide screens: once filled (behind Obay)
   and once as an outline masked to his silhouette (in front of him). */
function HeroName({ outline = false, sticker = false }: { outline?: boolean; sticker?: boolean }) {
  const { t, isRtl } = useLang()
  const name = t.hero.title[0]
  const parts = isRtl ? [name] : Array.from(name)

  return (
    <span
      className={cn(
        "hero-name relative inline-block select-none font-display uppercase leading-display",
        outline ? "text-transparent [-webkit-text-stroke:2px_var(--cream)]" : "text-ink",
      )}
    >
      {parts.map((ch, i) => (
        <span key={`${ch}-${i}`} className="-my-[0.18em] inline-block overflow-hidden py-[0.18em] align-top rtl:-my-[0.32em] rtl:py-[0.5em]">
          <motion.span
            className="inline-block"
            initial={{ y: "115%" }}
            animate={{ y: "0%" }}
            transition={{ delay: 0.25 + i * 0.07, duration: 1.15, ease: EASE }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
      {sticker && (
        <motion.span
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: -8 }}
          transition={{ delay: 0.95, type: "spring", stiffness: 260, damping: 14 }}
          className="absolute -top-[0.02em] end-[-0.32em] whitespace-nowrap rounded-full bg-crimson px-[0.6em] py-[0.32em] font-display text-[0.105em] uppercase leading-none tracking-wide text-cream shadow-[0_10px_24px_-10px_rgb(110_26_28/0.8)] rtl:end-[-0.5em] rtl:text-[0.12em]"
        >
          {t.hero.title[1]} {t.hero.title[2]}
        </motion.span>
      )}
    </span>
  )
}

export function Hero() {
  const { t, isRtl } = useLang()
  const [mood, setMood] = useState<Mood>("neutral")
  const [poked, setPoked] = useState(false)
  const ref = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const flowerRotate = useTransform(scrollYProgress, [0, 1], [0, 80])
  const flowerScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"])
  const uiOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  // he looks up from his coffee when you arrive…
  useEffect(() => {
    const id = window.setTimeout(() => setMood((m) => (m === "neutral" ? "happy" : m)), 1400)
    return () => window.clearTimeout(id)
  }, [])

  // …and gets unimpressed when you leave the page
  useEffect(() => {
    const root = document.documentElement
    const leave = () => setMood("neutral")
    const enter = () => setMood((m) => (m === "neutral" ? "happy" : m))
    root.addEventListener("mouseleave", leave)
    root.addEventListener("mouseenter", enter)
    return () => {
      root.removeEventListener("mouseleave", leave)
      root.removeEventListener("mouseenter", enter)
    }
  }, [])

  const poke = () => {
    setPoked(true)
    setMood((m) => NEXT_MOOD[m])
  }

  return (
    <section id="home" ref={ref} className="hero relative isolate overflow-hidden bg-cream">
      {/* backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_68%,rgb(246_185_30/0.32),transparent_72%)]" />
        <SeedField className="spin-slow absolute -top-[30%] start-[-18%] w-[62vw] max-w-[720px] text-seed/[0.07] [--spin:260s]" />
        <SeedField className="spin-slow is-reverse absolute -bottom-[34%] end-[-16%] w-[52vw] max-w-[620px] text-seed/[0.06] [--spin:300s]" />
      </div>

      {/* 1 · sunflower halo behind the head */}
      <motion.div aria-hidden="true" className="hero-flower z-0" style={{ rotate: flowerRotate, scale: flowerScale }}>
        <div className="spin-slow h-full w-full [--spin:140s]">
          <Sunflower bloom delay={0.1} className="h-full w-full drop-shadow-[0_30px_40px_rgb(122_58_8/0.18)]" />
        </div>
      </motion.div>

      {/* 2 · name, filled (wide screens, Latin: it is wider than the head, so it can sit behind it) */}
      {!isRtl && (
        <motion.div aria-hidden="true" style={{ y: nameY }} className="hero-name-layer pointer-events-none z-10 hidden justify-center wide:flex">
          <HeroName sticker />
        </motion.div>
      )}

      {/* 3 · Obay */}
      <div className="hero-stage z-20">
        <motion.button
          type="button"
          onClick={poke}
          onPointerEnter={(e) => e.pointerType === "mouse" && setMood("coffee")}
          onPointerLeave={(e) => e.pointerType === "mouse" && setMood("happy")}
          aria-label={t.hero.poke}
          initial={{ y: "22%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 110, damping: 17 }}
          className="block h-full w-full cursor-pointer focus-visible:outline-none"
        >
          <ObayCharacter mood={mood} alt={t.hero.alt} eager className="h-full w-full" />
        </motion.button>
      </div>

      {/* 4 · name outline, clipped to Obay's silhouette (wide screens, Latin) */}
      {!isRtl && (
        <motion.div
          aria-hidden="true"
          className="hero-mask pointer-events-none absolute inset-0 z-30 hidden wide:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <motion.div style={{ y: nameY }} className="hero-name-layer flex justify-center">
            <HeroName outline />
          </motion.div>
        </motion.div>
      )}

      {/* speech bubble + poke hint */}
      <SpeechBubble text={t.hero.bubble[mood]} large className="hero-bubble z-40" />
      <AnimatePresence>
        {!poked && (
          <motion.span
            aria-hidden="true"
            className="hero-poke pointer-events-none z-40 flex -rotate-6 items-center gap-1.5 whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink/70"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 2.4, duration: 0.5 }}
          >
            <Pointer className="h-3.5 w-3.5" />
            {t.hero.poke}
          </motion.span>
        )}
      </AnimatePresence>

      {/* 5 · interface */}
      <motion.div
        style={{ opacity: uiOpacity }}
        className="hero-content pointer-events-none relative z-40 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col px-5 pt-24 sm:px-8 md:pt-28 lg:px-12"
      >
        <div className="flex items-start justify-between gap-6">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: EASE }}
            className="pointer-events-auto mx-auto inline-flex items-center gap-2.5 rounded-full bg-paper/75 py-1.5 pe-4 ps-1.5 shadow-sm ring-1 ring-ink/10 backdrop-blur wide:mx-0"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-ink">
              <span className="rec-dot h-2 w-2 rounded-full bg-crimson" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-ink/80 rtl:text-[13px] rtl:font-semibold">
              {t.hero.kicker}
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.7, type: "spring", stiffness: 120, damping: 16 }}
            className="hidden wide:block"
          >
            <RotatingBadge text={copy.en.hero.badge} className="w-32 text-ink xl:w-36" />
          </motion.div>
        </div>

        {/* Arabic, wide screens: "أُبي" is narrow, so it stands on the reading side beside Obay */}
        {isRtl && (
          <motion.div
            aria-hidden="true"
            style={{ y: nameY }}
            className="pointer-events-none absolute inset-y-0 start-5 hidden items-center pb-[16svh] sm:start-8 lg:start-12 wide:flex"
          >
            <HeroName sticker />
          </motion.div>
        )}

        {/* compact layout: name + actions stacked above Obay */}
        <div className="mt-7 flex flex-col items-center text-center wide:hidden">
          <h1 className="sr-only">
            {t.hero.title.join(" ")} — {t.hero.subtitle}
          </h1>
          <div aria-hidden="true">
            <HeroName sticker />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: EASE }}
            className="mt-4 max-w-xs text-balance text-base font-medium text-ink/75 sm:text-lg"
          >
            {t.hero.subtitle}
          </motion.p>
          <HeroActions setMood={setMood} className="mt-6 justify-center" />
        </div>

        {/* wide layout: actions bottom-start, studio chips bottom-end */}
        <div className="mt-auto hidden items-end justify-between gap-8 wide:flex">
          <div className="max-w-[21rem]">
            <h1 className="sr-only">
              {t.hero.title.join(" ")} — {t.hero.subtitle}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.9, ease: EASE }}
              className="text-balance font-display text-[2rem] uppercase leading-[0.95] text-ink rtl:leading-[1.35]"
            >
              {t.hero.subtitle}
            </motion.p>
            <HeroActions setMood={setMood} className="mt-6" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
            className="pointer-events-auto flex flex-col items-end gap-2.5"
          >
            <div className="flex items-center gap-2.5 rounded-full bg-ink px-4 py-2.5 font-mono text-[11px] text-cream shadow-[0_14px_30px_-14px_rgb(23_17_12/0.7)]">
              <span className="rec-dot h-2 w-2 rounded-full bg-crimson" />
              <span className="tracking-[0.2em]">REC</span>
              <span className="text-cream/30">|</span>
              <Timecode start={12} />
              <span className="text-cream/30">|</span>
              <span className="text-sun">25 FPS</span>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-paper/80 px-4 py-2.5 ring-1 ring-ink/10 backdrop-blur">
              <Waveform className="text-petal" />
              <span className="font-mono text-[11px] text-ink/55">48 kHz</span>
            </div>
            <a
              href="#work"
              className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.28em] text-ink/60 transition-colors hover:text-ink rtl:text-[13px]"
            >
              {t.hero.scroll}
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

function HeroActions({ setMood, className }: { setMood: (m: Mood) => void; className?: string }) {
  const { t } = useLang()
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.9, ease: EASE }}
      className={cn("pointer-events-auto flex flex-wrap items-center gap-3", className)}
    >
      <Magnetic>
        <a
          href="#work"
          onPointerEnter={(e) => e.pointerType === "mouse" && setMood("coffee")}
          onPointerLeave={(e) => e.pointerType === "mouse" && setMood("happy")}
          onFocus={() => setMood("coffee")}
          onBlur={() => setMood("happy")}
          className="group inline-flex items-center gap-3 rounded-full bg-ink py-2 pe-2 ps-6 text-sm font-semibold text-cream shadow-[0_18px_34px_-14px_rgb(23_17_12/0.7)] transition-colors duration-300 hover:bg-crimson"
        >
          {t.hero.cta}
          <span className="grid h-10 w-10 place-items-center rounded-full bg-sun text-ink transition-transform duration-500 group-hover:-rotate-45 rtl:group-hover:rotate-45">
            <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
          </span>
        </a>
      </Magnetic>
      <a
        href="https://www.instagram.com/ob4yy/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-paper/80 px-5 py-3.5 text-sm font-semibold text-ink ring-1 ring-ink/15 backdrop-blur transition-colors duration-300 hover:bg-sun"
      >
        <Instagram className="h-4 w-4" />
        <span dir="ltr">{t.hero.handle}</span>
      </a>
    </motion.div>
  )
}
