import { useRef, useState } from 'react'
import { MotionConfig, motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Section } from './ui'

const rows = [
  ['One Connected Platform', 'Learn, teach and exchange knowledge within one digital ecosystem.', '#6d28d9'],
  ['Flexible Learning', 'Explore skills that fit your interests and lifestyle.', '#0369a1'],
  ['Interactive Experiences', 'Connect with instructors through online learning sessions.', '#be123c'],
  ['Diverse Opportunities', 'Discover a wide range of creative, technical and professional subjects.', '#047857'],
  ['Community-Driven Growth', 'Connect with people who share your passion for learning.', '#c2410c'],
  ['Knowledge Into Opportunity', 'Use your existing expertise to explore new possibilities.', '#b45309'],
]

const ease = [0.22, 1, 0.36, 1]

function Row({ title, text, color, live, i }) {
  const ref = useRef(null)
  // Lights up at the middle of the screen, so touch users see the effect too
  const centred = useInView(ref, { margin: '-45% 0px -45% 0px' })
  const [hover, setHover] = useState(false)
  const on = centred || hover

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, x: i % 2 ? 40 : -40, y: 40, scale: 0.94, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={() => setHover(false)}
      className="relative overflow-hidden rounded-2xl p-[2px] sm:rounded-3xl transition-shadow duration-500"
      style={{ boxShadow: on ? `0 30px 60px -28px ${color}aa` : '0 10px 30px -22px #1e1b4b55' }}
    >
      <span aria-hidden="true" className="absolute inset-0 bg-slate-200/70" />
      {/* Light running around the active row */}
      {on && (
        <motion.span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 aspect-square w-[200%]"
          style={{ x: '-50%', y: '-50%', background: `conic-gradient(transparent 60%, ${color}, ${color}66, transparent 88%)` }}
          animate={live ? { rotate: 360 } : undefined}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
      )}
      <div className="relative overflow-hidden rounded-[14px] bg-white sm:rounded-[22px]">
        {/* Shine sweeping across the active row */}
        {on && live && (
          <motion.span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12" style={{ background: `linear-gradient(90deg, transparent, ${color}26, transparent)` }} initial={{ x: '-150%' }} animate={{ x: '450%' }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }} />
        )}
        {/* Floating bubbles */}
        {on && live && [0, 1, 2].map((n) => (
          <motion.span key={n} aria-hidden="true" className="pointer-events-none absolute bottom-0 h-2 w-2 rounded-full" style={{ background: color, right: `${8 + n * 9}%` }} animate={{ y: [0, -90], opacity: [0, 0.7, 0], scale: [0.5, 1.4] }} transition={{ duration: 2.4, repeat: Infinity, delay: n * 0.7 }} />
        ))}
        <motion.span aria-hidden="true" className="absolute inset-0" style={{ background: `linear-gradient(100deg, ${color}1a, transparent 70%)` }} initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.5 }} />
        <div className="relative grid grid-cols-1 gap-2 px-4 py-5 sm:gap-3 sm:px-10 sm:py-10 md:grid-cols-2 md:items-center md:gap-10">
          <motion.h3 animate={{ x: on ? 4 : 0 }} transition={{ type: 'spring', stiffness: 180, damping: 14 }} className="min-w-0 font-display text-xl font-extrabold leading-tight sm:text-3xl lg:text-4xl" style={{ color: on ? color : '#0f172a' }}>
            <span className="sr-only">{title}</span>
            <span aria-hidden="true" className="flex flex-wrap gap-x-[0.3em]">
              {title.split(' ').map((word, n) => (
                <span key={n} className="inline-block overflow-hidden pb-1">
                  <motion.span className="inline-block" initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 + n * 0.1, ease }}>
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
            <motion.span aria-hidden="true" className="mt-3 block h-[3px] rounded-full" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} initial={false} animate={{ width: on ? '100%' : '12%' }} transition={{ duration: 0.6, ease }} />
          </motion.h3>
          <p className={`text-sm leading-relaxed transition-colors duration-500 sm:text-lg ${on ? 'text-slate-900' : 'text-slate-500'}`}>{text}</p>
        </div>
      </div>
    </motion.li>
  )
}

export default function WhyChoose() {
  const reduced = useReducedMotion()
  const panel = useRef(null)
  const list = useRef(null)
  const inView = useInView(panel)
  const live = inView && !reduced
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 60%', 'end 50%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  // Soft spotlight that follows the mouse across the whole panel
  const mx = useMotionValue(-600)
  const my = useMotionValue(-600)
  const spotlight = useMotionTemplate`radial-gradient(500px circle at ${mx}px ${my}px, #c4b5fd55, transparent 70%)`
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  return (
    <Section id="why" title="Built for Curious Minds and Ambitious People.">
      <MotionConfig reducedMotion="user">
        <div ref={panel} onPointerMove={move} className="relative isolate mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-white sm:rounded-[2rem] bg-gradient-to-br from-violet-50 via-white to-amber-50 p-2.5 shadow-[0_50px_100px_-50px_#7c3aed66] ring-1 ring-violet-100 sm:p-8">
          <motion.div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: spotlight }} />
          {[['-left-24 -top-24 bg-violet-300/40', 14], ['-bottom-24 -right-24 bg-rose-300/30', 18]].map(([cls, time]) => (
            <motion.div key={cls} aria-hidden="true" className={`absolute -z-10 h-80 w-80 rounded-full blur-3xl ${cls}`} animate={live ? { scale: [1, 1.35, 1], opacity: [0.6, 1, 0.6] } : undefined} transition={{ duration: time, repeat: Infinity, ease: 'easeInOut' }} />
          ))}
          <div aria-hidden="true" className="mb-5 h-1 overflow-hidden rounded-full bg-slate-200">
            <motion.div className="h-full origin-left bg-gradient-to-r from-violet-500 via-rose-500 to-amber-400" style={{ scaleX: progress }} />
          </div>
          <ul ref={list} className="space-y-2.5 sm:space-y-4">
            {rows.map(([title, text, color], i) => (
              <Row key={title} title={title} text={text} color={color} live={live} i={i} />
            ))}
          </ul>
        </div>
      </MotionConfig>
    </Section>
  )
}