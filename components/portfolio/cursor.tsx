"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react"
import { Eye, Play } from "lucide-react"

/* A follower that only shows up over media: it becomes a "Play" / "View"
   bubble. Desktop mice only; touch and reduced-motion users never see it. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [target, setTarget] = useState<{ kind: string; label: string } | null>(null)
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 600, damping: 45, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 600, damping: 45, mass: 0.5 })

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)")
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setEnabled(fine.matches && !calm.matches)
    update()
    fine.addEventListener("change", update)
    calm.addEventListener("change", update)
    return () => {
      fine.removeEventListener("change", update)
      calm.removeEventListener("change", update)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (!enabled) return
    root.classList.add("has-cursor")

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-cursor]") as HTMLElement | null
      setTarget((prev) => {
        if (!el) return prev ? null : prev
        const next = { kind: el.dataset.cursor ?? "play", label: el.dataset.cursorLabel ?? "" }
        return prev && prev.kind === next.kind && prev.label === next.label ? prev : next
      })
    }
    const leave = () => setTarget(null)

    window.addEventListener("pointermove", move, { passive: true })
    document.addEventListener("pointerover", over, { passive: true })
    root.addEventListener("pointerleave", leave)
    return () => {
      root.classList.remove("has-cursor")
      window.removeEventListener("pointermove", move)
      document.removeEventListener("pointerover", over)
      root.removeEventListener("pointerleave", leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[200]" style={{ x: sx, y: sy }}>
      <AnimatePresence>
        {target && (
          <motion.div
            key="bubble"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="-ml-11 -mt-11 flex h-[5.5rem] w-[5.5rem] flex-col items-center justify-center gap-1 rounded-full bg-sun text-ink shadow-[0_18px_40px_-12px_rgb(0_0_0/0.55)]"
          >
            {target.kind === "view" ? <Eye className="h-5 w-5" /> : <Play className="ms-0.5 h-5 w-5 fill-current" />}
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">{target.label}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
