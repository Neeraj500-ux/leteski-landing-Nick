import { useReducedMotion } from '../useReducedMotion'
import { useRef } from 'react'
import {
  motion, useInView, useMotionTemplate, useMotionValue,
  useScroll, useSpring, useTransform,
} from 'framer-motion'
import { ArrowRight, Compass, Repeat2, Rocket, UserPlus } from 'lucide-react'
import { EnquiryButton, mainCtaLabel, Section } from './ui'

const steps = [
  ['Join Leteski', 'Create your profile and begin your learning journey.', UserPlus, '#7c3aed'],
  ['Discover Your Interests', 'Explore skills, courses and teachers that match your goals.', Compass, '#0284c7'],
  ['Learn, Teach or Exchange', 'Choose how you want to participate and connect with others through learning sessions.', Repeat2, '#e11d48'],
  ['Keep Growing', 'Develop your abilities, share your knowledge and discover new opportunities.', Rocket, '#d97706'],
]

const loop = (duration, extra) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })

function Step({ title, text, Icon, color, i, reduced, live }) {
  const ref = useRef(null)
  const reached = useInView(ref, { margin: '1000% 0px -35% 0px' })
  const left = i % 2 === 0

  // Pointer position drives the 3D tilt and spotlight
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 150, damping: 18 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-5, 5]), { stiffness: 150, damping: 18 })
  const sx = useTransform(px, (v) => `${v * 100}%`)
  const sy = useTransform(py, (v) => `${v * 100}%`)
  const spotlight = useMotionTemplate`radial-gradient(300px circle at ${sx} ${sy}, ${color}1f, transparent 70%)`

  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const leave = () => { px.set(0.5); py.set(0.5) }

  return (
    <li ref={ref} className="relative pl-14 sm:pl-20 md:grid md:grid-cols-2 md:gap-24 md:pl-0">
      {/* Icon node on the line */}
      <span className="absolute left-0 top-6 z-10 flex h-11 w-11 items-center justify-center sm:h-14 sm:w-14 md:left-1/2 md:-ml-7">
        {reached && live && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: color }}
            animate={{ scale: [1, 1.6], opacity: [0.5, 0] }}
            transition={loop(2.2, { ease: 'easeOut' })}
          />
        )}
        <motion.span
          aria-hidden="true"
          className="relative flex h-full w-full items-center justify-center rounded-full border-4 border-white transition-colors duration-500"
          style={{
            backgroundColor: reached ? color : '#f1f5f9',
            color: reached ? '#ffffff' : '#94a3b8',
            boxShadow: reached ? `0 10px 24px -6px ${color}99` : '0 2px 8px #0f172a14',
          }}
          animate={reduced ? undefined : { scale: reached ? 1 : 0.85 }}
          transition={{ type: 'spring', stiffness: 220, damping: 12 }}
        >
          <Icon size={20} />
        </motion.span>
      </span>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 40, x: left ? -30 : 30 }}
        whileInView={{ opacity: 1, y: 0, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`min-w-0 [perspective:1000px] ${left ? 'md:col-start-1' : 'md:col-start-2'}`}
      >
        <motion.div
          onPointerMove={move}
          onPointerLeave={leave}
          style={{
            ...(reduced ? {} : { rotateX, rotateY }),
            boxShadow: `0 24px 48px -24px ${color}55, 0 2px 6px #0f172a0a`,
          }}
          whileHover={reduced ? undefined : { y: -4 }}
          className="relative overflow-hidden rounded-3xl p-[2px]"
        >
          {/* Soft light travelling around the border */}
          <span aria-hidden="true" className="absolute inset-0" style={{ background: `${color}26` }} />
          {reached && (
            <motion.span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 aspect-square w-[200%]"
              style={{ x: '-50%', y: '-50%', background: `conic-gradient(transparent 65%, ${color}, transparent 90%)` }}
              animate={live ? { rotate: 360 } : undefined}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            />
          )}
          <div className="relative overflow-hidden rounded-[22px] bg-white p-5 sm:p-7">
            <motion.span aria-hidden="true" className="absolute inset-0" style={{ background: spotlight }} />
            <span
              aria-hidden="true"
              className="absolute -bottom-7 right-3 font-display text-8xl font-extrabold opacity-10"
              style={{ color }}
            >
              {i + 1}
            </span>
            <h3 className="relative break-words text-lg font-extrabold leading-snug text-slate-900 sm:text-2xl">
              <span className="sr-only">Step {i + 1}: </span>{title}
            </h3>
            <span aria-hidden="true" className="relative mt-3 block h-1 w-10 rounded-full" style={{ background: color }} />
            <p className="relative mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{text}</p>
          </div>
        </motion.div>
      </motion.div>
    </li>
  )
}

export default function HowItWorks() {
  const reduced = useReducedMotion()
  const panel = useRef(null)
  const track = useRef(null)
  const inView = useInView(panel, { amount: 0.05 })
  const live = inView && !reduced
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 65%', 'end 65%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const tip = useTransform(progress, (v) => `${v * 100}%`)

  // Magnetic button
  const bx = useSpring(0, { stiffness: 200, damping: 15 })
  const by = useSpring(0, { stiffness: 200, damping: 15 })
  const pull = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    bx.set((e.clientX - r.left - r.width / 2) * 0.25)
    by.set((e.clientY - r.top - r.height / 2) * 0.4)
  }
  const release = () => { bx.set(0); by.set(0) }

  return (
    <Section id="how" title="Your Next Skill Is Just a Few Steps Away.">
      <div ref={panel} className="relative isolate mx-auto w-full min-w-0 max-w-6xl overflow-hidden rounded-[2rem] border border-violet-100 bg-gradient-to-b from-violet-50 via-white to-amber-50 px-4 py-10 sm:px-10 sm:py-16">
        {/* Dot grid, faded toward the edges */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 [background-image:radial-gradient(#8b5cf633_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        />
        {/* Drifting pastel glows */}
        <motion.div
          aria-hidden="true"
          className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl"
          animate={live ? { x: [0, 120, 0], y: [0, 80, 0] } : undefined}
          transition={loop(14)}
        />
        <motion.div
          aria-hidden="true"
          className="absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-rose-300/30 blur-3xl"
          animate={live ? { x: [0, -110, 0], y: [0, -90, 0] } : undefined}
          transition={loop(17)}
        />

        <div ref={track} className="relative mx-auto max-w-5xl">
          <div aria-hidden="true" className="absolute bottom-0 left-[20px] top-0 w-1 rounded-full bg-slate-200 sm:left-[26px] md:left-1/2 md:-ml-0.5">
            <motion.div
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-violet-500 via-rose-500 to-amber-500"
              style={{ scaleY: reduced ? 1 : progress }}
            />
            {!reduced && (
              <motion.span className="absolute left-1/2 -ml-2 -mt-2 h-4 w-4 rounded-full border-[3px] border-rose-500 bg-white shadow-[0_0_16px_4px_rgba(244,63,94,0.3)]" style={{ top: tip }} />
            )}
          </div>

          <ol className="space-y-8 md:space-y-2">
            {steps.map(([title, text, Icon, color], i) => (
              <Step key={title} title={title} text={text} Icon={Icon} color={color} i={i} reduced={reduced} live={live} />
            ))}
          </ol>
        </div>

        <div className="mt-14 flex justify-center">
          <motion.div
            className="relative w-full sm:w-auto"
            style={{ x: bx, y: by }}
            onPointerMove={pull}
            onPointerLeave={release}
            whileTap={reduced ? undefined : { scale: 0.96 }}
          >
            <motion.span
              aria-hidden="true"
              className="absolute inset-2 rounded-full bg-black/50 blur-xl"
              animate={live ? { opacity: [0.25, 0.55, 0.25], scale: [1, 1.08, 1] } : undefined}
              transition={loop(2.4)}
            />
            <EnquiryButton
              className="group relative flex min-h-[60px] w-full items-center justify-between gap-2 sm:gap-6 overflow-hidden rounded-full border-2 border-black bg-black py-2 transition-colors duration-300 hover:text-black pl-4 sm:pl-8 pr-2 text-sm min-[360px]:text-base font-bold text-white focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-black sm:w-auto sm:text-lg"
            >
              {/* White fill rises on hover */}
              <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-white transition-transform duration-300 ease-out group-hover:translate-y-0 motion-reduce:transition-none" />
              <motion.span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: '-160%' }}
                animate={live ? { x: '460%' } : undefined}
                transition={loop(1.4, { repeatDelay: 1.8 })}
              />
              <span className="relative">{mainCtaLabel}</span>
              <span aria-hidden="true" className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition duration-300 group-hover:bg-black group-hover:text-white group-hover:-rotate-45">
                <ArrowRight size={22} />
              </span>
            </EnquiryButton>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
