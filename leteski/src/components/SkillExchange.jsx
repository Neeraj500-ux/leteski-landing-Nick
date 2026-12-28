import { useReducedMotion } from '../useReducedMotion'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useInView } from 'framer-motion'
import { ArrowRight, Camera, Code2, MessageCircle, Palette, RefreshCw } from 'lucide-react'
import { Section, go } from './ui'

const swaps = [
  [['Graphic Design', Palette, '#7c3aed'], ['Photography', Camera, '#e11d48']],
  [['Coding', Code2, '#0369a1'], ['Communication', MessageCircle, '#047857']],
]

const loop = (duration) => ({ duration, repeat: Infinity, ease: 'easeInOut' })

function Skill({ data: [name, Icon, color], role, from }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: from, rotate: from / 10 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -from, scale: 0.8 }}
      transition={{ duration: 0.45 }}
      className="flex min-w-0 flex-col items-center gap-3 rounded-3xl bg-white px-2 py-5 sm:p-8"
      style={{ boxShadow: `0 24px 48px -24px ${color}` }}
    >
      <motion.span className="flex h-14 w-14 items-center justify-center rounded-2xl text-white sm:h-20 sm:w-20" style={{ background: color }} animate={{ y: [0, -7, 0] }} transition={loop(2.6)}>
        <Icon aria-hidden="true" size={30} />
      </motion.span>
      <span className="text-xs font-bold text-slate-500 sm:text-sm">{role}</span>
      <span className="max-w-full break-words text-sm font-extrabold text-slate-900 sm:text-xl">{name}</span>
    </motion.div>
  )
}

export default function SkillExchange() {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const live = inView && !reduced
  const [teach, learn] = swaps[active]

  useEffect(() => {
    if (!live || !auto) return
    const timer = setTimeout(() => setActive((i) => (i + 1) % swaps.length), 3500)
    return () => clearTimeout(timer)
  }, [active, auto, live])

  return (
    <Section id="exchange" className="text-center">
      <MotionConfig reducedMotion="user">
        <div className="relative isolate mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] border border-violet-100 bg-gradient-to-b from-violet-50 via-white to-amber-50 px-3 py-8 sm:px-8 sm:py-14">
          <div aria-hidden="true" className="absolute inset-0 -z-10 [background-image:radial-gradient(#8b5cf633_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
          <motion.div aria-hidden="true" className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl" animate={live ? { x: [0, 120, 0], y: [0, 80, 0] } : undefined} transition={loop(14)} />
          <motion.div aria-hidden="true" className="absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-rose-300/30 blur-3xl" animate={live ? { x: [0, -110, 0], y: [0, -90, 0] } : undefined} transition={loop(17)} />

          <p className="font-bold text-violet-700">Knowledge is better when shared</p>
          <h2 className="mx-auto mt-3 max-w-3xl text-2xl font-extrabold text-slate-900 sm:text-3xl md:text-5xl">Trade Skills. Share Knowledge. Grow Together.</h2>

          <div role="group" aria-label="Choose a skill swap" className="mt-7 flex flex-wrap justify-center gap-2">
            {swaps.map(([[a], [b]], i) => (
              <button key={a} type="button" aria-pressed={active === i} onClick={() => { setActive(i); setAuto(false) }} className={`relative isolate min-h-[44px] rounded-full px-4 text-xs font-bold transition-colors sm:px-6 sm:text-base ${active === i ? 'text-white' : 'bg-white text-slate-700 shadow hover:bg-violet-50'}`}>
                {active === i && <motion.span layoutId="swap-chip" aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-600 to-rose-600" transition={{ type: 'spring', stiffness: 260, damping: 28 }} />}
                {a} ⇄ {b}
              </button>
            ))}
          </div>

          <div ref={ref} className="mx-auto my-8 grid max-w-2xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-6">
            <AnimatePresence mode="wait">
              <Skill key={teach[0]} data={teach} role="You teach" from={-60} />
            </AnimatePresence>
            <div className="relative">
              {live && [['#7c3aed', [-55, 55], '-top-5'], ['#e11d48', [55, -55], '-bottom-5']].map(([color, x, pos]) => (
                <motion.span key={color} aria-hidden="true" className={`pointer-events-none absolute left-1/2 -ml-1.5 h-3 w-3 rounded-full ${pos}`} style={{ background: color, boxShadow: `0 0 14px 4px ${color}66` }} animate={{ x, opacity: [0, 1, 1, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }} />
              ))}
            <motion.button
              type="button"
              aria-label="Show another skill swap"
              onClick={() => { setAuto(false); setActive((i) => (i + 1) % swaps.length) }}
              animate={{ rotate: active * 180 }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 120, damping: 12 }}
              className="rounded-full bg-slate-950 p-3 text-white shadow-xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-violet-600 sm:p-5"
            >
              <RefreshCw aria-hidden="true" size={26} />
            </motion.button>
            </div>
            <AnimatePresence mode="wait">
              <Skill key={learn[0]} data={learn} role="You learn" from={60} />
            </AnimatePresence>
          </div>

          <div className="mx-auto max-w-2xl space-y-4 px-1 text-sm leading-relaxed text-slate-700 sm:text-lg">
            <p>Imagine teaching someone graphic design while learning photography from them. Or sharing your coding knowledge in exchange for communication skills.</p>
            <p>Leteski makes collaborative learning possible by connecting people who have something valuable to share.</p>
            <p className="flex flex-wrap justify-center gap-x-3 font-display text-xl font-bold sm:text-3xl">
              {[['You Teach.', 'text-violet-700'], ['You Learn.', 'text-rose-600'], ['Everyone Grows.', 'text-emerald-700']].map(([words, tone], i) => (
                <motion.span key={words} className={tone} initial={{ opacity: 0, y: 20, scale: 0.7 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 200, damping: 12, delay: i * 0.35 }}>
                  {words}
                </motion.span>
              ))}
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <motion.button
              type="button"
              onClick={() => go('Exchanging Skills')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="group relative flex min-h-[60px] w-full items-center justify-between gap-3 overflow-hidden rounded-full border-2 border-black bg-black py-2 pl-5 pr-2 text-base font-bold text-white shadow-xl shadow-black/30 transition-colors duration-300 hover:text-black focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-black sm:w-auto sm:gap-6 sm:pl-8 sm:text-lg"
            >
              <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-white transition-transform duration-300 group-hover:translate-y-0 motion-reduce:transition-none" />
              <span className="relative">Start Exchanging Skills</span>
              <span aria-hidden="true" className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition duration-300 group-hover:-rotate-45 group-hover:bg-black group-hover:text-white">
                <ArrowRight size={22} />
              </span>
            </motion.button>
          </div>
        </div>
      </MotionConfig>
    </Section>
  )
}