import { useEffect, useState } from 'react'
import {
  motion, AnimatePresence, MotionConfig, useReducedMotion, useMotionValue, useSpring,
} from 'framer-motion'
import {
  ArrowUpRight, ArrowRight, ArrowLeftRight, GraduationCap, Code2, Palette,
  Mic, Globe2, Wallet, Video, CheckCircle2, Zap, BookOpen, Users, Pause, Play,
} from 'lucide-react'
import { go } from './ui'

const ease = [0.22, 1, 0.36, 1]
const violet = 'bg-violet-100 text-violet-700'
const orange = 'bg-orange-100 text-orange-700'
const pink = 'bg-pink-100 text-pink-700'
const blue = 'bg-blue-100 text-blue-700'
const green = 'bg-emerald-100 text-emerald-700'
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700'

const skills = [
  { teach: 'Web Development', learn: 'UI/UX Design', a: Code2, b: Palette, ac: violet, bc: orange },
  { teach: 'Graphic Design', learn: 'Communication', a: Palette, b: Mic, ac: pink, bc: blue },
  { teach: 'Communication', learn: 'Web Development', a: Mic, b: Code2, ac: green, bc: violet },
]

const features = [
  [Video, 'Live Classes', 'Learn interactively', violet],
  [ArrowLeftRight, 'Skill Exchange', 'Share your knowledge', blue],
  [Globe2, 'Learn Anywhere', 'Your time, your pace', green],
  [Wallet, 'Teach & Earn', 'Turn skills into income', orange],
]

// Feature icons ke solid gradient colors
const glow = [
  'bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-lg shadow-violet-500/40',
  'bg-gradient-to-br from-sky-500 to-blue-700 text-white shadow-lg shadow-blue-500/40',
  'bg-gradient-to-br from-emerald-400 to-teal-600 text-white shadow-lg shadow-emerald-500/40',
  'bg-gradient-to-br from-orange-400 to-rose-500 text-white shadow-lg shadow-orange-500/40',
]

// Saari CSS live animations (reduced motion me band ho jaati hain)
const css = `
@keyframes hx-spin { to { transform: translate(-50%,-50%) rotate(360deg) } }
@keyframes hx-flow { to { background-position: 200% center } }
@keyframes hx-shine { 0%,60% { transform: translateX(-160%) skewX(-20deg) } 100% { transform: translateX(420%) skewX(-20deg) } }
@keyframes hx-drift { 50% { transform: translate(-60px,50px) scale(1.15) } }
@keyframes hx-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
.hx-spin { animation: hx-spin 3.5s linear infinite }
.hx-flow { background-size: 200% auto; animation: hx-flow 5s linear infinite }
.hx-shine { animation: hx-shine 3.8s ease-in-out infinite }
.hx-drift { animation: hx-drift 12s ease-in-out infinite }
.hx-fill { transform-origin: left; animation: hx-fill 3.5s linear both }
@media (prefers-reduced-motion: reduce) {
  .hx-spin, .hx-flow, .hx-shine, .hx-drift, .hx-fill { animation: none }
  .hx-shine { display: none }
}
`

const rise = (still, delay = 0) => ({
  initial: still ? false : { opacity: 0, y: 22, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { delay, duration: 0.8, ease },
})

const Shine = () => (
  <span aria-hidden="true" className="hx-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
)

function IconBox({ icon: Icon, color, className = 'h-11 w-11' }) {
  return (
    <div className={`grid shrink-0 place-items-center rounded-xl ${className} ${color}`}>
      <Icon size={21} />
    </div>
  )
}

function SkillCard({ icon, title, label, color }) {
  return (
    <div className="min-w-0 flex-1 rounded-2xl border border-slate-200/70 bg-white p-3 shadow-sm">
      <IconBox icon={icon} color={color} className="mb-2 h-9 w-9" />
      <p className="text-[11px] font-semibold text-slate-500">{label}</p>
      <h3 className="mt-1 min-h-[2.75em] break-words text-xs font-extrabold leading-snug text-slate-900">
        {title}
      </h3>
    </div>
  )
}

function SkillDashboard({ still }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const current = skills[active]

  // Mouse ke saath phone ka 3D tilt
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateY = useSpring(x, { stiffness: 120, damping: 18 })
  const rotateX = useSpring(y, { stiffness: 120, damping: 18 })

  const tilt = (e) => {
    if (still || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set(((e.clientX - r.left) / r.width - 0.5) * 12)
    y.set(-((e.clientY - r.top) / r.height - 0.5) * 10)
  }
  const reset = () => { x.set(0); y.set(0) }

  useEffect(() => {
    if (still || paused) return
    const timer = setTimeout(() => setActive((i) => (i + 1) % skills.length), 3500)
    return () => clearTimeout(timer)
  }, [still, paused, active])

  return (
    <div onPointerMove={tilt} onPointerLeave={reset} className="relative mx-auto w-full max-w-[560px]">
      {/* Phone ke peeche glow aur ghoomti rings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="h-72 w-72 rounded-full bg-violet-400/30 blur-[80px]" />
        {[[400, 28, 1], [500, 40, -1]].map(([size, duration, dir]) => (
          <motion.div
            key={size}
            animate={still ? undefined : { rotate: 360 * dir }}
            transition={{ duration, repeat: Infinity, ease: 'linear' }}
            style={{ width: size, height: size }}
            className="absolute hidden rounded-full border border-dashed border-violet-300/60 sm:block"
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-gradient-to-r from-violet-600 to-orange-400 shadow-[0_0_16px_#8b5cf6]" />
          </motion.div>
        ))}
      </div>

      <motion.div style={{ rotateX, rotateY, transformPerspective: 1000 }}>
        <motion.div
          {...rise(still, 0.3)}
          className="relative mx-auto w-full max-w-[300px] overflow-hidden rounded-[36px] border-[7px] border-[#24134e] bg-[#f6f4fd] shadow-[0_40px_90px_-20px_rgba(76,29,149,0.55)]"
        >
          <div aria-hidden="true" className="flex justify-center bg-[#24134e] pt-2">
            <span className="h-5 w-20 rounded-full bg-black" />
          </div>
          <div className="flex items-center gap-2.5 bg-[#24134e] px-4 py-3 text-white">
            <IconBox icon={GraduationCap} color="bg-white/15" className="h-9 w-9" />
            <div>
              <p className="text-sm font-extrabold">Leteski</p>
              <p className="text-[11px] text-white/70">Learning workspace (preview)</p>
            </div>
          </div>

          <div className="space-y-3 p-3 lg:min-h-[420px]">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#110d24] via-[#28164f] to-[#5926b5] p-4 text-white">
              <Shine />
              <h3 className="text-lg font-extrabold leading-tight">
                Knowledge grows
                <br />
                when we share it.
              </h3>
              <p className="mt-1.5 text-[11px] text-white/75">Discover. Connect. Learn together.</p>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={still ? false : { opacity: 0, rotateX: -60, y: 10 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  exit={still ? undefined : { opacity: 0, rotateX: 60, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-stretch gap-5 sm:gap-7"
                >
                  <SkillCard icon={current.a} title={current.teach} label="You teach" color={current.ac} />
                  <SkillCard icon={current.b} title={current.learn} label="You learn" color={current.bc} />
                </motion.div>
              </AnimatePresence>
              <motion.div
                animate={{ rotate: active * 180 }}
                transition={{ duration: 0.6, ease }}
                style={{ x: '-50%', y: '-50%' }}
                className="absolute left-1/2 top-1/2 z-10 grid h-9 w-9 place-items-center rounded-full border-[3px] border-[#f8f8fc] bg-[#35176d] text-white shadow-lg sm:h-11 sm:w-11"
              >
                <ArrowLeftRight size={16} />
              </motion.div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 p-2.5">
              <span className="relative grid place-items-center">
                {!still && <span aria-hidden="true" className="absolute h-4 w-4 animate-ping rounded-full bg-emerald-400/60" />}
                <CheckCircle2 size={18} className="relative shrink-0 text-emerald-700" />
              </span>
              <p className="text-xs font-bold text-emerald-900">Discover a new skill match</p>
            </div>

            <div className="flex items-center justify-center gap-2">
              {skills.map((skill, i) => (
                <button
                  key={skill.teach}
                  type="button"
                  aria-label={`Show skill example ${i + 1}`}
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                  className={`flex h-8 items-center rounded-lg px-1 ${focus}`}
                >
                  <span className={`h-1.5 overflow-hidden rounded-full bg-violet-200 transition-all duration-500 ${active === i ? 'w-8' : 'w-2'}`}>
                    {active === i && (
                      <span className={`block h-full bg-violet-800 ${paused || still ? '' : 'hx-fill'}`} />
                    )}
                  </span>
                </button>
              ))}
              {!still && (
                <button
                  type="button"
                  onClick={() => setPaused(!paused)}
                  aria-label={paused ? 'Play skill animation' : 'Pause skill animation'}
                  className={`ml-2 grid h-8 w-8 place-items-center rounded-full bg-violet-100 text-violet-800 hover:bg-violet-200 ${focus}`}
                >
                  {paused ? <Play size={13} /> : <Pause size={13} />}
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {[
        [Video, 'Live Sessions', 'Learn interactively', violet, '-left-10 top-[14%]'],
        [ArrowLeftRight, 'Skill Exchange', 'Share what you know', blue, '-right-10 top-[44%]'],
        [Wallet, 'Teach & Earn', 'Monetize your skills', orange, '-left-10 bottom-[8%]'],
      ].map(([icon, title, text, color, position], i) => (
        <motion.div
          key={title}
          initial={still ? false : { opacity: 0, scale: 0.6 }}
          animate={still ? undefined : { opacity: 1, scale: 1, y: [0, -10, 0] }}
          transition={{
            default: { delay: 0.8 + i * 0.2, type: 'spring' },
            y: { duration: 4.5, delay: i * 0.8, repeat: Infinity, ease: 'easeInOut' },
          }}
          whileHover={{ scale: 1.06 }}
          className={`absolute z-20 hidden items-center gap-2.5 rounded-2xl border border-white bg-white/80 p-2.5 pr-4 shadow-[0_15px_40px_rgba(30,20,80,0.16)] backdrop-blur-xl xl:flex ${position}`}
        >
          <IconBox icon={icon} color={color} className="h-10 w-10" />
          <div>
            <p className="text-[13px] font-extrabold text-slate-900">{title}</p>
            <p className="text-[11px] text-slate-600">{text}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default function Hero() {
  const still = useReducedMotion()

  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <section id="top" className="relative isolate overflow-hidden bg-[#fcfbff] px-4 py-8 text-[#100d1c] sm:px-6 lg:px-16 lg:pb-10 lg:pt-3">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(109,40,217,0.13)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
          <div className="hx-drift absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-violet-300/50 blur-[100px]" />
          <div className="hx-drift absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-orange-200/50 blur-[100px] [animation-direction:reverse]" />
        </div>

        <div className="relative mx-auto max-w-[1200px]">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
            <div className="min-w-0 text-center lg:pt-5 lg:text-left">
              {/* Animated badge: ghoomta border + shine + pulse icon */}
              <motion.div {...rise(still)} className="relative mb-4 inline-flex max-w-full overflow-hidden rounded-full bg-violet-200 p-[2px] shadow-[0_8px_30px_rgba(109,40,217,0.25)]">
                <span aria-hidden="true" className="hx-spin absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(transparent_55%,#7c3aed_75%,#fb923c_90%,transparent)]" />
                <div className="relative flex items-center gap-2 overflow-hidden rounded-full bg-white px-3 py-2">
                  <span className="relative grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#28164f] text-white">
                    {!still && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-violet-500/50" />}
                    <Zap size={13} fill="currentColor" className="relative" />
                  </span>
                  <span className="text-left text-[11px] font-bold text-[#35176d] sm:text-xs">
                    The Future of Learning & Skill Exchange
                  </span>
                  <span aria-hidden="true" className="hx-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-violet-300/50 to-transparent" />
                </div>
              </motion.div>

              <h1 className="font-display text-[clamp(1.4rem,7.2vw,2.8rem)] font-extrabold leading-[1.16] tracking-[-0.04em] sm:text-[clamp(2rem,5.4vw,3.4rem)] lg:text-[clamp(1.9rem,min(3.85vw,8.4vh),3.4rem)]">
                <motion.span {...rise(still, 0.1)} className="block whitespace-nowrap"><span className="bg-gradient-to-r from-[#100d1c] via-[#2e1065] to-[#4c1d95] bg-clip-text text-transparent">Learn What You Love.</span></motion.span>
                <motion.span {...rise(still, 0.22)} className="mt-1.5 block whitespace-nowrap"><span className="bg-gradient-to-r from-[#100d1c] via-[#2e1065] to-[#4c1d95] bg-clip-text text-transparent">Teach What You Know.</span></motion.span>
                <motion.span {...rise(still, 0.34)} className="mt-1.5 block whitespace-nowrap text-[0.88em]">
                  <span className="hx-flow block bg-[linear-gradient(90deg,#301264,#7c3aed,#db2777,#f97316,#301264)] bg-clip-text pb-2 text-transparent">
                    Unlock New Opportunities.
                  </span>
                </motion.span>
              </h1>

              <motion.div
                initial={still ? false : { width: 0 }}
                animate={{ width: 96 }}
                transition={{ delay: 0.6, duration: 0.9, ease }}
                className="hx-flow mx-auto mt-3 h-[3px] rounded-full bg-[linear-gradient(90deg,#301264,#7c3aed,#fb923c,#301264)] lg:mx-0"
              />

              <motion.p {...rise(still, 0.45)} className="mx-auto mt-4 max-w-[580px] text-[15px] font-semibold leading-relaxed text-[#332d43] sm:text-[17px] lg:mx-0">
                Discover a smarter way to <strong className="font-extrabold text-violet-700">learn, teach and grow</strong>.
                Connect with passionate learners and instructors, explore online courses, join{' '}
                <strong className="font-extrabold text-violet-700">interactive live sessions</strong> and turn
                your knowledge into <strong className="font-extrabold text-orange-600">meaningful opportunities</strong>.
              </motion.p>

              <div className="mt-4 flex flex-wrap justify-center gap-3 lg:justify-start">
                {features.slice(0, 3).map(([icon, title], i) => (
                  <motion.span
                    key={title}
                    {...rise(still, 0.55 + i * 0.1)}
                    whileHover={still ? undefined : { y: -4, scale: 1.04 }}
                    className="flex items-center gap-2.5 rounded-2xl border border-violet-200 bg-white py-2 pl-2 pr-4 text-[13px] font-extrabold text-[#1d1533] shadow-[0_8px_22px_-8px_rgba(109,40,217,0.35)]"
                  >
                    <IconBox icon={icon} color={glow[i]} className="h-9 w-9" />
                    {title}
                  </motion.span>
                ))}
              </div>

              <motion.div {...rise(still, 0.8)} className="mt-5 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <button
                  type="button"
                  onClick={() => go('Learning New Skills')}
                  className={`group relative flex items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#21113f] to-[#6d28d9] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_35px_rgba(76,29,149,0.4)] transition hover:-translate-y-1 motion-reduce:transform-none ${focus}`}
                >
                  <Shine />
                  <BookOpen size={18} /> Start Learning Today
                  <ArrowUpRight size={18} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => go('Becoming an Instructor')}
                  className={`group flex items-center justify-center gap-2.5 rounded-2xl border border-violet-200 bg-white/80 px-6 py-3.5 text-sm font-bold text-[#28164f] backdrop-blur transition hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-50 motion-reduce:transform-none ${focus}`}
                >
                  <GraduationCap size={21} /> Become an Instructor
                  <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                </button>
              </motion.div>

              <div className="mt-5 flex items-center justify-center gap-3 lg:hidden">
                <div className="flex shrink-0 -space-x-2">
                  {[[Code2, violet], [Palette, orange], [Mic, pink], [Users, green]].map(([Icon, color], i) => (
                    <span key={i} className={`grid h-9 w-9 place-items-center rounded-full border-[3px] border-white ${color}`}>
                      <Icon size={15} />
                    </span>
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-xs font-extrabold text-[#171322]">One Community. Endless Skills.</p>
                  <p className="mt-1 text-xs text-slate-600">Learn together. Grow together.</p>
                </div>
              </div>
            </div>

            <div className="min-w-0">
              <SkillDashboard still={still} />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 border-t border-violet-200/60 pt-7 sm:gap-4 lg:mt-10 lg:grid-cols-4">
            {features.map(([icon, title, text], i) => (
              <motion.div
                key={title}
                initial={still ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={still ? undefined : { y: -8, transition: { duration: 0.25 } }}
                transition={{ delay: i * 0.12, duration: 0.6, ease }}
                className="group relative flex min-w-0 flex-col items-center overflow-hidden rounded-3xl border border-violet-200/70 bg-white/90 px-3 py-6 text-center shadow-[0_10px_30px_-15px_rgba(109,40,217,0.3)] backdrop-blur transition-[border-color,box-shadow] hover:border-violet-400 hover:shadow-[0_20px_45px_-15px_rgba(109,40,217,0.35)] sm:p-5"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-center scale-x-50 bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400 transition-transform duration-500 group-hover:scale-x-100" />
                <IconBox icon={icon} color={glow[i]} className="mb-4 h-14 w-14 !rounded-2xl ring-4 ring-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 [&>svg]:h-7 [&>svg]:w-7" />
                <h3 className="font-display text-base font-extrabold tracking-tight text-[#171322] transition-colors group-hover:text-violet-700 sm:text-xl">{title}</h3>
                <p className="mt-1.5 text-[13px] font-semibold leading-relaxed text-[#4b4560] sm:text-[15px]">{text}</p>
              </motion.div>
            ))}
          </div>

          <p className="hx-flow mt-8 bg-[linear-gradient(90deg,#301264,#7c3aed,#db2777,#f97316,#301264)] bg-clip-text pb-1 text-center font-display text-lg font-extrabold text-transparent sm:text-2xl">
            Your Skills. Your Potential. Your Future.
          </p>
        </div>
      </section>
    </MotionConfig>
  )
}