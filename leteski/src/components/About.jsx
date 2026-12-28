import { useEffect, useRef, useState } from 'react'
import { GraduationCap, Users, Repeat2, ArrowRight } from 'lucide-react'
import { Section, go } from './ui'

const points = [
  ['Learn', 'Explore new skills with people and teachers who share practical knowledge.', GraduationCap],
  ['Teach', 'Turn your experience into learning opportunities and help others grow.', Users],
  ['Exchange', 'Share what you know and learn something new in return.', Repeat2],
]

const intro =
  'Leteski helps learners and teachers connect in a flexible, interactive space. Whether you want to build a career skill, teach what you know or exchange expertise, Leteski makes it easier to start.'

// Pure CSS animations: framer-motion se halki aur smooth
const css = `
@keyframes ab-spin { to { transform: rotate(360deg) } }
@keyframes ab-ripple { from { transform: scale(1); opacity: .6 } to { transform: scale(1.9); opacity: 0 } }
@keyframes ab-pop { from { transform: scale(.7) rotate(-20deg); opacity: 0 } }
@keyframes ab-bar { from { transform: scaleX(0) } }
.ab-spin { animation: ab-spin 18s linear infinite }
.ab-ripple { animation: ab-ripple 2.8s ease-out infinite }
.ab-pop { animation: ab-pop .45s cubic-bezier(.22,1.4,.36,1) both }
.ab-bar { animation: ab-bar 4s linear both }
.ab-idle .ab-spin, .ab-idle .ab-ripple { animation-play-state: paused }
@media (prefers-reduced-motion: reduce) {
  .ab-spin, .ab-ripple, .ab-pop, .ab-bar { animation: none }
  .ab-ripple { display: none }
  .ab-turn { transition: none !important }
}
`

export default function About() {
  const ref = useRef(null)
  const orbit = useRef(null)
  const [inView, setInView] = useState(false)
  const [step, setStep] = useState(0) // sirf badhta hai, orbit ulta nahi ghoomta
  const [paused, setPaused] = useState(false)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const active = step % points.length
  const playing = inView && !paused && !reduced
  const [activeTitle, , ActiveIcon] = points[active]

  // Section screen par ho tabhi animation chale
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setStep((s) => s + 1), 4000)
    return () => clearTimeout(timer)
  }, [step, playing])

  const select = (index) =>
    setStep((s) => s + ((index - (s % points.length) + points.length) % points.length))

  // 3D tilt sirf mouse par, bina re-render ke
  const tilt = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    orbit.current.style.transform = `rotateX(${-y * 24}deg) rotateY(${x * 24}deg)`
  }
  const resetTilt = () => {
    orbit.current.style.transform = ''
  }

  const hover = (e, value) => e.pointerType === 'mouse' && setPaused(value)

  return (
    <Section
      id="about"
      title="About Leteski"
      intro="A community-powered platform where people learn, teach and exchange skills."
    >
      <style>{css}</style>
      <div
        ref={ref}
        className={`${inView ? '' : 'ab-idle'} grid items-center gap-6 overflow-hidden rounded-3xl border border-violet-100 bg-[radial-gradient(circle_at_0%_0%,rgba(196,181,253,0.45),transparent_45%),radial-gradient(circle_at_100%_100%,rgba(252,211,77,0.35),transparent_45%)] bg-white p-4 shadow-[0_30px_70px_-40px_rgba(76,29,149,0.45)] sm:rounded-[2rem] sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10`}
      >
        {/* Skill orbit */}
        <div aria-hidden="true" onPointerMove={tilt} onPointerLeave={resetTilt} className="min-w-0 py-2 [perspective:900px]">
          <div ref={orbit} className="relative mx-auto aspect-square w-full max-w-[250px] transition-transform duration-300 sm:max-w-[340px] lg:max-w-[380px]">
            <div className="ab-spin absolute inset-[4%] rounded-full border border-dashed border-violet-300">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-violet-600 shadow-[0_0_14px_4px_rgba(124,58,237,0.5)]" />
              <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 rounded-full bg-amber-400 shadow-[0_0_14px_4px_rgba(251,191,36,0.6)]" />
            </div>
            <div className="absolute inset-[14%] rounded-full border-2 border-violet-200" />
            {[0, 1].map((i) => (
              <span key={i} style={{ animationDelay: `${i * 1.4}s` }} className="ab-ripple absolute inset-[31%] rounded-full border-2 border-violet-400" />
            ))}

            <div
              key={active}
              className="ab-pop absolute inset-[31%] flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-violet-900 text-white shadow-2xl shadow-violet-500/50 ring-4 ring-white/70 sm:ring-8"
            >
              <ActiveIcon className="h-6 w-6 sm:h-9 sm:w-9" />
              <span className="mt-1 text-xs font-extrabold sm:mt-2 sm:text-lg">{activeTitle}</span>
            </div>

            <div style={{ transform: `rotate(${step * -120}deg)` }} className="ab-turn absolute inset-[14%] transition-transform duration-700">
              {points.map(([title, , Icon], index) => {
                const angle = (index * 2 * Math.PI) / points.length
                return (
                  <div
                    key={title}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${50 + 50 * Math.sin(angle)}%`, top: `${50 - 50 * Math.cos(angle)}%` }}
                  >
                    <div
                      style={{ transform: `rotate(${step * 120}deg) scale(${active === index ? 1.2 : 1})` }}
                      className={`ab-turn flex h-10 w-10 items-center justify-center rounded-xl shadow-lg transition duration-700 sm:h-14 sm:w-14 sm:rounded-2xl ${
                        active === index ? 'bg-amber-400 text-slate-950 shadow-amber-400/60' : 'bg-white text-violet-700'
                      }`}
                    >
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="min-w-0">
          <p className="text-center text-[15px] leading-relaxed text-slate-700 sm:text-lg lg:text-left">{intro}</p>

          <div
            className="mt-5 space-y-3"
            onPointerEnter={(e) => hover(e, true)}
            onPointerLeave={(e) => hover(e, false)}
          >
            {points.map(([title, text, Icon], index) => {
              const on = active === index
              return (
                <button
                  key={title}
                  type="button"
                  aria-pressed={on}
                  onClick={() => select(index)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && select(index)}
                  className={`relative flex w-full items-start gap-3 overflow-hidden rounded-2xl border p-3 text-left transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-600 sm:gap-4 sm:p-4 ${
                    on ? 'border-violet-300 bg-white shadow-[0_18px_40px_-18px_rgba(109,40,217,0.6)]' : 'border-transparent bg-white/60'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors sm:h-11 sm:w-11 ${
                      on ? 'bg-violet-700 text-white' : 'bg-violet-100 text-violet-700'
                    }`}
                  >
                    <Icon aria-hidden="true" size={21} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base font-extrabold text-slate-950 sm:text-lg">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">{text}</span>
                  </span>
                  {on && (
                    <span
                      key={`${step}-${playing}`}
                      aria-hidden="true"
                      className={`${playing ? 'ab-bar' : ''} absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-to-r from-violet-600 to-amber-400`}
                    />
                  )}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => go('Learning New Skills')}
            className="group mt-6 flex min-h-[52px] w-full items-center justify-between gap-4 rounded-full bg-gradient-to-r from-violet-700 to-slate-950 py-2 pl-6 pr-2 text-sm font-bold text-white shadow-xl shadow-violet-700/30 transition hover:-translate-y-1 active:scale-95 sm:mx-auto sm:w-fit lg:mx-0"
          >
            Explore Leteski
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-950 transition-transform group-hover:-rotate-45">
              <ArrowRight aria-hidden="true" size={18} />
            </span>
          </button>
        </div>
      </div>
    </Section>
  )
}