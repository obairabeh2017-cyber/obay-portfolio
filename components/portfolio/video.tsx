"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

/* Shows the video's own thumbnail (stored in /public/thumbnails) and swaps in the
   YouTube player only when it is clicked, so the page stays fast and the
   thumbnails always appear. */
export function VideoPlayer({
  id,
  title,
  playLabel,
  className,
  size = "md",
}: {
  id: string
  title: string
  playLabel: string
  className?: string
  size?: "sm" | "md"
}) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className={cn("relative aspect-video overflow-hidden bg-black", className)}>
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`${playLabel}: ${title}`}
          className="group/play absolute inset-0 block h-full w-full cursor-pointer"
        >
          <img
            src={`/thumbnails/${id}.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/play:scale-[1.04]"
          />
          <span className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover/play:bg-black/20" />
          {/* YouTube's own play button shape */}
          <svg
            viewBox="0 0 68 48"
            aria-hidden="true"
            className={cn(
              "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_6px_16px_rgb(0_0_0/0.45)] transition-transform duration-300 group-hover/play:scale-110",
              size === "sm" ? "w-12" : "w-[68px]",
            )}
          >
            <path
              d="M66.5 7.7c-.8-2.9-2.5-5.4-5.4-6.2C55.8.1 34 0 34 0S12.2.1 6.9 1.6c-3 .8-4.6 3.3-5.4 6.2C.1 13 0 24 0 24s.1 11 1.5 16.3c.8 2.9 2.5 5.4 5.4 6.2C12.2 47.9 34 48 34 48s21.8-.1 27.1-1.6c3-.8 4.6-3.3 5.4-6.2C67.9 35 68 24 68 24s-.1-11-1.5-16.3z"
              className="fill-[#212121]/80 transition-colors duration-300 group-hover/play:fill-[#ff0033]"
            />
            <path d="M45 24 27 14v20" fill="#fff" />
          </svg>
        </button>
      )}
    </div>
  )
}
