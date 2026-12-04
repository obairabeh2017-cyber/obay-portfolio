"use client"

import { useRef, useState, type ReactNode } from "react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"
import { ArrowUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLang } from "./lang"

/* ---------- floating back-to-top with a ring that fills as you scroll ---------- */

export function BackToTop() {
  const { t } = useLang()
  const { scrollY, scrollYProgress } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > window.innerHeight * 1.2))
  const ring = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const dash = useTransform(ring, (p) => `${p * 119.4} 119.4`)

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#home"
          aria-label={t.footer.top}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] end-5 z-[60] grid h-12 w-12 place-items-center rounded-full bg-ink text-sun shadow-[0_14px_30px_-10px_rgb(23_17_12/0.6)] ring-1 ring-cream/10 md:h-14 md:w-14"
        >
          <svg viewBox="0 0 44 44" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="22" cy="22" r="19" fill="none" stroke="rgb(244 234 214 / 0.12)" strokeWidth="2.5" />
            <motion.circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="var(--sun)"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ strokeDasharray: dash }}
            />
          </svg>
          <ArrowUp className="relative h-5 w-5" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}

/* ---------- hand-drawn underline that draws itself under a heading ---------- */

export function Scribble({ className, color = "var(--sun)" }: { className?: string; color?: string }) {
  return (
    <svg
      viewBox="0 0 240 22"
      aria-hidden="true"
      className={cn("block h-4 w-[min(60%,18rem)] overflow-visible md:h-5 rtl:-scale-x-100", className)}
    >
      <motion.path
        d="M3 14 C 40 4, 80 4, 118 11 S 196 20, 237 6"
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: 0.45 }}
      />
    </svg>
  )
}

/* ---------- gentle 3D tilt toward the pointer (mouse only) ---------- */

export function Tilt({ children, className, max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const sx = useSpring(rx, { stiffness: 150, damping: 18 })
  const sy = useSpring(ry, { stiffness: 150, damping: 18 })
  return (
    <motion.div
      ref={ref}
      className={cn("[transform-style:preserve-3d]", className)}
      style={{ rotateX: sx, rotateY: sy, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return
        const r = ref.current.getBoundingClientRect()
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max)
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 2 * max)
      }}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/* ---------- tiny film slate: "SC 01" before a section label ---------- */

export function Slate({ n }: { n: number }) {
  const { lang } = useLang()
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center gap-1.5 rounded-md bg-current/10 px-1.5 py-0.5 font-mono text-[10px] tracking-[0.15em]"
    >
      <svg viewBox="0 0 16 14" className="h-3 w-3" aria-hidden="true">
        <path d="M1 5h14v8H1z" fill="currentColor" opacity="0.85" />
        <path d="M1 1.5 14 0l.6 3.6L1.5 5z" fill="currentColor" />
        <path d="m4 .9 2 3.2M8.2.5l2 3.2" stroke="var(--ink)" strokeWidth="1.2" />
      </svg>
      <span dir={lang === "ar" ? "rtl" : "ltr"}>{lang === "ar" ? `مشهد ${String(n).padStart(2, "0")}` : `SC ${String(n).padStart(2, "0")}`}</span>
    </span>
  )
}
