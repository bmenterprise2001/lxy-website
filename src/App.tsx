import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Header from './components/Header'
import Hero from './components/Hero'
import Showroom from './components/Showroom'
import AboutStrip from './components/AboutStrip'
import Projects from './components/Projects'
import BlueprintSlider from './components/BlueprintSlider'
import MaterialPalette from './components/MaterialPalette'
import ServicesProcess from './components/ServicesProcess'
import Estimator from './components/Estimator'
import TrustFaqContact from './components/TrustFaqContact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import { registerLenis } from './lib/scroll'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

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
    const timer = window.setTimeout(refresh, 400)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('load', refresh)
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis.destroy()
      registerLenis(null)
    }
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Showroom />
        <AboutStrip />
        <Projects />
        <BlueprintSlider />
        <MaterialPalette />
        <ServicesProcess />
        <Estimator />
        <TrustFaqContact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
