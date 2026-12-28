import { MessageCircle } from 'lucide-react'
import { BRAND, whatsappLink } from '../data/site'

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(`Hello ${BRAND.name}, I would like to inquire about a project.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Inquire on WhatsApp"
      title="Private Studio Consultation on WhatsApp"
      className="fixed bottom-5 right-5 z-[65] flex h-14 w-14 items-center justify-center rounded-full bg-copper text-obsidian shadow-[0_10px_36px_rgba(212,175,120,0.45)] transition-transform hover:scale-105 hover:bg-[#E5C794] sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  )
}
