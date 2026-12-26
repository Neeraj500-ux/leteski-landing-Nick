import { useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Section, go } from './ui'

const steps = [
  ['Join Leteski', 'Create your profile and begin your learning journey.'],
  ['Discover Your Interests', 'Explore skills, courses and instructors that match your goals.'],
  ['Learn, Teach or Exchange', 'Choose how you want to participate and connect with others through learning sessions.'],
  ['Keep Growing', 'Develop your abilities, share your knowledge and discover new opportunities.'],
]

const COLORS = ['#7c3aed', '#0369a1', '#e11d48', '#c2410c']

const forever = (duration, extra) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })

function Step({ title, text, i, reduced }) {
  const ref = useRef(null)
  // Stays "reached" after the step scrolls up past the screen
  const reached = useInView(ref, { margin: '1000% 0px -35% 0px' })
  const color = COLORS[i]
  const left = i % 2 === 0

  return (
    <li ref={ref} className="relative pl-12 sm:pl-20 md:grid md:grid-cols-2 md:gap-24 md:pl-0 lg:gap-28">
      {/* Number on the line */}
      <span className="absolute left-5 top-5 z-10 -ml-5 flex h-10 w-10 items-center justify-center sm:left-7 sm:top-6 sm:-ml-7 sm:h-14 sm:w-14 md:left-1/2">
        {reached && !reduced && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: color }}
            animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
            transition={forever(1.8, { ease: 'easeOut' })}
          />
        )}
        <motion.span
          className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-white font-display text-base sm:border-4 sm:text-xl font-extrabold shadow-lg transition-colors duration-500"
          style={{ backgroundColor: reached ? color : '#e2e8f0', color: reached ? '#ffffff' : '#475569' }}
          animate={reduced ? undefined : { scale: reached ? 1.1 : 0.9, rotate: reached ? 360 : 0 }}
          transition={{ duration: 0.6 }}
        >
          {i + 1}
        </motion.span>
      </span>

      {/* Card: left, right, left, right on larger screens */}
      <motion.div
        initial={reduced ? false : { opacity: 0, x: left ? -70 : 70 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: 'spring', stiffness: 80, damping: 16 }}
        className={`min-w-0 ${left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}`}
      >
        <motion.div
          whileHover={reduced ? undefined : { y: -8, scale: 1.02 }}
          className="relative overflow-hidden rounded-3xl border bg-white p-5 transition-[border-color,box-shadow] duration-500 lg:p-8"
          style={{
            borderColor: reached ? `${color}66` : '#e2e8f0',
            boxShadow: reached ? `0 30px 60px -30px ${color}99` : '0 15px 30px -25px rgba(15,23,42,0.3)',
          }}
        >
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5"
            style={{ backgroundColor: color, originX: left ? 1 : 0 }}
            initial={false}
            animate={{ scaleX: reached ? 1 : 0 }}
            transition={{ duration: 0.7 }}
          />
          <h3 className="break-words text-lg font-extrabold leading-snug text-slate-950 sm:text-xl lg:text-2xl">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:mt-3 sm:text-base lg:text-lg">{text}</p>
        </motion.div>
      </motion.div>
    </li>
  )
}

export default function HowItWorks() {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.1 })
  const live = inView && !reduced
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const tip = useTransform(progress, (v) => `${v * 100}%`)

  return (
    <Section id="how" title="Your Next Skill Is Just a Few Steps Away.">
      <div ref={ref} className="mx-auto w-full min-w-0 max-w-5xl overflow-x-clip px-2 pb-6">
        <div className="relative">
          {/* Line: on the left for phones, in the middle for larger screens */}
          <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 -ml-0.5 w-1 rounded-full bg-slate-200 sm:left-7 md:left-1/2">
            <motion.div
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-violet-600 via-rose-500 to-orange-500"
              style={{ scaleY: reduced ? 1 : progress }}
            />
            {!reduced && (
              <motion.span className="absolute left-1/2 -ml-2 -mt-2 h-4 w-4 rounded-full bg-white shadow-[0_0_20px_8px_rgba(244,63,94,0.6)]" style={{ top: tip }} />
            )}
          </div>

          <ol className="space-y-6 md:space-y-4">
            {steps.map(([title, text], i) => (
              <Step key={title} title={title} text={text} i={i} reduced={reduced} />
            ))}
          </ol>
        </div>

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

              <span className="relative flex min-h-[60px] items-center justify-between gap-3 overflow-hidden rounded-full bg-gradient-to-b from-slate-800 to-slate-950 py-2 pl-5 sm:gap-6 sm:pl-8 pr-2 text-base font-bold tracking-wide text-white sm:text-lg">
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