import { motion } from 'motion/react'
import { RotateCw } from 'lucide-react'
import { NumberTicker } from '@/components/magicui/number-ticker'
import TiltedCard from '@/components/reactbits/TiltedCard'
import { Basketball } from '@/components/basketball/Basketball'
import { SectionHeading } from '@/components/SectionHeading'
import { Badge } from '@/components/ui/badge'
import { careerStats, experience } from '@/data/portfolio'

type Job = (typeof experience)[number]

function SeamArt({ color }: { color: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 420" className="pointer-events-none absolute inset-0 size-full" preserveAspectRatio="none" fill="none">
      <g stroke={color} strokeOpacity="0.14" strokeWidth="2">
        <path d="M-40 140 C 90 180, 210 180, 340 140" />
        <path d="M150 -20 C 120 140, 120 280, 150 440" />
        <path d="M40 -20 C 110 120, 110 300, 40 440" />
      </g>
    </svg>
  )
}

function CardFront({ job, index }: { job: Job; index: number }) {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-[linear-gradient(165deg,#252528,#121214_62%)] p-6">
      <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full opacity-25 blur-3xl" style={{ background: job.accent }} />
      <SeamArt color={job.accent} />
      <div aria-hidden="true" className="text-outline pointer-events-none absolute -right-2 top-10 font-display text-[170px] leading-none" style={{ color: job.accent, opacity: 0.5 }}>
        0{index + 1}
      </div>

      <div className="relative flex items-center justify-between">
        <span className="grid size-14 place-items-center rounded-full border-2 font-display text-xl tracking-wide" style={{ borderColor: job.accent, color: job.accent }}>
          {job.short}
        </span>
        {job.current && (
          <motion.span
            className="rounded-md border border-gold/60 bg-gold/15 px-2 py-1 font-hud text-[10px] font-bold uppercase tracking-[0.22em] text-gold"
            initial={{ scale: 2.4, opacity: 0, rotate: -20 }}
            whileInView={{ scale: 1, opacity: 1, rotate: -6 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', bounce: 0.5, duration: 0.6, delay: 0.75 + index * 0.15 }}
          >
            Current team
          </motion.span>
        )}
      </div>

      <div className="relative mt-auto">
        <Badge variant="court">{job.tag}</Badge>
        <h3 className="mt-4 font-display text-[42px] uppercase leading-[0.92] text-chalk">{job.team}</h3>
        <p className="mt-2 font-hud text-[13px] font-semibold uppercase tracking-[0.12em] text-chalk/80">{job.role}</p>
        <p className="mt-3 text-[14px] leading-6 text-chalk-muted">{job.summary}</p>
        <div className="mt-5 flex items-center justify-between border-t border-chalk/10 pt-4 font-hud text-[11px] font-bold uppercase tracking-[0.16em]">
          <span className="text-chalk">{job.dates}</span>
          <span className="text-chalk/45">{job.place}</span>
        </div>
        <div className="mt-4 flex items-center gap-2 font-hud text-[10px] font-bold uppercase tracking-[0.22em] text-ball/80">
          <RotateCw size={12} /> Click to flip
        </div>
      </div>
    </div>
  )
}

function CardBack({ job }: { job: Job }) {
  return (
    <div className="bg-paper absolute inset-0 flex flex-col p-6 text-court">
      <div className="flex items-center justify-between border-b-2 border-court pb-3">
        <span className="font-hud text-[11px] font-bold uppercase tracking-[0.24em]">Scouting report</span>
        <span className="font-display text-lg tracking-wide">{job.short}</span>
      </div>
      <h4 className="mt-4 font-display text-3xl uppercase leading-none">{job.team}</h4>
      <p className="mt-1 font-hud text-[12px] font-semibold uppercase tracking-[0.1em] text-court/60">{job.role}</p>
      <ul className="mt-5 grid gap-3">
        {job.report.map((line) => (
          <li key={line} className="flex gap-2.5 text-[13.5px] leading-6 text-court/85">
            <Basketball texture={false} className="mt-1 size-3.5 shrink-0" />
            {line}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {job.stack.map((item) => (
          <span key={item} className="rounded-full border border-court/25 px-2.5 py-1 font-hud text-[10px] font-bold uppercase tracking-[0.1em]">
            {item}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 font-hud text-[10px] font-bold uppercase tracking-[0.22em] text-ball-deep">
        <RotateCw size={12} /> Click to flip back
      </div>
    </div>
  )
}

function StatStrip() {
  return (
    <motion.div
      className="mt-14 overflow-hidden rounded-2xl border border-chalk/10 bg-black/45 backdrop-blur"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
    >
      <div className="grid grid-cols-2 sm:grid-cols-[1.3fr_repeat(4,1fr)]">
        <div className="col-span-2 flex items-center gap-3 border-b border-chalk/10 px-5 py-4 sm:col-span-1 sm:border-b-0 sm:border-r">
          <Basketball className="size-9" />
          <div>
            <div className="font-hud text-[10px] font-bold uppercase tracking-[0.25em] text-chalk-muted">Career</div>
            <div className="font-display text-2xl uppercase tracking-wide text-chalk">Totals</div>
          </div>
        </div>
        {careerStats.map((stat, i) => (
          <div key={stat.label} className={`border-chalk/10 px-5 py-4 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b sm:border-b-0' : ''} sm:border-r sm:last:border-r-0`}>
            <div className="font-hud text-[10px] font-bold uppercase tracking-[0.25em] text-chalk-muted">{stat.label}</div>
            <NumberTicker
              value={stat.value}
              startValue={'start' in stat ? stat.start : 0}
              delay={0.2 + i * 0.12}
              className="mt-1 font-display text-4xl text-chalk"
            />
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export function Experience() {
  return (
    <section id="experience" className="bg-hardwood relative overflow-hidden py-28 sm:py-36">
      <div aria-hidden="true" className="text-outline pointer-events-none absolute -left-6 top-24 font-display text-[22vw] leading-none text-chalk/[0.04]">
        Career
      </div>
      <div className="container-court relative">
        <SectionHeading
          quarter="2nd Qtr"
          label="Experience"
          title={
            <>
              Career
              <br />
              stats<span className="text-ball">.</span>
            </>
          }
          kicker="Two startups, real clients and production systems. Click any card to flip it and read the scouting report."
        />
        <StatStrip />
        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {experience.map((job, i) => (
            <motion.div
              key={job.team}
              initial={{ opacity: 0, y: 170, scale: 0.55, rotate: i % 2 ? 9 : -9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', bounce: 0.5, duration: 1.1, delay: i * 0.15 }}
            >
              <TiltedCard
                containerHeight="470px"
                containerWidth="100%"
                imageHeight="470px"
                imageWidth="100%"
                rotateAmplitude={9}
                scaleOnHover={1.03}
                showTooltip={false}
                intro={false}
                gyroscope={false}
                radius={26}
                glare={0.3}
                shadow={0.7}
                altText={`${job.team}, ${job.role}, ${job.dates}. Press to flip for the scouting report.`}
                backContent={<CardBack job={job} />}
              >
                <CardFront job={job} index={i} />
              </TiltedCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
