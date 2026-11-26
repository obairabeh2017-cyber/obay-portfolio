"use client"

import { useId, useMemo, type CSSProperties } from "react"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------
   Generative sunflower.
   Seeds follow real phyllotaxis (golden angle ≈ 137.5°), petals are
   two-tone with a vein, and every value is deterministic so server
   and client render the exact same SVG.
------------------------------------------------------------------- */

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5))
const DISK = 34

type RGB = [number, number, number]
type Petal = { a: number; base: number; d: string; half: string; vein: string }
type Seed = { x: number; y: number; r: number; c: string }
type Geometry = { back: Petal[]; front: Petal[]; seeds: Seed[] }

const r2 = (n: number) => Math.round(n * 100) / 100

const jitter = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

const mix = (a: RGB, b: RGB, t: number) =>
  `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)} ${Math.round(a[1] + (b[1] - a[1]) * t)} ${Math.round(
    a[2] + (b[2] - a[2]) * t,
  )})`

/* a petal pointing "up" from its base at (0,0) */
function petal(L: number, w: number, a: number, base: number): Petal {
  const d = `M0 0 C ${r2(-w * 0.95)} ${r2(-L * 0.16)} ${r2(-w * 1.08)} ${r2(-L * 0.55)} ${r2(-w * 0.34)} ${r2(
    -L * 0.9,
  )} Q 0 ${r2(-L * 1.03)} ${r2(w * 0.34)} ${r2(-L * 0.9)} C ${r2(w * 1.08)} ${r2(-L * 0.55)} ${r2(w * 0.95)} ${r2(
    -L * 0.16,
  )} 0 0 Z`
  const half = `M0 0 L0 ${r2(-L * 0.965)} Q ${r2(w * 0.17)} ${r2(-L * 0.965)} ${r2(w * 0.34)} ${r2(-L * 0.9)} C ${r2(
    w * 1.08,
  )} ${r2(-L * 0.55)} ${r2(w * 0.95)} ${r2(-L * 0.16)} 0 0 Z`
  const vein = `M0 ${r2(-L * 0.1)} L0 ${r2(-L * 0.8)}`
  return { a: r2(a), base, d, half, vein }
}

const cache = new Map<string, Geometry>()

function geometry(count: number, seedCount: number): Geometry {
  const key = `${count}:${seedCount}`
  const hit = cache.get(key)
  if (hit) return hit

  const step = 360 / count
  const back = Array.from({ length: count }, (_, i) =>
    petal(60 + jitter(i, 1) * 7, 9.4 + jitter(i, 2) * 1.6, i * step + (jitter(i, 3) - 0.5) * 5, DISK - 5),
  )
  const front = Array.from({ length: count }, (_, i) =>
    petal(52 + jitter(i, 4) * 7, 8.4 + jitter(i, 5) * 1.4, (i + 0.5) * step + (jitter(i, 6) - 0.5) * 5, DISK - 4),
  )

  const c = (DISK - 1.4) / Math.sqrt(seedCount)
  const dark: RGB = [24, 13, 5]
  const light: RGB = [120, 72, 22]
  const seeds = Array.from({ length: seedCount }, (_, k) => {
    const i = k + 1
    const t = i / seedCount
    const rad = c * Math.sqrt(i)
    const ang = i * GOLDEN_ANGLE
    // seeds sharing (i mod 21) sit on the same visible spiral: lighten every third
    // spiral a touch so the classic criss-cross reads without looking drawn-on
    const arm = Math.cos(((i % 21) / 21) * Math.PI * 2 * 7) * 0.5 + 0.5
    const tone = Math.min(1, t * t * 0.95 + arm * 0.16 * (0.35 + t) + (jitter(i, 7) - 0.5) * 0.08)
    return {
      x: r2(rad * Math.cos(ang)),
      y: r2(rad * Math.sin(ang)),
      r: r2(c * (0.5 + 0.3 * t)),
      c: mix(dark, light, Math.max(0, tone)),
    }
  })

  const geo = { back, front, seeds }
  cache.set(key, geo)
  return geo
}

type SunflowerProps = {
  className?: string
  style?: CSSProperties
  petals?: number
  seeds?: number
  bloom?: boolean
  delay?: number
  detail?: "full" | "simple"
}

export function Sunflower({
  className,
  style,
  petals = 22,
  seeds = 320,
  bloom = false,
  delay = 0,
  detail = "full",
}: SunflowerProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "")
  const geo = useMemo(() => geometry(petals, seeds), [petals, seeds])
  const full = detail === "full"

  const renderPetals = (list: Petal[], fill: string, offset: number) =>
    list.map((p, i) => (
      <g key={i} transform={`rotate(${p.a}) translate(0 ${-p.base})`}>
        <g className="sf-petal" style={bloom ? { animationDelay: `${(delay + offset + i * 0.024).toFixed(3)}s` } : undefined}>
          <path d={p.d} fill={fill} stroke={full ? "rgb(122 58 8 / 0.32)" : undefined} strokeWidth={0.45} />
          {full && <path d={p.half} fill="rgb(160 72 0 / 0.13)" />}
          {full && <path d={p.vein} fill="none" stroke="rgb(168 84 10 / 0.28)" strokeWidth={0.5} strokeLinecap="round" />}
        </g>
      </g>
    ))

  return (
    <svg
      viewBox="-100 -100 200 200"
      className={cn(bloom && "sf-bloom", className)}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${uid}b`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#a9520a" />
          <stop offset="0.5" stopColor="#e2861a" />
          <stop offset="1" stopColor="#f3ad22" />
        </linearGradient>
        <linearGradient id={`${uid}f`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#d9750f" />
          <stop offset="0.42" stopColor="#f6b91e" />
          <stop offset="1" stopColor="#ffd968" />
        </linearGradient>
        <radialGradient id={`${uid}d`} cx="0.45" cy="0.42" r="0.62">
          <stop offset="0" stopColor="#4b2b10" />
          <stop offset="0.7" stopColor="#2a1608" />
          <stop offset="1" stopColor="#160b04" />
        </radialGradient>
        <radialGradient id={`${uid}g`} cx="0.36" cy="0.3" r="0.55">
          <stop offset="0" stopColor="#fff2c8" stopOpacity="0.18" />
          <stop offset="1" stopColor="#fff2c8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g>{renderPetals(geo.back, `url(#${uid}b)`, 0)}</g>
      <g>{renderPetals(geo.front, `url(#${uid}f)`, 0.26)}</g>

      <g className="sf-seeds" style={bloom ? { animationDelay: `${delay.toFixed(2)}s` } : undefined}>
        <circle r={DISK + 1.8} fill="#7a4512" />
        <circle r={DISK} fill={`url(#${uid}d)`} />
        {geo.seeds.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.c} />
        ))}
        <circle r={DISK} fill={`url(#${uid}g)`} />
      </g>
    </svg>
  )
}

/* ---------- small flat sunflower for bullets & labels ---------- */

const ICON_SEEDS = Array.from({ length: 14 }, (_, k) => {
  const i = k + 1
  const rad = 1.05 * Math.sqrt(i)
  return { x: r2(rad * Math.cos(i * GOLDEN_ANGLE)), y: r2(rad * Math.sin(i * GOLDEN_ANGLE)) }
})

export function SunflowerIcon({ className, disk = "#3b2412" }: { className?: string; disk?: string }) {
  return (
    <svg viewBox="-12 -12 24 24" className={className} aria-hidden="true" focusable="false">
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d="M0 -4.2 C -2.6 -6 -2.5 -9.4 0 -11.6 C 2.5 -9.4 2.6 -6 0 -4.2 Z"
          transform={`rotate(${i * 30})`}
          fill="currentColor"
        />
      ))}
      <circle r="4.9" fill={disk} />
      {ICON_SEEDS.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r="0.55" fill="#8a5418" />
      ))}
    </svg>
  )
}

/* ---------- phyllotaxis seed field (decorative texture) ---------- */

const fieldCache = new Map<number, { x: number; y: number; r: number }[]>()
function field(count: number) {
  const hit = fieldCache.get(count)
  if (hit) return hit
  const c = 96 / Math.sqrt(count)
  const pts = Array.from({ length: count }, (_, k) => {
    const i = k + 1
    const t = i / count
    const rad = c * Math.sqrt(i)
    return { x: r2(rad * Math.cos(i * GOLDEN_ANGLE)), y: r2(rad * Math.sin(i * GOLDEN_ANGLE)), r: r2(c * (0.22 + 0.3 * t)) }
  })
  fieldCache.set(count, pts)
  return pts
}

export function SeedField({ className, count = 480, style }: { className?: string; count?: number; style?: CSSProperties }) {
  const pts = useMemo(() => field(count), [count])
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} />
        ))}
      </g>
    </svg>
  )
}

/* ---------- rotating circular badge ---------- */

export function RotatingBadge({ text, className, rtl = false }: { text: string; className?: string; rtl?: boolean }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "")
  // clockwise circle; RTL text is anchored at its end so it runs forward along the path
  const d = "M100 100 m -76 0 a 76 76 0 1 1 152 0 a 76 76 0 1 1 -152 0"
  return (
    <div className={cn("relative aspect-square", className)}>
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full [--spin:24s]" aria-hidden="true">
        <defs>
          <path id={`${uid}c`} d={d} />
        </defs>
        <text
          className={cn("fill-current", rtl ? "font-sans text-[19px] font-semibold" : "font-mono text-[14.5px] font-medium uppercase")}
          letterSpacing={rtl ? 0 : 2.6}
          textAnchor={rtl ? "end" : "start"}
          direction={rtl ? "rtl" : "ltr"}
        >
          <textPath href={`#${uid}c`} startOffset="0" {...(rtl ? {} : { textLength: 474, lengthAdjust: "spacing" })}>
            {rtl ? text + text : text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[27%] grid place-items-center rounded-full bg-ink">
        <SunflowerIcon className="h-[78%] w-[78%] text-sun spin-slow is-reverse [--spin:18s]" />
      </div>
    </div>
  )
}
