"use client"

import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react"
import { cn } from "@/lib/utils"
import { useLang } from "./lang"
import { pad } from "./ui"

const FPS = 25

/* Frames advance in real time while visible; scrolling scrubs them like a jog
   wheel: down fast-forwards, up rewinds. Returns the frame count and the speed. */
function useScrubbedFrames(active: boolean, startSeconds: number) {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, { stiffness: 120, damping: 30 })
  const [frames, setFrames] = useState(startSeconds * FPS)
  const [rate, setRate] = useState(1)
  const acc = useRef(startSeconds * FPS)

  useEffect(() => {
    if (!active || reduce) return
    let raf = 0
    let last = performance.now()
    let shownRate = 1
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const v = smooth.get()
      // 1x at rest; roughly ±8x when flinging the page
      const r = Math.abs(v) < 40 ? 1 : Math.max(-8, Math.min(8, v / 260))
      acc.current = Math.max(0, acc.current + dt * FPS * (Math.abs(r) < 1 ? Math.sign(r || 1) : r))
      setFrames(Math.floor(acc.current))
      const rounded = Math.abs(r) < 1.5 ? (r < 0 ? -1 : 1) : Math.round(r)
      if (rounded !== shownRate) {
        shownRate = rounded
        setRate(rounded)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, reduce, smooth])

  return { frames, rate, velocity: smooth }
}

/* one character that slides when it changes, like a mechanical counter */
function RollChar({ ch, fast }: { ch: string; fast?: boolean }) {
  if (fast || !/\d/.test(ch)) return <span className="inline-block">{ch}</span>
  return (
    <span className="relative inline-block h-[1.2em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={ch}
          className="inline-block"
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          {ch}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function TimecodeDigits({ frames }: { frames: number }) {
  const f = frames % FPS
  const s = Math.floor(frames / FPS) % 60
  const m = Math.floor(frames / FPS / 60) % 60
  const h = Math.floor(frames / FPS / 3600)
  const head = `${pad(h)}:${pad(m)}:${pad(s)}:`
  return (
    <span dir="ltr" className="inline-flex tabular-nums">
      {Array.from(head).map((c, i) => (
        <RollChar key={i} ch={c} />
      ))}
      {/* the frame digits change 25 times a second: no slide, just tick */}
      <span className="text-sun">{pad(f)}</span>
    </span>
  )
}

function SpeedBadge({ rate }: { rate: number }) {
  const label = rate < 0 ? `◀◀ ${Math.abs(rate)}x` : rate > 1 ? `▶▶ ${rate}x` : "▶ 1x"
  return (
    <motion.span
      key={label}
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 24 }}
      dir="ltr"
      className={cn(
        "inline-block min-w-[3.6rem] rounded-md px-1.5 py-0.5 text-center tabular-nums",
        rate < 0 ? "bg-crimson text-cream" : rate > 1 ? "bg-sun text-ink" : "bg-cream/10 text-cream/70",
      )}
    >
      {label}
    </motion.span>
  )
}

/* Video track clips (widths in %) and a few audio peaks for the timeline */
const CLIPS = [
  { w: 16, c: "bg-sun" },
  { w: 22, c: "bg-petal" },
  { w: 12, c: "bg-crimson" },
  { w: 26, c: "bg-sun" },
  { w: 10, c: "bg-maroon" },
  { w: 14, c: "bg-petal" },
]
const PEAKS = [0.4, 0.7, 0.5, 0.9, 0.6, 0.3, 0.8, 0.55, 0.75, 0.35, 0.95, 0.5, 0.65, 0.3, 0.85, 0.45, 0.7, 0.4, 0.9, 0.6, 0.5, 0.8, 0.35, 0.7]

/* An editing-software panel: REC, a timecode you can scrub by scrolling, speed,
   frame rate and a two-track timeline whose playhead follows the page. */
export function EditorHud({ className, start = 12 }: { className?: string; start?: number }) {
  const { lang, isRtl } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const { frames, rate, velocity } = useScrubbedFrames(inView, start)
  const { scrollYProgress } = useScroll()
  const playhead = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])
  const energy = useTransform(velocity, (v) => Math.min(1, Math.abs(v) / 1500))
  const [boost, setBoost] = useState(0)
  useMotionValueEvent(energy, "change", (e) => setBoost(Math.round(e * 10) / 10))

  const L =
    lang === "ar"
      ? { rec: "تسجيل", fps: "إطار/ث", frame: "إطار", scrub: "مرّر للتقديم" }
      : { rec: "REC", fps: "FPS", frame: "FRAME", scrub: "scroll to scrub" }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "w-[19.5rem] rounded-2xl bg-ink p-3.5 font-mono text-[11px] text-cream shadow-[0_24px_50px_-20px_rgb(23_17_12/0.75)] ring-1 ring-cream/10",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5">
          <span className="rec-dot h-2 w-2 rounded-full bg-crimson" />
          <span className="text-cream/80 rtl:text-[12px]">{L.rec}</span>
        </span>
        <span className="text-[15px] leading-none">
          <TimecodeDigits frames={frames} />
        </span>
        <SpeedBadge rate={rate} />
      </div>

      <div className="mt-3 flex items-center justify-between text-[10px] text-cream/45">
        <span className="flex items-center gap-1">
          <span className="text-sun">{FPS}</span> {L.fps}
        </span>
        <span className="flex items-center gap-1">
          {L.frame} <span dir="ltr" className="tabular-nums text-cream/80">{String(frames).padStart(5, "0")}</span>
        </span>
      </div>

      {/* timeline: V1 clips + A1 waveform, playhead follows page scroll */}
      <div dir="ltr" className="relative mt-2.5 space-y-1.5 rounded-lg bg-black/40 p-2">
        <div className="flex items-center gap-2">
          <span className="w-4 text-[9px] text-cream/40">V1</span>
          <div className="flex h-4 flex-1 gap-[2px] overflow-hidden rounded-sm">
            {CLIPS.map((c, i) => (
              <span key={i} className={cn("h-full rounded-[2px] opacity-90", c.c)} style={{ width: `${c.w}%` }} />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 text-[9px] text-cream/40">A1</span>
          <div className="flex h-6 flex-1 items-center gap-[2px] rounded-sm bg-petal/10 px-1">
            {PEAKS.map((p, i) => (
              <span
                key={i}
                className="wave-bar w-full rounded-full bg-petal"
                style={{
                  height: `${Math.round(Math.min(20, 6 + p * (10 + boost * 8)))}px`,
                  animationDelay: `${(-(i * 0.17) % 1.1).toFixed(2)}s`,
                  animationDuration: `${(1.1 - boost * 0.6).toFixed(2)}s`,
                }}
              />
            ))}
          </div>
        </div>
        {/* playhead runs over the tracks only, not the V1/A1 labels */}
        <div className="pointer-events-none absolute inset-y-1 left-8 right-2">
          <motion.span
            className="absolute inset-y-0 w-[2px] rounded-full bg-crimson shadow-[0_0_8px_rgb(180_35_42/0.9)]"
            style={{ left: playhead }}
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-crimson" />
          </motion.span>
        </div>
      </div>

      <p className={cn("mt-2 text-center text-[10px] text-cream/35", isRtl && "text-[11px]")}>{L.scrub} ↕</p>
    </div>
  )
}

/* compact version for phones */
export function EditorHudChip({ className }: { className?: string }) {
  const { lang } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const { frames, rate } = useScrubbedFrames(inView, 12)
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full bg-ink px-3.5 py-2 font-mono text-[11px] text-cream shadow-[0_14px_30px_-14px_rgb(23_17_12/0.7)]",
        className,
      )}
    >
      <span className="rec-dot h-2 w-2 rounded-full bg-crimson" />
      <span className="text-cream/75">{lang === "ar" ? "تسجيل" : "REC"}</span>
      <span className="text-[13px] leading-none">
        <TimecodeDigits frames={frames} />
      </span>
      <SpeedBadge rate={rate} />
    </div>
  )
}
