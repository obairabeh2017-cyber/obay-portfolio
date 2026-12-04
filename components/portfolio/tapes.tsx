"use client"

import { useRef, type CSSProperties } from "react"
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react"
import { cn } from "@/lib/utils"
import { useLang } from "./lang"
import { SunflowerIcon } from "./sunflower"

function Tape({
  items,
  reverse = false,
  className,
  iconClass,
  disk,
}: {
  items: readonly string[]
  reverse?: boolean
  className?: string
  iconClass?: string
  disk?: string
}) {
  const run = [...items, ...items]
  return (
    <div className={cn("marquee absolute -inset-x-[6%] overflow-hidden py-3 md:py-4", className)}>
      <div
        className={cn("marquee-track flex w-max", reverse && "is-reverse")}
        style={{ "--marquee-speed": "52s" } as CSSProperties}
      >
        {[0, 1].map((copyIndex) => (
          <div key={copyIndex} className="flex shrink-0 items-center">
            {run.map((word, i) => (
              <span
                key={`${copyIndex}-${i}`}
                className="flex items-center gap-6 whitespace-nowrap px-6 font-display text-[1.65rem] uppercase leading-none md:gap-8 md:px-8 md:text-[2.1rem]"
              >
                {word}
                <SunflowerIcon className={cn("h-7 w-7 shrink-0 md:h-8 md:w-8", iconClass)} disk={disk} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Tapes() {
  const { t } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 90, damping: 30 })
  // the tapes lean into the scroll…
  const skew = useTransform(velocity, [-2500, 0, 2500], [4, 0, -4])

  // …and run faster with it, backwards when scrolling up (like scrubbing a reel)
  useMotionValueEvent(velocity, "change", (v) => {
    if (reduce || !ref.current) return
    const rate = Math.abs(v) < 30 ? 1 : Math.max(-6, Math.min(6, v / 350 + Math.sign(v)))
    ref.current.querySelectorAll(".marquee-track").forEach((el) => el.getAnimations().forEach((a) => (a.playbackRate = rate)))
  })

  return (
    <motion.div ref={ref} style={{ skewY: skew }} aria-hidden="true" className="pointer-events-none relative z-30 -my-16 h-32 md:-my-20 md:h-40">
      <Tape
        items={t.marquee}
        reverse
        className="top-1/2 -translate-y-1/2 rotate-[2.2deg] bg-ink text-cream shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)]"
        iconClass="text-sun"
      />
      <Tape
        items={t.marquee}
        className="top-1/2 -translate-y-1/2 -rotate-[2.6deg] bg-sun text-ink shadow-[0_24px_40px_-18px_rgb(23_17_12/0.55)]"
        iconClass="text-crimson"
        disk="#17110c"
      />
    </motion.div>
  )
}
