import type { ReactNode } from 'react'

export default function PageBanner({
  eyebrow,
  title,
  accent,
  intro,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string
  title: string
  accent?: string
  intro: string
  image: string
  imageAlt: string
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b border-darkline bg-obsidian text-alabaster">
      <div className="absolute inset-0">
        <img src={image} alt={imageAlt} className="h-full w-full object-cover opacity-35" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/50" />
      </div>
      <div className="relative mx-auto max-w-[1760px] px-5 pb-16 pt-36 sm:px-10 sm:pb-24 sm:pt-44">
        <p className="eyebrow text-copper">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-serif text-[clamp(2.8rem,6.4vw,6.2rem)] leading-[0.96] text-alabaster">
          {title} {accent && <span className="italic text-brass">{accent}</span>}
        </h1>
        <p className="mt-6 max-w-2xl text-sm font-light leading-[1.9] text-alabaster/75 sm:text-base">{intro}</p>
        {children}
      </div>
    </section>
  )
}
