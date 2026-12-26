import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import { GraduationCap, Users, ArrowUpRight, BookOpen, Briefcase, Palette, Sparkles } from 'lucide-react'
import { Section, Button, jump } from './ui'

// x and y are positions (in %) inside the orbit
const ROLES = [
  { label: 'Learners', Icon: BookOpen, x: 50, y: 14, color: '#f59e0b' },
  { label: 'Educators', Icon: GraduationCap, x: 84, y: 50, color: '#8b5cf6' },
  { label: 'Professionals', Icon: Briefcase, x: 50, y: 86, color: '#0ea5e9' },
  { label: 'Creators', Icon: Palette, x: 16, y: 50, color: '#f43f5e' },
]

const CARDS = [
  {
    Icon: GraduationCap,
    from: -60,
    glow: 'rgba(251,191,36,0.35)',
    box: 'border-amber-200 bg-amber-50',
    badge: 'bg-amber-400 text-slate-950',
    ring: 'border-amber-400',
    line: 'bg-amber-400',
    text: (
      <>
        <strong className="text-slate-950">Leteski</strong> brings learners, educators,
        professionals and creators together in one connected digital learning ecosystem.
      </>
    ),
  },
  {
    Icon: Users,
    from: 60,
    glow: 'rgba(139,92,246,0.28)',
    box: 'border-violet-200 bg-violet-50',
    badge: 'bg-violet-600 text-white',
    ring: 'border-violet-500',
    line: 'bg-violet-500',
    text: (
      <>
        Whether you're looking to master a new skill, share your expertise or connect with
        like-minded individuals, <strong className="text-slate-950">Leteski</strong> helps you
        take the next step towards personal and professional growth.
      </>
    ),
  },
]

const QUOTE = ['Learn without boundaries.', 'Share without limitations.', 'Grow together.']

const loop = (duration, extra) => ({ duration, repeat: Infinity, ease: 'easeInOut', ...extra })

// Where each role sits on the wide screen layout (in %)
const SPOTS = [
  { x: 18, y: 20 },
  { x: 82, y: 20 },
  { x: 82, y: 80 },
  { x: 18, y: 80 },
]

// S-shaped path from the centre to a role, inside a 200 x 100 drawing
const curve = ({ x, y }) => {
  const mid = 100 + (x * 2 - 100) / 2
  return `M100 50 C${mid} 50 ${mid} ${y} ${x * 2} ${y}`
}

function WideOrbit({ active, setActive, setPaused, live, reduced }) {
  const current = ROLES[active]

  return (
    <div
      className="relative mx-auto aspect-[2/1] w-full max-w-5xl"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <svg viewBox="0 0 200 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        {/* Wide rings, each with a small planet going round */}
        {[
          { rx: 44, ry: 30, time: '9s' },
          { rx: 68, ry: 42, time: '15s' },
        ].map(({ rx, ry, time }) => (
          <g key={rx}>
            <ellipse cx="100" cy="50" rx={rx} ry={ry} fill="none" stroke="#e2e8f0" strokeWidth="0.3" />
            {live && (
              <circle r="1.2" fill={current.color}>
                <animateMotion
                  dur={time}
                  repeatCount="indefinite"
                  path={`M${100 - rx} 50 a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0`}
                />
              </circle>
            )}
          </g>
        ))}

        {ROLES.map((r, i) => (
          <g key={r.label}>
            <path d={curve(SPOTS[i])} fill="none" stroke={r.color} strokeOpacity="0.25" strokeWidth="0.4" />
            {/* Light travels along every line all the time */}
            {live && (
              <circle r="0.8" fill={r.color}>
                <animateMotion dur="2.8s" begin={`${i * 0.7}s`} repeatCount="indefinite" path={curve(SPOTS[i])} />
              </circle>
            )}
          </g>
        ))}

        <motion.path
          key={active}
          d={curve(SPOTS[active])}
          fill="none" stroke={current.color} strokeWidth="1" strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        />
      </svg>

      {/* Centre */}
      <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2">
        {[0, 1, 2].map((n) => (
          <motion.span
            key={n}
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: current.color, opacity: 0 }}
            animate={live ? { scale: [1, 1.8], opacity: [0.5, 0] } : undefined}
            transition={loop(3, { delay: n, ease: 'easeOut' })}
          />
        ))}
        <motion.span
          aria-hidden="true"
          className="absolute -inset-2 rounded-full"
          style={{ background: `conic-gradient(transparent 40%, ${current.color})` }}
          animate={live ? { rotate: 360 } : undefined}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <div className="relative flex h-full w-full items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-indigo-600 to-indigo-950 font-display text-2xl font-bold tracking-wide text-white shadow-2xl shadow-indigo-900/40">
          Leteski
        </div>
      </div>

      {ROLES.map(({ label, Icon, color }, i) => (
        <div
          key={label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${SPOTS[i].x}%`, top: `${SPOTS[i].y}%` }}
        >
          <motion.button
            type="button"
            onClick={() => setActive(i)}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
            onFocus={() => {
              setActive(i)
              setPaused(true)
            }}
            onBlur={() => setPaused(false)}
            aria-pressed={active === i}
            initial={reduced ? false : { opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            animate={{ scale: active === i ? 1.12 : 1, y: live ? [0, -7, 0] : 0 }}
            transition={{ scale: { type: 'spring', stiffness: 250, damping: 16 }, y: loop(4, { delay: i * 0.6 }) }}
            className="flex w-52 items-center gap-3 rounded-3xl border-2 bg-white/90 p-3 text-base font-semibold text-slate-900 backdrop-blur-md transition-[border-color,box-shadow] duration-500"
            style={{
              borderColor: active === i ? color : '#e2e8f0',
              boxShadow: active === i ? `0 22px 45px -12px ${color}99` : '0 14px 30px -18px rgba(15,23,42,0.3)',
            }}
          >
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500"
              style={{ backgroundColor: active === i ? color : `${color}1a`, color: active === i ? '#ffffff' : color }}
            >
              <Icon size={26} />
            </span>
            {label}
          </motion.button>
        </div>
      ))}
    </div>
  )
}

// Four roles connected to Leteski
function Orbit({ reduced }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const live = inView && !reduced
  const current = ROLES[active]
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 768px)').matches)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)')
    const update = () => setWide(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!live || paused) return
    const timer = setTimeout(() => setActive((i) => (i + 1) % ROLES.length), 2800)
    return () => clearTimeout(timer)
  }, [live, paused, active])

  const spin = (duration) => ({ duration, repeat: Infinity, ease: 'linear' })

  return (
    <div
      ref={ref}
      className="relative mb-6 overflow-hidden rounded-[2rem] border border-slate-200/70 bg-gradient-to-b from-white to-slate-50 px-1 py-6 shadow-[0_30px_80px_-30px_rgba(49,46,129,0.3)] sm:py-10"
    >
      {/* Fine dot grid, faded at the edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(circle,black,transparent_70%)]"
      />

      {wide ? (
        <WideOrbit {...{ active, setActive, setPaused, live, reduced }} />
      ) : (
      <div
        className="relative mx-auto aspect-square w-full max-w-md"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        {/* Soft light that takes the colour of the selected role */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-1/4 rounded-full opacity-25 blur-3xl"
          animate={{ backgroundColor: current.color }}
          transition={{ duration: 1 }}
        />

        {/* Two light beams turning around the rings */}
        {[
          { inset: 'inset-[15%]', time: 7, turn: 360 },
          { inset: 'inset-[28%]', time: 11, turn: -360 },
        ].map(({ inset, time, turn }) => (
          <motion.div
            key={inset}
            aria-hidden="true"
            className={`absolute ${inset} rounded-full [mask-image:radial-gradient(closest-side,transparent_calc(100%_-_2px),black_calc(100%_-_1px))]`}
            style={{ background: `conic-gradient(transparent 55%, ${current.color})` }}
            animate={live ? { rotate: turn } : undefined}
            transition={spin(time)}
          />
        ))}

        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="50" cy="50" r="35" fill="none" stroke="#e2e8f0" strokeWidth="0.3" />
          <circle cx="50" cy="50" r="22" fill="none" stroke="#e2e8f0" strokeWidth="0.3" />
          <circle cx="50" cy="50" r="46" fill="none" stroke="#eef2f7" strokeWidth="0.3" />
          {ROLES.map((r) => (
            <line key={r.label} x1="50" y1="50" x2={r.x} y2={r.y} stroke="#e2e8f0" strokeWidth="0.4" />
          ))}
          {/* The selected line draws itself out from the centre */}
          <motion.line
            key={active}
            x1="50" y1="50" x2={current.x} y2={current.y}
            stroke={current.color} strokeWidth="0.8" strokeLinecap="round"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
          {live && (
            <motion.circle
              key={`dot-${active}`}
              r="1.3" fill={current.color}
              initial={{ cx: 50, cy: 50 }}
              animate={{ cx: current.x, cy: current.y, opacity: [0, 1, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </svg>

        {/* Centre */}
        <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 sm:h-32 sm:w-32">
          <motion.span
            aria-hidden="true"
            className="absolute -inset-3 rounded-full bg-indigo-200/50"
            animate={live ? { scale: [1, 1.15, 1] } : undefined}
            transition={loop(3)}
          />
          <div className="relative flex h-full w-full items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-indigo-600 to-indigo-950 font-display text-lg font-bold tracking-wide text-white shadow-2xl shadow-indigo-900/40 sm:text-2xl">
            Leteski
          </div>
        </div>

        {ROLES.map(({ label, Icon, x, y, color }, i) => (
          <div
            key={label}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <motion.button
              type="button"
              onClick={() => setActive(i)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              aria-pressed={active === i}
              animate={{ scale: active === i ? 1.1 : 1, y: live ? [0, -5, 0] : 0 }}
              transition={{ scale: { type: 'spring', stiffness: 250, damping: 18 }, y: loop(4, { delay: i * 0.5 }) }}
              whileTap={{ scale: 0.95 }}
              className="flex w-[5.5rem] flex-col items-center gap-2 rounded-3xl border bg-white/80 py-3 text-xs font-semibold text-slate-900 backdrop-blur-md transition-[border-color,box-shadow] duration-500 sm:w-32 sm:py-4 sm:text-sm"
              style={{
                borderColor: active === i ? color : '#e2e8f0',
                boxShadow: active === i ? `0 18px 40px -12px ${color}99` : '0 10px 25px -15px rgba(15,23,42,0.25)',
              }}
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-2xl transition-colors duration-500 sm:h-12 sm:w-12"
                style={{ backgroundColor: active === i ? color : `${color}1a`, color: active === i ? '#ffffff' : color }}
              >
                <Icon size={22} />
              </span>
              {label}
            </motion.button>
          </div>
        ))}
      </div>
      )}
    </div>
  )
}

// Card with 3D tilt, mouse spotlight and a floating icon
function TiltCard({ card, reduced }) {
  const { Icon, from, glow, box, badge, ring, line, text } = card
  const x = useMotionValue(-300)
  const y = useMotionValue(-300)
  const rotateX = useSpring(0, { stiffness: 150, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 150, damping: 18 })
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${x}px ${y}px, ${glow}, transparent 70%)`

  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 12)
    rotateX.set(((e.clientY - r.top) / r.height - 0.5) * -12)
  }

  const leave = () => {
    x.set(-300)
    y.set(-300)
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: reduced ? 0 : from, scale: reduced ? 1 : 0.9 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ type: 'spring', stiffness: 90, damping: 14 }}
      className="min-w-0"
    >
      <motion.article
        onPointerMove={move}
        onPointerLeave={leave}
        whileHover={reduced ? undefined : { y: -8 }}
        whileTap={reduced ? undefined : { scale: 0.98 }}
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className={`relative h-full overflow-hidden rounded-3xl border p-5 sm:p-8 ${box}`}
      >
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent"
          initial={{ x: '-150%' }}
          animate={reduced ? undefined : { x: '450%' }}
          transition={loop(1.8, { repeatDelay: 4 })}
        />
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { y: [0, -8, 0], rotate: [0, -6, 6, 0] }}
          transition={loop(4)}
          className="relative mb-5 h-14 w-14"
        >
          <motion.span
            className={`absolute inset-0 rounded-2xl border-2 ${ring}`}
            style={{ opacity: 0 }}
            animate={reduced ? undefined : { scale: [1, 1.6], opacity: [0.7, 0] }}
            transition={loop(2, { ease: 'easeOut' })}
          />
          <span className={`relative flex h-full w-full items-center justify-center rounded-2xl ${badge}`}>
            <Icon size={26} />
          </span>
        </motion.div>
        <p className="relative text-base leading-relaxed text-slate-700 sm:text-lg">{text}</p>
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: reduced ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className={`relative mt-6 h-1.5 origin-left overflow-hidden rounded-full ${line}`}
        >
          <motion.span
            className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent"
            initial={{ x: '-100%' }}
            animate={reduced ? undefined : { x: '300%' }}
            transition={loop(2.2, { repeatDelay: 0.6 })}
          />
        </motion.div>
      </motion.article>
    </motion.div>
  )
}

export default function About() {
  const reduced = useReducedMotion()

  return (
    <Section
      id="about"
      title="Everyone Has Something to Learn. Everyone Has Something to Teach."
      intro="More than just a learning platform."
    >
      <div className="relative isolate mx-auto w-full max-w-6xl">
        {/* Soft colour blobs that drift behind everything */}
        {['left-4 top-10 bg-amber-200', 'right-4 top-1/3 bg-violet-200', 'left-1/4 bottom-10 bg-sky-200'].map((pos, i) => (
          <motion.div
            key={pos}
            aria-hidden="true"
            animate={reduced ? undefined : { x: [0, i % 2 ? -12 : 12, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
            transition={loop(9 + i * 2)}
            className={`pointer-events-none absolute -z-10 h-40 w-40 rounded-full opacity-60 blur-3xl sm:h-72 sm:w-72 ${pos}`}
          />
        ))}

        <Orbit reduced={reduced} />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {CARDS.map((card, i) => (
            <TiltCard key={i} card={card} reduced={reduced} />
          ))}
        </div>

        {/* Quote with spinning border, floating sparkles and word-by-word reveal */}
        <div className="relative mt-5 overflow-hidden rounded-3xl p-1 shadow-xl shadow-rose-200/60 md:mt-6">
          <motion.div
            aria-hidden="true"
            style={{ x: '-50%', y: '-50%' }}
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="absolute left-1/2 top-1/2 aspect-square w-[220%] bg-[conic-gradient(#fbbf24,#fb7185,#8b5cf6,#38bdf8,#fbbf24)]"
          />

          <div className="relative isolate flex flex-col items-center overflow-hidden rounded-[20px] bg-gradient-to-br from-amber-50 via-white to-violet-100 px-4 py-12 text-center sm:px-10 sm:py-16">
            {['-left-10 -top-10 bg-amber-300', '-right-10 top-0 bg-violet-300', '-bottom-16 left-1/3 bg-rose-300', '-bottom-10 -right-10 bg-sky-300'].map((pos, i) => (
              <motion.span
                key={pos}
                aria-hidden="true"
                className={`absolute -z-10 h-44 w-44 rounded-full opacity-50 blur-3xl ${pos}`}
                animate={reduced ? undefined : { x: [0, i % 2 ? -50 : 50, 0], scale: [1, 1.3, 1] }}
                transition={loop(5 + i)}
              />
            ))}
            {['left-5 top-5 text-amber-500', 'right-6 top-10 text-violet-500', 'left-10 bottom-8 text-sky-400', 'right-10 bottom-6 text-rose-500', 'left-[18%] top-1/2 text-violet-500', 'right-[18%] top-1/2 text-amber-500'].map((pos, i) => (
              <motion.span
                key={pos}
                aria-hidden="true"
                className={`absolute ${pos}`}
                animate={reduced ? undefined : { scale: [0.6, 1.2, 0.6], rotate: [0, 90, 180], opacity: [0.3, 1, 0.3] }}
                transition={loop(2.5, { delay: i * 0.35 })}
              >
                <Sparkles size={28} />
              </motion.span>
            ))}

            <motion.p
              initial={reduced ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
              className="font-display text-2xl font-bold leading-snug tracking-tight text-slate-950 sm:text-4xl lg:text-5xl"
            >
              {QUOTE.map((sentence, s) => (
                <span key={sentence} className="mt-2 block">
                  {sentence.split(' ').map((word, w) => (
                    <motion.span
                      key={w}
                      variants={{
                        hidden: { opacity: 0, y: 24, rotate: 6 },
                        visible: { opacity: 1, y: 0, rotate: 0 },
                      }}
                      className="mr-[0.25em] inline-block last:mr-0"
                    >
                      {/* The last line keeps jumping in a wave */}
                      <motion.span
                        className={`inline-block ${s === 2 ? 'bg-gradient-to-r from-orange-600 via-rose-500 to-violet-600 bg-clip-text pb-1 text-transparent' : ''}`}
                        animate={reduced || s !== 2 ? undefined : { y: [0, -10, 0] }}
                        transition={loop(0.7, { delay: w * 0.15, repeatDelay: 1.8 })}
                      >
                        {word}
                      </motion.span>
                    </motion.span>
                  ))}
                </span>
              ))}
            </motion.p>

            <motion.div
              animate={reduced ? undefined : { scale: [1, 1.05, 1] }}
              transition={loop(1.8)}
              className="relative mt-8 w-full sm:w-auto [&>*]:w-full [&>*:last-child]:relative"
            >
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 via-rose-400 to-violet-500 blur-lg"
                animate={reduced ? undefined : { opacity: [0.5, 1, 0.5], scale: [1, 1.15, 1] }}
                transition={loop(1.8)}
              />
              <Button onClick={() => jump('features')}>
                <span className="inline-flex items-center justify-center gap-2">
                  Discover Leteski
                  <motion.span
                    className="inline-flex"
                    animate={reduced ? undefined : { x: [0, 4, 0], y: [0, -4, 0] }}
                    transition={loop(1)}
                  >
                    <ArrowUpRight size={18} />
                  </motion.span>
                </span>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </Section>
  )
}