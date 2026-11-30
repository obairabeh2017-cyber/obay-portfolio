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

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en")
  const [wipe, setWipe] = useState<Lang | null>(null)
  const busy = useRef(false)
  const reduce = useReducedMotion()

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
    if (next === "ar")
      for (const f of ['400 1em "Thmanyah Display"', '400 1em "Thmanyah Text"', '600 1em "Thmanyah Text"'])
        document.fonts?.load(f, "أبي").catch(() => {})
    setWipe(next)
    // swap the copy while the screen is covered, then reveal
    window.setTimeout(() => setLang(next), 560)
    window.setTimeout(() => {
      setWipe(null)
      busy.current = false
    }, 720)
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
              <span className="font-display text-5xl uppercase text-ink md:text-7xl">{wipe === "ar" ? "أُبي" : "Obay"}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </LangContext.Provider>
  )
}
