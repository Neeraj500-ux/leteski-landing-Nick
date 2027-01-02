import { ArrowUpRight } from 'lucide-react'
import { EnquiryButton, mainCtaLabel } from './ui'

export default function Navbar() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 py-3 sm:px-6 sm:py-4">
      {/* Scroll par navbar chhota aur compact ho jata hai */}
      <div
        className="nx-shell pointer-events-auto relative mx-auto overflow-hidden rounded-full p-[1.5px] shadow-[0_20px_50px_-20px_rgba(46,16,101,0.55)]"
      >
        {/* Border par ghoomti hui light */}
        <div aria-hidden="true" className="absolute inset-0 bg-violet-200" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2">
          <div className="nx-spin h-full w-full bg-[conic-gradient(from_0deg,transparent_0_60%,#7c3aed_75%,#f59e0b_85%,transparent_95%)]" />
        </div>

        <nav
          aria-label="Main navigation"
          className="group/nav h-[68px] sm:h-[76px] relative flex items-center justify-between gap-3 rounded-full bg-white/95 pl-3 pr-2 backdrop-blur-2xl transition-all duration-500 sm:pl-5 sm:pr-3"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(240px_circle_at_var(--x,50%)_var(--y,50%),rgba(124,58,237,0.12),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover/nav:opacity-100"
          />

          <a
            href="#top"
            aria-label="Leteski Home"
            className="group relative flex min-w-0 items-center gap-1 min-[380px]:gap-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-700 sm:gap-3"
          >
            <span className="grid h-9 w-9 min-[380px]:h-10 min-[380px]:w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-50 to-amber-50 p-1 ring-1 ring-violet-100 transition-transform duration-500 motion-safe:group-hover:rotate-[-8deg] motion-safe:group-hover:scale-110 sm:h-12 sm:w-12">
              <img src="/logo-64.webp" srcSet="/logo-64.webp 64w, /logo-128.webp 128w" sizes="(min-width: 640px) 40px, 32px" width="40" height="40" alt="" className="h-full w-full object-contain" />
            </span>
            <span aria-hidden="true" className="font-display text-lg min-[380px]:text-[22px] font-extrabold tracking-[-0.04em] text-[#21113f] transition-colors group-hover:text-violet-700 sm:text-[28px]">
              Leteski
            </span>
          </a>

          <div className="nx-action relative shrink-0">
            <EnquiryButton
              className="group relative flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-[#21113f] min-h-11 px-3 py-1.5 min-[380px]:pl-5 min-[380px]:pr-1.5 text-[12px] font-bold text-white shadow-[0_10px_28px_-6px_rgba(76,29,149,0.7)] transition-transform motion-safe:hover:-translate-y-0.5 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700 sm:gap-3 sm:pl-7 sm:text-sm"
            >
              {/* Hover par violet rang neeche se bharta hai */}
              <span aria-hidden="true" className="absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-violet-700 to-fuchsia-600 transition-transform duration-500 group-hover:translate-y-0" />
              <span aria-hidden="true" className="nx-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              {/* Text roll */}
              <span className="relative block h-5 overflow-hidden leading-5">
                <span className="block transition-transform duration-300 motion-safe:group-hover:-translate-y-5">
                  <span className="block">{mainCtaLabel}</span>
                  <span aria-hidden="true" className="block">{mainCtaLabel}</span>
                </span>
              </span>
              <span className="relative hidden h-8 w-8 shrink-0 min-[380px]:grid place-items-center rounded-full bg-gradient-to-br from-amber-200 to-amber-400 text-[#21113f] transition-transform duration-300 motion-safe:group-hover:rotate-45 sm:h-10 sm:w-10">
                <ArrowUpRight size={18} strokeWidth={2.4} />
              </span>
            </EnquiryButton>
          </div>

          <div
            aria-hidden="true"
            className="nx-progress absolute inset-x-10 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-violet-700 via-fuchsia-500 to-amber-400"
          />
        </nav>
      </div>
    </header>
  )
}
