"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { SOCIALS } from "./content"
import { loadArabicFonts, useLang } from "./lang"
import { SocialIcon } from "./social-icon"
import { Sunflower } from "./sunflower"
import { EASE } from "./ui"

const LINKS = ["work", "about", "clients", "contact"] as const
const SECTIONS = ["home", ...LINKS] as const

function LangSwitch({ className }: { className?: string }) {
  const { lang, toggle, t } = useLang()
  return (
    <button
      type="button"
      onClick={toggle}
      onPointerEnter={() => loadArabicFonts()}
      onFocus={() => loadArabicFonts()}
      dir="ltr"
      aria-label={t.nav.switchTo}
      className={cn("relative flex h-10 items-center rounded-full bg-ink/[0.06] p-1 ring-1 ring-ink/10", className)}
    >
      {(["en", "ar"] as const).map((l) => (
        <span
          key={l}
          className={cn(
            "relative grid h-8 place-items-center rounded-full px-3 text-xs font-semibold transition-colors duration-300",
            lang === l ? "text-cream" : "text-ink/55",
          )}
        >
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 rounded-full bg-crimson"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            />
          )}
          <span className={cn("relative", l === "ar" && "text-[13px] leading-none")}>{l === "en" ? "EN" : "عربي"}</span>
        </span>
      ))}
    </button>
  )
}

export function Nav() {
  const { t, isRtl } = useLang()
  const [active, setActive] = useState<(typeof SECTIONS)[number]>("home")
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 })

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 320 && y > prev + 2)
    if (y < prev - 2 || y < 120) setHidden(false)
  })

  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as (typeof SECTIONS)[number])
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!menu) return
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false)
    window.addEventListener("keydown", onKey)
    return () => {
      root.style.overflow = prev
      window.removeEventListener("keydown", onKey)
    }
  }, [menu])

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[61] h-[3px] bg-sun"
        style={{ scaleX: progress, transformOrigin: isRtl ? "100% 50%" : "0% 50%" }}
      />

      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 md:pt-4"
        animate={{ y: hidden && !menu ? "-130%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <nav
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border p-1.5 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow,border-color] duration-500",
            scrolled
              ? "border-ink/15 bg-paper/90 shadow-[0_18px_44px_-18px_rgb(23_17_12/0.6)]"
              : "border-ink/10 bg-paper/70 shadow-[0_14px_40px_-24px_rgb(23_17_12/0.4)]",
          )}
        >
          <a href="#home" className="group flex items-center gap-2.5 rounded-full pe-3" aria-label={t.nav.home}>
            <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-sun ring-1 ring-ink/10">
              <img
                src="/obay-logo.png"
                alt=""
                className="h-[2.35rem] w-[2.35rem] translate-y-[3px] object-contain transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110"
              />
            </span>
            <span className="font-display text-xl uppercase tracking-wide">{isRtl ? "أُبي" : "Obay"}</span>
          </a>

          <ul className="hidden items-center gap-0.5 md:flex">
            {LINKS.map((k) => (
              <li key={k}>
                <a href={`#${k}`} className="relative block rounded-full px-4 py-2 text-sm font-medium">
                  {active === k && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span
                    className={cn(
                      "relative transition-colors duration-300",
                      active === k ? "text-cream" : "text-ink/65 hover:text-ink",
                    )}
                  >
                    {t.nav[k]}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <LangSwitch />
            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full bg-ink py-2.5 pe-3 ps-4 text-sm font-medium text-cream transition-colors duration-300 hover:bg-crimson sm:inline-flex"
            >
              {t.nav.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45 rtl:-scale-x-100 rtl:group-hover:-rotate-45" />
            </a>
            <button
              type="button"
              onClick={() => setMenu(true)}
              aria-label={t.nav.menu}
              aria-expanded={menu}
              className="grid h-10 w-10 place-items-center rounded-full bg-ink text-cream md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            key="menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            className="fixed inset-0 z-[90] flex flex-col overflow-hidden bg-ink text-cream md:hidden"
            initial={{ clipPath: `circle(0% at ${isRtl ? "8%" : "92%"} 5%)` }}
            animate={{ clipPath: `circle(150% at ${isRtl ? "8%" : "92%"} 5%)` }}
            exit={{ clipPath: `circle(0% at ${isRtl ? "8%" : "92%"} 5%)` }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <div className="flex items-center justify-between px-5 pt-5">
              <span className="font-display text-2xl uppercase">{isRtl ? "أُبي" : "Obay"}</span>
              <button
                type="button"
                onClick={() => setMenu(false)}
                aria-label={t.nav.close}
                className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 ring-1 ring-cream/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-10 flex flex-col px-5">
              {SECTIONS.map((k, i) => (
                <motion.a
                  key={k}
                  href={`#${k}`}
                  onClick={() => setMenu(false)}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 + i * 0.06, duration: 0.7, ease: EASE }}
                  className="group flex items-baseline gap-4 border-b border-cream/10 py-3"
                >
                  <span className="font-mono text-xs text-sun">0{i + 1}</span>
                  <span className="font-display text-5xl uppercase leading-display transition-colors group-hover:text-sun">
                    {t.nav[k]}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              className="mt-auto flex gap-3 px-5 pb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {SOCIALS.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-12 w-12 place-items-center rounded-full bg-cream/10 text-sun ring-1 ring-cream/15"
                >
                  <SocialIcon id={s.id} className="h-5 w-5" />
                </a>
              ))}
            </motion.div>

            <Sunflower
              detail="simple"
              seeds={200}
              className="spin-slow pointer-events-none absolute -bottom-24 -end-24 w-72 opacity-90 [--spin:60s]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
