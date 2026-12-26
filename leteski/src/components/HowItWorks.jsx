import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Section, go } from './ui'

const steps = [
  ['Join Leteski', 'Create your profile and begin your learning journey.'],
  ['Discover Your Interests', 'Explore skills, courses and instructors that match your goals.'],
  ['Learn, Teach or Exchange', 'Choose how you want to participate and connect with others through learning sessions.'],
  ['Keep Growing', 'Develop your abilities, share your knowledge and discover new opportunities.'],
]

const STYLE = [
  { color: '#7c3aed', fill: 'from-violet-600 to-violet-900' },
  { color: '#0369a1', fill: 'from-sky-700 to-sky-950' },
  { color: '#e11d48', fill: 'from-rose-600 to-rose-900' },
  { color: '#c2410c', fill: 'from-orange-700 to-orange-950' },
]

const forever = (duration, extra) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })

export default function HowItWorks() {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.2 })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const live = inView && !reduced
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const update = () => setWide(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!wide || !live || paused) return
    const timer = setTimeout(() => setActive((i) => (i + 1) % steps.length), 2800)
    return () => clearTimeout(timer)
  }, [active, live, paused, wide])

  return (
    <Section id="how" title="Your Next Skill Is Just a Few Steps Away.">
      <div ref={ref} className="relative isolate mx-auto w-full max-w-7xl overflow-hidden rounded-3xl px-1 py-4 sm:rounded-[2.5rem] sm:border sm:border-slate-200/80 sm:bg-gradient-to-b sm:from-white sm:to-slate-50 sm:px-8 sm:py-12 sm:shadow-[0_40px_90px_-40px_rgba(49,46,129,0.35)]">
        {['left-0 top-0 bg-violet-200', 'right-0 bottom-20 bg-amber-200'].map((pos, i) => (
          <motion.span
            key={pos}
            aria-hidden="true"
            className={`pointer-events-none absolute -z-10 h-48 w-48 rounded-full opacity-50 blur-3xl sm:h-80 sm:w-80 ${pos}`}
            animate={live ? { x: [0, i ? -60 : 60, 0], scale: [1, 1.25, 1] } : undefined}
            transition={forever(8 + i * 2)}
          />
        ))}

        <ol onPointerLeave={() => setPaused(false)} className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-5">
          {steps.map(([title, text], i) => {
            const on = active === i
            const done = i < active
            const { color, fill } = STYLE[i]
            return (
              <motion.li
                key={title}
                initial={reduced ? false : { opacity: 0, x: wide ? 0 : i % 2 ? 60 : -60, y: 50 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: 'spring', stiffness: 80, damping: 15, delay: i * 0.12 }}
                className="relative flex min-w-0 flex-col items-center gap-4 lg:items-stretch"
              >
                {/* Number with connecting line: down on mobile, across on desktop */}
                <div className="flex w-full justify-center lg:relative">
                  {i < steps.length - 1 && (
                    <>
                      <span aria-hidden="true" className="absolute left-1/2 top-full -ml-0.5 h-12 w-1 overflow-hidden rounded-full bg-slate-200 lg:hidden">
                        <motion.span className="block h-full w-full origin-top" style={{ backgroundColor: color }} initial={false} animate={{ scaleY: done ? 1 : 0 }} transition={{ duration: 0.6 }} />
                      </span>
                      <span aria-hidden="true" className="absolute left-1/2 top-1/2 -mt-0.5 hidden h-1 w-[calc(100%+1.25rem)] overflow-hidden rounded-full bg-slate-200 lg:block">
                        <motion.span className="block h-full w-full origin-left" style={{ backgroundColor: color }} initial={false} animate={{ scaleX: done ? 1 : 0 }} transition={{ duration: 0.6 }} />
                      </span>
                    </>
                  )}

                  {on && live && i < steps.length - 1 && (
                    <>
                      <motion.span aria-hidden="true" className="absolute left-1/2 -ml-1.5 h-3 w-3 rounded-full lg:hidden" style={{ backgroundColor: color, boxShadow: `0 0 14px 4px ${color}88` }} initial={{ top: '100%', opacity: 0 }} animate={{ top: ['100%', 'calc(100% + 2.5rem)'], opacity: [0, 1, 0] }} transition={forever(1.4)} />
                      <motion.span aria-hidden="true" className="absolute top-1/2 -mt-1.5 hidden h-3 w-3 rounded-full lg:block" style={{ backgroundColor: color, boxShadow: `0 0 14px 4px ${color}88` }} initial={{ left: '50%', opacity: 0 }} animate={{ left: '150%', opacity: [0, 1, 0] }} transition={forever(1.4)} />
                    </>
                  )}

                  <span className="relative z-10 flex h-14 w-14 items-center justify-center lg:h-20 lg:w-20">
                    {on && live && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border-2"
                        style={{ borderColor: color }}
                        animate={{ scale: [1, 1.6], opacity: [0.7, 0] }}
                        transition={forever(1.6, { ease: 'easeOut' })}
                      />
                    )}
                    {on && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute -inset-2 rounded-full border-2 border-dashed"
                        style={{ borderColor: color }}
                        animate={live ? { rotate: 360 } : undefined}
                        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                      />
                    )}
                    <motion.span
                      className="relative flex h-full w-full items-center justify-center rounded-full border-2 font-display text-2xl font-extrabold shadow-lg transition-colors duration-500 lg:text-3xl"
                      style={{
                        borderColor: color,
                        backgroundColor: on || done ? color : '#ffffff',
                        color: on || done ? '#ffffff' : color,
                      }}
                      animate={{ scale: on ? 1.1 : 1 }}
                    >
                      {i + 1}
                    </motion.span>
                  </span>
                </div>

                <motion.button
                  type="button"
                  onClick={() => setActive(i)}
                  onViewportEnter={() => !wide && setActive(i)}
                  viewport={{ margin: '-45% 0px -45% 0px' }}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'mouse') return
                    setActive(i)
                    setPaused(true)
                  }}
                  onFocus={() => {
                    setActive(i)
                    setPaused(true)
                  }}
                  onBlur={() => setPaused(false)}
                  aria-current={on ? 'step' : undefined}
                  animate={{ y: on && !reduced && wide ? -8 : 0, scale: !wide && !on && !reduced ? 0.95 : 1 }}
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                  className={`relative isolate w-full flex-1 overflow-hidden rounded-3xl border bg-white p-6 pb-8 text-left lg:min-h-[17rem] lg:p-7 lg:pb-9 transition-[border-color,box-shadow] duration-500 lg:mt-4 ${
                    on ? 'border-transparent shadow-2xl shadow-slate-900/25' : 'border-slate-200 shadow-md'
                  }`}
                >
                  <motion.span aria-hidden="true" className={`absolute inset-0 -z-10 bg-gradient-to-br ${fill}`} initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.6 }} />
                  {on && live && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 -z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                      initial={{ x: '-160%' }}
                      animate={{ x: '320%' }}
                      transition={{ duration: 1.4, delay: 0.2 }}
                    />
                  )}
                  {on &&
                    !reduced &&
                    [10, 28, 50, 72, 90].map((left, n) => (
                      <motion.span
                        key={left}
                        aria-hidden="true"
                        className="absolute bottom-0 -z-10 h-2 w-2 rounded-full bg-white"
                        style={{ left: `${left}%` }}
                        initial={{ opacity: 0 }}
                        animate={{ y: [0, -180], opacity: [0, 0.8, 0] }}
                        transition={forever(2.4, { delay: n * 0.35, ease: 'easeOut' })}
                      />
                    ))}
                  <motion.span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-8 right-1 -z-10 font-display text-[9rem] font-extrabold leading-none ${on ? 'text-white/15' : 'text-slate-900/5'}`}
                    animate={live ? { y: [0, -10, 0] } : undefined}
                    transition={forever(4, { delay: i * 0.4 })}
                  >
                    {i + 1}
                  </motion.span>
                  {wide && on && live && !paused && (
                    <span aria-hidden="true" className="absolute inset-x-6 bottom-4 h-1 overflow-hidden rounded-full bg-white/25">
                      <motion.span className="block h-full w-full origin-left rounded-full bg-white" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 2.8, ease: 'linear' }} />
                    </span>
                  )}
                  <h3 className={`text-xl font-extrabold transition-colors duration-500 ${on ? 'text-white' : 'text-slate-950'}`}>{title}</h3>
                  <p className={`mt-2 leading-relaxed transition-colors duration-500 ${on ? 'text-white/90' : 'text-slate-600'}`}>{text}</p>
                </motion.button>
              </motion.li>
            )
          })}
        </ol>

        <div className="mt-12 flex justify-center">
          <motion.div
            className="relative w-full sm:w-auto"
            whileHover={reduced ? undefined : { scale: 1.05, y: -3 }}
            whileTap={reduced ? undefined : { scale: 0.96 }}
          >
            {/* Breathing colour glow behind the button */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-1 rounded-full bg-gradient-to-r from-violet-500 via-rose-500 to-amber-400 blur-xl"
              animate={live ? { opacity: [0.45, 0.9, 0.45], scale: [1, 1.08, 1] } : { opacity: 0.5 }}
              transition={forever(2.2)}
            />

            <button
              type="button"
              onClick={() => go()}
              className="group relative block w-full overflow-hidden rounded-full p-[3px] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-slate-950 sm:w-auto"
            >
              {/* Colours turning around the edge */}
              <motion.span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 aspect-square w-[110%] bg-[conic-gradient(#fbbf24,#fb7185,#8b5cf6,#38bdf8,#fbbf24)]"
                style={{ x: '-50%', y: '-50%' }}
                animate={live ? { rotate: 360 } : undefined}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              />

              <span className="relative flex min-h-[60px] items-center justify-between gap-6 overflow-hidden rounded-full bg-gradient-to-b from-slate-800 to-slate-950 py-2 pl-8 pr-2 text-base font-bold tracking-wide text-white sm:text-lg">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  initial={{ x: '-160%' }}
                  animate={live ? { x: '460%' } : undefined}
                  transition={forever(1.5, { repeatDelay: 1.6 })}
                />
                <span className="relative">Get Started Today</span>

                {/* Arrow flies out and comes back in */}
                <span aria-hidden="true" className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-slate-950 transition-colors duration-300 group-hover:bg-amber-300">
                  <motion.span
                    className="inline-flex"
                    animate={live ? { x: [0, 30, -30, 0], opacity: [1, 0, 0, 1] } : undefined}
                    transition={forever(1.6, { repeatDelay: 0.8, times: [0, 0.45, 0.55, 1] })}
                  >
                    <ArrowRight size={22} />
                  </motion.span>
                </span>
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}