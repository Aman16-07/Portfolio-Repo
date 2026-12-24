import { forwardRef } from 'react'

/** Hoop geometry, in viewBox units (160 × 200). */
export const HOOP = {
  width: 160,
  height: 200,
  rimX: 80,
  rimY: 104,
  rimRx: 38,
  /** Ball diameter that fits the rim nicely, in the same units. */
  ball: 46,
  netBottom: 168,
} as const

const RIM_RY = 8
const MID = { y: 138, rx: 30, ry: 6 }
const BOT = { y: HOOP.netBottom, rx: 23, ry: 5 }
const STRANDS = 12

const pt = (rx: number, ry: number, y: number, t: number) =>
  `${(HOOP.rimX + rx * Math.cos(t)).toFixed(2)} ${(y + ry * Math.sin(t)).toFixed(2)}`

/** Diamond net mesh, split into the half in front of the ball and the half behind it. */
function netPaths(front: boolean) {
  const paths: string[] = []
  const step = Math.PI / STRANDS
  for (let i = 0; i < STRANDS; i++) {
    const t = (i / STRANDS) * Math.PI * 2
    for (const dir of [1, -1]) {
      const tm = t + dir * step
      if (Math.sin((t + tm) / 2) >= 0 !== front) continue
      paths.push(`M${pt(HOOP.rimRx, RIM_RY, HOOP.rimY, t)} L${pt(MID.rx, MID.ry, MID.y, tm)} L${pt(BOT.rx, BOT.ry, BOT.y, t)}`)
    }
  }
  const sweep = front ? 0 : 1
  for (const ring of [MID, BOT]) {
    paths.push(`M${HOOP.rimX - ring.rx} ${ring.y} A${ring.rx} ${ring.ry} 0 0 ${sweep} ${HOOP.rimX + ring.rx} ${ring.y}`)
  }
  return paths
}

const FRONT_NET = netPaths(true)
const BACK_NET = netPaths(false)
const rimArc = (front: boolean) =>
  `M${HOOP.rimX - HOOP.rimRx} ${HOOP.rimY} A${HOOP.rimRx} ${RIM_RY} 0 0 ${front ? 0 : 1} ${HOOP.rimX + HOOP.rimRx} ${HOOP.rimY}`

interface HoopProps {
  className?: string
  /** Multiplies every stroke width, so a small hoop still reads clearly. */
  weight?: number
}

/** Backboard, bracket, back half of the rim and net. Drawn behind the ball. */
export function HoopBack({ className, weight = 1, board = 'rgb(243 236 223 / 0.07)', square = true }: HoopProps & { board?: string; square?: boolean }) {
  return (
    <svg viewBox={`0 0 ${HOOP.width} ${HOOP.height}`} className={className} aria-hidden="true" focusable="false">
      <rect x="6" y="4" width="148" height="88" rx="6" fill={board} stroke="#f3ecdf" strokeWidth={3 * weight} />
      <rect x="6" y="4" width="148" height="88" rx="6" fill="none" stroke="#000" strokeOpacity="0.4" strokeWidth="1" transform="translate(0 2)" />
      {square && <rect x="54" y="42" width="52" height="38" fill="none" stroke="#f26a1b" strokeWidth={3 * weight} />}
      <rect x="72" y="90" width="16" height="11" rx="2" fill="#c9c1b3" />
      <g className="net" style={{ opacity: 0.45 }}>
        {BACK_NET.map((d) => <path key={d} d={d} fill="none" stroke="#f3ecdf" strokeWidth={1.4 * weight} strokeLinejoin="round" />)}
      </g>
      <path d={rimArc(false)} fill="none" stroke="#a63c0d" strokeWidth={4.5 * weight} strokeLinecap="round" />
    </svg>
  )
}

/** Front half of the rim and net. Drawn over the ball so it can drop *through* the hoop. */
export const HoopFront = forwardRef<SVGGElement, HoopProps>(function HoopFront({ className, weight = 1 }, netRef) {
  return (
    <svg viewBox={`0 0 ${HOOP.width} ${HOOP.height}`} className={className} aria-hidden="true" focusable="false">
      <g ref={netRef} className="net">
        {FRONT_NET.map((d) => <path key={d} d={d} fill="none" stroke="#f3ecdf" strokeWidth={1.6 * weight} strokeLinejoin="round" />)}
      </g>
      <path d={rimArc(true)} fill="none" stroke="#f26a1b" strokeWidth={5 * Math.min(weight, 1.4)} strokeLinecap="round" />
      <path d={rimArc(true)} fill="none" stroke="#ffb27a" strokeWidth={1.2 * weight} strokeLinecap="round" transform="translate(0 -1.4)" />
    </svg>
  )
})
