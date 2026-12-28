import { useReducedMotion } from '../useReducedMotion'

import { useEffect, useRef, useState } from 'react'

import {
  motion,
  useInView,
} from 'framer-motion'

import {
  Bot,
  Globe,
  Code,
  Palette,
  HeartPulse,
  PenTool,
  Sprout,
  Briefcase,
  ArrowRight,
} from 'lucide-react'

import { Section, go } from './ui'
import { links } from '../links'

export const cats = [
  [Bot, 'Artificial Intelligence', 'Explore AI concepts, tools and emerging technologies.'],
  [Globe, 'Web Development', 'Build modern websites and develop practical coding skills.'],
  [Code, 'Programming & App Development', 'Explore programming languages, mobile applications and software development.'],
  [Palette, 'Arts & Crafts', 'Express your creativity through hands-on artistic learning.'],
  [HeartPulse, 'Fitness & Wellness', 'Discover healthier habits and develop your wellness knowledge.'],
  [PenTool, 'Creative Skills', 'Explore creative thinking, design and self-expression.'],
  [Sprout, 'Personal Development', 'Improve communication, confidence and everyday life skills.'],
  [Briefcase, 'Professional Skills', 'Develop practical capabilities that support your career and business goals.'],
]

const COLORS = [
  { light: '#7c3aed', dark: '#3b0764', tint: '#f5f3ff' },
  { light: '#0284c7', dark: '#082f49', tint: '#f0f9ff' },
  { light: '#4f46e5', dark: '#1e1b4b', tint: '#eef2ff' },
  { light: '#e11d48', dark: '#881337', tint: '#fff1f2' },
  { light: '#047857', dark: '#022c22', tint: '#ecfdf5' },
  { light: '#c2410c', dark: '#431407', tint: '#fff7ed' },
  { light: '#0f766e', dark: '#042f2e', tint: '#f0fdfa' },
  { light: '#2563eb', dark: '#172554', tint: '#eff6ff' },
]

const ease = [0.22, 1, 0.36, 1]

const forever = (duration, extra = {}) => ({
  duration,
  repeat: Infinity,
  ease: 'easeInOut',
  ...extra,
})

/* =====================================
   ACTIVE CARD ANIMATED BACKGROUND
===================================== */

function AnimatedBackground({ color }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Moving ambient light */}
      <motion.div
        className="
          absolute -right-20 -top-20
          h-52 w-52 rounded-full
          bg-white/20 blur-[45px]
        "
        animate={{
          x: [0, -45, 0],
          y: [0, 50, 0],
          scale: [1, 1.25, 1],
        }}
        transition={forever(7)}
      />

      {/* Animated liquid waves */}
      {[0, 1].map((n) => (
        <motion.div
          key={n}
          className="
            absolute left-1/2
            h-[22rem] w-[22rem]
            rounded-[43%]
          "
          style={{
            bottom: n === 0 ? '-19rem' : '-19.5rem',
            marginLeft: '-11rem',
            background: n === 0
              ? '#ffffff12'
              : '#ffffff09',
          }}
          animate={{
            rotate: n === 0 ? [0, 360] : [360, 0],
          }}
          transition={{
            duration: 10 + n * 5,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Expanding decorative rings */}
      {[0, 1, 2].map((n) => (
        <motion.div
          key={n}
          className="
            absolute -right-12 -top-12
            h-36 w-36 rounded-full
            border border-white/20
          "
          initial={{
            scale: 0.6,
            opacity: 0,
          }}
          animate={{
            scale: [0.6, 1.8],
            opacity: [0, 0.5, 0],
          }}
          transition={forever(4, {
            delay: n * 1.2,
            ease: 'easeOut',
          })}
        />
      ))}

      {/* Rising light particles */}
      {[15, 35, 58, 80].map((left, n) => (
        <motion.span
          key={left}
          className="
            absolute bottom-0
            h-1.5 w-1.5 rounded-full
            bg-white
          "
          style={{
            left: `${left}%`,
            boxShadow: '0 0 10px #ffffff80',
          }}
          initial={{ opacity: 0 }}
          animate={{
            y: [10, -220],
            x: [0, n % 2 === 0 ? 15 : -15],
            opacity: [0, 0.65, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={forever(3.5, {
            delay: n * 0.65,
            ease: 'easeOut',
          })}
        />
      ))}

      {/* Premium moving shine */}
      <motion.div
        className="
          absolute inset-y-0 left-0
          w-1/3 -skew-x-12
          bg-gradient-to-r
          from-transparent
          via-white/20
          to-transparent
        "
        initial={{ x: '-150%' }}
        animate={{
          x: ['-150%', '450%'],
        }}
        transition={forever(1.8, {
          repeatDelay: 3,
        })}
      />

      {/* Subtle gradient depth */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            160deg,
            transparent 40%,
            ${color.dark}50
          )`,
        }}
      />
    </div>
  )
}

/* =====================================
   PREMIUM SKILL CARD
===================================== */

function SkillCard({
  item,
  index,
  selected,
  reduced,
  onHover,
  onLeave,
  onFocus,
  onBlur,
}) {
  const [, title, text] = item

  const color = COLORS[index]

  const cardRef = useRef(null)

  const visible = useInView(cardRef, {
    amount: 0.1,
  })

  const animate = selected && visible && !reduced

  return (
    <motion.div
      ref={cardRef}
      initial={
        reduced
          ? false
          : {
              opacity: 0,
              y: 25,
              scale: 0.97,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reduced ? 0 : 0.65,
        delay: reduced ? 0 : (index % 4) * 0.09,
        ease,
      }}
      className="min-w-0"
    >
      <motion.button
        type="button"
        onClick={() => go('Learning New Skills', title)}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') onHover()
        }}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse') onHover()
        }}
        onPointerLeave={onLeave}
        onFocus={onFocus}
        onBlur={onBlur}
        whileTap={
          reduced ? undefined : { scale: 0.97 }
        }
        className="
          group relative isolate
          flex h-full w-full min-w-0
          flex-col justify-end
          overflow-hidden
          rounded-[20px] border
          p-4 text-left
          transition-[border-color,box-shadow]
          duration-500
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-4
          sm:rounded-[24px] sm:p-5
          lg:min-h-[250px]
          lg:rounded-[28px] lg:p-6
          xl:p-7
        "
        style={{
          background: `linear-gradient(
            145deg,
            #ffffff 30%,
            ${color.tint}
          )`,
          borderColor: selected
            ? color.light
            : '#e2e8f0',
          outlineColor: color.light,
          boxShadow: selected
            ? `0 18px 35px -15px ${color.light}65`
            : '0 12px 30px -22px #0f172a35',
        }}
      >
        {/* Smooth active gradient transition */}
        <motion.div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0 -z-10
          "
          initial={false}
          animate={{
            opacity: selected ? 1 : 0,
          }}
          transition={{
            duration: reduced ? 0 : 0.75,
            ease,
          }}
          style={{
            background: `linear-gradient(
              145deg,
              ${color.dark} 0%,
              ${color.light} 100%
            )`,
          }}
        />

        {/* Minimal inactive background decoration */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-16 -right-16 -z-10
            h-44 w-44 rounded-full border
          "
          style={{
            borderColor: selected
              ? '#ffffff15'
              : `${color.light}10`,
          }}
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-24 -right-24 -z-10
            h-60 w-60 rounded-full border
          "
          style={{
            borderColor: selected
              ? '#ffffff10'
              : `${color.light}08`,
          }}
        />

        {/* Only active and visible card runs live effects */}
        {animate && (
          <div className="absolute inset-0 -z-10">
            <AnimatedBackground color={color} />
          </div>
        )}

        {/* Animated top accent line */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            width: selected ? '65%' : '20%',
          }}
          transition={{
            duration: reduced ? 0 : 0.65,
            ease,
          }}
          className="
            pointer-events-none absolute
            left-4 top-0 h-[3px]
            overflow-hidden rounded-b-full
            sm:left-5 lg:left-6
          "
          style={{
            background: selected
              ? 'linear-gradient(90deg,#ffffff,#ffffff10)'
              : `linear-gradient(
                  90deg,
                  ${color.light},
                  ${color.light}15
                )`,
          }}
        >
          {animate && (
            <motion.span
              className="
                block h-full w-1/3
                bg-gradient-to-r
                from-transparent
                via-white
                to-transparent
              "
              animate={{
                x: ['-100%', '300%'],
              }}
              transition={forever(2.5, {
                repeatDelay: 1,
              })}
            />
          )}
        </motion.span>

        {/* Category content */}
        <motion.span
          initial={false}
          animate={{
            y: animate ? -3 : 0,
          }}
          transition={{
            duration: reduced ? 0 : 0.5,
            ease,
          }}
          className="relative block"
        >
          {/* Heading */}
          <span
            className={`
              block min-w-0 break-words
              font-display text-[16px]
              font-extrabold leading-[1.3]
              tracking-[-0.035em]
              transition-colors duration-500
              sm:text-[21px]
              lg:text-[23px]
              ${
                selected
                  ? 'text-white'
                  : 'text-slate-950'
              }
            `}
          >
            {title}
          </span>

          {/* Expanding gradient underline */}
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              width: selected ? '100%' : '22%',
              opacity: selected ? 0.85 : 0.45,
            }}
            transition={{
              duration: reduced ? 0 : 0.65,
              ease,
            }}
            className="
              relative my-3 block
              h-[2px] rounded-full
              sm:my-4
            "
            style={{
              background: selected
                ? 'linear-gradient(90deg,#ffffff,#ffffff10)'
                : `linear-gradient(
                    90deg,
                    ${color.light},
                    ${color.light}30
                  )`,
            }}
          />

          {/* Description */}
          <span
            className={`
              block text-[13px]
              leading-[1.7]
              transition-colors duration-500
              sm:text-[14px]
              lg:text-[15px]
              lg:leading-[1.8]
              ${
                selected
                  ? 'text-white'
                  : 'text-slate-600'
              }
            `}
          >
            {text}
          </span>
        </motion.span>
      </motion.button>
    </motion.div>
  )
}

/* =====================================
   PREMIUM EXPLORE BUTTON
===================================== */

function ExploreButton({ reduced, inView }) {
  return (
    <div className="mt-7 flex justify-center sm:mt-10">
      <motion.a
        href={links.categories}
        whileHover={
          reduced ? undefined : { y: -3 }
        }
        whileTap={
          reduced ? undefined : { scale: 0.97 }
        }
        className="
          group relative isolate
          flex min-h-[54px] w-full
          items-center justify-between
          gap-4 overflow-hidden
          rounded-full
          border border-white/10
          bg-gradient-to-r
          from-slate-950
          via-slate-800
          to-slate-950
          py-1.5 pl-5 pr-1.5
          text-[13px] font-semibold
          tracking-wide text-white
          shadow-[0_15px_35px_-15px_#0f172a80]
          transition-shadow duration-500
          hover:shadow-[0_20px_40px_-15px_#0f172a90]
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-slate-950
          sm:w-auto sm:min-w-[290px]
          sm:pl-7 sm:text-sm
          lg:min-h-[60px]
        "
      >
        {/* Glass surface */}
        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute
            inset-0 -z-10
            bg-gradient-to-b
            from-white/10 to-transparent
          "
        />

        {/* Moving button shine */}
        {!reduced && inView && (
          <motion.span
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-y-0 left-0 w-1/3
              -skew-x-12
              bg-gradient-to-r
              from-transparent
              via-white/25
              to-transparent
            "
            initial={{ x: '-150%' }}
            animate={{
              x: ['-150%', '450%'],
            }}
            transition={forever(1.8, {
              repeatDelay: 3,
            })}
          />
        )}

        <span className="relative z-10">
          Explore All Categories
        </span>

        {/* Original arrow retained */}
        <span
          aria-hidden="true"
          className="
            relative z-10 flex h-10 w-10
            shrink-0 items-center justify-center
            overflow-hidden rounded-full
            bg-white text-slate-950
            transition-colors duration-300
            group-hover:bg-slate-200
            lg:h-12 lg:w-12
          "
        >
          <motion.span
            animate={
              reduced || !inView
                ? { x: 0 }
                : { x: [0, 3, 0] }
            }
            transition={
              reduced || !inView
                ? { duration: 0 }
                : forever(1.8)
            }
          >
            <ArrowRight
              size={21}
              strokeWidth={1.8}
            />
          </motion.span>
        </span>
      </motion.a>
    </div>
  )
}

/* =====================================
   MAIN SKILL CATEGORIES SECTION
===================================== */

export default function SkillCategories() {
  const reduced = useReducedMotion()

  const ref = useRef(null)

  const inView = useInView(ref, {
    amount: 0.1,
  })

  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(null)
  const [focused, setFocused] = useState(null)

  const selectedIndex = focused ?? hovered ?? active

  const paused =
    hovered !== null || focused !== null

  /* Automatic gradient spotlight */
  useEffect(() => {
    if (reduced || paused || !inView) return

    const timer = setTimeout(() => {
      setActive((previous) => (
        (previous + 1) % cats.length
      ))
    }, 2800)

    return () => clearTimeout(timer)
  }, [active, paused, inView, reduced])

  return (
    <Section
      id="skills"
      title="Whatever Your Passion, There's Always More to Learn."
      intro="Discover learning opportunities across diverse skill categories."
    >
      <div
        ref={ref}
        className="relative isolate"
      >
        {/* Lightweight ambient background */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            left-0 top-0 -z-10
            h-40 w-40 rounded-full
            bg-violet-200/30 blur-3xl
            sm:h-64 sm:w-64
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            bottom-0 right-0 -z-10
            h-40 w-40 rounded-full
            bg-sky-200/30 blur-3xl
            sm:h-64 sm:w-64
          "
        />

        {/* Fully responsive grid */}
        <div
          className="
            mx-auto grid w-full max-w-7xl
            grid-cols-1 gap-3
            min-[380px]:grid-cols-2
            min-[380px]:gap-2.5
            sm:gap-4
            md:grid-cols-3
            lg:grid-cols-4 lg:gap-5
          "
        >
          {cats.map((item, index) => (
            <SkillCard
              key={item[1]}
              item={item}
              index={index}
              selected={selectedIndex === index}
              reduced={reduced}
              onHover={() => {
                setHovered(index)
                setActive(index)
              }}
              onLeave={() => setHovered(null)}
              onFocus={() => setFocused(index)}
              onBlur={() => setFocused(null)}
            />
          ))}
        </div>

        <ExploreButton
          reduced={reduced}
          inView={inView}
        />
      </div>
    </Section>
  )
}
