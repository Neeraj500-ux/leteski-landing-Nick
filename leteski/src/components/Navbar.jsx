import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Button, go } from './ui'

const css = `
/* Navbar hero ke upar float karta hai, isliye hero me upar jagah */
#top { padding-top: 7rem !important; scroll-margin-top: 0 }
@media (min-width: 640px) { #top { padding-top: 7.75rem !important } }
@keyframes nx-flow { to { background-position: 200% center } }
@keyframes nx-shine { 0%,60% { transform: translateX(-160%) skewX(-20deg) } 100% { transform: translateX(520%) skewX(-20deg) } }
.nx-flow { background-size: 200% auto; animation: nx-flow 5s linear infinite }
.nx-shine { animation: nx-shine 3.5s ease-in-out infinite }
@media (prefers-reduced-motion: reduce) {
  .nx-flow { animation: none }
  .nx-shine { display: none }
}
`

const gradient = 'bg-[linear-gradient(90deg,#301264,#7c3aed,#db2777,#f97316,#301264)]'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const still = useReducedMotion()

  // Page kitna scroll hua, uski progress line
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Mouse ke peeche chalne wali light
  const spotlight = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 px-3 transition-all duration-500 sm:px-6 lg:px-10 ${
        scrolled ? 'py-2' : 'py-3 sm:py-4'
      }`}
    >
      <style>{css}</style>

      {/* Gradient border wrapper */}
      <motion.div
        initial={still ? false : { y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 110, damping: 16 }}
        className={`nx-flow pointer-events-auto mx-auto max-w-7xl rounded-full p-[1.5px] transition-shadow duration-500 ${gradient} ${
          scrolled
            ? 'shadow-[0_16px_45px_-10px_rgba(109,40,217,0.4)]'
            : 'shadow-[0_8px_30px_-12px_rgba(109,40,217,0.3)]'
        }`}
      >
        <nav
          aria-label="Main navigation"
          onPointerMove={spotlight}
          className={`group/nav relative flex items-center justify-between gap-3 overflow-hidden rounded-full bg-white/95 px-3 backdrop-blur-2xl transition-all duration-500 sm:px-5 ${
            scrolled ? 'h-[60px]' : 'h-[68px] sm:h-[78px]'
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(220px_circle_at_var(--x,50%)_var(--y,50%),rgba(124,58,237,0.13),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover/nav:opacity-100"
          />

          <a
            href="#top"
            aria-label="Leteski Home"
            className="group relative z-10 flex min-w-0 items-center gap-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-700 sm:gap-3"
          >
            <div className="relative grid h-10 w-10 shrink-0 place-items-center sm:h-12 sm:w-12">
              <span
                aria-hidden="true"
                className="absolute inset-1 rounded-full bg-violet-400/40 blur-md transition-transform duration-500 group-hover:scale-150"
              />
              <img
                src="/logo.png"
                alt=""
                className="relative h-full w-full object-contain transition-transform duration-500 motion-safe:group-hover:-rotate-12 motion-safe:group-hover:scale-110"
              />
            </div>
            <span className={`nx-flow bg-clip-text font-display text-[22px] font-extrabold leading-tight tracking-[-0.05em] text-transparent sm:text-[30px] ${gradient}`}>
              Leteski.
            </span>
          </a>

          <Button
            onClick={() => go()}
            className="group relative z-10 !flex shrink-0 items-center justify-center gap-2 overflow-hidden whitespace-nowrap !rounded-full !bg-gradient-to-r !from-[#21113f] !to-[#6d28d9] !py-1.5 !pl-4 !pr-1.5 !text-[12px] font-bold !text-white shadow-[0_8px_24px_rgba(109,40,217,0.4)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(109,40,217,0.55)] active:scale-95 motion-safe:hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 sm:gap-3 sm:!pl-6 sm:!text-sm"
          >
            <span
              aria-hidden="true"
              className="nx-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />
            <span className="relative">Get Started</span>
            <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-violet-800 transition-transform duration-300 motion-safe:group-hover:rotate-45 sm:h-10 sm:w-10">
              <ArrowUpRight size={18} strokeWidth={2.4} />
            </span>
          </Button>

          <motion.div
            aria-hidden="true"
            style={{ scaleX: progress }}
            className={`absolute inset-x-8 bottom-0 h-[3px] origin-left rounded-full ${gradient}`}
          />
        </nav>
      </motion.div>
    </header>
  )
}