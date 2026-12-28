import { MessageCircle } from 'lucide-react'
import { BRAND, whatsappLink } from '../data/site'

export default function FloatingWhatsApp({ raised = false }: { raised?: boolean }) {
  return (
    <a
      href={whatsappLink(`Hello ${BRAND.name}, I would like to request a private consultation.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Request a private consultation"
      title="Private Consultation"
      data-whatsapp="true"
      className={`fixed right-4 z-[65] flex h-12 w-12 items-center justify-center rounded-full bg-copper text-obsidian shadow-[0_10px_36px_rgba(212,175,120,0.45)] transition-transform hover:scale-105 hover:bg-[#E5C794] sm:right-7 sm:h-14 sm:w-14 ${
        raised ? 'bottom-[3.6rem] sm:bottom-[4.1rem]' : 'bottom-5 sm:bottom-7'
      }`}
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  )
}
