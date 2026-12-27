import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react'
import { BRAND, whatsappLink } from '../data/site'
import { NAV } from './Header'

export default function Footer() {
  return (
    <footer className="border-t border-darkline bg-obsidian text-alabaster">
      <div className="mx-auto max-w-[1760px] px-5 py-16 sm:px-10 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand block */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-4" aria-label="LXY Studio & Construction — home">
              <span className="logo-pill h-[124px] w-[134px] shrink-0 sm:h-[140px] sm:w-[150px]">
                <img
                  src={BRAND.logo}
                  alt="LXY Studio & Construction"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="text-sm font-semibold tracking-[0.18em] text-alabaster sm:text-base">
                  {BRAND.name}
                </p>
                <p className="eyebrow mt-2 text-brass">{BRAND.tagline}</p>
              </div>
            </Link>
            <p className="mt-7 max-w-md font-serif text-2xl italic leading-snug text-alabaster/85">
              BRICKS, WIRES, PIPES &amp; PERFECTION. ALL UNDER ONE ROOF.
            </p>
            <p className="eyebrow mt-6 text-muted">{BRAND.serviceAreas}</p>
            <p className="mt-1 text-xs font-light text-muted">and across Gujarat</p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <p className="eyebrow text-copper">EXPLORE</p>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm font-light text-alabaster/75 transition-colors hover:text-copper"
                  >
                    {item.label.charAt(0) + item.label.slice(1).toLowerCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Registered office */}
          <div className="lg:col-span-3">
            <p className="eyebrow text-copper">REGISTERED OFFICE</p>
            <p className="mt-4 max-w-sm text-sm font-light leading-[1.9] text-alabaster/75">
              {BRAND.address}
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              className="eyebrow mt-6 inline-flex items-center gap-2 text-alabaster/70 transition-colors hover:text-copper"
            >
              <Mail className="h-3.5 w-3.5" />
              {BRAND.email}
            </a>
          </div>

          {/* Contact numbers */}
          <div className="lg:col-span-3">
            <p className="eyebrow text-copper">SPEAK DIRECTLY WITH OUR PARTNERS</p>
            <ul className="mt-4 space-y-3">
              {BRAND.phones.map((phone) => (
                <li key={phone.digits} className="flex items-center justify-between gap-2">
                  <a
                    href={`tel:+${phone.digits}`}
                    className="inline-flex items-center gap-2 font-mono text-xs text-alabaster/85 transition-colors hover:text-copper sm:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5 text-brass" />
                    {phone.display}
                  </a>
                  <a
                    href={whatsappLink(
                      `Hello ${BRAND.name}, I would like to inquire about a project.`,
                      phone.digits
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-alabaster/45 transition-colors hover:text-copper"
                    aria-label={`WhatsApp ${phone.display}`}
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-light leading-relaxed text-muted">
              Call or message any of our partners for a private consultation.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-darkline pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow text-muted">
            © {new Date().getFullYear()} {BRAND.name} · {BRAND.legal}
          </p>
          <Link
            to="/contact"
            className="eyebrow inline-flex items-center gap-2 text-brass transition-colors hover:text-copper"
          >
            PRIVATE STUDIO CONSULTATION <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
