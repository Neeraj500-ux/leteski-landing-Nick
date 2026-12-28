import { useReducedMotion } from '../useReducedMotion'
import { MotionConfig, motion } from 'framer-motion'
import { ArrowRight, BookOpen, GraduationCap, Lightbulb, Repeat2 } from 'lucide-react'
import { Section } from './ui'
import { links } from '../links'

const ease = [0.22, 1, 0.36, 1]
const loop = (duration, extra) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })
const rise = (delay) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, delay, ease } })

// Floating icons, sirf badi screen par
const icons = [
  [GraduationCap, 'left-8 top-12 text-violet-700', -8],
  [Lightbulb, 'right-10 top-16 text-amber-600', 8],
  [BookOpen, 'bottom-28 left-14 text-rose-700', 8],
  [Repeat2, 'bottom-24 right-14 text-violet-700', -8],
]

function Cta({ children, href, dark }) {
  return (
    <motion.a href={href} whileHover={{ y: -4 }} whileTap={{ scale: 0.96 }} className={`group relative flex min-h-[60px] w-full items-center justify-between gap-3 overflow-hidden rounded-full py-1.5 pl-6 pr-1.5 text-base font-bold focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-violet-700 sm:w-[270px] sm:pl-7 ${dark ? 'bg-slate-950 text-white shadow-[0_18px_35px_-14px_#0f172a]' : 'bg-white text-slate-950 shadow-[0_18px_35px_-18px_#4c1d95] ring-1 ring-violet-200'}`}>
      <span aria-hidden="true" className={`absolute inset-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0 motion-reduce:transition-none ${dark ? 'bg-violet-700' : 'bg-violet-100'}`} />
      <span className="relative text-left">{children}</span>
      <span aria-hidden="true" className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:-rotate-45 ${dark ? 'bg-white text-slate-950' : 'bg-slate-950 text-white'}`}>
        <ArrowRight size={21} />
      </span>
    </motion.a>
  )
}

export default function FinalCTA() {
  const reduced = useReducedMotion()

  return (
    <Section>
      <MotionConfig reducedMotion="user">
        <div className="relative isolate mx-auto w-full max-w-6xl overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-violet-100 via-white to-amber-100 px-4 py-12 text-center shadow-[0_50px_100px_-50px_#7c3aed88] ring-1 ring-violet-100 sm:rounded-[2.5rem] sm:px-10 sm:py-20">
          {/* Halka dotted pattern */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(#7c3aed33_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <motion.div aria-hidden="true" className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-violet-300/50 blur-3xl" animate={reduced ? undefined : { x: [0, 150, 0], y: [0, 80, 0] }} transition={loop(12)} />
          <motion.div aria-hidden="true" className="absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-rose-300/40 blur-3xl" animate={reduced ? undefined : { x: [0, -140, 0], y: [0, -80, 0] }} transition={loop(15)} />
          {!reduced && [0, 1, 2].map((n) => (
            <motion.span key={n} aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 -ml-40 -mt-40 h-80 w-80 rounded-full border-2 border-violet-200" animate={{ scale: [0.4, 2.6], opacity: [0.9, 0] }} transition={loop(6, { delay: n * 2, ease: 'easeOut' })} />
          ))}

          {icons.map(([Icon, position, tilt], i) => (
            <motion.span key={i} aria-hidden="true" className={`absolute hidden h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-xl ring-1 ring-violet-100 lg:flex ${position}`} animate={reduced ? undefined : { y: [0, -16, 0], rotate: [tilt, -tilt, tilt] }} transition={loop(5, { delay: i * 0.6 })}>
              <Icon size={26} />
            </motion.span>
          ))}

          <motion.h2 {...rise(0)} className="mx-auto max-w-3xl text-[clamp(1.75rem,7.5vw,3.75rem)] font-extrabold leading-[1.15] tracking-tight text-slate-900 [text-wrap:balance]">
            Don't Just Dream About Your Future.{' '}
            <motion.span className="mx-auto mt-2 block w-fit bg-[linear-gradient(90deg,#6d28d9,#be123c,#b45309,#6d28d9)] bg-[length:200%_100%] bg-clip-text px-1 pb-2 text-transparent" animate={reduced ? undefined : { backgroundPosition: ['0% 0%', '200% 0%'] }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}>
              Build It.
            </motion.span>
          </motion.h2>

          <motion.p {...rise(0.15)} className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-700 [text-wrap:balance] sm:text-lg">
            Every skill you learn opens a new possibility. Every skill you share creates an opportunity for someone else. Join Leteski and become part of a community where knowledge connects people and learning never stops.
          </motion.p>

          <motion.div {...rise(0.3)} className="mx-auto mt-8 flex max-w-sm flex-col items-center justify-center gap-4 sm:max-w-none sm:flex-row sm:flex-wrap">
            <Cta dark href={links.signup}>Join Leteski Today</Cta>
            <Cta href={links.teach}>Become a Teacher</Cta>
          </motion.div>

          <motion.p {...rise(0.45)} className="mx-auto mt-10 max-w-3xl rounded-2xl border border-dashed border-violet-300 bg-white/70 px-4 py-4 font-display text-base font-bold text-slate-900 [text-wrap:balance] sm:rounded-full sm:px-8 sm:text-xl">
            Don't Pay to Learn. Share What You Know, Learn What You Don't.
          </motion.p>
        </div>
      </MotionConfig>
    </Section>
  )
}
