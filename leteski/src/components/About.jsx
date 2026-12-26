import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, BookOpen, Share2, Sprout } from 'lucide-react'
import { jump } from './ui'

const PROMISES = [
  {
    word: 'Learn',
    rest: 'without boundaries.',
    Icon: BookOpen,
    color: '#f59e0b',
    // book pages flip
    move: { rotateY: [0, 180, 360] },
  },
  {
    word: 'Share',
    rest: 'without limitations.',
    Icon: Share2,
    color: '#8b5cf6',
    // signal goes out
    move: { rotate: [0, -18, 18, 0], scale: [1, 1.2, 1] },
  },
  {
    word: 'Grow',
    rest: 'together.',
    Icon: Sprout,
    color: '#0ea5e9',
    // plant grows from the soil
    move: { scaleY: [0.3, 1.2, 1], scaleX: [0.8, 0.95, 1] },
  },
]

export default function Promise3({ reduced }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const running = inView && !paused && !reduced

  return (
    <div ref={ref} className="relative mt-5 md:mt-6">
      <ul
        className="grid gap-1 rounded-3xl border border-slate-200 bg-white p-2 shadow-[0_20px_50px_-28px_rgba(49,46,129,0.4)] md:grid-cols-3"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        {PROMISES.map(({ word, rest, Icon, color, move }, i) => {
          const on = active === i
          return (
            <li key={word} className="relative">
              {/* One highlight slides from Learn to Share to Grow */}
              {on && (
                <motion.span
                  layoutId="promise-highlight"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl"
                  style={{ backgroundColor: `${color}17` }}
                  transition={
                    reduced ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 24 }
                  }
                />
              )}

              <button
                type="button"
                onClick={() => setActive(i)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                onFocus={() => {
                  setActive(i)
                  setPaused(true)
                }}
                onBlur={() => setPaused(false)}
                aria-pressed={on}
                className="relative flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-colors duration-300"
                  style={{
                    backgroundColor: on ? color : `${color}1a`,
                    color: on ? '#ffffff' : color,
                  }}
                >
                  <motion.span
                    key={on ? 'on' : 'off'}
                    className="flex origin-bottom"
                    animate={on && !reduced ? move : undefined}
                    transition={{ duration: 0.9, ease: 'easeInOut' }}
                  >
                    <Icon size={22} />
                  </motion.span>
                </span>

                <span className="min-w-0 font-display">
                  <span className="block text-2xl font-bold tracking-tight text-slate-950">
                    {word}
                  </span>
                  <span className="block text-sm font-medium text-slate-600">{rest}</span>
                </span>
              </button>

              {/* Progress line: when it fills, the next step starts */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-0 h-[3px] overflow-hidden rounded-full"
              >
                {on && (
                  <motion.span
                    key={running ? 'run' : 'stop'}
                    className="block h-full origin-left rounded-full"
                    style={{ backgroundColor: color }}
                    initial={{ scaleX: running ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: running ? 2.8 : 0, ease: 'linear' }}
                    onAnimationComplete={() => {
                      if (running) setActive((i + 1) % PROMISES.length)
                    }}
                  />
                )}
              </span>
            </li>
          )
        })}
      </ul>

      <div className="mt-5 flex justify-center">
        <motion.button
          type="button"
          onClick={() => jump('features')}
          whileHover={reduced ? undefined : { scale: 1.03 }}
          whileTap={reduced ? undefined : { scale: 0.97 }}
          className="group flex w-full items-center justify-between gap-5 rounded-full bg-gradient-to-br from-indigo-600 to-indigo-950 py-1.5 pl-6 pr-1.5 font-bold text-white shadow-[0_14px_30px_-14px_rgba(49,46,129,0.7)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 sm:w-auto"
        >
          Discover Leteski
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-indigo-900 transition-transform duration-300 group-hover:rotate-45"
          >
            <ArrowUpRight size={18} />
          </span>
        </motion.button>
      </div>
    </div>
  )
}