import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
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

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: `${SITE} — Plan • Design • Build • Transform`,
    description:
      'LXY Studio & Construction — Architecture, Interiors, Bespoke Furniture & Turnkey Civil Construction in Satellite, Ahmedabad. The Signature Residence architectural grimoire.',
  },
  '/services': {
    title: `Services — ${SITE}`,
    description:
      'Eight services under one roof: Architectural Design, Interior Design, 3D Visualization, Space Planning & Layout, Construction & Civil Works, Renovations & Modernization, Project Management and Turnkey Solutions.',
  },
  '/projects': {
    title: `Projects — Signature Residence Ongoing Project — ${SITE}`,
    description:
      'Signature Residence — Ongoing Project, currently in execution by LXY Studio. Orbit the 3D architectural grimoire, then browse the 16-render room-by-room gallery and the blueprint to finished interior comparison.',
  },
  '/studio': {
    title: `The Studio — ${SITE}`,
    description:
      'Meet LXY Studio & Construction, founded by Jaydeep Gohil, Dikshit Kalani and Jalpan Sarvaiya. Architecture, interiors and civil construction from Satellite, Ahmedabad, serving Ahmedabad, Gandhinagar & Bhavnagar.',
  },
  '/estimator': {
    title: `Project Investment Estimator — ${SITE}`,
    description:
      'Estimate an indicative investment range for your architecture, interior or construction project with LXY Studio & Construction, and read answers to common questions.',
  },
  '/contact': {
    title: `Private Studio Consultation — ${SITE}`,
    description:
      'Private consultation with LXY Studio & Construction at 53/N, Nandanvan-5, Satellite, Jodhpur Gam, Ahmedabad. Studio line +91 90677 00301.',
  },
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
    }
    document.title = meta.title
    let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.name = 'description'
      document.head.appendChild(tag)
    }
    tag.content = meta.description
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
      <FloatingWhatsApp raised={isHome} />
    </>
  )
}
