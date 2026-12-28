import { lazy, Suspense } from 'react'

const ArchitecturalGrimoire = lazy(() => import('../components/ArchitecturalGrimoire'))

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <img
          src="/grimoire-poster.webp"
          alt="Signature Residence architectural grimoire"
          className="grimoire-poster is-visible"
          fetchPriority="high"
          decoding="async"
        />
      }
    >
      <ArchitecturalGrimoire mode="stage" />
    </Suspense>
  )
}
