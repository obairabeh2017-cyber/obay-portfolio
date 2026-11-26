"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import { AnimatePresence, motion, useAnimationControls } from "motion/react"
import { cn } from "@/lib/utils"
import { CHARACTER, type Mood } from "./content"

/* One shared SVG filter: a cream "sticker" outline around the character,
   the same treatment Obay's own banner artwork uses. */
export function StickerFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <filter id="obay-sticker" x="-4%" y="-4%" width="108%" height="108%" colorInterpolationFilters="sRGB">
          <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="grown" />
          <feFlood floodColor="#fbf6ec" />
          <feComposite in2="grown" operator="in" result="outline" />
          <feMerge>
            <feMergeNode in="outline" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  )
}

const sticker: CSSProperties = { filter: "url(#obay-sticker)" }

/* All three expressions are stacked; switching mood is an instant cross-fade
   (the drawings share the same canvas, so only the face/arms change). */
export function ObayCharacter({
  mood,
  alt,
  className,
  eager = false,
  outline = true,
}: {
  mood: Mood
  alt: string
  className?: string
  eager?: boolean
  outline?: boolean
}) {
  const controls = useAnimationControls()
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    controls.start({ y: [0, -12, 0], transition: { duration: 0.42, ease: [0.3, 1.6, 0.5, 1] } })
  }, [mood, controls])

  return (
    <motion.div animate={controls} className={cn("relative", className)}>
      <img
        src={CHARACTER.neutral}
        alt={alt}
        draggable={false}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 h-full w-full select-none object-contain"
        style={outline ? sticker : undefined}
      />
      {(["happy", "coffee"] as const).map((m) => (
        <img
          key={m}
          src={CHARACTER[m]}
          alt=""
          aria-hidden="true"
          draggable={false}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={cn(
            "absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-200",
            mood === m ? "opacity-100" : "opacity-0",
          )}
          style={outline ? sticker : undefined}
        />
      ))}
    </motion.div>
  )
}

/* Comic speech bubble that pops whenever its text changes. */
export function SpeechBubble({
  text,
  className,
  tail = "start",
  large = false,
}: {
  text: string
  className?: string
  large?: boolean
  /* which bottom corner the tail sits on; "right" is physical (for drawings that never mirror) */
  tail?: "start" | "right"
}) {
  return (
    <div className={cn("pointer-events-none", className)} aria-hidden="true">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={text}
          initial={{ opacity: 0, scale: 0.6, y: 10, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotate: -3 }}
          exit={{ opacity: 0, scale: 0.85, y: -6 }}
          transition={{ type: "spring", stiffness: 520, damping: 24 }}
          className={cn(
            "relative w-max max-w-[15rem] rounded-2xl bg-paper text-center font-display uppercase leading-tight text-ink shadow-[0_14px_30px_-12px_rgb(23_17_12/0.55)] ring-[2.5px] ring-ink rtl:leading-snug",
            large ? "px-5 py-3 text-2xl md:text-[1.75rem]" : "px-4 py-2.5 text-lg md:text-xl",
            tail === "right" ? "origin-bottom-right" : "origin-bottom-left rtl:origin-bottom-right",
          )}
        >
          {text}
          <span
            className={cn(
              "absolute -bottom-[8px] h-3.5 w-3.5 rotate-45 border-b-[2.5px] border-r-[2.5px] border-ink bg-paper",
              tail === "right" ? "right-5" : "start-5",
            )}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
