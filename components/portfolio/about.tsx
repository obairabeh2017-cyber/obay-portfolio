"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { Scribble, Tilt } from "./extras"
import { useLang } from "./lang"
import { Sunflower, SunflowerIcon } from "./sunflower"
import { pad, Reveal, SectionLabel, SplitWords } from "./ui"

export function About() {
  const { t } = useLang()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [70, -70])
  const flowerRotate = useTransform(scrollYProgress, [0, 1], [-40, 80])
  const stickerY = useTransform(scrollYProgress, [0, 1], [40, -110])

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-cream py-28 md:py-40">
      <div className="mx-auto grid max-w-[1400px] items-center gap-20 px-5 sm:px-8 lg:grid-cols-[1fr_1.08fr] lg:gap-24 lg:px-12">
        {/* ---- visual ---- */}
        <div className="relative mx-auto w-full max-w-[34rem] pb-16 pt-10 lg:mx-0">
          <motion.div aria-hidden="true" style={{ rotate: flowerRotate }} className="absolute -end-[20%] -top-[12%] w-[74%]">
            <Sunflower seeds={260} className="w-full drop-shadow-[0_24px_30px_rgb(122_58_8/0.22)]" />
          </motion.div>

          <motion.figure style={{ y: portraitY }} className="relative">
            <Tilt>
            <div className="rotate-[-2.5deg] rounded-[2rem] bg-paper p-2.5 shadow-[0_50px_90px_-40px_rgb(23_17_12/0.6)] ring-1 ring-ink/10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0">
              <div dir="ltr" className="flex items-center gap-1.5 px-3 pb-2.5 pt-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
                <span className="h-2.5 w-2.5 rounded-full bg-sun" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
                <span className="ms-3 font-mono text-[11px] text-ink/45">obay_final_v2.png</span>
              </div>
              <img
                src="/obay-coffee-drawing.png"
                alt={t.about.portraitAlt}
                loading="lazy"
                decoding="async"
                className="aspect-square w-full rounded-[1.6rem] object-cover"
              />
            </div>
            </Tilt>
          </motion.figure>

          <motion.div style={{ y: stickerY }} className="absolute -bottom-6 start-[-4%] z-10 flex items-end sm:start-[-10%]">
            <img
              src="/obay-avatar.png"
              alt={t.about.photoAlt}
              loading="lazy"
              decoding="async"
              className="h-32 w-32 rotate-[-7deg] drop-shadow-[0_18px_24px_rgb(23_17_12/0.35)] sm:h-40 sm:w-40"
            />
            <Reveal delay={0.3} className="-ms-4 mb-24 sm:mb-28">
              <p className="relative max-w-[12rem] rotate-[-4deg] rounded-2xl bg-sun px-4 py-2.5 font-display text-lg uppercase leading-tight text-ink shadow-[0_14px_30px_-12px_rgb(23_17_12/0.5)] ring-[2.5px] ring-ink rtl:leading-snug">
                {t.about.tag}
                <span className="absolute -bottom-[8px] start-4 h-3.5 w-3.5 rotate-45 border-b-[2.5px] border-r-[2.5px] border-ink bg-sun" />
              </p>
            </Reveal>
          </motion.div>
        </div>

        {/* ---- text ---- */}
        <div>
          <SectionLabel className="text-petal" scene={2}>{t.about.label}</SectionLabel>
          <h2 className="mt-5 text-balance font-display text-[clamp(2.8rem,6.4vw,5.8rem)] uppercase leading-display">
            <SplitWords text={t.about.title} />
          </h2>
          <Scribble className="mt-3" color="var(--crimson)" />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75 md:text-xl md:leading-relaxed">{t.about.desc}</p>
          </Reveal>

          <ul className="mt-12 border-t border-ink/15">
            {t.about.skills.map((skill, i) => (
              <Reveal as="li" key={skill} delay={0.1 + i * 0.08} className="group relative overflow-hidden border-b border-ink/15">
                <div className="absolute inset-0 origin-bottom scale-y-0 bg-sun transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                <div className="relative flex items-center gap-5 py-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 rtl:group-hover:-translate-x-3 md:py-6">
                  <span className="font-mono text-xs text-ink/45">{pad(i + 1)}</span>
                  <span className="font-display text-3xl uppercase leading-none md:text-[2.6rem]">{skill}</span>
                  <SunflowerIcon className="ms-auto h-8 w-8 text-petal transition-transform duration-700 group-hover:rotate-180" />
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap gap-2">
              {t.marquee.map((m) => (
                <span key={m} className="rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink/70 ring-1 ring-ink/10">
                  {m}
                </span>
              ))}
            </div>
            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-ink py-2 pe-2 ps-6 text-sm font-semibold text-cream transition-colors duration-300 hover:bg-crimson"
            >
              {t.contact.cta}
              <span className="grid h-10 w-10 place-items-center rounded-full bg-sun text-ink transition-transform duration-500 group-hover:rotate-45 rtl:group-hover:-rotate-45">
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
