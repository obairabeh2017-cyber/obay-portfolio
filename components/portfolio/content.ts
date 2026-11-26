export type Lang = "en" | "ar"
export type Mood = "neutral" | "happy" | "coffee"

/* ---------------- copy ---------------- */

export const copy = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      work: "Work",
      clients: "Clients",
      contact: "Contact",
      cta: "Let's talk",
      menu: "Menu",
      close: "Close",
      switchTo: "Switch to Arabic",
    },
    hero: {
      kicker: "Freelance Video Editor",
      title: ["OBAY", "THE", "EDITOR"],
      subtitle: "Video Editor & Motion Designer",
      cta: "View My Work",
      handle: "@ob4yy",
      badge: "Video Editor ✺ Motion Designer ✺ ",
      scroll: "Scroll",
      poke: "poke me",
      bubble: { neutral: "…", happy: "Hi!", coffee: "Let's go!" },
      alt: "Illustration of Obay",
    },
    marquee: ["Video Editor", "Motion Designer", "Color Grading", "Sound Design", "Post Production"],
    work: {
      label: "Selected Work",
      title: "RECENT WORK",
      item: "Work",
      play: "Play",
      channel: "YouTube channel",
      projects: "projects",
      thumbs: {
        label: "Thumbnails & Artwork",
        title: "MADE TO BE CLICKED",
        open: "View",
      },
    },
    about: {
      label: "About",
      title: "The man behind the cut",
      desc: "I deliver the quality you aspire for in your videos, in the shortest time possible.",
      skills: ["Video Editing", "Motion Graphics", "Color Grading"],
      tag: "damn, this guy is so me",
      portraitAlt: "Illustrated portrait of Obay",
      photoAlt: "Obay",
    },
    clients: { label: "Clients", title: "WORKED WITH GREAT NAMES" },
    contact: {
      title: "LET'S MAKE",
      title2: "SOMETHING GREAT",
      desc: "Got a project in mind? Tell me about it.",
      cta: "Start a project",
      screen: "Your video here",
      deskAlt: "Illustration of Obay's desk",
      bubble: { neutral: "Ready to start?", happy: "Hi!", coffee: "Let's go!" },
      wa: "Message me",
    },
    footer: { rights: "All rights reserved.", made: "Made with passion", top: "Back to top" },
    modal: { close: "Close", next: "Next", prev: "Previous" },
  },
  ar: {
    nav: {
      home: "البداية",
      about: "من أنا",
      work: "أعمالي",
      clients: "عملائي",
      contact: "تواصل معي",
      cta: "لنتحدث",
      menu: "القائمة",
      close: "إغلاق",
      switchTo: "Switch to English",
    },
    hero: {
      kicker: "محرر فيديو مستقل",
      title: ["أُبي", "أصنع", "الفرق"],
      subtitle: "محرر فيديو ومصمم موشن جرافيك",
      cta: "اكتشف أعمالي",
      handle: "@ob4yy",
      badge: "محرر فيديو ✺ مصمم موشن ✺ ",
      scroll: "مرّر للأسفل",
      poke: "اضغط عليّ",
      bubble: { neutral: "…", happy: "أهلاً!", coffee: "يلا نبدأ!" },
      alt: "رسمة أُبي",
    },
    marquee: ["تحرير الفيديو", "الموشن جرافيك", "معالجة الألوان", "تصميم الصوت", "اللمسات النهائية"],
    work: {
      label: "نماذج من أعمالي",
      title: "أحدث المشاريع",
      item: "عمل",
      play: "تشغيل",
      channel: "قناتي على يوتيوب",
      projects: "مشاريع",
      thumbs: {
        label: "صور مصغّرة وتصاميم",
        title: "تصاميم تشدّ العين",
        open: "عرض",
      },
    },
    about: {
      label: "من أنا",
      title: "أحوّل الفكرة إلى مشهد لا يُنسى",
      desc: "أصنع فيديوهات تحمل إحساس فكرتك، بإيقاع جذاب وتفاصيل تترك أثرًا واضحًا.",
      skills: ["تحرير الفيديو", "الموشن جرافيك", "معالجة الألوان"],
      tag: "يخي الوسيم هذا يمثلني",
      portraitAlt: "رسمة شخصية لأُبي",
      photoAlt: "أُبي",
    },
    clients: { label: "عملائي", title: "تشرفت بالعمل مع علامات مميزة" },
    contact: {
      title: "لنجعل فكرتك",
      title2: "تستحق المشاهدة",
      desc: "لديك فكرة تستحق أن تُروى؟ أخبرني عنها.",
      cta: "لنبدأ مشروعك",
      screen: "فيديوك هنا",
      deskAlt: "رسمة مكتب أُبي",
      bubble: { neutral: "جاهز نبدأ؟", happy: "أهلاً!", coffee: "يلا نبدأ!" },
      wa: "راسلني مباشرة",
    },
    footer: { rights: "جميع الحقوق محفوظة.", made: "صُنع بشغف", top: "للأعلى" },
    modal: { close: "إغلاق", next: "التالي", prev: "السابق" },
  },
} as const

export type Copy = (typeof copy)[Lang]

/* ---------------- data ---------------- */

export const VIDEOS = [
  "1Fj3xgRB6Ns",
  "7KpejS6hJts",
  "3WdJP2RCkTE",
  "sTXAaMNVxgs",
  "K46iSyGqF30",
  "0NP4aEzKxhU",
  "EiiYnmJUdrk",
  "jLtxEB4f_dE",
] as const

/* Obay's own illustrations & thumbnails (shown untouched) */
export const ARTWORK = [
  {
    src: "/hero-banner.jpg",
    w: 1920,
    h: 1080,
    alt: { en: "“Ahlan! Hi!” — Obay greeting banner", ar: "«أهلاً! Hi!» — تصميم ترحيب أُبي" },
  },
  {
    src: "/motion-graphics-thumbnail.png",
    w: 946,
    h: 532,
    alt: { en: "Illustrated thumbnail — Mashaheer Al-Fils", ar: "صورة مصغّرة مرسومة — مشاهير الفلس" },
  },
  {
    src: "/gaming-video-thumbnail.png",
    w: 1280,
    h: 720,
    alt: { en: "Gaming video thumbnail", ar: "صورة مصغّرة لفيديو عن أجهزة الألعاب" },
  },
  {
    src: "/islamic-story-thumbnail.png",
    w: 1280,
    h: 720,
    alt: { en: "Story thumbnail — Uwais Al-Qarni", ar: "صورة مصغّرة — قصة أويس القرني" },
  },
] as const

/* Client logos are white/grey artwork — each sits on the tile colour it reads best on. */
export const CLIENTS = [
  { id: "xsma33", src: "/client-logo-1.png", alt: "XSMA33", tile: "crimson", logo: "max-h-[54%] max-w-[74%]" },
  { id: "reybad", src: "/reybad-logo.png", alt: "Reybad Gaming", tile: "paper", logo: "max-h-[100%] max-w-[92%]" },
  { id: "mdwnh", src: "/client-logo-3.png", alt: "Studio MDWNH", tile: "ink", logo: "max-h-[50%] max-w-[76%]" },
  { id: "inspire", src: "/inspire-logo.png", alt: "Inspire", tile: "maroon", logo: "max-h-[36%] max-w-[78%]" },
] as const

export const SOCIALS = [
  { id: "yt", href: "https://www.youtube.com/@OB4Y", label: "YouTube", handle: "@OB4Y" },
  { id: "ig", href: "https://www.instagram.com/ob4yy/", label: "Instagram", handle: "@ob4yy" },
  { id: "wa", href: "https://wa.me/218912518867", label: "WhatsApp", handle: null },
] as const

export const CHARACTER: Record<Mood, string> = {
  neutral: "/obay-character-neutral.png",
  happy: "/obay-character-happy.png",
  coffee: "/obay-character-coffee.png",
}
