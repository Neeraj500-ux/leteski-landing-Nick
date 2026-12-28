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
    <section id="top" className="relative isolate overflow-hidden bg-[#fcfbff] px-4 pb-8 pt-5 text-[#100d1c] sm:px-6 sm:py-8 lg:px-10 lg:pb-10 lg:pt-3 xl:px-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(109,40,217,0.13)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)] sm:bg-[size:28px_28px]" />
        <div className="hx-drift absolute -right-72 -top-72 h-[760px] w-[760px] bg-[radial-gradient(closest-side,#c4b5fd80,transparent)]" />
        <div className="hx-drift absolute -bottom-72 -left-72 h-[720px] w-[720px] bg-[radial-gradient(closest-side,#fed7aa80,transparent)] [animation-direction:reverse]" />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        <div className="lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-10 xl:gap-16">
          {/* Mobile: flex order se CTA upar aata hai. sm se aage layout pehle jaisa */}
          <div className="flex min-w-0 flex-col text-center sm:block lg:pt-5 lg:text-left">
            <div className="relative mb-4 inline-flex max-w-full self-center overflow-hidden rounded-full bg-violet-200 p-[2px] shadow-[0_8px_30px_rgba(109,40,217,0.25)] sm:mb-5">
              <span aria-hidden="true" className="hx-spin absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(transparent_55%,#7c3aed_75%,#fb923c_90%,transparent)]" />
              <div className="relative flex items-center gap-2 overflow-hidden rounded-full bg-white py-1.5 pl-1.5 pr-3 sm:gap-2.5 sm:px-4 sm:py-2.5">
                <span className="relative grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#28164f] text-white sm:h-7 sm:w-7">
                  <span aria-hidden="true" className="absolute inset-0 rounded-full bg-violet-500/50 md:motion-safe:animate-ping" />
                  <Zap size={14} fill="currentColor" className="relative" />
                </span>
                <span className="text-left text-[11.5px] font-extrabold leading-snug text-[#35176d] min-[390px]:text-[13px] sm:text-[15px]">
                  The Future of Learning & Skill Exchange
                </span>
                <span aria-hidden="true" className="hx-shine absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-violet-300/50 to-transparent" />
              </div>
            </div>

            <h1 className="font-display text-[clamp(1.5rem,7.8vw,2.8rem)] font-extrabold leading-[1.14] tracking-[-0.045em] sm:text-[clamp(2rem,5.4vw,3.4rem)] sm:leading-[1.16] sm:tracking-[-0.04em] lg:text-[clamp(2rem,3.6vw,3.2rem)]">
              <span className="block whitespace-nowrap"><span className={headGradient}>Don't Pay to Learn.</span></span>
              <span className="mt-1 block whitespace-nowrap sm:mt-1.5"><span className={headGradient}>Share What You Know,</span></span>
              <span className="mt-1 block whitespace-nowrap sm:mt-1.5">
                <span className={`block pb-2 ${flowGradient}`}>Learn What You Don't.</span>
              </span>
            </h1>

            <div className="hx-flow mx-auto mt-2 h-[3px] w-24 rounded-full bg-[linear-gradient(90deg,#301264,#7c3aed,#fb923c,#301264)] sm:mt-3 lg:mx-0" />

            <p className="mx-auto mt-4 max-w-[340px] text-[15px] font-semibold leading-relaxed text-[#2a2438] sm:max-w-[580px] sm:text-[17px] sm:text-black lg:mx-0">
              Share your expertise, learn from others, and exchange skills.{' '}
              <strong className="font-extrabold text-violet-700">No money, no payments</strong> — just learning from each other.
            </p>

            {/* Mobile: 3 barabar tiles, icon upar */}
            <div className="order-1 mt-5 grid grid-cols-3 gap-2 sm:mt-4 sm:flex sm:flex-wrap sm:justify-center sm:gap-3 lg:justify-start">
              {features.slice(0, 3).map(([icon, title], i) => (
                <span
                  key={title}
                  className="flex min-w-0 flex-col items-center gap-2 rounded-2xl border border-violet-200 bg-white px-1.5 py-3 text-[11.5px] font-extrabold leading-tight text-[#1d1533] shadow-[0_8px_22px_-8px_rgba(109,40,217,0.35)] transition-transform motion-safe:hover:-translate-y-1 motion-safe:hover:scale-105 sm:flex-row sm:gap-2.5 sm:py-2 sm:pl-2 sm:pr-4 sm:text-[13px]"
                >
                  <IconBox icon={icon} color={glow[i]} className="h-9 w-9" />
                  {title}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3 lg:justify-start">
              <a
                href={links.learn}
                className={`group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#21113f] to-[#6d28d9] px-6 py-4 text-[15px] font-bold text-white shadow-[0_14px_35px_rgba(76,29,149,0.4)] transition hover:-translate-y-1 active:scale-95 motion-reduce:transform-none sm:w-auto sm:py-3.5 sm:text-sm ${focus}`}
              >
                <Shine />
                <BookOpen size={18} /> Start Learning Today
                <ArrowUpRight size={18} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={links.teach}
                className={`group flex w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-violet-300 bg-white/90 px-6 py-3.5 text-[15px] font-bold text-[#28164f] backdrop-blur transition hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-50 active:scale-95 motion-reduce:transform-none sm:w-auto sm:border sm:border-violet-200 sm:bg-white/80 sm:py-3.5 sm:text-sm ${focus}`}
              >
                <GraduationCap size={21} /> Become a Teacher
                <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </a>
            </div>

            <div className="order-2 mx-auto mt-3 flex w-full max-w-full items-center justify-center gap-3 rounded-2xl border border-violet-200 bg-white/80 px-3 py-3 shadow-[0_8px_22px_-10px_rgba(109,40,217,0.35)] sm:mt-5 sm:w-fit sm:px-4 lg:hidden">
              <div className="flex shrink-0 -space-x-2.5 sm:-space-x-2">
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

          <div className="mt-8 min-w-0 sm:mt-10 lg:mt-0">
            {children}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2.5 border-t border-violet-200/60 pt-6 sm:mt-10 sm:gap-4 sm:pt-7 lg:grid-cols-4">
          {features.map(([icon, title, text], i) => (
            <div
              key={title}
              className="group relative flex min-w-0 flex-col items-start overflow-hidden rounded-2xl border border-violet-200/70 bg-white/90 p-3.5 text-left shadow-[0_10px_30px_-15px_rgba(109,40,217,0.3)] backdrop-blur transition-[border-color,box-shadow,transform] hover:border-violet-400 hover:shadow-[0_20px_45px_-15px_rgba(109,40,217,0.35)] motion-safe:hover:-translate-y-2 motion-safe:active:scale-95 sm:items-center sm:rounded-3xl sm:p-5 sm:text-center"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-center bg-gradient-to-r from-violet-600 via-pink-500 to-orange-400 transition-transform duration-500 sm:scale-x-50 sm:group-hover:scale-x-100" />
              <IconBox icon={icon} color={glow[i]} className="mb-3 h-11 w-11 !rounded-2xl ring-4 ring-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 sm:mb-4 sm:h-14 sm:w-14 [&>svg]:h-5 [&>svg]:w-5 sm:[&>svg]:h-7 sm:[&>svg]:w-7" />
              <h2 className="font-display text-sm font-extrabold leading-tight tracking-tight text-[#171322] transition-colors group-hover:text-violet-700 sm:text-xl">{title}</h2>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-[#4b4560] sm:mt-1.5 sm:text-[15px]">{text}</p>
            </div>
          ))}
        </div>

        <p className={`mt-7 pb-1 text-center font-display text-base font-extrabold sm:mt-8 sm:text-2xl ${flowGradient}`}>
          Your Skills. Your Potential. Your Future.
        </p>
      </div>
    </section>
  )
}