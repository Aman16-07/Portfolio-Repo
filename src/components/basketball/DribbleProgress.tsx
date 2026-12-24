import { useEffect, useRef, useState } from 'react'
import { sections } from '@/data/portfolio'
import { prefersReducedMotion, scrollToTarget } from '@/lib/scroll'
import { Basketball } from './Basketball'
import { HOOP, HoopBack, HoopFront } from './Hoop'

const BALL = 20
const R = BALL / 2
const DRIBBLE = 17
/** Hoop artwork units → pixels, sized so the ball fits the rim. */
const S = BALL / HOOP.ball
const HOOP_W = HOOP.width * S
const HOOP_H = HOOP.height * S
/** Height of the rim's centre above the floor line. */
const RIM_UP = 40
const HOOP_BOTTOM = RIM_UP - (HOOP.height - HOOP.rimY) * S
const BOARD_BOTTOM = RIM_UP - (92 - HOOP.rimY) * S
const BOARD_H = 88 * S
const TRACK_H = Math.ceil(RIM_UP + HOOP.rimY * S + 4)
/** Horizontal distance of the jump shot. */
const RUN_UP = 70
/** Bounces per second while standing still, and the cap while the page is moving. */
const IDLE_RATE = 2
const MAX_RATE = 4.4
/** Timing of the buzzer shot, in ms. */
const RISE_MS = 600
const DROP_MS = 300
const BOUNCES = [
  { h: 12, ms: 300 },
  { h: 5, ms: 190 },
  { h: 1.5, ms: 110 },
]
const BOUNCE_MS = BOUNCES.reduce((sum, b) => sum + b.ms, 0)
const SHOT_MS = RISE_MS + DROP_MS + BOUNCE_MS
/** Where the ball rolls to after dropping out of the net, from the rim's centre. */
const ROLL = -18
/** How far back up the page (px) takes the ball out of the hoop again, and how long it takes to rejoin the dribble. */
const LEAVE = 60
const BLEND_MS = 420

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const bezier = (a: number, c: number, b: number, u: number) => (1 - u) * (1 - u) * a + 2 * u * (1 - u) * c + u * u * b
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

/** Layout of the mini court for a given track width. Distances are px; y is measured up from the floor. */
function court(width: number) {
  const rimX = width - HOOP_W / 2
  const shotX = rimX - RUN_UP
  return { rimX, shotX, along: (p: number) => R + clamp01(p) * (shotX - R) }
}

interface Point {
  x: number
  y: number
}

/** The buzzer shot, `t` ms after release from `from`: up over the rim, down through the net, then a few bounces out. */
function shotPath(t: number, from: Point, rimX: number): Point {
  const top = { x: rimX, y: RIM_UP + R + 6 }
  if (t < RISE_MS) {
    const u = t / RISE_MS
    const control = { x: (from.x + rimX) / 2 - 6, y: RIM_UP + 62 }
    return { x: bezier(from.x, control.x, top.x, u), y: bezier(from.y, control.y, top.y, u) }
  }
  t -= RISE_MS
  if (t < DROP_MS) {
    const u = t / DROP_MS
    return { x: rimX, y: lerp(top.y, R, u * u) }
  }
  t -= DROP_MS
  let done = 0
  for (const bounce of BOUNCES) {
    if (t < bounce.ms) {
      const u = t / bounce.ms
      return { x: rimX + ROLL * easeOut((done + t) / BOUNCE_MS), y: R + 4 * bounce.h * u * (1 - u) }
    }
    t -= bounce.ms
    done += bounce.ms
  }
  return { x: rimX + ROLL, y: R }
}

interface Tick {
  id: string
  quarter: string
  label: string
  at: number
}

/**
 * Scroll progress as a mini court: a small ball keeps dribbling the whole time, carried along the floor by the scroll,
 * and when the page runs out it pulls up for a jump shot into the hoop. The backboard shows the percentage.
 */
export function DribbleProgress() {
  const rootRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const ballRef = useRef<HTMLDivElement>(null)
  const shadowRef = useRef<HTMLDivElement>(null)
  const seamRef = useRef<SVGGElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const pctRef = useRef<HTMLSpanElement>(null)
  const [ticks, setTicks] = useState<Tick[]>([])
  const [width, setWidth] = useState(0)

  // where each quarter starts along the floor
  useEffect(() => {
    const measure = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      setWidth(trackRef.current?.clientWidth ?? 0)
      setTicks(
        sections.slice(1).flatMap((section) => {
          const el = document.getElementById(section.id)
          if (!el) return []
          const top = el.getBoundingClientRect().top + window.scrollY
          return [{ id: section.id, quarter: section.quarter, label: section.label, at: clamp01(top / max) }]
        }),
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    if (trackRef.current) observer.observe(trackRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const reduced = prefersReducedMotion()
    let raf = 0
    let last = performance.now()
    let prevY = window.scrollY
    let speed = 0
    let rate = IDLE_RATE
    let phase = 0
    let spin = 0
    /** dribble: moving with the page · shot: the buzzer shot is in the air · rest: scored, settled under the hoop */
    let mode: 'dribble' | 'shot' | 'rest' = 'dribble'
    let shotAt = 0
    let blendAt = -1e9
    let swished = false
    let from: Point = { x: R, y: R }
    let pos: Point = { x: R, y: R }

    const setScored = (value: boolean) => rootRef.current?.setAttribute('data-scored', String(value))
    const swish = () => {
      rootRef.current?.querySelectorAll('.net').forEach((net) => {
        net.classList.remove('net-swish')
        void (net as SVGGElement).getBBox()
        net.classList.add('net-swish')
      })
    }

    const draw = (now: number) => {
      const track = trackRef.current
      const ball = ballRef.current
      if (!track || !ball) return false
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const sy = window.scrollY
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const p = clamp01(sy / max)
      speed = speed * 0.85 + (Math.abs(sy - prevY) / Math.max(dt, 0.001)) * 0.15
      prevY = sy
      const { rimX, along } = court(track.clientWidth)

      // the buzzer: pull up and shoot from wherever the ball is
      if (mode === 'dribble' && sy >= max - 2 && max > window.innerHeight * 0.5) {
        mode = 'shot'
        shotAt = now
        from = { ...pos }
        swished = false
      } else if (mode !== 'dribble' && sy < max - LEAVE) {
        // back up the page: the ball comes out and picks up the dribble again
        mode = 'dribble'
        from = { ...pos }
        blendAt = reduced ? -1e9 : now
        phase = 0
        if (swished) setScored(false)
        swished = false
      }

      let cx: number
      let cy: number
      let squashX = 1
      let squashY = 1

      if (mode === 'dribble') {
        cx = along(p)
        cy = R
        if (!reduced) {
          const target = Math.min(MAX_RATE, IDLE_RATE + speed / 1400)
          rate += (target - rate) * Math.min(1, dt * 5)
          phase = (phase + rate * dt) % 1
          const lift = DRIBBLE * 4 * phase * (1 - phase)
          const contact = Math.max(0, 1 - lift / 3.5)
          squashY = 1 - 0.2 * contact
          squashX = 1 + 0.16 * contact
          cy = R + lift
        }
        const k = clamp01((now - blendAt) / BLEND_MS)
        if (k < 1) {
          const e = easeOut(k)
          cx = lerp(from.x, cx, e)
          cy = lerp(from.y, cy, e)
          squashX = squashY = 1
        }
      } else {
        const t = reduced ? SHOT_MS : now - shotAt
        const point = shotPath(t, from, rimX)
        cx = point.x
        cy = point.y
        if (t < RISE_MS + DROP_MS) spin -= 620 * dt
        if (!swished && t >= RISE_MS + 120) {
          swished = true
          swish()
          setScored(true)
        }
        if (t >= SHOT_MS) mode = 'rest'
      }
      pos = { x: cx, y: cy }

      ball.style.transform = `translate3d(${(cx - R).toFixed(2)}px, ${(-(cy - R)).toFixed(2)}px, 0) scale(${squashX.toFixed(3)}, ${squashY.toFixed(3)})`
      const height = Math.max(0, cy - R)
      shadowRef.current!.style.transform = `translate3d(${(cx - 8).toFixed(2)}px, 0, 0) scale(${Math.max(0.35, 1 - height / 90).toFixed(3)})`
      shadowRef.current!.style.opacity = Math.max(0.12, 0.55 - height / 120).toFixed(3)
      seamRef.current?.setAttribute('transform', `rotate(${((cx / R) * 57.3 - 24 + spin).toFixed(1)} 50 50)`)
      fillRef.current!.style.transform = `scaleX(${p.toFixed(4)})`
      pctRef.current!.textContent = String(Math.round(p * 100)).padStart(2, '0')

      // the dribble never stops; only a ball resting under the hoop lets the loop sleep until the next scroll
      return !reduced && mode !== 'rest'
    }

    const frame = (now: number) => {
      raf = 0
      if (draw(now)) raf = requestAnimationFrame(frame)
    }
    const wake = () => {
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    wake()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
    }
  }, [])

  const layout = court(width)

  return (
    <nav ref={rootRef} data-scored="false" aria-label="Page progress" className="group pointer-events-none fixed inset-x-0 bottom-0 z-40">
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-court via-court/70 to-transparent" />
      <div ref={trackRef} className="relative mx-4 mb-2.5 sm:mx-6" style={{ height: TRACK_H }}>
        {/* floor */}
        <div className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-chalk/15" />
        <div
          ref={fillRef}
          className="absolute bottom-0 left-0 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-ball-deep via-ball to-gold"
          style={{ width: layout.shotX }}
        />

        {/* quarter ticks */}
        {width > 0 &&
          ticks.map((tick) => (
              <button
                key={tick.id}
                type="button"
                onClick={() => scrollToTarget(tick.id)}
                className="group/tick pointer-events-auto absolute bottom-0 -translate-x-1/2 px-1.5 pb-1.5 pt-3"
                style={{ left: layout.along(tick.at) }}
                aria-label={`Jump to ${tick.label}`}
                title={tick.label}
              >
                <span className="absolute bottom-0 left-1/2 h-2 w-px -translate-x-1/2 bg-chalk/40 transition-colors group-hover/tick:bg-ball" />
                <span className="hidden font-hud text-[9px] font-bold tracking-[0.18em] text-chalk/45 transition-colors group-hover/tick:text-ball sm:block">
                  {tick.quarter}
                </span>
              </button>
            ))}

        {/* the hoop: stanchion, backboard with the shot clock, back of the rim */}
        <div className="absolute bottom-0 w-[3px] rounded-t-sm bg-chalk/35" style={{ right: HOOP_W - 134 * S, height: BOARD_BOTTOM }} />
        <div className="absolute bottom-0 h-[3px] w-4 rounded-sm bg-chalk/35" style={{ right: HOOP_W - 134 * S - 7 }} />
        <div className="absolute right-0" style={{ bottom: HOOP_BOTTOM, width: HOOP_W, height: HOOP_H }}>
          <HoopBack className="size-full" weight={1.8} board="rgb(11 11 12 / 0.9)" square={false} />
        </div>
        <div
          className="absolute right-0 flex items-center justify-center font-hud text-[12px] font-bold leading-none tabular-nums"
          style={{ bottom: BOARD_BOTTOM, width: HOOP_W, height: BOARD_H }}
          aria-live="off"
        >
          <span ref={pctRef} className="text-ball transition-colors group-data-[scored=true]:text-gold">
            00
          </span>
          <span className="ml-px text-[9px] text-chalk/50">%</span>
        </div>

        {/* the ball */}
        <div ref={shadowRef} className="absolute -bottom-[3px] left-0 h-[4px] w-[16px] rounded-[50%] bg-black blur-[1.5px]" />
        <div ref={ballRef} className="absolute bottom-0 left-0 origin-bottom" style={{ width: BALL, height: BALL }}>
          <Basketball seamRef={seamRef} texture={false} className="size-full" />
        </div>

        {/* front of the rim and net, so the ball drops through */}
        <div className="absolute right-0" style={{ bottom: HOOP_BOTTOM, width: HOOP_W, height: HOOP_H }}>
          <HoopFront className="size-full" weight={1.8} />
        </div>
        <span className="absolute -top-1 right-0 translate-x-1 -rotate-6 scale-50 font-brush text-[15px] text-gold opacity-0 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[scored=true]:scale-100 group-data-[scored=true]:opacity-100">
          Swish!
        </span>
      </div>
    </nav>
  )
}
