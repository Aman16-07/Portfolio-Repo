import { useId, type CSSProperties, type Ref } from 'react'
import { cn } from '@/lib/utils'

interface BasketballProps {
  className?: string
  style?: CSSProperties
  /** Ref to the seam group, so callers can spin the ball while the lighting stays put. */
  seamRef?: Ref<SVGGElement>
  /** Initial seam rotation in degrees. */
  spin?: number
  /** Adds the fine pebble texture (keep it on for large balls). */
  texture?: boolean
}

/** A shaded basketball. Light is fixed top-left; only the seams rotate. */
export function Basketball({ className, style, seamRef, spin = -24, texture = true }: BasketballProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const base = `bb-base-${uid}`
  const shade = `bb-shade-${uid}`
  const shine = `bb-shine-${uid}`
  const pebble = `bb-pebble-${uid}`
  const clip = `bb-clip-${uid}`

  return (
    <svg viewBox="0 0 100 100" className={cn('block', className)} style={style} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={base} cx="36%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#ffa15a" />
          <stop offset="38%" stopColor="#f2711f" />
          <stop offset="74%" stopColor="#c64d12" />
          <stop offset="100%" stopColor="#7a2a07" />
        </radialGradient>
        <radialGradient id={shade} cx="36%" cy="30%" r="72%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.45" />
        </radialGradient>
        <radialGradient id={shine} cx="33%" cy="25%" r="34%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <pattern id={pebble} width="1.7" height="1.7" patternUnits="userSpaceOnUse">
          <circle cx="0.85" cy="0.85" r="0.42" fill="#3b1405" opacity="0.28" />
        </pattern>
        <clipPath id={clip}>
          <circle cx="50" cy="50" r="48" />
        </clipPath>
      </defs>

      <circle cx="50" cy="50" r="48" fill={`url(#${base})`} />
      {texture && <circle cx="50" cy="50" r="48" fill={`url(#${pebble})`} />}
      <g clipPath={`url(#${clip})`}>
        <g ref={seamRef} transform={`rotate(${spin} 50 50)`} fill="none" stroke="#1d0c04" strokeWidth="2.3" strokeLinecap="round">
          <path d="M50 1 C 43 30, 43 70, 50 99" />
          <path d="M1 50 C 30 57, 70 57, 99 50" />
          <path d="M15 11 C 34 32, 34 68, 15 89" />
          <path d="M85 11 C 66 32, 66 68, 85 89" />
        </g>
      </g>
      <circle cx="50" cy="50" r="48" fill={`url(#${shade})`} />
      <circle cx="50" cy="50" r="48" fill={`url(#${shine})`} />
      <circle cx="50" cy="50" r="47.6" fill="none" stroke="#2a0e03" strokeOpacity="0.55" strokeWidth="0.8" />
    </svg>
  )
}
