import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Bot, Globe, Code, Palette, HeartPulse, PenTool, Sprout, Briefcase, ArrowRight } from 'lucide-react'
import { Section, go } from './ui'

export const cats = [
  [Bot, 'Artificial Intelligence', 'Explore AI concepts, tools and emerging technologies.'],
  [Globe, 'Web Development', 'Build modern websites and develop practical coding skills.'],
  [Code, 'Programming & App Development', 'Explore programming languages, mobile applications and software development.'],
  [Palette, 'Arts & Crafts', 'Express your creativity through hands-on artistic learning.'],
  [HeartPulse, 'Fitness & Wellness', 'Discover healthier habits and develop your wellness knowledge.'],
  [PenTool, 'Creative Skills', 'Explore creative thinking, design and self-expression.'],
  [Sprout, 'Personal Development', 'Improve communication, confidence and everyday life skills.'],
  [Briefcase, 'Professional Skills', 'Develop practical capabilities that support your career and business goals.'],
]

const COLORS = [
  'from-violet-600 to-violet-900',
  'from-sky-700 to-sky-950',
  'from-indigo-600 to-indigo-950',
  'from-rose-600 to-rose-900',
  'from-emerald-700 to-emerald-950',
  'from-orange-700 to-orange-950',
  'from-teal-700 to-teal-950',
  'from-blue-600 to-blue-950',
]

const forever = (duration, extra) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })

export default function SkillCategories() {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.15 })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  // The colour spotlight moves to the next card on its own
  useEffect(() => {
    if (reduced || paused || !inView) return
    const timer = setTimeout(() => setActive((i) => (i + 1) % cats.length), 2400)
    return () => clearTimeout(timer)
  }, [active, paused, inView, reduced])

  return (
    <Section id="skills" title="Whatever Your Passion, There's Always More to Learn." intro="Discover learning opportunities across diverse skill categories.">
      <div className="relative isolate">
      {['left-0 top-0 bg-violet-300', 'right-0 top-1/4 bg-sky-300', 'left-1/3 top-1/2 bg-rose-300', 'right-1/4 bottom-0 bg-amber-300'].map((pos, i) => (
        <motion.span
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none absolute -z-10 h-40 w-40 rounded-full opacity-40 blur-3xl sm:h-72 sm:w-72 ${pos}`}
          animate={reduced || !inView ? undefined : { x: [0, i % 2 ? -60 : 60, 0], y: [0, i % 2 ? 50 : -50, 0], scale: [1, 1.25, 1] }}
          transition={forever(7 + i)}
        />
      ))}
      <div
        ref={ref}
        onPointerLeave={() => setPaused(false)}
        className="mx-auto grid w-full max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {cats.map(([, title, text], i) => (
          <motion.div
            key={title}
            initial={reduced ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 80, damping: 16, delay: (i % 4) * 0.1 }}
            className="min-w-0"
          >
            <motion.div
              className="h-full"
              animate={reduced || !inView ? undefined : { y: [0, -6, 0] }}
              transition={forever(4, { delay: (i % 4) * 0.5 })}
            >
            <motion.button
              type="button"
              onClick={() => go('Learning New Skills', title)}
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
              whileTap={reduced ? undefined : { scale: 0.97 }}
              animate={{ y: active === i && !reduced ? -10 : 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className={`relative isolate flex h-full min-h-[13rem] w-full flex-col justify-end overflow-hidden rounded-[2rem] border bg-gradient-to-b from-white to-slate-50 p-8 text-left transition-[border-color,box-shadow] duration-700 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-slate-950 lg:min-h-[18rem] ${
                active === i ? 'border-transparent shadow-2xl shadow-slate-900/30' : 'border-slate-200 shadow-[0_20px_45px_-30px_rgba(15,23,42,0.35)]'
              }`}
            >
              {/* Rich colour fades in on the selected card */}
              <motion.span
                aria-hidden="true"
                className={`absolute inset-0 -z-10 bg-gradient-to-br ${COLORS[i]}`}
                initial={false}
                animate={{ opacity: active === i ? 1 : 0 }}
                transition={{ duration: 0.7 }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute -right-12 -top-12 -z-10 h-44 w-44 rounded-full bg-white/25 blur-2xl"
                animate={reduced ? undefined : { x: [0, -60, 0], y: [0, 40, 0] }}
                transition={forever(6, { delay: i * 0.4 })}
              />

              {/* Moving waves at the bottom */}
              {[0, 1].map((n) => (
                <motion.span
                  key={n}
                  aria-hidden="true"
                  className={`absolute -bottom-[19rem] left-1/2 -z-10 -ml-44 h-[22rem] w-[22rem] rounded-[42%] transition-colors duration-700 ${active === i ? 'bg-white/10' : 'bg-slate-400/10'}`}
                  animate={reduced || !inView ? undefined : { rotate: n ? -360 : 360 }}
                  transition={{ duration: 9 + n * 4, repeat: Infinity, ease: 'linear' }}
                />
              ))}

              {/* Bubbles rise on the selected card */}
              {active === i &&
                !reduced &&
                [12, 30, 52, 70, 86].map((left, n) => (
                  <motion.span
                    key={left}
                    aria-hidden="true"
                    className="absolute bottom-0 -z-10 h-2 w-2 rounded-full bg-white"
                    style={{ left: `${left}%` }}
                    initial={{ opacity: 0 }}
                    animate={{ y: [0, -220], opacity: [0, 0.8, 0], scale: [0.6, 1.4] }}
                    transition={forever(2.2, { delay: n * 0.3, ease: 'easeOut' })}
                  />
                ))}

              {/* Small colour mark at the top */}
              <motion.span
                aria-hidden="true"
                className={`absolute left-8 top-0 h-1.5 rounded-b-full bg-gradient-to-r ${COLORS[i]}`}
                initial={false}
                animate={{ width: active === i ? 96 : 40 }}
              />

              {active === i && !reduced && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 -z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  initial={{ x: '-160%' }}
                  animate={{ x: '320%' }}
                  transition={{ duration: 1.4, delay: 0.3 }}
                />
              )}

              <span className={`relative block font-display text-2xl font-extrabold leading-tight tracking-tight transition-colors duration-500 ${active === i ? 'text-white' : 'text-slate-950'}`}>
                {title}
              </span>
              <motion.span
                aria-hidden="true"
                className={`relative my-4 block h-px ${active === i ? 'bg-white/70' : 'bg-slate-300'}`}
                initial={false}
                animate={{ width: active === i ? '100%' : '20%' }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              />
              <span className={`relative block leading-relaxed transition-colors duration-500 ${active === i ? 'text-white/90' : 'text-slate-600'}`}>
                {text}
              </span>
            </motion.button>
            </motion.div>
          </motion.div>
        ))}
      </div>
      </div>

      <div className="mt-10 flex justify-center">
        <motion.button
          type="button"
          onClick={() => go('Learning New Skills')}
          whileHover={reduced ? undefined : { scale: 1.05 }}
          whileTap={reduced ? undefined : { scale: 0.96 }}
          className="relative flex min-h-[60px] w-full items-center justify-between gap-6 overflow-hidden rounded-full bg-slate-950 py-2 pl-7 pr-2 font-bold text-white shadow-2xl shadow-slate-900/30 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-slate-950 sm:w-auto"
        >
          <motion.span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            initial={{ x: '-120%' }}
            animate={reduced ? undefined : { x: '420%' }}
            transition={forever(1.5, { repeatDelay: 2 })}
          />
          <span className="relative">Explore All Categories</span>
          <motion.span
            aria-hidden="true"
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-slate-950"
            animate={reduced ? undefined : { x: [0, -5, 0] }}
            transition={forever(1.3)}
          >
            <ArrowRight size={20} />
          </motion.span>
        </motion.button>
      </div>
    </Section>
  )
}