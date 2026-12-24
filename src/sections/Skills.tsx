import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { Marquee } from '@/components/magicui/marquee'
import { Basketball } from '@/components/basketball/Basketball'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { bench, lineup } from '@/data/portfolio'
import { prefersReducedMotion } from '@/lib/scroll'
import { cn } from '@/lib/utils'

const HOOP_AT = { x: 250, y: 52 }

/** Pass lines between players: [from, to] by lineup index, or -1 for the hoop. */
const plays: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [2, 4],
  [3, -1],
  [4, -1],
]

function spot(index: number) {
  return index === -1 ? HOOP_AT : lineup[index].at
}

function curve(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  const bend = 0.18
  return `M${a.x} ${a.y} Q${mx - dy * bend} ${my + dx * bend} ${b.x} ${b.y}`
}

function CourtDiagram({ active, onPick }: { active: number; onPick: (index: number) => void }) {
  const onKey = (event: KeyboardEvent<SVGGElement>, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onPick(index)
    }
  }

  return (
    <div className="relative">
      <svg viewBox="0 0 500 470" className="w-full" role="group" aria-label="Half-court diagram of my skill lineup">
        <defs>
          <marker id="play-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="context-stroke" />
          </marker>
          <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b4472b" stopOpacity="0.55" />
            <stop offset="1" stopColor="#b4472b" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <g fill="none" stroke="#f3ecdf" strokeOpacity="0.28" strokeWidth="2.5">
          <rect x="2" y="2" width="496" height="466" rx="10" />
          <rect x="170" y="2" width="160" height="190" fill="url(#paint)" />
          <path d="M190 192 A60 60 0 0 0 310 192" />
          <path d="M190 192 A60 60 0 0 1 310 192" strokeDasharray="9 9" />
          <path d="M210 52 A40 40 0 0 0 290 52" />
          <path d="M30 2 V140 A237 237 0 0 0 470 140 V2" />
          <path d="M190 468 A60 60 0 0 1 310 468" />
        </g>
        <line x1="220" y1="36" x2="280" y2="36" stroke="#f3ecdf" strokeWidth="4" />
        <circle cx={HOOP_AT.x} cy={HOOP_AT.y} r="10" fill="none" stroke="#f26a1b" strokeWidth="3.5" />

        {plays.map(([from, to]) => {
          const hot = from === active || to === active
          return (
            <path
              key={`${from}-${to}`}
              d={curve(spot(from), spot(to))}
              fill="none"
              stroke={hot ? '#f26a1b' : '#f3ecdf'}
              strokeOpacity={hot ? 0.95 : 0.22}
              strokeWidth={hot ? 3 : 2}
              strokeDasharray="8 8"
              markerEnd="url(#play-arrow)"
              className={cn('transition-[stroke,stroke-opacity] duration-500', hot && 'dash-flow')}
            />
          )
        })}

        {lineup.map((player, index) => {
          const selected = index === active
          return (
            <g
              key={player.pos}
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              aria-label={`${player.title}: ${player.group}`}
              onClick={() => onPick(index)}
              onKeyDown={(event) => onKey(event, index)}
              className="cursor-pointer outline-none [&:focus-visible>circle:first-of-type]:stroke-gold"
              transform={`translate(${player.at.x} ${player.at.y})`}
            >
              <circle r="27" fill={selected ? '#f26a1b' : '#141416'} stroke={selected ? '#ffb27a' : '#f3ecdf'} strokeOpacity={selected ? 1 : 0.5} strokeWidth="2.5" className="transition-[fill] duration-300" />
              {selected && <circle r="27" fill="none" stroke="#f26a1b" strokeWidth="2" className="pulse-ring" />}
              <text
                textAnchor="middle"
                dominantBaseline="central"
                className="select-none font-hud text-[17px] font-bold"
                fill={selected ? '#0b0b0c' : '#f3ecdf'}
              >
                {player.pos}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

function PlayerPanel({ index, onPick }: { index: number; onPick: (index: number) => void }) {
  const player = lineup[index]
  return (
    <Card className="relative overflow-hidden bg-panel/80 p-7 backdrop-blur sm:p-9">
      <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-10 font-display text-[200px] leading-none text-chalk/[0.05]">
        {player.pos}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={player.pos}
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
          transition={{ duration: 0.35 }}
          className="relative"
        >
          <div className="flex items-center justify-between font-hud text-[11px] font-bold uppercase tracking-[0.22em]">
            <span className="text-ball">{player.title}</span>
            <span className="text-chalk/40">0{index + 1} / 0{lineup.length}</span>
          </div>
          <h3 className="mt-4 font-display text-[clamp(40px,5vw,60px)] uppercase leading-[0.95] text-chalk">{player.group}</h3>
          <p className="mt-3 max-w-md text-[15px] leading-7 text-chalk-muted">{player.role}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {player.skills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.4, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', bounce: 0.55, duration: 0.6, delay: 0.08 + i * 0.05 }}
              >
                <Badge variant="court" className="px-3.5 py-1.5 text-[12px]">
                  {skill}
                </Badge>
              </motion.span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="relative mt-9 flex items-center gap-2" role="group" aria-label="Choose a position">
        {lineup.map((p, i) => (
          <button
            key={p.pos}
            type="button"
            onClick={() => onPick(i)}
            aria-label={`${p.title}: ${p.group}`}
            aria-pressed={i === index}
            className={cn(
              'h-1.5 rounded-full transition-all duration-300',
              i === index ? 'w-10 bg-ball' : 'w-4 bg-chalk/20 hover:bg-chalk/40',
            )}
          />
        ))}
      </div>
    </Card>
  )
}

const ribbon = [...lineup.flatMap((p) => p.skills), ...bench.skills]

export function Skills() {
  const [active, setActive] = useState(0)
  const [manual, setManual] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const inView = useInView(gridRef, { amount: 0.45 })

  useEffect(() => {
    if (manual || !inView || prefersReducedMotion()) return
    const id = window.setInterval(() => setActive((value) => (value + 1) % lineup.length), 3400)
    return () => window.clearInterval(id)
  }, [manual, inView])

  const pick = (index: number) => {
    setActive(index)
    setManual(true)
  }

  return (
    <section id="skills" className="relative overflow-hidden bg-court pt-28 sm:pt-36">
      <div className="container-court">
        <SectionHeading
          quarter="1st Qtr"
          label="Skills"
          title={
            <>
              The starting
              <br />
              five<span className="text-ball">.</span>
            </>
          }
          kicker="Every system needs a lineup. Here's mine. Tap a position on the court to see who's on the floor."
        />

        <div ref={gridRef} className="mt-14 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotateX: 25 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', bounce: 0.3, duration: 1 }}
            style={{ transformPerspective: 1200 }}
          >
            <CourtDiagram active={active} onPick={pick} />
          </motion.div>
          <div className="flex flex-col gap-4">
            <PlayerPanel index={active} onPick={pick} />
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-chalk/15 px-5 py-4">
              <span className="font-hud text-[11px] font-bold uppercase tracking-[0.22em] text-gold">{bench.title}</span>
              <span className="font-display text-lg uppercase tracking-wide text-chalk">{bench.group}</span>
              <span className="flex flex-wrap gap-1.5">
                {bench.skills.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="led-board relative mt-24 border-y border-chalk/10 py-3 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] sm:mt-28">
        <Marquee className="[--duration:55s] [--gap:2.5rem]" repeat={3}>
          {ribbon.map((skill) => (
            <span key={skill} className="led-text flex items-center gap-10 font-hud text-sm font-bold uppercase tracking-[0.32em]">
              {skill}
              <Basketball texture={false} className="size-3.5 opacity-80" />
            </span>
          ))}
        </Marquee>
        <Marquee reverse className="[--duration:70s] [--gap:2.5rem]" repeat={3}>
          {[...ribbon].reverse().map((skill) => (
            <span key={skill} className="flex items-center gap-10 font-hud text-sm font-bold uppercase tracking-[0.32em] text-gold/70 [text-shadow:0_0_10px_rgb(245_184_61/0.5)]">
              {skill}
              <span className="size-1.5 rounded-full bg-gold/60" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
