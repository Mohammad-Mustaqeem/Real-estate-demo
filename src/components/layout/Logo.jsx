import { Link } from 'react-router-dom'

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-3 ${className}`}>
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient shadow-glow">
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
          <path
            d="M16 5 L26 13 V27 H21 V19 H11 V27 H6 V13 Z"
            stroke="#0b0b0d"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-wide text-white">
          Aurelia
        </span>
        <span className="text-[0.6rem] font-medium uppercase tracking-[0.35em] text-gold-300">
          Estates
        </span>
      </span>
    </Link>
  )
}
