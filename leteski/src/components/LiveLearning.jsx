import { useReducedMotion } from '../useReducedMotion'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useInView, useSpring } from 'framer-motion'
import { Video, MessageCircle, Users, Globe, Wrench, ArrowRight, Play, Pause, Check, Mic, Hand } from 'lucide-react'
import { Section, go } from './ui'

const DELAY = 4500

const list = [
  { icon: Video, title: 'Live Online Classes', text: 'Watch your teacher teach in real time.', color: '#e11d48' },
  { icon: Users, title: 'Interactive Learning Sessions', text: 'Join discussions and learn with others.', color: '#7c3aed' },
  { icon: MessageCircle, title: 'Direct Teacher Communication', text: 'Ask a question and get it cleared up.', color: '#0369a1' },
  { icon: Globe, title: 'Learn From Anywhere', text: 'Join from home, work or on the move.', color: '#047857' },
  { icon: Wrench, title: 'Practical Skill Development', text: 'Practise what you learn, step by step.', color: '#c2410c' },
]

const loop = (duration, delay = 0) => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
const pop = (i) => ({
  initial: { opacity: 0, y: 16, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { type: 'spring', stiffness: 220, damping: 18, delay: 0.15 + i * 0.35 },
})

/* Small animated preview for each feature */
function Scene({ index, color, live }) {
  if (index === 0)
    return (
      <div className="w-full max-w-sm space-y-3">
        <div className="flex h-36 flex-col items-center justify-center gap-4 rounded-2xl" style={{ background: color }}>
          <Mic size={34} />
          <div className="flex h-8 items-center gap-1.5">
            {[0, 1, 2, 3, 4, 5, 6].map((n) => (
              <motion.span key={n} className="h-full w-1.5 rounded-full bg-white" animate={live ? { scaleY: [0.2, 1, 0.4, 0.8, 0.2] } : { scaleY: 0.5 }} transition={loop(1.1, n * 0.12)} />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {['You', 'Classmate', 'Classmate'].map((name, i) => (
            <motion.div key={i} {...pop(i)} className="rounded-xl bg-white/10 py-4 text-center text-sm">{name}</motion.div>
          ))}
        </div>
      </div>
    )

  if (index === 1)
    return (
      <div className="w-full max-w-sm space-y-4">
        <motion.div {...pop(0)} className="flex items-center gap-3 font-bold">
          <Hand style={{ color: '#fbbf24' }} /> Quick class poll
        </motion.div>
        {[['Got it', '80%'], ['Show one more example', '55%'], ['I have a question', '30%']].map(([label, width], i) => (
          <div key={label} className="relative overflow-hidden rounded-xl bg-white/10 px-4 py-3 text-sm">
            <motion.span className="absolute inset-y-0 left-0" style={{ background: color }} initial={{ width: 0 }} animate={{ width }} transition={{ duration: 1, delay: i * 0.25 }} />
            <span className="relative">{label}</span>
          </div>
        ))}
      </div>
    )

  if (index === 2)
    return (
      <div className="flex w-full max-w-sm flex-col gap-3 text-sm sm:text-base">
        <motion.p {...pop(0)} className="self-end rounded-2xl rounded-br-sm px-4 py-3" style={{ background: color }}>Can you explain that step again?</motion.p>
        <motion.p {...pop(2)} className="self-start rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-slate-900">Sure! Let’s go through it together.</motion.p>
        <motion.p {...pop(4)} className="self-end rounded-2xl rounded-br-sm px-4 py-3" style={{ background: color }}>That makes sense now 🎉</motion.p>
      </div>
    )

  if (index === 3)
    return (
      <div className="relative flex h-56 w-56 items-center justify-center">
        <Globe size={96} strokeWidth={1.2} />
        {['🏠', '💻', '📱'].map((emoji, i) => (
          <motion.div key={emoji} className="absolute inset-0" initial={{ rotate: i * 120 }} animate={live ? { rotate: i * 120 + 360 } : undefined} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}>
            <span className="absolute left-1/2 top-0 -ml-6 flex h-12 w-12 items-center justify-center rounded-full text-2xl" style={{ background: color }}>{emoji}</span>
          </motion.div>
        ))}
      </div>
    )

  return (
    <ul className="w-full max-w-sm space-y-3">
      {['Watch the demo', 'Try it yourself', 'Get feedback'].map((task, i) => (
        <motion.li key={task} {...pop(i)} className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
          <motion.span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: color }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.6 + i * 0.5 }}>
            <Check size={18} />
          </motion.span>
          {task}
        </motion.li>
      ))}
    </ul>
  )
}

export default function LiveLearning() {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const tabs = useRef([])
  const inView = useInView(ref, { amount: 0.2 })
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [hover, setHover] = useState(false)
  const live = inView && !reduced
  const playing = live && auto && !hover
  const { color, title } = list[active]

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setActive((i) => (i + 1) % list.length), DELAY)
    return () => clearTimeout(timer)
  }, [active, playing])

  const choose = (i) => {
    setActive(i)
    setAuto(false)
  }

  // 3D tilt on the preview screen
  const rx = useSpring(0, { stiffness: 150, damping: 18 })
  const ry = useSpring(0, { stiffness: 150, damping: 18 })
  const tilt = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8)
    rx.set((0.5 - (e.clientY - r.top) / r.height) * 8)
  }
  const flat = () => { rx.set(0); ry.set(0) }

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

  // Swipe the preview left or right on touch screens
  const swipe = (_, info) => {
    if (Math.abs(info.offset.x) > 50) choose((active + (info.offset.x < 0 ? 1 : -1) + list.length) % list.length)
  }

  const onKey = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + list.length) % list.length
    choose(next)
    tabs.current[next]?.focus()
  }

  return (
    <Section id="live" title="Real People. Real Interactions. Real Learning." intro="Learn beyond traditional classrooms.">
      <MotionConfig reducedMotion="user">
        <div ref={ref} className="relative isolate mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] border border-violet-100 bg-gradient-to-b from-violet-50 via-white to-amber-50 px-2.5 py-6 sm:px-8 sm:py-14">
          <div aria-hidden="true" className="absolute inset-0 -z-10 [background-image:radial-gradient(#8b5cf633_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
          <motion.div aria-hidden="true" className="absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl" animate={live ? { x: [0, 120, 0], y: [0, 80, 0] } : undefined} transition={loop(14)} />
          <motion.div aria-hidden="true" className="absolute -bottom-32 -right-32 -z-10 h-96 w-96 rounded-full bg-rose-300/30 blur-3xl" animate={live ? { x: [0, -110, 0], y: [0, -90, 0] } : undefined} transition={loop(17)} />
          <p className="mx-auto mb-6 max-w-3xl px-1 text-center text-sm sm:mb-8 leading-relaxed text-slate-700 sm:text-lg">
            Experience interactive online learning that brings knowledge to life. Connect with teachers, ask questions, participate in discussions and develop a deeper understanding of the skills you want to master.
          </p>

          <div onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)} onPointerLeave={() => setHover(false)} className="grid grid-cols-1 gap-3 rounded-3xl bg-white p-2 sm:gap-4 sm:rounded-[2rem] shadow-2xl shadow-indigo-900/15 ring-1 ring-slate-200 sm:p-5 lg:grid-cols-[2fr_3fr]">
            <div role="tablist" aria-label="Live learning features" aria-orientation="vertical" className="order-2 min-w-0 space-y-2 lg:order-1">
              {list.map((item, i) => {
                const on = i === active
                const Icon = item.icon
                return (
                  <motion.button
                    key={item.title}
                    ref={(el) => (tabs.current[i] = el)}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="live-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => choose(i)}
                    onKeyDown={onKey}
                    whileHover={{ x: 6 }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative flex w-full items-center gap-3 overflow-hidden rounded-2xl p-2.5 text-left sm:gap-4 sm:p-3 transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-slate-900 ${on ? 'bg-slate-100' : 'hover:bg-slate-50'}`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white sm:h-12 sm:w-12" style={{ background: item.color }}>
                      <Icon size={22} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-slate-900 sm:text-base">{item.title}</span>
                      <span className={`text-xs text-slate-600 sm:block sm:text-sm ${on ? 'block' : 'hidden'}`}>{item.text}</span>
                    </span>
                    {on && (
                      <motion.span
                        key={String(playing)}
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-1 w-full origin-left"
                        style={{ background: item.color }}
                        initial={{ scaleX: playing ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: playing ? DELAY / 1000 : 0, ease: 'linear' }}
                      />
                    )}
                  </motion.button>
                )
              })}
            </div>

            <motion.div onPointerMove={tilt} onPointerLeave={flat} onPanEnd={swipe} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100, touchAction: 'pan-y', boxShadow: `0 30px 70px -25px ${color}` }} id="live-panel" role="tabpanel" aria-label={title} className="relative isolate order-1 flex min-h-[360px] min-w-0 select-none items-center justify-center overflow-hidden rounded-2xl bg-slate-950 px-3 py-16 text-white sm:min-h-[400px] sm:rounded-3xl sm:px-5 lg:order-2">
              <motion.span aria-hidden="true" className="absolute -top-24 -z-10 h-72 w-72 rounded-full opacity-50 blur-3xl" animate={{ backgroundColor: color, x: live ? [-80, 80, -80] : 0 }} transition={{ x: loop(9), backgroundColor: { duration: 0.6 } }} />

              <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold">
                <motion.span className="h-2.5 w-2.5 rounded-full bg-red-500" animate={live ? { opacity: [1, 0.2, 1] } : undefined} transition={loop(1.2)} />
                Class preview
              </span>

              {!reduced && (
                <button type="button" onClick={() => setAuto((a) => !a)} aria-label={auto ? 'Pause slideshow' : 'Play slideshow'} className="absolute right-4 top-4 rounded-full bg-white/10 p-2.5 hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
                  {auto ? <Pause size={18} /> : <Play size={18} />}
                </button>
              )}

              {live && ['👏', '❤️', '🔥', '👍', '✨'].map((emoji, i) => (
                <motion.span key={emoji} aria-hidden="true" className="pointer-events-none absolute bottom-3 text-2xl" style={{ left: `${10 + i * 19}%` }} animate={{ y: [0, -170], opacity: [0, 0.9, 0], scale: [0.6, 1.2] }} transition={{ duration: 3.5, delay: i * 0.8, repeat: Infinity, repeatDelay: 1.5 }}>
                  {emoji}
                </motion.span>
              ))}

              <AnimatePresence mode="wait">
                <motion.div key={active} aria-hidden="true" className="flex w-full justify-center" initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }} animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, x: -40, filter: 'blur(8px)' }} transition={{ duration: 0.3 }}>
                  <Scene index={active} color={color} live={live} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          <div className="mt-8 flex justify-center px-1 sm:mt-12">
            <motion.div className="relative w-full sm:w-auto" style={{ x: bx, y: by }} onPointerMove={pull} onPointerLeave={release} whileTap={reduced ? undefined : { scale: 0.96 }}>
              <motion.span aria-hidden="true" className="absolute inset-2 rounded-full bg-black/50 blur-xl" animate={live ? { opacity: [0.25, 0.55, 0.25], scale: [1, 1.08, 1] } : undefined} transition={loop(2.4)} />
              <button
                type="button"
                onClick={() => go('Learning New Skills')}
                className="group relative flex min-h-[60px] w-full items-center justify-between gap-3 overflow-hidden rounded-full border-2 border-black bg-black py-2 pl-5 sm:gap-6 sm:pl-8 pr-2 text-base font-bold text-white transition-colors duration-300 hover:text-black focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-black sm:w-auto sm:text-lg"
              >
                <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-white transition-transform duration-300 ease-out group-hover:translate-y-0 motion-reduce:transition-none" />
                <motion.span aria-hidden="true" className="absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent" initial={{ x: '-160%' }} animate={live ? { x: '460%' } : undefined} transition={{ ...loop(1.4), repeatDelay: 1.8 }} />
                <span className="relative">Discover Live Classes</span>
                <span aria-hidden="true" className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition duration-300 group-hover:-rotate-45 group-hover:bg-black group-hover:text-white">
                  <ArrowRight size={22} />
                </span>
              </button>
            </motion.div>
          </div>
        </div>
      </MotionConfig>
    </Section>
  )
}