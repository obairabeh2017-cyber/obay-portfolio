"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { copy, type Copy, type Lang } from "./content"
import { Sunflower } from "./sunflower"

type LangContextValue = {
  lang: Lang
  t: Copy
  isRtl: boolean
  toggle: () => void
}

const LangContext = createContext<LangContextValue | null>(null)

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>")
  return ctx
}

const EASE = [0.76, 0, 0.24, 1] as const

/* Thmanyah faces the Arabic version uses; loading them early means the Arabic
   page (and the wipe's «أُبي») never shows a fallback font. */
let arabicFonts: Promise<unknown> | null = null
export function loadArabicFonts() {
  if (typeof document === "undefined" || !document.fonts) return Promise.resolve()
  arabicFonts ??= Promise.all(
    ['400 1em "Thmanyah Display"', '400 1em "Thmanyah Text"', '600 1em "Thmanyah Text"'].map((f) =>
      document.fonts.load(f, "أبي").catch(() => null),
    ),
  )
  return arabicFonts
}

function WipeName({ lang }: { lang: Lang }) {
  const [ready, setReady] = useState(lang === "en")
  useEffect(() => {
    if (lang === "ar") loadArabicFonts().then(() => setReady(true))
  }, [lang])
  return (
    <motion.span
      initial={{ opacity: 0, y: 12 }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={
        lang === "ar"
          ? "font-arabic text-6xl leading-[1.4] text-ink md:text-8xl"
          : "font-display text-5xl uppercase text-ink md:text-7xl"
      }
    >
      {lang === "ar" ? "أُبي" : "Obay"}
    </motion.span>
  )
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en")
  const [wipe, setWipe] = useState<Lang | null>(null)
  const busy = useRef(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (saveData) return
    const start = () => loadArabicFonts()
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
    const id = w.requestIdleCallback ? w.requestIdleCallback(start, { timeout: 4000 }) : window.setTimeout(start, 2500)
    return () => {
      if (!w.requestIdleCallback) window.clearTimeout(id)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === "ar" ? "rtl" : "ltr"
  }, [lang])

  const toggle = useCallback(() => {
    if (busy.current) return
    const next: Lang = lang === "en" ? "ar" : "en"
    if (reduce) {
      setLang(next)
      return
    }
    busy.current = true
    const fontsReady = next === "ar" ? loadArabicFonts() : Promise.resolve()
    setWipe(next)
    // swap the copy while the screen is covered: wait for the wipe to close AND
    // for Thmanyah (at most ~2s on a slow connection), then reveal
    const covered = new Promise((r) => window.setTimeout(r, 560))
    const capped = Promise.race([fontsReady, new Promise((r) => window.setTimeout(r, 2200))])
    Promise.all([covered, capped]).then(() => {
      setLang(next)
      window.setTimeout(() => {
        setWipe(null)
        busy.current = false
      }, 180)
    })
  }, [lang, reduce])

  const value = useMemo<LangContextValue>(
    () => ({ lang, t: copy[lang], isRtl: lang === "ar", toggle }),
    [lang, toggle],
  )

  return (
    <LangContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {wipe && (
          <motion.div
            key="wipe"
            aria-hidden="true"
            className="fixed inset-0 z-[150] grid place-items-center bg-sun"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={{ clipPath: "inset(0 0% 0 0)" }}
            exit={{ clipPath: "inset(0 0 0 100%)" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <div className="flex flex-col items-center gap-5">
              <Sunflower detail="simple" seeds={160} className="spin-slow h-28 w-28 [--spin:3s] md:h-36 md:w-36" />
              <WipeName lang={wipe} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </LangContext.Provider>
  )
}
