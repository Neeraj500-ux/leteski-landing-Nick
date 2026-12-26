import { MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Section, go } from './ui'

const ease = [0.22, 1, 0.36, 1]
const loop = (duration, extra) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })
const rise = (delay) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, delay, ease } })

function Cta({ children, onClick, dark }) {
  return (
    <motion.button type="button" onClick={onClick} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className={`group relative flex min-h-[60px] w-full items-center justify-between gap-3 overflow-hidden rounded-full border-2 border-black py-2 pl-6 pr-2 text-base font-bold transition-colors duration-300 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-black sm:w-auto sm:gap-6 sm:pl-8 sm:text-lg ${dark ? 'bg-black text-white shadow-xl shadow-black/30 hover:text-black' : 'bg-white text-black hover:text-white'}`}>
      <span aria-hidden="true" className={`absolute inset-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0 motion-reduce:transition-none ${dark ? 'bg-white' : 'bg-black'}`} />
      <span className="relative">{children}</span>
      <span aria-hidden="true" className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition duration-300 group-hover:-rotate-45 ${dark ? 'bg-white text-black group-hover:bg-black group-hover:text-white' : 'bg-black text-white group-hover:bg-white group-hover:text-black'}`}>
        <ArrowRight size={22} />
      </span>
    </motion.button>
  )
}

export default function FinalCTA() {
  const reduced = useReducedMotion()

  return (
    <Section>
      <MotionConfig reducedMotion="user">
        <div className="relative isolate mx-auto w-full max-w-6xl overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-violet-100 via-white to-amber-100 px-4 py-14 text-center shadow-[0_50px_100px_-50px_#7c3aed88] ring-1 ring-violet-100 sm:rounded-[2.5rem] sm:px-10 sm:py-24">
          <motion.div aria-hidden="true" className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-violet-300/50 blur-3xl" animate={reduced ? undefined : { x: [0, 150, 0], y: [0, 80, 0] }} transition={loop(12)} />
          <motion.div aria-hidden="true" className="absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-rose-300/40 blur-3xl" animate={reduced ? undefined : { x: [0, -140, 0], y: [0, -80, 0] }} transition={loop(15)} />
          {/* Rings spreading from the centre */}
          {!reduced && [0, 1, 2].map((n) => (
            <motion.span key={n} aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 -ml-40 -mt-40 h-80 w-80 rounded-full border-2 border-violet-200" animate={{ scale: [0.4, 2.6], opacity: [0.9, 0] }} transition={loop(6, { delay: n * 2, ease: 'easeOut' })} />
          ))}

          <motion.h2 {...rise(0)} className="mx-auto max-w-4xl text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Don't Just Dream About Your Future.{' '}
            <motion.span className="block bg-[linear-gradient(90deg,#6d28d9,#be123c,#b45309,#6d28d9)] bg-[length:200%_100%] bg-clip-text pb-2 text-transparent" animate={reduced ? undefined : { backgroundPosition: ['0% 0%', '200% 0%'] }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}>
              Build It.
            </motion.span>
          </motion.h2>

          <motion.p {...rise(0.15)} className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-lg">
            Every skill you learn opens a new possibility. Every skill you share creates an opportunity for someone else. Join Leteski and become part of a community where knowledge connects people and learning never stops.
          </motion.p>

          <motion.div {...rise(0.3)} className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <Cta dark onClick={() => go()}>Join Leteski Today</Cta>
            <Cta onClick={() => go('Becoming an Instructor')}>Become an Instructor</Cta>
          </motion.div>

          <p className="mt-10 flex flex-wrap justify-center gap-x-3 gap-y-1 font-display text-lg font-bold text-slate-900 sm:text-2xl">
            {['Learn.', 'Teach.', 'Exchange.', 'Grow.'].map((word, i) => (
              <motion.span key={word} className="inline-block" initial={{ opacity: 0, y: 24, scale: 0.6 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.2, type: 'spring', stiffness: 200, damping: 11 }}>
                {word}
              </motion.span>
            ))}
          </p>
        </div>
      </MotionConfig>
    </Section>
  )
}