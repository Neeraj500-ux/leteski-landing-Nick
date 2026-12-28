import { useReducedMotion } from '../useReducedMotion'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useInView } from 'framer-motion'
import { Section } from './ui'

const who = [
  ['Students', 'Develop practical skills beyond academic education.', '#6d28d9'],
  ['Working Professionals', 'Upgrade your knowledge and explore new career possibilities.', '#0369a1'],
  ['Teachers & Trainers', 'Share your expertise with interested learners.', '#be123c'],
  ['Freelancers', 'Expand your capabilities and explore teaching opportunities.', '#047857'],
  ['Creators', 'Share your passion and connect with creative individuals.', '#c2410c'],
  ['Lifelong Learners', 'Discover new interests, hobbies and personal development opportunities.', '#b45309'],
]

const DELAY = 4000
const ease = [0.22, 1, 0.36, 1]

export default function Audience() {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const playing = auto && inView && !reduced
  const [name, text, color] = who[active]

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setActive((i) => (i + 1) % who.length), DELAY)
    return () => clearTimeout(timer)
  }, [active, playing])

  const choose = (i) => {
    setActive((i + who.length) % who.length)
    setAuto(false)
  }

  return (
    <Section title="A Platform for Everyone Who Wants to Grow.">
      <MotionConfig reducedMotion="user">
        <div ref={ref} className="relative isolate mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-violet-50 via-white to-amber-50 p-3 shadow-[0_50px_100px_-50px_#7c3aed66] ring-1 ring-violet-100 sm:rounded-[2rem] sm:p-8">
          {/* Glow takes the colour of the chosen group */}
          <motion.div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full opacity-25 blur-3xl" animate={{ backgroundColor: color, scale: playing ? [1, 1.3, 1] : 1 }} transition={{ scale: { duration: 8, repeat: Infinity }, backgroundColor: { duration: 0.6 } }} />

          <div role="group" aria-label="Who is Leteski for?" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {who.map(([label, , tone], i) => {
              const on = i === active
              return (
                <motion.button
                  key={label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(i)}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, type: 'spring', stiffness: 160, damping: 14 }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative isolate min-h-[52px] min-w-0 rounded-2xl px-2 py-2 text-sm font-bold leading-tight transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-slate-900 sm:text-base ${on ? 'text-white' : 'bg-white text-slate-700 shadow-md shadow-violet-900/5'}`}
                >
                  {on && <motion.span layoutId="audience-pill" aria-hidden="true" className="absolute inset-0 -z-10 rounded-2xl shadow-lg" style={{ backgroundColor: tone }} transition={{ type: 'spring', stiffness: 260, damping: 26 }} />}
                  {label}
                </motion.button>
              )
            })}
          </div>

          <motion.div
            onPanEnd={(_, info) => Math.abs(info.offset.x) > 50 && choose(active + (info.offset.x < 0 ? 1 : -1))}
            style={{ touchAction: 'pan-y' }}
            className="relative mt-3 flex min-h-[260px] select-none items-center justify-center overflow-hidden rounded-2xl bg-white px-4 py-10 text-center shadow-xl shadow-violet-900/10 sm:mt-6 sm:min-h-[300px] sm:rounded-3xl sm:px-12"
          >
            <AnimatePresence mode="wait">
              <motion.div key={name} initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }} transition={{ duration: 0.3 }}>
                <p className="text-sm font-bold sm:text-base" style={{ color }}>{name}</p>
                <p className="sr-only">{text}</p>
                <p aria-hidden="true" className="mt-4 flex flex-wrap justify-center gap-x-[0.3em] font-display text-2xl font-extrabold leading-snug text-slate-900 sm:text-4xl">
                  {text.split(' ').map((word, i) => (
                    <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 20, rotate: 6 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: i * 0.06, ease }}>
                      {word}
                    </motion.span>
                  ))}
                </p>
              </motion.div>
            </AnimatePresence>
            {/* Time left before the next one */}
            <motion.span key={`${active}-${playing}`} aria-hidden="true" className="absolute bottom-0 left-0 h-1.5 w-full origin-left" style={{ background: color }} initial={{ scaleX: playing ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: playing ? DELAY / 1000 : 0, ease: 'linear' }} />
          </motion.div>

          {!reduced && (
            <div className="mt-3 flex justify-center">
              <button type="button" onClick={() => setAuto((a) => !a)} className="min-h-[44px] rounded-full px-4 text-sm font-bold text-slate-600 underline underline-offset-4">
                {auto ? 'Pause auto-play' : 'Resume auto-play'}
              </button>
            </div>
          )}

          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-slate-700 sm:text-lg">
            No matter where you are in your journey, there's always something new to discover.
          </motion.p>
        </div>
      </MotionConfig>
    </Section>
  )
}