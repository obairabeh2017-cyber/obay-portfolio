"use client"

import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { ArrowUp, ArrowUpRight } from "lucide-react"
import { SOCIALS } from "./content"
import { useLang } from "./lang"
import { SocialIcon } from "./social-icon"
import { Sunflower, SunflowerIcon } from "./sunflower"

const LINKS = ["home", "work", "about", "clients", "contact"] as const

export function Footer() {
  const { t, isRtl } = useLang()
  // the page is static: server and first client render agree on a fixed year,
  // then it is corrected from the visitor's clock (no hydration mismatch)
  const [year, setYear] = useState(2026)
  useEffect(() => setYear(new Date().getFullYear()), [])

  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 md:pt-24 lg:px-12">
        <div className="grid gap-12 border-b border-cream/10 pb-14 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-full bg-sun">
                <img src="/obay-logo.png" alt="" className="h-[3.2rem] w-[3.2rem] translate-y-[4px] object-contain" />
              </span>
              <span className="font-display text-4xl uppercase">{isRtl ? "أُبي" : "Obay"}</span>
            </a>
            <p className="mt-5 max-w-sm text-cream/60">{t.hero.subtitle}</p>
            <a
              href="#contact"
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-sun py-2 pe-2 ps-6 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-cream"
            >
              {t.contact.cta}
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-sun transition-transform duration-500 group-hover:rotate-45 rtl:group-hover:-rotate-45">
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </span>
            </a>
          </div>

          <nav aria-label="Footer">
            <ul className="space-y-3">
              {LINKS.map((k) => (
                <li key={k}>
                  <a href={`#${k}`} className="group inline-flex items-center gap-3 text-lg text-cream/75 transition-colors hover:text-sun">
                    <SunflowerIcon className="h-3.5 w-3.5 text-sun opacity-0 transition-opacity group-hover:opacity-100" />
                    {t.nav[k]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="space-y-3">
            {SOCIALS.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-lg text-cream/75 transition-colors hover:text-sun"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-cream/[0.07] ring-1 ring-cream/10 transition-colors group-hover:bg-sun group-hover:text-ink">
                    <SocialIcon id={s.id} className="h-4 w-4" />
                  </span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* giant wordmark — the "O" is a sunflower sitting on the baseline */}
      <div aria-hidden="true" className="relative mt-12 select-none overflow-hidden">
        <p
          dir="ltr"
          className="translate-y-[12%] whitespace-nowrap text-center font-display text-[26vw] uppercase leading-[0.86] text-sun"
        >
          {isRtl ? (
            <>
              <span className="font-arabic">أُبي</span>
              <Sunflower seeds={300} className="spin-slow ms-[0.08em] inline-block h-[0.82em] w-[0.82em] align-baseline [--spin:40s]" />
            </>
          ) : (
            <>
              <Sunflower seeds={300} className="spin-slow me-[0.01em] inline-block h-[0.86em] w-[0.86em] align-baseline [--spin:40s]" />
              {Array.from("BAY").map((c, i) => (
                <motion.span
                  key={c + i}
                  className="inline-block"
                  whileHover={{ y: "-0.08em", rotate: i % 2 ? 3 : -3, color: "var(--cream)" }}
                  transition={{ type: "spring", stiffness: 400, damping: 14 }}
                >
                  {c}
                </motion.span>
              ))}
            </>
          )}
        </p>
      </div>

      <div className="relative border-t border-cream/10 bg-ink">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-cream/55 sm:flex-row sm:px-8 lg:px-12">
          <p>
            © {year} {isRtl ? "أُبي" : "Obay"}. {t.footer.rights}
          </p>
          <p className="flex items-center gap-2">
            <SunflowerIcon className="h-4 w-4 text-sun" />
            {t.footer.made}
          </p>
          <a href="#home" className="group inline-flex items-center gap-2 transition-colors hover:text-sun">
            {t.footer.top}
            <span className="grid h-8 w-8 place-items-center rounded-full ring-1 ring-cream/20 transition-transform duration-300 group-hover:-translate-y-1 group-hover:bg-sun group-hover:text-ink">
              <ArrowUp className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
