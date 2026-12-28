import { useEffect, useRef, useState } from 'react'
import {
  motion, AnimatePresence, useInView, useReducedMotion, useMotionValue, useSpring,
} from 'framer-motion'
import {
  ArrowRight, ArrowLeftRight, GraduationCap, Code2, Palette,
  Mic, Wallet, Video, CheckCircle2,
} from 'lucide-react'
import { IconBox, Shine } from './heroUi'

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

const floating = [
  [Video, 'Live Sessions', 'Learn interactively', violet, '-left-10 top-[14%]'],
  [ArrowLeftRight, 'Skill Exchange', 'Share what you know', blue, '-right-10 top-[44%]'],
  [Wallet, 'Teach & Earn', 'Monetize your skills', orange, '-left-10 bottom-[8%]'],
]

function SkillCard({ icon, title, label, color }) {
  return (
    <div className="min-w-0 flex-1 rounded-2xl border border-slate-200/70 bg-white p-3 shadow-sm">
      <IconBox icon={icon} color={color} className="mb-2 h-9 w-9" />
      <p className="text-[11px] font-semibold text-slate-500">{label}</p>
      <h2 className="mt-1 min-h-[2.75em] break-words text-xs font-extrabold leading-snug text-slate-900">
        {title}
      </h2>
    </div>
  )
}

export default function SkillDashboard() {
  const ref = useRef(null)
  const visible = useInView(ref)
  const reduced = useReducedMotion()
  const still = !visible || reduced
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

  const step = (dir) => setActive((i) => (i + dir + skills.length) % skills.length)

  // Auto slide (mouse upar ho to ruk jaata hai)
  useEffect(() => {
    if (still || paused) return
    const timer = setTimeout(() => step(1), 3500)
    return () => clearTimeout(timer)
  }, [still, paused, active])

  return (
    <div
      ref={ref}
      onPointerMove={tilt}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={() => { x.set(0); y.set(0); setPaused(false) }}
      className="relative mx-auto w-full max-w-[560px]"
    >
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

      <motion.div
        animate={still ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
      >
        <div
          className="relative mx-auto w-full max-w-[320px] overflow-hidden rounded-[36px] border-[7px] border-[#24134e] bg-[#f6f4fd] shadow-[0_40px_90px_-20px_rgba(76,29,149,0.55)]"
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

          <div className="space-y-3 p-3 pb-5">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#110d24] via-[#28164f] to-[#5926b5] p-4 text-white">
              <Shine />
              <h2 className="text-lg font-extrabold leading-tight">
                Knowledge grows
                <br />
                when we share it.
              </h2>
              <p className="mt-1.5 text-[11px] text-white/75">Discover. Connect. Learn together.</p>
            </div>

            {/* Phone par swipe karke skill badlo */}
            <motion.div
              data-swipe=""
              onPanEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 40) step(info.offset.x < 0 ? 1 : -1)
              }}
              className="relative cursor-grab touch-pan-y select-none active:cursor-grabbing"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={still ? false : { opacity: 0, rotateX: -60, y: 10 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  exit={still ? undefined : { opacity: 0, rotateX: 60, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-stretch gap-4 sm:gap-6"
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
            </motion.div>

            <button
              type="button"
              onClick={() => step(1)}
              className={`flex w-full items-center gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-left transition hover:bg-emerald-100 active:scale-95 ${focus}`}
            >
              <span className="relative grid place-items-center">
                {!still && <span aria-hidden="true" className="absolute h-4 w-4 animate-ping rounded-full bg-emerald-400/60" />}
                <CheckCircle2 size={18} className="relative shrink-0 text-emerald-700" />
              </span>
              <p className="text-xs font-bold text-emerald-900">Discover a new skill match</p>
              <ArrowRight size={16} aria-hidden="true" className="ml-auto shrink-0 text-emerald-700" />
            </button>
          </div>
        </div>
      </motion.div>

      {floating.map(([icon, title, text, color, position], i) => (
        <motion.div
          key={title}
          animate={still ? undefined : { y: [0, -10, 0] }}
          transition={{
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
