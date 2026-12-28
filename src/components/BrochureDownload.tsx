import { Download } from 'lucide-react'

export default function BrochureDownload({ className = '' }: { className?: string }) {
  return (
    <a
      href="/lxy-studio-brochure.pdf"
      download="LXY-Studio-Brochure.pdf"
      className={`inline-flex items-center gap-2 rounded-full border border-[#D4AF78]/45 bg-[#0B0A08]/55 px-4 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-[#f1dfc0] transition-colors hover:border-[#D4AF78] hover:bg-[#D4AF78] hover:text-[#0B0A08] ${className}`}
    >
      <Download className="h-3.5 w-3.5" />
      DOWNLOAD STUDIO BROCHURE
    </a>
  )
}
