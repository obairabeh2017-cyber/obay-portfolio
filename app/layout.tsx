import type React from "react"
import type { Metadata, Viewport } from "next"
import { Anton, IBM_Plex_Sans_Arabic } from "next/font/google"
import localFont from "next/font/local"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
})

// only fetched once Arabic text is actually on screen (unicode-range), so no preload
const plexArabic = IBM_Plex_Sans_Arabic({
  weight: ["400", "500", "600", "700"],
  subsets: ["arabic"],
  display: "swap",
  preload: false,
  variable: "--font-plex-arabic",
})

const lalezar = localFont({
  src: "./fonts/Lalezar-Regular.ttf",
  display: "swap",
  variable: "--font-lalezar",
})

const title = "Obay | أُبي — Video Editor & Motion Designer"
const description = "Creative video editing and motion design portfolio by Obay (sta4arr)"

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: { url: "/sunflower-icon.svg", type: "image/svg+xml" } },
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/hero-banner.jpg", width: 1920, height: 1080, alt: "أهلاً! Hi! — Obay" }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@OB4AY",
    title,
    description,
    images: ["/hero-banner.jpg"],
  },
}

export const viewport: Viewport = {
  themeColor: "#f4ead6",
  colorScheme: "light",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${anton.variable} ${plexArabic.variable} ${lalezar.variable} ${GeistSans.variable} ${GeistMono.variable} antialiased`}
    >
      <head>
        {["Black", "Bold", "Regular"].map((w) => (
          <link
            key={w}
            rel="preload"
            href={`/fonts/thmanyah/thmanyah_serif_display_${w}.otf`}
            as="font"
            type="font/otf"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
