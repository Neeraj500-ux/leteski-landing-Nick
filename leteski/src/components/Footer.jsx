
import { useRef } from 'react'
import {
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion'
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'

const quick = [
  ['Home', '#top'],
  ['About Us', '#about'],
  ['Explore Skills', '#skills'],
  ['How It Works', '#how'],
  ['Become a Teacher', '#teach'],
  ['Contact Us', '#contact'],
]

const legal = [
  'Privacy Policy',
  'Terms & Conditions',
  'Refund & Cancellation Policy',
  'Community Guidelines',
].map((x) => [x, 'https://www.gizmoverse.org'])

const contact = [
  [
    'gizmoverseprivatelimited@gmail.com',
    'mailto:gizmoverseprivatelimited@gmail.com',
  ],
  [
    '+91 98185 98508',
    'tel:+919818598508',
  ],
  [
    'www.gizmoverse.org',
    'https://www.gizmoverse.org',
  ],
]

const socials = [
  ['Instagram', Instagram, 'https://www.instagram.com/leteski_/reels/'],
  ['Facebook', Facebook, 'https://www.facebook.com/profile.php?id=615968702625748&sk=reels_tab'],
  ['LinkedIn', Linkedin, 'https://www.linkedin.com/company/leteski/'],
  ['YouTube', Youtube, 'https://www.youtube.com/@leteski'],
]

const ease = [0.22, 1, 0.36, 1]

const styles = `
  .leteski-footer .lf-link {
    position: relative;
    display: inline-block;
    max-width: 100%;
    color: #cbd5e1;
    overflow-wrap: anywhere;
    transition: color .35s ease, transform .35s ease;
  }

  .leteski-footer .lf-link::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -3px;
    width: 100%;
    height: 1px;
    background: linear-gradient(
      90deg,
      #fbbf24,
      transparent
    );
    transform: scaleX(0);
    transform-origin: left;
    transition: transform .45s cubic-bezier(.22,1,.36,1);
  }

  .leteski-footer .lf-link:hover {
    color: #fbbf24;
    transform: translateX(4px);
  }

  .leteski-footer .lf-link:hover::after,
  .leteski-footer .lf-link:focus-visible::after {
    transform: scaleX(1);
  }

  .leteski-footer .lf-column {
    min-width: 0;
  }

  .leteski-footer .lf-column:hover .lf-line {
    transform: scaleX(1);
  }

  .leteski-footer .lf-line {
    transform: scaleX(.4);
    transform-origin: left;
    transition: transform .6s cubic-bezier(.22,1,.36,1);
  }

  @media (prefers-reduced-motion: reduce) {
    .leteski-footer *,
    .leteski-footer *::after {
      animation: none !important;
      transition: none !important;
    }

    .leteski-footer .lf-link:hover {
      transform: none;
    }
  }
`

/* =====================================
   PREMIUM FOOTER COLUMN
===================================== */

function Col({ h, items, reduced, index }) {
  return (
    <motion.div
      initial={
        reduced
          ? false
          : { opacity: 0, y: 18 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reduced ? 0 : 0.65,
        delay: reduced ? 0 : index * 0.1,
        ease,
      }}
      className="lf-column"
    >
      <h3
        className="
          m-0 font-display
          text-[17px] font-semibold
          tracking-tight text-white
          sm:text-lg
          lg:text-[20px]
        "
      >
        {h}
      </h3>

      {/* Animated heading underline */}
      <span
        aria-hidden="true"
        className="
          lf-line mb-4 mt-3 block
          h-[2px] w-14 rounded-full
          bg-gradient-to-r
          from-amber-400 to-transparent
          lg:mb-6
        "
      />

      <ul className="m-0 list-none space-y-3 p-0">
        {items.map(([title, url]) => (
          <li key={title} className="min-w-0">
            <a
              href={url}
              className="
                lf-link text-[13px]
                leading-[1.7]
                focus-visible:rounded-sm
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-amber-400
                sm:text-[14px]
                lg:text-[15px]
              "
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

/* =====================================
   ANIMATED BACKGROUND
===================================== */

function FooterBackground({ live }) {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute
        inset-0 -z-10 overflow-hidden
      "
    >
      {/* Premium dark gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse at top left,
              #312e8140,
              transparent 50%
            ),
            radial-gradient(
              ellipse at bottom right,
              #78350f25,
              transparent 45%
            ),
            linear-gradient(
              135deg,
              #080b16,
              #111827 55%,
              #080b16
            )
          `,
        }}
      />

      {/* Subtle grid texture */}
      <div
        className="
          absolute inset-0 opacity-[0.035]
        "
        style={{
          backgroundImage: `
            linear-gradient(
              #ffffff 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              #ffffff 1px,
              transparent 1px
            )
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Moving purple ambient glow */}
      <motion.div
        className="
          absolute -left-32 -top-32
          h-64 w-64 rounded-full
          bg-violet-600/20 blur-[90px]
          lg:h-96 lg:w-96
        "
        animate={
          live
            ? {
                x: [0, 80, 0],
                y: [0, 40, 0],
                scale: [1, 1.2, 1],
              }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={
          live
            ? {
                duration: 12,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            : { duration: 0 }
        }
      />

      {/* Moving golden ambient glow */}
      <motion.div
        className="
          absolute -bottom-40 -right-20
          h-72 w-72 rounded-full
          bg-amber-500/10 blur-[100px]
          lg:h-[420px] lg:w-[420px]
        "
        animate={
          live
            ? {
                x: [0, -70, 0],
                y: [0, -40, 0],
                scale: [1, 1.3, 1],
              }
            : { x: 0, y: 0, scale: 1 }
        }
        transition={
          live
            ? {
                duration: 15,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            : { duration: 0 }
        }
      />

      {/* Decorative desktop orbit rings */}
      <div
        className="
          absolute -right-48 -top-48
          hidden h-[550px] w-[550px]
          rounded-full border border-white/5
          lg:block
        "
      />

      <div
        className="
          absolute -right-40 -top-40
          hidden h-[430px] w-[430px]
          rounded-full border border-white/5
          lg:block
        "
      />
    </div>
  )
}

/* =====================================
   MAIN FOOTER COMPONENT
===================================== */

export default function Footer() {
  const ref = useRef(null)

  const reduced = useReducedMotion()

  const inView = useInView(ref, {
    amount: 0.05,
  })

  const live = inView && !reduced

  return (
    <footer
      ref={ref}
      className="
        leteski-footer
        relative isolate w-full
        overflow-hidden bg-slate-950
        px-4 text-white
        sm:px-6 lg:px-10
      "
    >
      <style>{styles}</style>

      <FooterBackground live={live} />

      {/* Animated top gradient border */}
      <div
        aria-hidden="true"
        className="
          absolute inset-x-0 top-0
          h-[2px] overflow-hidden
          bg-gradient-to-r
          from-transparent
          via-violet-500/60
          to-transparent
        "
      >
        {live && (
          <motion.span
            className="
              block h-full w-1/3
              bg-gradient-to-r
              from-transparent
              via-amber-300
              to-transparent
            "
            initial={{ x: '-100%' }}
            animate={{
              x: ['-100%', '400%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatDelay: 2,
              ease: 'easeInOut',
            }}
          />
        )}
      </div>

      <div
        className="
          mx-auto w-full max-w-7xl
          pt-10 sm:pt-14
          lg:pt-20
        "
      >
        {/* Main responsive footer grid */}
        <div
          className="
            grid min-w-0 grid-cols-2
            gap-x-5 gap-y-8

            sm:gap-x-8 sm:gap-y-10

            lg:grid-cols-[1.25fr_0.85fr_1fr_1.25fr]
            lg:gap-8

            xl:gap-12
          "
        >
          {/* Brand introduction */}
          <motion.div
            initial={
              reduced
                ? false
                : { opacity: 0, y: 20 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduced ? 0 : 0.7,
              ease,
            }}
            className="
              col-span-2 min-w-0
              border-b border-white/10
              pb-7

              lg:col-span-1
              lg:border-b-0 lg:pb-0
            "
          >
            <h2
              className="
                m-0 font-display
                font-bold leading-tight
                tracking-[-0.035em]
              "
            >
              <span
                className="
                  block text-[38px]
                  sm:text-[44px]
                  lg:text-[48px]
                  xl:text-[54px]
                "
                style={{
                  background: `
                    linear-gradient(
                      110deg,
                      #ffffff 15%,
                      #fde68a 65%,
                      #fbbf24 100%
                    )
                  `,
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                Leteski
              </span>

              <span
                className="
                  mt-3 block
                  text-[14px] font-medium
                  leading-relaxed
                  tracking-normal
                  text-slate-300
                  lg:text-[15px]
                "
              >
                — A Brand by Gizmoverse Private Limited
              </span>
            </h2>

            <span
              aria-hidden="true"
              className="
                my-5 block h-px
                w-24 bg-gradient-to-r
                from-amber-400/80
                to-transparent
              "
            />

            <p
              className="
                m-0 max-w-sm
                text-[14px]
                leading-[1.85]
                text-slate-400
                lg:text-[15px]
              "
            >
              Empowering individuals through learning,
              teaching, skill exchange and meaningful
              connections.
            </p>

            <div className="mt-5 flex items-center gap-2" aria-label="Social media">
              {socials.map(([label, Icon, url]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-violet-400/60 hover:bg-violet-500/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick links */}
          <Col
            h="Quick Links"
            items={quick}
            reduced={reduced}
            index={1}
          />

          {/* Legal links */}
          <Col
            h="Legal"
            items={legal}
            reduced={reduced}
            index={2}
          />

          {/* Contact information */}
          <address
            id="contact"
            className="
              col-span-2 min-w-0
              rounded-[18px]
              border border-white/10
              bg-white/[0.035]
              p-4 not-italic
              [overflow-wrap:anywhere]

              sm:p-6

              lg:col-span-1
              lg:rounded-none
              lg:border-0
              lg:bg-transparent
              lg:p-0
            "
          >
            <Col
              h="Contact Us"
              items={contact}
              reduced={reduced}
              index={3}
            />

            <p
              className="
                mb-0 mt-5
                border-t border-white/10
                pt-4 text-[13px]
                leading-[1.8]
                text-slate-400
                lg:text-[14px]
              "
            >
              Gizmoverse Private Limited,
              New Delhi, India
            </p>
          </address>
        </div>

        {/* Premium animated separator */}
        <div
          aria-hidden="true"
          className="
            relative mt-9 h-px
            overflow-hidden
            bg-gradient-to-r
            from-transparent
            via-white/20
            to-transparent
            sm:mt-12 lg:mt-16
          "
        >
          {live && (
            <motion.span
              className="
                block h-full w-1/4
                bg-gradient-to-r
                from-transparent
                via-amber-300/80
                to-transparent
              "
              animate={{
                x: ['-100%', '500%'],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatDelay: 3,
                ease: 'easeInOut',
              }}
            />
          )}
        </div>

        {/* Copyright */}
        <div
          className="
            py-6 text-center
            sm:py-7 lg:py-8
          "
        >
          <p
            className="
              m-0 text-[11px]
              leading-relaxed
              tracking-wide
              text-slate-400
              sm:text-[13px]
            "
          >
            © 2026 Gizmoverse Private Limited.
            All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
