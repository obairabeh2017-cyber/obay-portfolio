"use client"

import { MotionConfig } from "motion/react"
import { About } from "./about"
import { StickerFilter } from "./character"
import { Clients } from "./clients"
import { Contact } from "./contact"
import { BackToTop } from "./extras"
import { Footer } from "./footer"
import { Hero } from "./hero"
import { LangProvider } from "./lang"
import { Nav } from "./nav"
import { Tapes } from "./tapes"
import { Work } from "./work"

export default function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <LangProvider>
          <div className="grain relative min-h-screen overflow-x-clip bg-cream font-sans text-ink">
            <StickerFilter />
            <Nav />
            <main>
              <Hero />
              <Tapes />
              <Work />
              <About />
              <Clients />
              <Contact />
            </main>
            <Footer />
            <BackToTop />
          </div>
      </LangProvider>
    </MotionConfig>
  )
}
