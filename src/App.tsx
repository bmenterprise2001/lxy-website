import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import BookSiteVisit from './components/BookSiteVisit'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import ProjectsPage from './pages/ProjectsPage'
import StudioPage from './pages/StudioPage'
import EstimatorPage from './pages/EstimatorPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import { registerLenis, scrollToSection, scrollToTop } from './lib/scroll'

gsap.registerPlugin(ScrollTrigger)

const SITE = 'LXY STUDIO & CONSTRUCTION'

const SITE_URL = 'https://lxyconstruction.in'

export const ROUTE_META: Record<string, { title: string; description: string; path: string }> = {
  '/': {
    title: `Luxury Interior Design, Architecture & Turnkey Construction in Ahmedabad — ${SITE}`,
    description:
      'LXY Studio & Construction offers luxury interior design, architecture and turnkey construction from Satellite, Ahmedabad, serving Ahmedabad, Gandhinagar and Bhavnagar.',
    path: '/',
  },
  '/services': {
    title: `Architecture, Interior Design & Civil Services in Ahmedabad — ${SITE}`,
    description:
      'Eight services under one roof in Ahmedabad: Architectural Design, Interior Design, 3D Visualization, Space Planning, Construction, Renovation, Project Management and Turnkey Solutions.',
    path: '/services/',
  },
  '/projects': {
    title: `Signature Residence Project — Interior Architecture in Ahmedabad — ${SITE}`,
    description:
      'Walk the Signature Residence ongoing project by LXY Studio: a 16-plate architectural grimoire, room gallery and blueprint-to-interior comparison in Ahmedabad.',
    path: '/projects/',
  },
  '/studio': {
    title: `The Studio — Architecture & Interiors in Satellite, Ahmedabad — ${SITE}`,
    description:
      'LXY Studio & Construction is an architecture, interior and civil atelier at 53/N, Nandanvan-5, Satellite, Ahmedabad, serving Gandhinagar and Bhavnagar.',
    path: '/studio/',
  },
  '/estimator': {
    title: `Interior & Turnkey Construction Cost Estimator — Ahmedabad — ${SITE}`,
    description:
      'Estimate an indicative investment range for architecture, interiors or turnkey construction in Ahmedabad, Gandhinagar and Bhavnagar with LXY Studio & Construction.',
    path: '/estimator/',
  },
  '/contact': {
    title: `Book a Studio Consultation in Ahmedabad — ${SITE}`,
    description:
      'Private consultation with LXY Studio & Construction at 53/N, Nandanvan-5, Satellite, Jodhpur Gam, Ahmedabad. Studio line +91 90677 00301.',
    path: '/contact/',
  },
}

function upsertMeta(selector: string, create: () => HTMLMetaElement, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = create()
    document.head.appendChild(tag)
  }
  tag.content = content
}

function upsertLink(rel: string, href: string) {
  let tag = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!tag) {
    tag = document.createElement('link')
    tag.rel = rel
    document.head.appendChild(tag)
  }
  tag.href = href
}

function normalise(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1)
  return pathname
}

function RouteEffects() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const meta = ROUTE_META[normalise(pathname)] ?? {
      title: `Page Not Found — ${SITE}`,
      description: 'The requested page could not be found.',
      path: pathname,
    }
    const canonical = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`
    document.title = meta.title
    upsertMeta('meta[name="description"]', () => {
      const tag = document.createElement('meta')
      tag.name = 'description'
      return tag
    }, meta.description)
    upsertLink('canonical', canonical)
    upsertMeta('meta[property="og:title"]', () => {
      const tag = document.createElement('meta')
      tag.setAttribute('property', 'og:title')
      return tag
    }, meta.title)
    upsertMeta('meta[property="og:description"]', () => {
      const tag = document.createElement('meta')
      tag.setAttribute('property', 'og:description')
      return tag
    }, meta.description)
    upsertMeta('meta[property="og:url"]', () => {
      const tag = document.createElement('meta')
      tag.setAttribute('property', 'og:url')
      return tag
    }, canonical)
    upsertMeta('meta[property="og:type"]', () => {
      const tag = document.createElement('meta')
      tag.setAttribute('property', 'og:type')
      return tag
    }, 'website')
    upsertMeta('meta[property="og:image"]', () => {
      const tag = document.createElement('meta')
      tag.setAttribute('property', 'og:image')
      return tag
    }, `${SITE_URL}/images/lxy-logo.png`)
    upsertMeta('meta[name="twitter:card"]', () => {
      const tag = document.createElement('meta')
      tag.name = 'twitter:card'
      return tag
    }, 'summary_large_image')
    upsertMeta('meta[name="twitter:title"]', () => {
      const tag = document.createElement('meta')
      tag.name = 'twitter:title'
      return tag
    }, meta.title)
    upsertMeta('meta[name="twitter:description"]', () => {
      const tag = document.createElement('meta')
      tag.name = 'twitter:description'
      return tag
    }, meta.description)
  }, [pathname])

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const timer = window.setTimeout(() => scrollToSection(id), 350)
      return () => window.clearTimeout(timer)
    }
    scrollToTop(false)
  }, [pathname, hash])

  return null
}

export default function App() {
  const location = useLocation()
  const isHome = location.pathname === '/' || location.pathname === ''

  useEffect(() => {
    document.documentElement.classList.toggle('home-stage', isHome)
    document.body.classList.toggle('home-stage', isHome)
    return () => {
      document.documentElement.classList.remove('home-stage')
      document.body.classList.remove('home-stage')
    }
  }, [isHome])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || isHome) return

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    })
    registerLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      registerLenis(null)
    }
  }, [isHome])

  // Heading reveals are re-bound for each route
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('main h2').forEach((heading) => {
        gsap.from(heading, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: heading, start: 'top 90%', once: true },
        })
      })
    })
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const timer = window.setTimeout(refresh, 500)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [location.pathname])

  return (
    <>
      <RouteEffects />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/estimator" element={<EstimatorPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      {!isHome && <Footer />}
      {!isHome && <BookSiteVisit />}
      <FloatingWhatsApp raised={isHome} />
    </>
  )
}
