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
      channel: "YouTube channel",
      projects: "projects",
      filters: { all: "All", gaming: "Gaming", squad: "Squad" },
      watch: "Watch on YouTube",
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
    clients: { label: "Clients", title: "WORKED WITH GREAT NAMES", visit: "Visit channel", edited: "Videos I edited", play: "Play", stats: { channels: "channels", subs: "combined subscribers" } },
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
      channel: "قناتي على يوتيوب",
      projects: "مشاريع",
      filters: { all: "الكل", gaming: "جيمنج", squad: "سكواد" },
      watch: "شاهد على يوتيوب",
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
    clients: { label: "عملائي", title: "تشرفت بالعمل مع علامات مميزة", visit: "زيارة القناة", edited: "فيديوهات من مونتاجي", play: "تشغيل", stats: { channels: "قنوات", subs: "مشترك مجتمعين" } },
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
  },
} as const

export type Copy = (typeof copy)[Lang]

/* ---------------- data ---------------- */

export type Category = "gaming" | "squad"

/* titles and channels as published on YouTube */
export const VIDEOS = [
  { id: "XJf-mN7Lf4I", category: "squad", channel: "inspire", title: "طاولة كذب المعضلين 💪" },
  { id: "5d3k-6SRWWk", category: "squad", channel: "inspire", title: "تحدي تجربة أكبر عدد من الوظائف! 👨‍🔧" },
  { id: "SalfhOYsJH8", category: "squad", channel: "inspire", title: "عيادة انسباير لمعالجة النفسية 🥼" },
  { id: "CdiAA_JsQMk", category: "squad", channel: "inspire", title: "تحدي الأكلات من حول العالم 🌎" },
  { id: "1Fj3xgRB6Ns", category: "squad", channel: "inspire", title: "تحدي تخمين السعرات ضد فالكونز! (نهاية غير متوقعة 😱)" },
  { id: "7KpejS6hJts", category: "squad", channel: "inspire", title: "مين أقوى شخص في انسباير؟ النهائي 🔥" },
  { id: "K46iSyGqF30", category: "gaming", channel: "xsma33", title: "افضل دو الجزء الثالث | الثنائي الاذكى 🤓⚔️" },
  { id: "0NP4aEzKxhU", category: "gaming", channel: "xsma33", title: "فورتنايت الكوابيس! 🔥" },
  { id: "3WdJP2RCkTE", category: "squad", channel: "inspire", title: "أفضل ثنائي في انسباير الجزء الثاني 🔥" },
  { id: "EiiYnmJUdrk", category: "gaming", channel: "xsma33", title: "الاستحواذ الجزء الثالث 🃏" },
  { id: "sTXAaMNVxgs", category: "squad", channel: "inspire", title: "أقوى تحدي سين جيم بين معضلين 🔥 (الجزء الثاني)" },
  { id: "jLtxEB4f_dE", category: "squad", channel: "inspire", title: "تحدي تخمين السعرات الحرارية الجزء الثالث 😋" },
] as const satisfies readonly { id: string; category: Category; channel: string; title: string }[]

/* Channels Obay edits for. Names, subscriber and video counts as shown on YouTube (Nov 2026). */
export const CLIENTS = [
  { id: "inspire", subCount: 151000, name: "Inspireteam", handle: "@inspireteamsa", href: "https://www.youtube.com/@inspireteamsa", avatar: "/channels/inspireteamsa.jpg", subs: { en: "151K subscribers", ar: "151 ألف مشترك" }, total: { en: "179 videos", ar: "179 فيديو" } },
  { id: "xsma33", subCount: 3090000, name: "xSMA333", handle: "@xSMA333", href: "https://www.youtube.com/@xSMA333", avatar: "/channels/xsma333.jpg", subs: { en: "3.09M subscribers", ar: "3.09 مليون مشترك" }, total: { en: "248 videos", ar: "248 فيديو" } },
  { id: "reybad", subCount: 1440000, name: "Reybad - ريباد", handle: "@reybad", href: "https://www.youtube.com/@reybad", avatar: "/channels/reybad.jpg", subs: { en: "1.44M subscribers", ar: "1.44 مليون مشترك" }, total: { en: "578 videos", ar: "578 فيديو" } },
  { id: "mdwnh", subCount: 37300, name: "مدونة ستوديو", handle: "@Mdwn.c", href: "https://www.youtube.com/@Mdwn.c", avatar: "/channels/mdwnc.jpg", subs: { en: "37.3K subscribers", ar: "37.3 ألف مشترك" }, total: { en: "101 videos", ar: "101 فيديو" } },
] as const

export const SOCIALS = [
  { id: "yt", href: "https://www.youtube.com/@OB4Y", label: "YouTube", handle: "@OB4Y" },
  { id: "ig", href: "https://www.instagram.com/ob4yy/", label: "Instagram", handle: "@ob4yy" },
  { id: "x", href: "https://x.com/OB4AY", label: "X", handle: "@OB4AY" },
  { id: "wa", href: "https://wa.me/218912518867", label: "WhatsApp", handle: null },
] as const

/* what Obay says to himself when nobody is poking him */
export const IDLE_LINES: Record<Lang, { text: string; mood: Mood }[]> = {
  en: [
    { text: "Hi!", mood: "happy" },
    { text: "Coffee first ☕", mood: "coffee" },
    { text: "Rendering…", mood: "neutral" },
    { text: "Let's edit!", mood: "happy" },
    { text: "One more cut", mood: "coffee" },
  ],
  ar: [
    { text: "أهلاً!", mood: "happy" },
    { text: "القهوة أول ☕", mood: "coffee" },
    { text: "لحظة… أرندر", mood: "neutral" },
    { text: "يلا نبدأ!", mood: "happy" },
    { text: "قصّة وحدة بعد", mood: "coffee" },
  ],
}

export const CHARACTER: Record<Mood, string> = {
  neutral: "/obay-character-neutral.png",
  happy: "/obay-character-happy.png",
  coffee: "/obay-character-coffee.png",
}
