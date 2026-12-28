import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowRight, GraduationCap, Repeat2, Smartphone, Video } from 'lucide-react'
import { Section } from './ui'

export const PLAY_URL = 'https://play.google.com/store/search?q=Leteski&c=apps' // replace with the app listing URL

const ease = [0.22, 1, 0.36, 1]
const loop = (duration, extra) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })
const rise = (delay) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, delay, ease } })

const features = [
  ['Live Classes', 'Learn in real time', '#be123c', Video],
  ['Skill Exchange', 'You teach, you learn', '#047857', Repeat2],
  ['Teach Online', 'Share your expertise', '#b45309', GraduationCap],
]
const headline = 'Your Next Opportunity Fits in Your Pocket.'.split(' ')
const motto = ['Learn From Anywhere.', 'Teach Anywhere.', 'Grow Everywhere.']

function Phone({ reduced }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const live = inView && !reduced
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!live) return
    const timer = setTimeout(() => setActive((i) => (i + 1) % features.length), 2600)
    return () => clearTimeout(timer)
  }, [active, live])

  // Phone turns toward the mouse in 3D
  const rx = useSpring(0, { stiffness: 120, damping: 14 })
  const ry = useSpring(0, { stiffness: 120, damping: 14 })
  const tilt = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 30)
    rx.set((0.5 - (e.clientY - r.top) / r.height) * 18)
  }
  const reset = () => { rx.set(0); ry.set(0) }
  const [name, , tone, ActiveIcon] = features[active]

  return (
    <motion.div ref={ref} onPointerMove={tilt} onPointerLeave={reset} initial={{ opacity: 0, y: 80, rotate: 10, scale: 0.85 }} whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 70, damping: 13 }} className="relative mx-auto w-full max-w-[300px] py-6 [perspective:1000px]">
      <motion.div aria-hidden="true" className="absolute inset-8 rounded-full opacity-40 blur-3xl" animate={{ backgroundColor: tone, scale: live ? [1, 1.15, 1] : 1 }} transition={{ scale: loop(4), backgroundColor: { duration: 0.6 } }} />

      {/* Spinning orbit rings */}
      {[0, 1].map((n) => (
        <motion.div key={n} aria-hidden="true" className={`absolute left-1/2 top-1/2 aspect-square rounded-full border border-dashed border-violet-300 ${n ? 'w-[78%]' : 'w-full'}`} style={{ x: '-50%', y: '-50%' }} animate={live ? { rotate: n ? -360 : 360 } : undefined} transition={{ duration: 16 + n * 8, repeat: Infinity, ease: 'linear' }}>
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full" style={{ background: tone }} />
        </motion.div>
      ))}

      <motion.div style={{ rotateX: rx, rotateY: ry }}>
        <motion.div animate={live ? { y: [0, -12, 0], rotate: [-2, 2, -2] } : undefined} transition={loop(6)} className="relative mx-auto w-[min(14rem,74vw)] rounded-[2.8rem] bg-slate-950 p-2.5 shadow-[0_40px_70px_-25px_#1e1b4b99] ring-1 ring-slate-700">
          <div className="relative flex min-h-[430px] flex-col overflow-hidden rounded-[2.3rem] bg-white text-left">
            <motion.span key={active} aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-5 rounded-full bg-slate-950" style={{ x: '-50%' }} initial={{ width: 80 }} animate={{ width: live ? [80, 130, 80] : 80 }} transition={{ duration: 0.7 }} />

            <div className="relative flex flex-col items-center overflow-hidden bg-gradient-to-br from-violet-600 to-indigo-700 px-4 pb-6 pt-12 text-white">
              {[0, 1].map((n) => (
                <motion.span key={n} aria-hidden="true" className="absolute top-12 h-16 w-16 rounded-2xl border-2 border-white/60" animate={live ? { scale: [1, 2], opacity: [0.7, 0] } : { opacity: 0 }} transition={loop(2.4, { delay: n * 1.2, ease: 'easeOut' })} />
              ))}
              <motion.img src="/logo.png" alt="Leteski app icon" loading="lazy" className="relative h-16 w-16 rounded-2xl bg-white shadow-lg" initial={{ scale: 0, rotate: -180 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 130, damping: 12, delay: 0.3 }} />
              <span className="mt-3 text-lg font-extrabold">Leteski</span>
            </div>

            <ul className="space-y-2.5 p-3">
              {features.map(([title, text, color, Icon], i) => {
                const on = i === active
                return (
                  <motion.li key={title} initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.15 }}>
                    <motion.button type="button" aria-pressed={on} onClick={() => setActive(i)} animate={{ scale: on ? 1.05 : 1 }} whileTap={{ scale: 0.95 }} className="relative flex w-full items-center gap-2.5 overflow-hidden rounded-2xl bg-slate-50 p-2.5 text-left ring-1 ring-slate-100">
                      <motion.span aria-hidden="true" className="absolute inset-0" style={{ background: color }} initial={false} animate={{ clipPath: on ? 'circle(150% at 8% 50%)' : 'circle(0% at 8% 50%)' }} transition={{ duration: 0.6 }} />
                      <Icon aria-hidden="true" size={20} className="relative shrink-0" style={{ color: on ? '#fff' : color }} />
                      <span className="relative min-w-0">
                        <span className={`block text-sm font-bold ${on ? 'text-white' : 'text-slate-900'}`}>{title}</span>
                        <span className={`block text-xs ${on ? 'text-white/90' : 'text-slate-500'}`}>{text}</span>
                      </span>
                    </motion.button>
                  </motion.li>
                )
              })}
            </ul>
            <span aria-hidden="true" className="mx-auto mb-2 mt-auto h-1 w-20 rounded-full bg-slate-300" />
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div key={name} aria-hidden="true" initial={{ opacity: 0, x: 30, scale: 0.6 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.8 }} transition={{ duration: 0.25 }} className="absolute right-0 top-8 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-xs font-bold text-slate-900 shadow-xl ring-1 ring-slate-100">
          <ActiveIcon size={16} style={{ color: tone }} />
          {name}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

export default function AppDownload() {
  const reduced = useReducedMotion()

  return (
    <Section id="app">
      <MotionConfig reducedMotion="user">
        <div className="relative isolate mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-white bg-gradient-to-br from-violet-50 via-white to-amber-50 px-4 py-10 text-center shadow-[0_50px_100px_-50px_#7c3aed66] ring-1 ring-violet-100 sm:rounded-[2rem] sm:px-10 sm:py-14 md:grid-cols-[3fr_2fr] md:text-left">
          <motion.div aria-hidden="true" className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl" animate={reduced ? undefined : { x: [0, 120, 0], y: [0, 80, 0] }} transition={loop(14)} />
          <motion.div aria-hidden="true" className="absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-rose-300/30 blur-3xl" animate={reduced ? undefined : { x: [0, -110, 0], y: [0, -90, 0] }} transition={loop(17)} />

          <div className="min-w-0">
            <motion.p {...rise(0)} className="inline-block rounded-full bg-white px-4 py-2 text-xs font-bold text-violet-700 shadow-sm ring-1 ring-violet-100 sm:text-sm">Learning that goes wherever you go</motion.p>

            {/* Words flip up one by one */}
            <motion.h2 initial="hide" whileInView="show" viewport={{ once: true }} transition={{ staggerChildren: 0.09 }} className="my-4 text-[clamp(1.75rem,8vw,3rem)] font-extrabold leading-tight text-slate-900 md:text-4xl lg:text-5xl">
              {headline.map((word, i) => (
                <span key={i}>
                  <motion.span variants={{ hide: { opacity: 0, y: 30, rotateX: -90 }, show: { opacity: 1, y: 0, rotateX: 0 } }} transition={{ duration: 0.6, ease }} className={`inline-block ${i >= 5 ? 'bg-gradient-to-r from-violet-700 to-rose-600 bg-clip-text text-transparent' : ''}`}>{word}</motion.span>{' '}
                </span>
              ))}
            </motion.h2>

            <motion.p {...rise(0.2)} className="mx-auto max-w-xl text-sm leading-relaxed text-slate-600 sm:text-lg md:mx-0">Discover skills, connect with instructors and explore learning opportunities directly from your smartphone. Download Leteski and take the first step towards a more skilled, connected and empowered future.</motion.p>

            <motion.div {...rise(0.3)} className="mt-7">
              <motion.a href={PLAY_URL} target="_blank" rel="noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="group relative flex min-h-[60px] w-full items-center justify-between gap-2 overflow-hidden rounded-full bg-black py-2 pl-4 pr-2 text-sm font-bold text-white shadow-xl shadow-black/30 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-black sm:inline-flex sm:w-auto sm:gap-5 sm:pl-7 sm:text-lg">
                <motion.span aria-hidden="true" className="absolute inset-y-0 w-16 -skew-x-12 bg-white/25" initial={{ left: '-30%' }} animate={reduced ? undefined : { left: ['-30%', '130%'] }} transition={loop(1.4, { repeatDelay: 2 })} />
                <Smartphone aria-hidden="true" className="relative hidden shrink-0 min-[360px]:block" />
                <span className="relative">Download on Google Play</span>
                <span aria-hidden="true" className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:-rotate-45">
                  <ArrowRight size={20} />
                </span>
              </motion.a>
            </motion.div>

            <ul className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
              {motto.map((line, i) => (
                <motion.li key={line} {...rise(0.4 + i * 0.12)}>
                  <motion.span animate={reduced ? undefined : { y: [0, -5, 0] }} transition={loop(2.4, { delay: i * 0.4 })} className="block rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-md ring-1 ring-violet-100 sm:text-sm">{line}</motion.span>
                </motion.li>
              ))}
            </ul>
          </div>

          <Phone reduced={reduced} />
        </div>
      </MotionConfig>
    </Section>
  )
}