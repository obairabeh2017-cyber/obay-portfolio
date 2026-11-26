"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { useLang } from "./lang"
import { pad, Timecode } from "./ui"

export type MediaItem =
  | { kind: "youtube"; id: string; title: string }
  | { kind: "image"; src: string; alt: string; w: number; h: number }

type MediaContextValue = { open: (items: MediaItem[], index: number) => void }

const MediaContext = createContext<MediaContextValue | null>(null)

export function useMedia() {
  const ctx = useContext(MediaContext)
  if (!ctx) throw new Error("useMedia must be used inside <MediaProvider>")
  return ctx
}

export function MediaProvider({ children }: { children: ReactNode }) {
  const { t, isRtl } = useLang()
  const [state, setState] = useState<{ items: MediaItem[]; index: number } | null>(null)
  const lastFocus = useRef<HTMLElement | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const isOpen = state !== null

  const open = useCallback((items: MediaItem[], index: number) => {
    lastFocus.current = document.activeElement as HTMLElement | null
    setState({ items, index })
  }, [])

  const close = useCallback(() => setState(null), [])

  const step = useCallback((delta: number) => {
    setState((s) => (s ? { ...s, index: (s.index + delta + s.items.length) % s.items.length } : s))
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = "hidden"
    closeRef.current?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      else if (e.key === "ArrowRight") step(isRtl ? -1 : 1)
      else if (e.key === "ArrowLeft") step(isRtl ? 1 : -1)
      else if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>("button, iframe, [href], [tabindex]:not([tabindex='-1'])")
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      root.style.overflow = prev
      lastFocus.current?.focus?.({ preventScroll: true })
    }
  }, [isOpen, isRtl, close, step])

  const value = useMemo(() => ({ open }), [open])
  const item = state ? state.items[state.index] : null
  const label = item ? (item.kind === "youtube" ? item.title : item.alt) : ""

  return (
    <MediaContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {state && item && (
          <motion.div
            key="media"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 bg-ink/90 backdrop-blur-md" onClick={close} />

            <motion.div
              className="relative w-full max-w-6xl"
              initial={{ y: 40, scale: 0.95, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 24, scale: 0.97, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 28 }}
            >
              <div className="mb-3 flex items-center justify-between gap-4 text-cream">
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-cream/70">
                  <span className="rec-dot h-2 w-2 rounded-full bg-crimson" />
                  <span dir="ltr">
                    {pad(state.index + 1)} / {pad(state.items.length)}
                  </span>
                  {item.kind === "youtube" && <Timecode className="hidden text-cream/40 sm:inline" />}
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  className="group inline-flex items-center gap-2 rounded-full bg-cream/10 py-2 pe-2 ps-4 text-sm font-medium text-cream ring-1 ring-cream/15 transition-colors hover:bg-sun hover:text-ink"
                >
                  {t.modal.close}
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-cream/10 transition-transform duration-300 group-hover:rotate-90 group-hover:bg-ink/10">
                    <X className="h-4 w-4" />
                  </span>
                </button>
              </div>

              <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-[0_50px_120px_-30px_rgb(0_0_0/0.8)] ring-1 ring-cream/15 md:rounded-3xl">
                {item.kind === "youtube" ? (
                  <iframe
                    key={item.id}
                    src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
                    title={item.title}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={item.src}
                      src={item.src}
                      alt={item.alt}
                      className="absolute inset-0 h-full w-full object-contain"
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    />
                  </AnimatePresence>
                )}
              </div>

              {state.items.length > 1 && (
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={t.modal.prev}
                    className="grid h-12 w-12 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/15 transition-colors hover:bg-sun hover:text-ink"
                  >
                    <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" />
                  </button>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {state.items.map((_, i) => (
                      <span
                        key={i}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          i === state.index ? "w-6 bg-sun" : "w-1.5 bg-cream/30"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={t.modal.next}
                    className="grid h-12 w-12 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/15 transition-colors hover:bg-sun hover:text-ink"
                  >
                    <ChevronRight className="h-5 w-5 rtl:-scale-x-100" />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MediaContext.Provider>
  )
}
