import { IconBox, Shine } from './heroUi'
import {
  ArrowUpRight, ArrowRight, ArrowLeftRight, Code2, Palette,
  Mic, GraduationCap, Globe2, Wallet, Video, Zap, BookOpen, Users,
} from 'lucide-react'
import { links } from '../links'

const violet = 'bg-violet-100 text-violet-700'
const orange = 'bg-orange-100 text-orange-700'
const pink = 'bg-pink-100 text-pink-700'
const green = 'bg-emerald-100 text-emerald-700'
const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-700'
const headGradient = 'bg-gradient-to-r from-[#100d1c] via-[#2e1065] to-[#4c1d95] bg-clip-text text-transparent'
const flowGradient = 'hx-flow bg-[linear-gradient(90deg,#301264,#7c3aed,#db2777,#f97316,#301264)] bg-clip-text text-transparent'

const features = [
  [Video, 'Live Classes', 'Learn interactively'],
  [ArrowLeftRight, 'Skill Exchange', 'Share your knowledge'],
  [Globe2, 'Learn From Anywhere', 'Your time, your pace'],
  [Wallet, 'Teach & Earn', 'Turn skills into income'],
]

const glow = [
  'bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-lg shadow-violet-500/40',
  'bg-gradient-to-br from-sky-500 to-blue-700 text-white shadow-lg shadow-blue-500/40',
  'bg-gradient-to-br from-emerald-400 to-teal-600 text-white shadow-lg shadow-emerald-500/40',
  'bg-gradient-to-br from-orange-400 to-rose-500 text-white shadow-lg shadow-orange-500/40',
]

export default function Hero({ children }) {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#fcfbff] px-4 py-6 text-[#100d1c] sm:px-6 sm:py-8 lg:px-10 lg:pb-10 lg:pt-3 xl:px-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(109,40,217,0.13)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        <div className="hx-drift absolute -right-72 -top-72 h-[760px] w-[760px] bg-[radial-gradient(closest-side,#c4b5fd80,transparent)]" />
        <div className="hx-drift absolute -bottom-72 -left-72 h-[720px] w-[720px] bg-[radial-gradient(closest-side,#fed7aa80,transparent)] [animation-direction:reverse]" />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        <div className="lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-10 xl:gap-16">
          <div className="min-w-0 text-center lg:pt-5 lg:text-left">
            <div className="relative mb-5 inline-flex max-w-full overflow-hidden rounded-full bg-violet-200 p-[2px] shadow-[0_8px_30px_rgba(109,40,217,0.25)]">
              <span aria-hidden="true" className="hx-spin absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(transparent_55%,#7c3aed_75%,#fb923c_90%,transparent)]" />
              <div className="relative flex items-center gap-2 overflow-hidden rounded-full bg-white px-3 py-2 sm:gap-2.5 sm:px-4 sm:py-2.5">
                <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#28164f] text-white">
                  <span aria-hidden="true" className="absolute inset-0 md:motion-safe:animate-ping rounded-full bg-violet-500/50" />
                  <Zap size={15} fill="currentColor" className="relative" />
                </span>
                <span className="text-left text-[13px] font-extrabold leading-snug text-[#35176d] sm:text-[15px]">
                  The Future of Learning & Skill Exchange
                </span>
                <span aria-hidden="true" className="hx-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-violet-300/50 to-transparent" />
              </div>
            </div>

            <h1 className="font-display text-[clamp(1.3rem,7vw,2.8rem)] font-extrabold leading-[1.16] tracking-[-0.04em] sm:text-[clamp(2rem,5.4vw,3.4rem)] lg:text-[clamp(2rem,3.6vw,3.2rem)]">
              <span className="block whitespace-nowrap"><span className={headGradient}>Don't Pay to Learn.</span></span>
              <span className="mt-1.5 block whitespace-nowrap"><span className={headGradient}>Share What You Know,</span></span>
              <span className="mt-1.5 block whitespace-nowrap">
                <span className={`block pb-2 ${flowGradient}`}>Learn What You Don't.</span>
              </span>
            </h1>

            <div
              className="hx-flow mx-auto mt-3 h-[3px] w-24 rounded-full bg-[linear-gradient(90deg,#301264,#7c3aed,#fb923c,#301264)] lg:mx-0"
            />

            <p className="mx-auto mt-4 max-w-[580px] text-[15px] font-semibold leading-relaxed text-black sm:text-[17px] lg:mx-0">
              Share your expertise, learn from others, and exchange skills.{' '}
              <strong className="font-extrabold text-violet-700">No money, no payments</strong> — just learning from each other.
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-3 lg:justify-start">
              {features.slice(0, 3).map(([icon, title], i) => (
                <span
                  key={title}
                  className="flex items-center gap-2.5 rounded-2xl transition-transform motion-safe:hover:-translate-y-1 motion-safe:hover:scale-105 border border-violet-200 bg-white py-2 pl-2 pr-4 text-[13px] font-extrabold text-[#1d1533] shadow-[0_8px_22px_-8px_rgba(109,40,217,0.35)]"
                >
                  <IconBox icon={icon} color={glow[i]} className="h-9 w-9" />
                  {title}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
              <a
                href={links.learn}
                className={`group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#21113f] to-[#6d28d9] px-6 py-4 text-sm font-bold text-white shadow-[0_14px_35px_rgba(76,29,149,0.4)] transition hover:-translate-y-1 active:scale-95 motion-reduce:transform-none sm:w-auto sm:py-3.5 ${focus}`}
              >
                <Shine />
                <BookOpen size={18} /> Start Learning Today
                <ArrowUpRight size={18} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={links.teach}
                className={`group flex w-full items-center justify-center gap-2.5 rounded-2xl border border-violet-200 bg-white/80 px-6 py-4 text-sm font-bold text-[#28164f] backdrop-blur transition hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-50 active:scale-95 motion-reduce:transform-none sm:w-auto sm:py-3.5 ${focus}`}
              >
                <GraduationCap size={21} /> Become a Teacher
                <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </a>
            </div>

            <div className="mx-auto mt-5 flex w-fit max-w-full items-center gap-3 rounded-2xl border border-violet-200 bg-white/80 px-4 py-3 shadow-[0_8px_22px_-10px_rgba(109,40,217,0.35)] lg:hidden">
              <div className="flex shrink-0 -space-x-2">
                {[[Code2, violet], [Palette, orange], [Mic, pink], [Users, green]].map(([Icon, color], i) => (
                  <span key={i} className={`grid h-9 w-9 place-items-center rounded-full border-[3px] border-white ${color}`}>
                    <Icon size={15} />
                  </span>
                ))}
              </div>
              <div className="min-w-0 text-left">
                <p className="text-xs font-extrabold text-[#171322]">One Community. Endless Skills.</p>
                <p className="mt-1 text-xs text-slate-600">Learn together. Grow together.</p>
              </div>
            </div>
          </div>

          <div className="mt-10 min-w-0 lg:mt-0">
            {children}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 border-t border-violet-200/60 pt-7 sm:gap-4 lg:grid-cols-4">
          {features.map(([icon, title, text], i) => (
            <div
              key={title}
              className="group relative flex min-w-0 flex-col items-center overflow-hidden rounded-3xl border border-violet-200/70 bg-white/90 px-2 py-5 text-center shadow-[0_10px_30px_-15px_rgba(109,40,217,0.3)] backdrop-blur transition-[border-color,box-shadow,transform] motion-safe:hover:-translate-y-2 motion-safe:active:scale-95 hover:border-violet-400 hover:shadow-[0_20px_45px_-15px_rgba(109,40,217,0.35)] sm:p-5"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-center scale-x-50 bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400 transition-transform duration-500 group-hover:scale-x-100" />
              <IconBox icon={icon} color={glow[i]} className="mb-3 h-12 w-12 !rounded-2xl ring-4 ring-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 sm:mb-4 sm:h-14 sm:w-14 [&>svg]:h-6 [&>svg]:w-6 sm:[&>svg]:h-7 sm:[&>svg]:w-7" />
              <h2 className="font-display text-[15px] font-extrabold leading-tight tracking-tight text-[#171322] transition-colors group-hover:text-violet-700 sm:text-xl">{title}</h2>
              <p className="mt-1.5 text-[13px] font-semibold leading-relaxed text-[#4b4560] sm:text-[15px]">{text}</p>
            </div>
          ))}
        </div>

        <p className={`mt-8 pb-1 text-center font-display text-lg font-extrabold sm:text-2xl ${flowGradient}`}>
          Your Skills. Your Potential. Your Future.
        </p>
      </div>
    </section>
  )
}
