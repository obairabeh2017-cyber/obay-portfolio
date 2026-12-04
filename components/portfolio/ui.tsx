"use client"

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react"
import { motion, useInView, useMotionValue, useSpring } from "motion/react"
import { cn } from "@/lib/utils"
import { Slate } from "./extras"
import { SunflowerIcon } from "./sunflower"

export const EASE = [0.16, 1, 0.3, 1] as const

export const pad = (n: number) => String(n).padStart(2, "0")

/* ---------- fade/slide in when scrolled into view ---------- */

type RevealProps = {
  children?: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: "div" | "li" | "section" | "figure" | "p" | "span"
}

export function Reveal({ children, className, delay = 0, y = 28, as = "div" }: RevealProps) {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  )
}

/* ---------- word-by-word masked reveal (safe for Arabic: never splits letters) ---------- */

type SplitWordsProps = {
  text: string
  className?: string
  delay?: number
  stagger?: number
  as?: ElementType
}

export function SplitWords({ text, className, delay = 0, stagger = 0.07, as: Tag = "span" }: SplitWordsProps) {
  const words = text.split(" ")
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      {/* the observer sits on this static wrapper: the words themselves start clipped
          out of view, so they could never report being visible on their own */}
      <motion.span
        key={text}
        aria-hidden="true"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      >
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <span className="-my-[0.2em] inline-block overflow-hidden py-[0.2em] align-top">
              <motion.span
                className="inline-block will-change-transform"
                variants={{
                  hidden: { y: "120%" },
                  show: { y: "0%", transition: { duration: 1.05, ease: EASE, delay: delay + i * stagger } },
                }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  )
}

/* ---------- magnetic hover (fine pointers only) ---------- */

export function Magnetic({
  children,
  className,
  strength = 0.3,
}: {
  children: ReactNode
  className?: string
  strength?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 })

  const onMove = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.span>
  )
}

/* ---------- running SMPTE timecode ---------- */

export function Timecode({ fps = 25, className, start = 0 }: { fps?: number; className?: string; start?: number }) {
  const [frames, setFrames] = useState(start * fps)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref)

  useEffect(() => {
    if (!inView) return
    const t0 = performance.now() - frames * (1000 / fps)
    const id = window.setInterval(() => setFrames(Math.floor((performance.now() - t0) / (1000 / fps))), 1000 / fps)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, fps])

  const f = frames % fps
  const s = Math.floor(frames / fps) % 60
  const m = Math.floor(frames / fps / 60) % 60
  const h = Math.floor(frames / fps / 3600)
  return (
    <span ref={ref} dir="ltr" className={cn("tabular-nums", className)}>
      {pad(h)}:{pad(m)}:{pad(s)}:{pad(f)}
    </span>
  )
}

/* ---------- audio waveform ---------- */

const BARS = [0.45, 0.8, 0.6, 1, 0.7, 0.35, 0.9, 0.55, 0.75, 0.4, 0.95, 0.6, 0.3, 0.85, 0.5, 0.7, 0.42, 0.9]

export function Waveform({ className, bars = BARS.length }: { className?: string; bars?: number }) {
  return (
    <span aria-hidden="true" className={cn("flex h-5 items-center gap-[3px]", className)}>
      {BARS.slice(0, bars).map((h, i) => (
        <span
          key={i}
          className="wave-bar w-[3px] rounded-full bg-current"
          style={{ height: `${h * 100}%`, animationDelay: `${(-(i * 0.137) % 1.1).toFixed(2)}s` }}
        />
      ))}
    </span>
  )
}

/* ---------- section kicker ---------- */

export function SectionLabel({ children, className, scene }: { children: ReactNode; className?: string; scene?: number }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.3em] rtl:text-sm rtl:font-semibold",
        className,
      )}
    >
      {scene ? <Slate n={scene} /> : null}
      <SunflowerIcon className="h-[18px] w-[18px] shrink-0 text-sun" />
      <span>{children}</span>
    </p>
  )
}

/* ---------- typewriter that only runs while visible ---------- */

export function useTyped(text: string, active: boolean, speed = 95, hold = 2000) {
  const chars = Array.from(text)
  // start fully typed (that's also what the server renders), hold, then loop
  const [n, setN] = useState(chars.length)
  const [dir, setDir] = useState<1 | -1>(1)

  useEffect(() => {
    setN(Array.from(text).length)
    setDir(1)
  }, [text])

  useEffect(() => {
    if (!active) return
    const total = Array.from(text).length
    let id: number
    if (dir === 1 && n < total) id = window.setTimeout(() => setN(n + 1), speed)
    else if (dir === 1) id = window.setTimeout(() => setDir(-1), hold)
    else if (n > 0) id = window.setTimeout(() => setN(n - 1), speed * 0.45)
    else id = window.setTimeout(() => setDir(1), 450)
    return () => window.clearTimeout(id)
  }, [n, dir, active, text, speed, hold])

  return chars.slice(0, n).join("")
}

/* ---------- WhatsApp glyph (lucide has none) ---------- */

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.6 20.4l1.25-3.9A8.6 8.6 0 1 1 8 19.5z" />
      <path
        d="M9.1 8.5c.25-.55.6-.65.95-.65h.45c.2 0 .4.1.5.38l.68 1.6c.08.22.03.46-.12.63l-.5.58c-.12.13-.13.33-.03.48.5.88 1.27 1.64 2.17 2.16.15.09.35.07.48-.05l.58-.5c.17-.15.4-.2.62-.12l1.6.68c.28.1.38.3.38.5v.45c0 .35-.1.7-.65.95-.62.28-1.62.4-3.02-.2-1.52-.66-2.85-2-3.53-3.53-.62-1.4-.5-2.4-.2-3.02z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}

/* ---------- number that counts up when it scrolls into view ---------- */

export function CountUp({
  to,
  digits = 2,
  className,
  format,
}: {
  to: number
  digits?: number
  className?: string
  format?: (n: number) => string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const [n, setN] = useState(to)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t0 = performance.now()
    const dur = 1100
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    setN(0)
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {format ? format(n) : String(n).padStart(digits, "0")}
    </span>
  )
}
