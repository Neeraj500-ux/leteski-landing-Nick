
import { motion, useReducedMotion } from 'framer-motion'
import {
  GraduationCap,
  Users,
  Sparkles,
  ArrowUpRight,
  Globe2,
  BookOpen,
  Quote,
} from 'lucide-react'
import { Section, Button, jump } from './ui'

export default function About() {
  const reducedMotion = useReducedMotion()

  const reveal = {
    hidden: {
      opacity: 0,
      y: reducedMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  }

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.18,
      },
    },
  }

  return (
    <Section
      id="about"
      title="Everyone Has Something to Learn. Everyone Has Something to Teach."
      intro="More than just a learning platform."
    >
      <div className="relative isolate mx-auto max-w-6xl">

        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-amber-200/30 blur-[100px]" />
          <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-violet-200/30 blur-[100px]" />
        </div>

        {/* About cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6"
        >

          {/* First card */}
          <motion.div
            variants={reveal}
            transition={{ duration: 0.65 }}
            whileHover={reducedMotion ? undefined : { y: -6 }}
            className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[28px] border border-amber-200/70 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-5 shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-amber-900/5 sm:p-8"
          >

            {/* Decorative elements */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-amber-200/60" />
            <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full border border-amber-200/60" />

            <motion.div
              animate={
                reducedMotion
                  ? {}
                  : { y: [0, -8, 0], rotate: [0, 5, 0] }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute right-8 top-8 hidden text-amber-400/60 sm:block"
              aria-hidden="true"
            >
              <Sparkles size={28} />
            </motion.div>

            <div className="relative mb-6 flex items-center gap-3">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/25 transition-transform duration-500 group-hover:rotate-6">
                <GraduationCap size={28} strokeWidth={1.7} />
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-white text-amber-600">
                <BookOpen size={19} />
              </div>

            </div>

            <p className="relative z-10 text-base font-medium leading-[1.85] text-slate-700 sm:text-lg">
              <span className="font-bold text-slate-950">
                Leteski
              </span>{' '}
              brings learners, educators, professionals and creators
              together in one connected digital learning ecosystem.
            </p>

            <div className="mt-7 flex items-center gap-2" aria-hidden="true">
              <div className="h-1.5 w-12 rounded-full bg-amber-400 transition-all duration-500 group-hover:w-20" />
              <div className="h-1.5 w-3 rounded-full bg-amber-200" />
              <div className="h-1.5 w-1.5 rounded-full bg-amber-200" />
            </div>

          </motion.div>

          {/* Second card */}
          <motion.div
            variants={reveal}
            transition={{ duration: 0.65 }}
            whileHover={reducedMotion ? undefined : { y: -6 }}
            className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[28px] border border-violet-200/70 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-5 shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-violet-900/5 sm:p-8"
          >

            <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-violet-200/60" />
            <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full border border-violet-200/60" />

            <motion.div
              animate={
                reducedMotion
                  ? {}
                  : { rotate: [0, 15, 0], y: [0, -6, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute right-8 top-8 hidden text-violet-400/60 sm:block"
              aria-hidden="true"
            >
              <Globe2 size={30} />
            </motion.div>

            <div className="relative mb-6 flex items-center gap-3">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-500/25 transition-transform duration-500 group-hover:-rotate-6">
                <Users size={26} strokeWidth={1.7} />
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-200 bg-white text-violet-600">
                <Sparkles size={19} />
              </div>

            </div>

            <p className="relative z-10 text-base font-medium leading-[1.85] text-slate-700 sm:text-lg">
              Whether you're looking to master a new skill, share your
              expertise or connect with like-minded individuals,{' '}
              <span className="font-bold text-slate-950">
                Leteski
              </span>{' '}
              helps you take the next step towards personal and
              professional growth.
            </p>

            <div className="mt-7 flex items-center gap-2" aria-hidden="true">
              <div className="h-1.5 w-12 rounded-full bg-violet-500 transition-all duration-500 group-hover:w-20" />
              <div className="h-1.5 w-3 rounded-full bg-violet-200" />
              <div className="h-1.5 w-1.5 rounded-full bg-violet-200" />
            </div>

          </motion.div>

        </motion.div>

        {/* Animated quote section */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative mt-5 overflow-hidden rounded-[28px] p-[1.5px] md:mt-6"
        >

          {/* Rotating gradient border */}
          <motion.div
            animate={reducedMotion ? {} : { rotate: 360 }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute -inset-[150%] bg-[conic-gradient(from_0deg,#fbbf24,#ffffff,#a78bfa,#ffffff,#fbbf24)]"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-[27px] bg-white px-5 py-8 sm:px-10 sm:py-12">

            <div className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-amber-100/60 blur-3xl" />
            <div className="pointer-events-none absolute -right-16 top-0 h-48 w-48 rounded-full bg-violet-100/60 blur-3xl" />

            <div className="relative flex flex-col items-center text-center">

              <motion.div
                animate={
                  reducedMotion
                    ? {}
                    : { y: [0, -5, 0] }
                }
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-600"
                aria-hidden="true"
              >
                <Quote size={24} />
              </motion.div>

              <p className="font-display text-[23px] font-bold leading-[1.4] tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">

                Learn without boundaries.

                <span className="mt-1 block">
                  Share without limitations.
                </span>

                <span className="mt-2 block bg-gradient-to-r from-amber-600 via-orange-500 to-violet-600 bg-clip-text text-transparent">
                  Grow together.
                </span>

              </p>

              {/* CTA */}
              <motion.div
                whileHover={
                  reducedMotion ? undefined : { scale: 1.04 }
                }
                whileTap={
                  reducedMotion ? undefined : { scale: 0.97 }
                }
                className="mt-7 max-w-full"
              >
                <Button onClick={() => jump('features')}>
                  <span className="inline-flex items-center justify-center gap-2">
                    Discover Leteski
                    <ArrowUpRight size={18} />
                  </span>
                </Button>
              </motion.div>

            </div>
          </div>
        </motion.div>

      </div>
    </Section>
  )
}
