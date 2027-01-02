import { ArrowRight, BookOpen, Mail, Phone, Sparkles, User, X } from 'lucide-react'
import { links } from '../links'

function Field({ label, icon: Icon, prefix, ...props }) {
  return (
    <label className="block min-w-0 text-sm font-bold text-[#21113f]">
      {label}{props.required && <span aria-hidden="true" className="text-rose-700"> *</span>}
      <span className="relative mt-1.5 block">
        <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center gap-2">
          <Icon aria-hidden="true" size={18} className="text-violet-600" />
          {prefix && <span className="border-r border-violet-200 pr-2 text-base font-semibold">{prefix}</span>}
        </span>
        <input
          {...props}
          className={`h-12 w-full min-w-0 rounded-xl border border-violet-200 bg-white ${prefix ? 'pl-[5.25rem]' : 'pl-10'} pr-3 text-base font-medium text-slate-900 transition placeholder:text-slate-400 hover:border-violet-400 focus:border-violet-600 focus:outline-none focus:ring-4 focus:ring-violet-100`}
        />
      </span>
    </label>
  )
}

export default function LearnDialog() {
  return (
    <dialog
      id="learn-dialog"
      aria-labelledby="learn-title"
      className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-3xl bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-[#160b30]/65 backdrop:backdrop-blur-sm"
    >
      <div className="bg-gradient-to-br from-violet-100 via-white to-orange-50 p-4 min-[360px]:p-5 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet-700 text-white shadow-lg shadow-violet-200 sm:grid">
            <BookOpen aria-hidden="true" size={24} />
          </span>
          <h2 id="learn-title" className="font-display text-xl font-extrabold leading-tight text-[#21113f] min-[360px]:text-2xl sm:text-3xl">
            Welcome to Leteski
          </h2>
          <button type="button" aria-label="Close form" className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#21113f] shadow-sm ring-1 ring-violet-100 hover:bg-violet-100">
            <X aria-hidden="true" size={20} />
          </button>
        </div>

        <form method="post" className="mt-3 min-[360px]:mt-5 sm:mt-7">
          <fieldset className="grid min-w-0 gap-3 min-[360px]:gap-4 sm:grid-cols-2 sm:gap-5">
            <Field label="Name" icon={User} name="name" required autoComplete="name" maxLength={100} pattern=".*\S.*" placeholder="Your full name" />
            <Field
              label="Mobile Number" icon={Phone} prefix="+91" name="mobile" required
              type="tel" inputMode="numeric" autoComplete="tel-national"
              maxLength={10} pattern="[0-9]{10}" title="Enter exactly 10 digits"
              placeholder="10-digit number"
            />
            <Field label="Skill You Have" icon={Sparkles} name="skill" maxLength={150} pattern=".*\S.*" placeholder="e.g. Graphic design" />
            <Field label="Email ID" icon={Mail} name="email" type="email" autoComplete="email" maxLength={254} pattern=".+@.+\..+" placeholder="you@example.com" />
          </fieldset>
          <p role="alert" className="mt-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-800 empty:hidden" />
          <button type="submit" className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#21113f] to-[#6d28d9] px-4 py-3 text-base font-bold text-white shadow-lg shadow-violet-900/20 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70 min-[360px]:mt-6">
            <span aria-live="polite">Continue</span>
            <ArrowRight aria-hidden="true" size={19} />
          </button>
          <p className="mt-4 text-center text-xs leading-relaxed text-slate-600">
            Leteski will save your details.{' '}
            <a href={links.privacy} target="_blank" rel="noopener noreferrer" className="font-bold text-violet-700 underline">Privacy Policy</a>
          </p>
        </form>
      </div>
    </dialog>
  )
}
