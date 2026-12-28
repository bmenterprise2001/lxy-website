import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center bg-obsidian px-6 pt-28 text-center text-alabaster">
      <p className="eyebrow text-copper">PAGE NOT FOUND</p>
      <h1 className="mt-5 font-serif text-5xl sm:text-7xl">This page is not part of the studio.</h1>
      <Link to="/" className="mt-8 rounded-full bg-copper px-7 py-3.5 text-[10px] font-semibold tracking-[0.2em] text-obsidian">
        RETURN HOME
      </Link>
    </section>
  )
}
