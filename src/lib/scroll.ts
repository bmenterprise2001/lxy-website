import type Lenis from 'lenis'

let lenisInstance: Lenis | null = null

export function registerLenis(instance: Lenis | null) {
  lenisInstance = instance
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  // The pinned showroom must land at the top of the viewport, not 72px short.
  const offset = id === 'showroom' ? 0 : -72
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset, duration: 1.25 })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

export function scrollToTop(smooth = false) {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, smooth ? { duration: 1.1 } : { immediate: true })
  }
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
}

export function scrollToY(y: number) {
  if (lenisInstance) {
    lenisInstance.scrollTo(y, { duration: 1.2 })
  } else {
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}
