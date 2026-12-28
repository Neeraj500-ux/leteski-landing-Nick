import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { GraduationCap, Users, Repeat2, ArrowRight } from 'lucide-react'
import { Section, go } from './ui'

const points = [
  ['Learn', 'Explore new skills with people and instructors who share practical knowledge.', GraduationCap],
  ['Teach', 'Turn your experience into learning opportunities and help others grow.', Users],
  ['Exchange', 'Share what you know and learn something new in return.', Repeat2],
]

const intro =
  'Leteski helps learners and instructors connect in a flexible, interactive space. Whether you want to build a career skill, teach what you know or exchange expertise, Leteski makes it easier to start.'

const spring = { type: 'spring', stiffness: 70, damping: 16 }

export default function About() {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [step, setStep] = useState(0) // only goes up, so the orbit never spins backwards
  const [paused, setPaused] = useState(false)
  const active = step % points.length
  const playing = inView && !paused && !reduced
  const [activeTitle, , ActiveIcon] = points[active]

  // 3D tilt for the orbit
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), spring)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [16, -16]), spring)

  const tilt = (e) => {
    if (reduced) return
    const box = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - box.left) / box.width - 0.5)
    my.set((e.clientY - box.top) / box.height - 0.5)
  }
  const resetTilt = () => {
    mx.set(0)
    my.set(0)
  }

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setStep((s) => s + 1), 4000)
    return () => clearTimeout(timer)
  }, [step, playing])

  const select = (index) =>
    setStep((s) => s + ((index - (s % points.length) + points.length) % points.length))

  const turn = reduced ? { duration: 0 } : spring
  const loop = (duration, extra) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })

  return (
    <Section
      id="about"
      title="About Leteski"
      intro="A community-powered platform where people learn, teach and exchange skills."
    >
      <motion.div
        ref={ref}
        initial={reduced ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className="relative isolate grid items-center gap-8 overflow-hidden rounded-[2rem] border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-amber-50 p-5 shadow-[0_30px_70px_-40px_rgba(76,29,149,0.45)] sm:p-10 lg:grid-cols-2"
      >
        {/* Floating colour glows */}
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, 80, 0], y: [0, 50, 0] }}
          transition={loop(12)}
          className="pointer-events-none absolute -left-20 -top-20 -z-10 h-72 w-72 rounded-full bg-violet-300/40 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: [0, -90, 0], y: [0, -40, 0] }}
          transition={loop(15)}
          className="pointer-events-none absolute -bottom-24 -right-16 -z-10 h-80 w-80 rounded-full bg-amber-300/40 blur-3xl"
        />

        {/* Skill orbit */}
        <div aria-hidden="true" onPointerMove={tilt} onPointerLeave={resetTilt} className="[perspective:900px]">
          <motion.div style={{ rotateX, rotateY }} className="relative mx-auto aspect-square w-full max-w-[380px]">
            <motion.div
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[4%] rounded-full border border-dashed border-violet-300"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-violet-600 shadow-[0_0_14px_4px_rgba(124,58,237,0.5)]" />
              <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 rounded-full bg-amber-400 shadow-[0_0_14px_4px_rgba(251,191,36,0.6)]" />
            </motion.div>
            <div className="absolute inset-[14%] rounded-full border-2 border-violet-200" />

            {/* Ripples from the centre */}
            {!reduced && [0, 1].map((i) => (
              <motion.span
                key={i}
                animate={{ scale: [1, 1.9], opacity: [0.6, 0] }}
                transition={loop(2.8, { delay: i * 1.4, ease: 'easeOut' })}
                className="absolute inset-[31%] rounded-full border-2 border-violet-400"
              />
            ))}

            <motion.div
              key={active}
              initial={reduced ? false : { scale: 0.6, rotate: -25, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 180, damping: 14 }}
              className="absolute inset-[31%] flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-violet-900 text-white shadow-2xl shadow-violet-500/50 ring-8 ring-white/70"
            >
              <ActiveIcon size={34} />
              <span className="mt-2 text-base font-extrabold sm:text-lg">{activeTitle}</span>
            </motion.div>

            <motion.div animate={{ rotate: step * -120 }} transition={turn} className="absolute inset-[14%]">
              {points.map(([title, , Icon], index) => {
                const angle = (index * 2 * Math.PI) / points.length
                return (
                  <div
                    key={title}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${50 + 50 * Math.sin(angle)}%`, top: `${50 - 50 * Math.cos(angle)}%` }}
                  >
                    <motion.div
                      animate={{ rotate: step * 120, scale: active === index ? 1.25 : 1 }}
                      transition={turn}
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg sm:h-14 sm:w-14 ${
                        active === index ? 'bg-amber-400 text-slate-950 shadow-amber-400/60' : 'bg-white text-violet-700'
                      }`}
                    >
                      <Icon size={22} />
                    </motion.div>
                  </div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>

        {/* Content */}
        <div>
          <motion.p
            initial={reduced ? false : 'hide'}
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.025 }}
            className="text-sm leading-relaxed text-slate-600 sm:text-lg"
          >
            {intro.split(' ').map((word, i) => (
              <motion.span
                key={i}
                variants={{ hide: { opacity: 0.1 }, show: { opacity: 1 } }}
              >
                {word}{' '}
              </motion.span>
            ))}
          </motion.p>

          <div
            className="mt-6 space-y-3"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            {points.map(([title, text, Icon], index) => {
              const on = active === index
              return (
                <motion.button
                  key={title}
                  type="button"
                  aria-pressed={on}
                  onClick={() => select(index)}
                  onMouseEnter={() => select(index)}
                  initial={reduced ? false : { opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, delay: reduced ? 0 : index * 0.12 }}
                  className="relative isolate flex w-full items-start gap-4 rounded-2xl bg-white/60 p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-600"
                >
                  {/* Highlight that glides between cards */}
                  {on && (
                    <motion.span
                      aria-hidden="true"
                      layoutId="about-highlight"
                      transition={turn}
                      className="absolute inset-0 -z-10 overflow-hidden rounded-2xl border border-violet-300 bg-white shadow-[0_18px_40px_-18px_rgba(109,40,217,0.6)]"
                    >
                      <motion.span
                        key={`${step}-${playing}`}
                        initial={{ scaleX: playing ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: playing ? 4 : 0, ease: 'linear' }}
                        className="absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-to-r from-violet-600 to-amber-400"
                      />
                    </motion.span>
                  )}
                  <motion.span
                    animate={{ rotate: on && !reduced ? [0, -12, 12, 0] : 0 }}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      on ? 'bg-violet-700 text-white' : 'bg-violet-100 text-violet-700'
                    }`}
                  >
                    <Icon aria-hidden="true" size={21} />
                  </motion.span>
                  <span>
                    <span className="block text-lg font-extrabold text-slate-950">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">{text}</span>
                  </span>
                </motion.button>
              )
            })}
          </div>

          <motion.button
            type="button"
            onClick={() => go('Learning New Skills')}
            whileHover={reduced ? undefined : { y: -3, scale: 1.03 }}
            whileTap={reduced ? undefined : { scale: 0.97 }}
            className="group relative mt-7 flex min-h-[52px] items-center gap-4 overflow-hidden rounded-full bg-gradient-to-r from-violet-700 to-slate-950 py-2 pl-6 pr-2 text-sm font-bold text-white shadow-xl shadow-violet-700/30"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/20 transition-all duration-700 group-hover:left-[120%] motion-reduce:hidden"
            />
            Explore Leteski
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-950 transition-transform group-hover:-rotate-45">
              <ArrowRight aria-hidden="true" size={18} />
            </span>
          </motion.button>
        </div>
      </motion.div>
    </Section>
  )
}