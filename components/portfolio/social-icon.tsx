import { Instagram, Youtube } from "lucide-react"
import { WhatsAppIcon } from "./ui"

export function SocialIcon({ id, className }: { id: "yt" | "ig" | "wa"; className?: string }) {
  if (id === "yt") return <Youtube className={className} aria-hidden="true" />
  if (id === "ig") return <Instagram className={className} aria-hidden="true" />
  return <WhatsAppIcon className={className} />
}
