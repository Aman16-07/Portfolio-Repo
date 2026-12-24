import { useEffect, useRef } from 'react'
import { Confetti, type ConfettiRef } from '@/components/magicui/confetti'
import { setGame } from '@/lib/game'
import { prefersReducedMotion } from '@/lib/scroll'
import { Basketball } from './Basketball'
import { HOOP, HoopBack, HoopFront } from './Hoop'

const TRAIL = 10

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)
const easeInQuad = (t: number) => t * t
const bounceOut = (t: number) => {
  const n = 7.5625
  const d = 2.75
  if (t < 1 / d) return n * t * t
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375
  return n * (t -= 2.625 / d) * t + 0.984375
}

/**
 * The shot. A fixed, non-interactive layer that draws one basketball for the whole page:
 * it rests on the hero court, launches as you scroll, hangs in the air through every section,
 * and drops through the hoop in the contact section when you reach the bottom.
 * Positions come from two anchors in the page: [data-ball-anchor] and [data-hoop-anchor].
 */
export function ShotOverlay() {
  const rootRef = useRef<HTMLDivElement>(null)
  const ballRef = useRef<HTMLDivElement>(null)
  const seamRef = useRef<SVGGElement>(null)
  const hoopBackRef = useRef<HTMLDivElement>(null)
  const hoopFrontRef = useRef<HTMLDivElement>(null)
  const swishRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<SVGSVGElement>(null)
  const confettiRef = useRef<ConfettiRef>(null)

  useEffect(() => {
    const root = rootRef.current
    const ball = ballRef.current
    const hoopBack = hoopBackRef.current
    const hoopFront = hoopFrontRef.current
    const swish = swishRef.current
    const trailSvg = trailRef.current
    if (!root || !ball || !hoopBack || !hoopFront || !swish || !trailSvg) return

    const reduced = prefersReducedMotion()
    const trailDots = Array.from(trailSvg.querySelectorAll('circle'))
    const trail: { x: number; y: number }[] = []
    const born = performance.now()
    let raf = 0
    let scored = false
    let scoredAt = 0
    let trailTimer = 0
    let ballBase = 0
    let hoopW = 0

    const find = (selector: string) => document.querySelector<HTMLElement>(selector)

    const playSwish = () => {
      root.querySelectorAll('.net').forEach((net) => {
        net.classList.remove('net-swish')
        void (net as SVGGElement).getBBox()
        net.classList.add('net-swish')
      })
    }

    const update = (now: number) => {
      const heroAnchor = find('[data-ball-anchor]')
      const hoopAnchor = find('[data-hoop-anchor]')
      if (!heroAnchor || !hoopAnchor) return false

      const vw = window.innerWidth
      const vh = window.innerHeight
      const sy = window.scrollY
      const max = Math.max(1, document.documentElement.scrollHeight - vh)
      const hero = heroAnchor.getBoundingClientRect()
      const hoop = hoopAnchor.getBoundingClientRect()
      if (!hero.width || !hoop.width) return false

      // --- hoop placement (follows its anchor in the contact section) ---
      const s = hoop.width / HOOP.width
      if (hoop.width !== hoopW) {
        hoopW = hoop.width
        for (const el of [hoopBack, hoopFront]) {
          el.style.width = `${hoop.width}px`
          el.style.height = `${HOOP.height * s}px`
        }
      }
      const hoopVisible = hoop.top < vh + 40 && hoop.top + HOOP.height * s > -40
      const hoopTransform = `translate3d(${hoop.left.toFixed(1)}px, ${hoop.top.toFixed(1)}px, 0)`
      hoopBack.style.transform = hoopTransform
      hoopFront.style.transform = hoopTransform
      hoopBack.style.visibility = hoopFront.style.visibility = hoopVisible ? 'visible' : 'hidden'

      // --- shot geometry ---
      const ballD = HOOP.ball * s
      const rimX = hoop.left + HOOP.rimX * s
      const rimY = hoop.top + HOOP.rimY * s
      const rimFinalY = rimY - (max - sy) // where the rim sits once the page is fully scrolled
      const heroHeight = find('#home')?.offsetHeight ?? vh
      const drop = Math.min(260, vh * 0.3)
      const preDrop = Math.max(110, ballD * 2.6)
      const dropStart = Math.max(1, max - drop)
      // the ball rests on the court until it is well into view (matters on phones, where it sits below the fold)
      const restDocY = hero.top + sy + hero.height / 2
      const launchStart = Math.min(Math.max(0, restDocY - vh * 0.62), dropStart * 0.3)
      const launchEnd = Math.max(launchStart + 1, Math.min(launchStart + Math.max(vh * 0.6, heroHeight * 0.8 - launchStart), dropStart * 0.5))
      const topY = Math.max(96 + ballD / 2 + 16, vh * 0.16)
      const launchTo = { x: vw * (vw < 768 ? 0.8 : 0.86), y: Math.max(topY + 40, vh * 0.26) }
      const aim = { x: rimX, y: rimFinalY + drop - preDrop }

      let cx: number
      let cy: number
      let d: number
      let launch = 1

      if (sy <= launchEnd) {
        // resting on the hero court, then the shot goes up
        launch = clamp01((sy - launchStart) / (launchEnd - launchStart))
        const e = easeInOutCubic(launch)
        const bob = reduced ? 0 : Math.sin((now - born) / 540) * 7 * (1 - launch)
        const restY = Math.max(hero.top + hero.height / 2, launchTo.y + 30)
        cx = lerp(hero.left + hero.width / 2, launchTo.x, e)
        cy = lerp(restY, launchTo.y, e) - Math.sin(Math.PI * launch) * 30 + bob
        d = lerp(hero.width, ballD, easeOutCubic(launch))
        const shadow = find('[data-ball-shadow]')
        if (shadow) {
          shadow.style.opacity = String(clamp01(1 - launch * 1.8))
          shadow.style.transform = `scale(${(1 - bob / 60).toFixed(3)})`
        }
      } else if (sy < dropStart) {
        // in the air: one long arc from the hero to just above the rim
        const u = clamp01((sy - launchEnd) / (dropStart - launchEnd))
        const apex = Math.max(0, (launchTo.y + aim.y) / 2 - topY)
        cx = lerp(launchTo.x, aim.x, u)
        cy = lerp(launchTo.y, aim.y, u) - apex * 4 * u * (1 - u)
        d = ballD
      } else {
        // the last few hundred pixels: straight down through the rim and the net
        const t = clamp01((sy - dropStart) / drop)
        cx = rimX
        cy = rimY + lerp(-preDrop, (HOOP.netBottom - HOOP.rimY) * s + ballD * 0.2, easeInQuad(t))
        d = ballD
      }

      // --- buzzer beater ---
      const atBottom = sy >= max - 3 && max > vh * 0.5
      if (atBottom && !scored) {
        scored = true
        scoredAt = now
        setGame({ scored: true })
        playSwish()
        swish.dataset.show = 'true'
        if (!reduced) {
          void confettiRef.current?.fire({
            origin: { x: rimX / vw, y: rimY / vh },
            particleCount: 90,
            spread: 75,
            startVelocity: 32,
            ticks: 160,
            scalar: 0.9,
            colors: ['#f26a1b', '#f5b83d', '#f3ecdf', '#ff9a4d'],
          })
        }
      } else if (scored && sy < max - 40) {
        scored = false
        setGame({ scored: false })
        swish.dataset.show = 'false'
      }

      let settling = false
      let spinExtra = 0
      if (scored) {
        // after the swish the ball falls out of the net and bounces on the floor
        const floor = find('[data-hoop-floor]')
        const k = reduced ? 1 : clamp01((now - scoredAt) / 1300)
        settling = k < 1
        if (floor) {
          const floorY = floor.getBoundingClientRect().top - d / 2
          cy = lerp(cy, Math.max(cy, floorY), bounceOut(k))
          cx += 26 * s * easeOutCubic(k)
          spinExtra = 140 * easeOutCubic(k)
        }
      }
      swish.style.transform = `translate3d(${(hoop.left + hoop.width * 0.86).toFixed(1)}px, ${(hoop.top - 8).toFixed(1)}px, 0)`

      // --- draw the ball ---
      const base = Math.max(hero.width, ballD)
      if (base !== ballBase) {
        ballBase = base
        ball.style.width = ball.style.height = `${base}px`
      }
      ball.style.transform = `translate3d(${(cx - base / 2).toFixed(2)}px, ${(cy - base / 2).toFixed(2)}px, 0) scale(${(d / base).toFixed(4)})`
      seamRef.current?.setAttribute('transform', `rotate(${(-24 - sy * 0.28 + spinExtra).toFixed(2)} 50 50)`)

      // --- motion trail while the ball is in the air ---
      if (!reduced) {
        const last = trail[trail.length - 1]
        if (launch > 0.6 && (!last || Math.hypot(cx - last.x, cy - last.y) > 7)) {
          trail.push({ x: cx, y: cy })
          if (trail.length > TRAIL) trail.shift()
        }
        trailDots.forEach((dot, i) => {
          const p = trail[trail.length - 1 - i - 1]
          if (!p) {
            dot.setAttribute('r', '0')
            return
          }
          dot.setAttribute('cx', p.x.toFixed(1))
          dot.setAttribute('cy', p.y.toFixed(1))
          dot.setAttribute('r', ((d / 2) * (0.62 - i * 0.05)).toFixed(1))
          dot.setAttribute('opacity', (0.3 - i * 0.028).toFixed(3))
        })
      }

      const idle = !reduced && launch < 1 && sy <= launchEnd
      return idle || settling
    }

    const frame = (now: number) => {
      raf = 0
      if (update(now)) raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }

    const onScroll = () => {
      update(performance.now())
      kick()
      if (!reduced) {
        trailSvg.style.opacity = '1'
        window.clearTimeout(trailTimer)
        trailTimer = window.setTimeout(() => {
          trailSvg.style.opacity = '0'
          trail.length = 0
        }, 260)
      }
    }

    const resize = new ResizeObserver(() => onScroll())
    resize.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    kick()

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(trailTimer)
      resize.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div ref={rootRef} className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      <Confetti ref={confettiRef} manualstart className="absolute inset-0 size-full" />
      <svg ref={trailRef} className="absolute inset-0 size-full opacity-0 transition-opacity duration-500">
        {Array.from({ length: TRAIL - 1 }, (_, i) => (
          <circle key={i} r="0" fill="#f26a1b" />
        ))}
      </svg>
      <div ref={hoopBackRef} className="absolute left-0 top-0 invisible will-change-transform">
        <HoopBack className="size-full" />
      </div>
      <div ref={ballRef} className="absolute left-0 top-0 will-change-transform drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)]">
        <Basketball seamRef={seamRef} className="size-full" />
      </div>
      <div ref={hoopFrontRef} className="absolute left-0 top-0 invisible will-change-transform">
        <HoopFront className="size-full" />
      </div>
      <div ref={swishRef} data-show="false" className="group absolute left-0 top-0">
        <div className="origin-bottom-left -rotate-6 scale-50 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[show=true]:scale-100 group-data-[show=true]:opacity-100">
          <div className="font-brush text-[clamp(28px,4vw,44px)] leading-none text-gold [text-shadow:0_4px_0_rgb(0_0_0/0.5)]">Swish!</div>
          <div className="mt-1 inline-block rounded bg-ball px-2 py-0.5 font-hud text-xs font-bold tracking-[0.2em] text-court">+3 PTS</div>
        </div>
      </div>
    </div>
  )
}
