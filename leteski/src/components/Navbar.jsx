import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Button, go } from './ui'

const css = `
/* Navbar hero ke upar float karta hai, isliye hero me upar jagah */
#top { padding-top: 7rem !important; scroll-margin-top: 0 }
@media (min-width: 640px) { #top { padding-top: 7.75rem !important } }
@keyframes nx-spin { to { transform: rotate(360deg) } }
@keyframes nx-shine { 0%,65% { transform: translateX(-160%) skewX(-20deg) } 100% { transform: translateX(520%) skewX(-20deg) } }
.nx-spin { animation: nx-spin 6s linear infinite }
.nx-shine { animation: nx-shine 3.8s ease-in-out infinite }
@media (prefers-reduced-motion: reduce) {
  .nx-spin { animation: none }
  .nx-shine { display: none }
}
`

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const still = useReducedMotion()

  // Page kitna scroll hua, uski progress line
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  // Button mouse ki taraf halka sa khichta hai
  const x = useSpring(0, { stiffness: 200, damping: 14 })
  const y = useSpring(0, { stiffness: 200, damping: 14 })
  const pull = (e) => {
    if (still || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.25)
    y.set((e.clientY - r.top - r.height / 2) * 0.35)
  }
  const release = () => {
    x.set(0)
    y.set(0)
  }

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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 py-3 sm:px-6 sm:py-4">
      <style>{css}</style>

      {/* Scroll par navbar chhota aur compact ho jata hai */}
      <motion.div
        initial={still ? false : { y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1, maxWidth: scrolled ? 880 : 1280 }}
        transition={{ type: 'spring', stiffness: 100, damping: 18 }}
        className="pointer-events-auto relative mx-auto overflow-hidden rounded-full p-[1.5px] shadow-[0_20px_50px_-20px_rgba(46,16,101,0.55)]"
      >
        {/* Border par ghoomti hui light */}
        <div aria-hidden="true" className="absolute inset-0 bg-violet-200" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2">
          <div className="nx-spin h-full w-full bg-[conic-gradient(from_0deg,transparent_0_60%,#7c3aed_75%,#f59e0b_85%,transparent_95%)]" />
        </div>

        <nav
          aria-label="Main navigation"
          onPointerMove={spotlight}
          className={`group/nav relative flex items-center justify-between gap-3 rounded-full bg-white/95 pl-3 pr-2 backdrop-blur-2xl transition-all duration-500 sm:pl-5 sm:pr-3 ${
            scrolled ? 'h-[60px]' : 'h-[68px] sm:h-[76px]'
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(240px_circle_at_var(--x,50%)_var(--y,50%),rgba(124,58,237,0.12),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover/nav:opacity-100"
          />

          <a
            href="#top"
            aria-label="Leteski Home"
            className="group relative flex min-w-0 items-center gap-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-700 sm:gap-3"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-50 to-amber-50 p-1 ring-1 ring-violet-100 transition-transform duration-500 motion-safe:group-hover:rotate-[-8deg] motion-safe:group-hover:scale-110 sm:h-12 sm:w-12">
              <img src="/logo.png" alt="" className="h-full w-full object-contain" />
            </span>
            <span aria-hidden="true" className="flex font-display text-[22px] font-extrabold tracking-[-0.04em] text-[#21113f] sm:text-[28px]">
              {'Leteski'.split('').map((letter, i) => (
                <motion.span
                  key={i}
                  initial={still ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="inline-block transition-colors duration-300 group-hover:text-violet-700"
                  style={{ transitionDelay: `${i * 35}ms` }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </a>

          <motion.div style={{ x, y }} onPointerMove={pull} onPointerLeave={release} className="relative shrink-0">
            <Button
              onClick={() => go()}
              className="group relative !flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap !rounded-full !bg-[#21113f] !py-1.5 !pl-5 !pr-1.5 !text-[12px] font-bold !text-white shadow-[0_10px_28px_-6px_rgba(76,29,149,0.7)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 sm:gap-3 sm:!pl-7 sm:!text-sm"
            >
              {/* Hover par violet rang neeche se bharta hai */}
              <span aria-hidden="true" className="absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-violet-700 to-fuchsia-600 transition-transform duration-500 group-hover:translate-y-0" />
              <span aria-hidden="true" className="nx-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              {/* Text roll */}
              <span className="relative block h-5 overflow-hidden leading-5">
                <span className="block transition-transform duration-300 motion-safe:group-hover:-translate-y-5">
                  <span className="block">Get Started</span>
                  <span aria-hidden="true" className="block">Get Started</span>
                </span>
              </span>
              <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-amber-200 to-amber-400 text-[#21113f] transition-transform duration-300 motion-safe:group-hover:rotate-45 sm:h-10 sm:w-10">
                <ArrowUpRight size={18} strokeWidth={2.4} />
              </span>
            </Button>
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="absolute inset-x-10 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-violet-700 via-fuchsia-500 to-amber-400"
          />
        </nav>
      </motion.div>
    </header>
  )
}