import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { ArrowUpRight, Github } from 'lucide-react'
import { BorderBeam } from '@/components/magicui/border-beam'
import { Badge } from '@/components/ui/badge'
import { projects } from '@/data/portfolio'
import { scrollToTarget } from '@/lib/scroll'
import { cn } from '@/lib/utils'

type Project = (typeof projects)[number]

const COUNT = projects.length
const STEP = (Math.PI * 2) / COUNT

/** Maps a card's offset from the active slot into [-COUNT/2, COUNT/2), so the ring wraps around. */
const wrapOffset = (offset: number) => ((((offset + COUNT / 2) % COUNT) + COUNT) % COUNT) - COUNT / 2

function useOrbitSize() {
  const read = () => {
    const vw = window.innerWidth
    const vh = window.innerHeight
    const mobile = vw < 640
    return {
      rx: mobile ? vw * 0.62 : Math.min(vw * 0.34, 470),
      ry: mobile ? 34 : 54,
      w: mobile ? Math.min(vw * 0.82, 340) : 370,
      h: Math.round(Math.min(mobile ? 470 : 500, Math.max(380, Math.min(vh * 0.6, vh - 270)))),
    }
  }
  const [size, setSize] = useState(read)
  useEffect(() => {
    const onResize = () => setSize(read())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return size
}

/** A small X's-and-O's play, drawn differently for each project. */
function PlayDiagram({ seed, color }: { seed: number; color: string }) {
  const play = useMemo(() => {
    let s = seed * 9301 + 49297
    const rand = () => {
      s = (s * 9301 + 49297) % 233280
      return s / 233280
    }
    const os = Array.from({ length: 4 }, (_, i) => ({ x: 40 + i * 70 + rand() * 30, y: 40 + rand() * 70 }))
    const xs = Array.from({ length: 3 }, (_, i) => ({ x: 70 + i * 80 + rand() * 20, y: 60 + rand() * 50 }))
    const arrows = os.slice(0, 3).map((o, i) => {
      const tx = 30 + rand() * 260
      const ty = 20 + rand() * 40
      return `M${o.x.toFixed(0)} ${o.y.toFixed(0)} Q${((o.x + tx) / 2 + (i % 2 ? 40 : -40)).toFixed(0)} ${((o.y + ty) / 2).toFixed(0)} ${tx.toFixed(0)} ${ty.toFixed(0)}`
    })
    return { os, xs, arrows }
  }, [seed])

  return (
    <svg viewBox="0 0 320 150" className="absolute inset-0 size-full" aria-hidden="true">
      <g fill="none" stroke="#f3ecdf" strokeOpacity="0.16" strokeWidth="1.5">
        <path d="M0 150 A160 110 0 0 1 320 150" />
        <rect x="110" y="-2" width="100" height="70" />
      </g>
      {play.arrows.map((d) => (
        <path key={d} d={d} fill="none" stroke={color} strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" opacity="0.85" />
      ))}
      {play.os.map((o, i) => (
        <circle key={`o${i}`} cx={o.x} cy={o.y} r="8" fill="none" stroke="#f3ecdf" strokeWidth="2.2" />
      ))}
      {play.xs.map((x, i) => (
        <g key={`x${i}`} stroke={color} strokeWidth="2.4" strokeLinecap="round">
          <line x1={x.x - 6} y1={x.y - 6} x2={x.x + 6} y2={x.y + 6} />
          <line x1={x.x + 6} y1={x.y - 6} x2={x.x - 6} y2={x.y + 6} />
        </g>
      ))}
    </svg>
  )
}

interface OrbitCardProps {
  project: Project
  index: number
  active: MotionValue<number>
  size: ReturnType<typeof useOrbitSize>
  isCurrent: boolean
  onSelect: (index: number) => void
}

function OrbitCard({ project, index, active, size, isCurrent, onSelect }: OrbitCardProps) {
  const offset = useTransform(active, (a) => wrapOffset(index - a))
  const depth = useTransform(offset, (o) => (Math.cos(o * STEP) + 1) / 2)
  const focus = useTransform(offset, (o) => Math.max(0, 1 - Math.abs(o) * 1.8))
  const x = useTransform(offset, (o) => Math.sin(o * STEP) * size.rx)
  const y = useTransform([depth, focus], ([d, f]: number[]) => -(1 - d) * size.ry * 2 - f * 12)
  const scale = useTransform([depth, focus], ([d, f]: number[]) => 0.5 + 0.42 * Math.pow(d, 1.3) + 0.08 * f)
  const filter = useTransform([depth, focus], ([d, f]: number[]) => {
    const blur = 8 * (1 - f) * (0.55 + 0.45 * (1 - d))
    const light = 0.42 + 0.58 * Math.max(d * 0.72, f)
    return `blur(${blur.toFixed(2)}px) brightness(${light.toFixed(3)})`
  })
  const opacity = useTransform(depth, (d) => 0.25 + 0.75 * d)
  const zIndex = useTransform(depth, (d) => Math.round(d * 100))

  const number = String(index + 1).padStart(2, '0')

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ x, y, scale, filter, opacity, zIndex, width: size.w, height: size.h }}
    >
      <motion.article
        onClick={() => !isCurrent && onSelect(index)}
        animate={isCurrent ? { scale: [0.94, 1.045, 1] } : { scale: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className={cn(
          'relative flex size-full flex-col overflow-hidden rounded-[28px] border bg-panel shadow-[0_50px_90px_-35px_rgb(0_0_0/0.95)]',
          isCurrent ? 'border-ball/40' : 'cursor-pointer border-chalk/10',
        )}
        aria-label={`Play ${number}: ${project.name}`}
      >
        <div
          className="relative h-[25%] shrink-0 overflow-hidden sm:h-[31%]"
          style={{ background: `radial-gradient(120% 140% at 20% 0%, ${project.color}55, transparent 60%), linear-gradient(180deg,#1f1f23,#151517)` }}
        >
          <PlayDiagram seed={index + 3} color={project.color} />
          <span className="absolute left-5 top-4 font-hud text-[11px] font-bold uppercase tracking-[0.25em] text-chalk/80">Play {number}</span>
          {'href' in project && (
            <span className="absolute right-4 top-3.5 rounded-full bg-ball px-2.5 py-1 font-hud text-[10px] font-bold uppercase tracking-[0.16em] text-court">
              New
            </span>
          )}
        </div>
        <div className="flex min-h-0 flex-1 flex-col p-6">
          <div className="font-hud text-[11px] font-bold uppercase tracking-[0.18em] text-ball">{project.type}</div>
          <h3 className="mt-2 font-display text-[34px] uppercase leading-[0.95] text-chalk sm:text-[38px]">{project.name}</h3>
          <p className="mt-3 line-clamp-4 text-[13.5px] sm:line-clamp-5 [@media(max-height:780px)]:line-clamp-3 leading-[1.6] text-chalk-muted">{project.description}</p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {project.details.map((detail) => (
              <Badge key={detail} variant="outline" className="px-2.5 text-[10px]">
                {detail}
              </Badge>
            ))}
          </div>
          {'href' in project && (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              tabIndex={isCurrent ? 0 : -1}
              onClick={(event) => event.stopPropagation()}
              className="mt-4 inline-flex items-center gap-2 self-start font-hud text-[12px] font-bold uppercase tracking-[0.16em] text-chalk transition-colors hover:text-ball"
            >
              <Github size={15} /> View on GitHub <ArrowUpRight size={14} />
            </a>
          )}
        </div>
        {isCurrent && <BorderBeam size={140} duration={6} colorFrom="#f26a1b" colorTo="#f5b83d" borderWidth={2} />}
      </motion.article>
    </motion.div>
  )
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const size = useOrbitSize()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.35 })
  // each card holds the spotlight for a while, then the ring turns to the next one
  const active = useTransform(progress, (v) => {
    const raw = Math.min(1, Math.max(0, v)) * (COUNT - 1)
    const slot = Math.floor(raw)
    const t = Math.min(1, Math.max(0, (raw - slot - 0.26) / 0.48))
    return Math.min(COUNT - 1, slot + t * t * (3 - 2 * t))
  })
  const ringRotate = useTransform(progress, (v) => v * -144)
  const [current, setCurrent] = useState(0)

  useMotionValueEvent(active, 'change', (value) => {
    const next = Math.round(value)
    setCurrent((prev) => (prev === next ? prev : next))
  })

  const jump = (index: number) => {
    const el = sectionRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    scrollToTarget(top + (index / (COUNT - 1)) * (el.offsetHeight - window.innerHeight))
  }

  return (
    <section id="projects" ref={sectionRef} className="relative bg-court" style={{ height: `${100 + (COUNT - 1) * 80}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* stage */}
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_62%,rgb(242_106_27/0.18),transparent_70%)]" />
          <div
            className="absolute left-1/2 top-[60%] w-[min(1400px,170vw)] -translate-x-1/2 -translate-y-1/2"
            style={{ transform: 'perspective(1400px) rotateX(72deg)' }}
          >
          <motion.svg viewBox="-500 -500 1000 1000" className="block w-full" style={{ rotate: ringRotate }}>
            <g fill="none" stroke="#f3ecdf">
              <circle r="470" strokeOpacity="0.12" strokeWidth="3" />
              <circle r="330" strokeOpacity="0.16" strokeWidth="3" strokeDasharray="14 16" />
              <circle r="150" strokeOpacity="0.2" strokeWidth="3" />
              <line x1="-500" y1="0" x2="500" y2="0" strokeOpacity="0.1" strokeWidth="3" />
            </g>
            <circle r="150" fill="#f26a1b" fillOpacity="0.08" />
          </motion.svg>
          </div>
          <div className="text-outline absolute inset-x-0 bottom-[3%] text-center font-display text-[17vw] uppercase leading-none text-chalk/[0.05]">
            Highlights
          </div>
        </div>

        {/* heading + play counter */}
        <div className="container-court relative z-[200] flex items-start justify-between gap-6 pt-24 sm:pt-28 [@media(max-height:780px)]:pt-20">
          <div>
            <div className="eyebrow">
              <span className="rounded-[4px] border border-current px-1.5 py-0.5 leading-none">3rd Qtr</span>
              <span className="text-chalk-muted">Projects</span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(44px,7vw,100px)] uppercase leading-[0.9] text-chalk [@media(max-height:780px)]:text-[54px]">
              Highlight Project<span className="text-ball">.</span>
            </h2>
          </div>
          <div className="hidden shrink-0 text-right sm:block">
            <div className="font-hud text-[11px] font-bold uppercase tracking-[0.25em] text-chalk-muted">Play</div>
            <div className="font-display text-6xl leading-none text-chalk">
              {String(current + 1).padStart(2, '0')}
              <span className="text-2xl text-chalk/35"> / {String(COUNT).padStart(2, '0')}</span>
            </div>
          </div>
        </div>

        {/* the orbit */}
        <div className="absolute inset-x-0 bottom-[12%] top-[26%] sm:bottom-[6%]">
          {projects.map((project, index) => (
            <OrbitCard
              key={`${project.name}-${size.rx}-${size.h}`}
              project={project}
              index={index}
              active={active}
              size={size}
              isCurrent={index === current}
              onSelect={jump}
            />
          ))}
        </div>

        {/* dots */}
        <div className="absolute inset-x-0 bottom-[72px] z-[200] flex items-center justify-center gap-2 sm:bottom-20" role="group" aria-label="Choose a project">
          {projects.map((project, index) => (
            <button
              key={project.name}
              type="button"
              onClick={() => jump(index)}
              aria-label={`Show ${project.name}`}
              aria-pressed={index === current}
              className={cn('h-1.5 rounded-full transition-all duration-300', index === current ? 'w-10 bg-ball' : 'w-4 bg-chalk/25 hover:bg-chalk/50')}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
