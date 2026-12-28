export const Shine = () => (
  <span aria-hidden="true" className="hx-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
)

export function IconBox({ icon: Icon, color, className = 'h-11 w-11' }) {
  return (
    <div className={`grid shrink-0 place-items-center rounded-xl ${className} ${color}`}>
      <Icon size={21} />
    </div>
  )
}
