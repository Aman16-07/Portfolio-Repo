import { motion } from 'motion/react'
import { GraduationCap, School } from 'lucide-react'
import { Basketball } from '@/components/basketball/Basketball'
import { SectionHeading } from '@/components/SectionHeading'
import { education } from '@/data/portfolio'

const icons = [GraduationCap, School]

export function Education() {
  return (
    <section id="education" className="bg-paper relative overflow-hidden py-28 text-court sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08]">
        <svg viewBox="0 0 1200 800" className="size-full" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#0b0b0c" strokeWidth="3">
          <rect x="420" y="-4" width="360" height="380" />
          <circle cx="600" cy="376" r="120" />
          <path d="M120 -4 V260 A480 480 0 0 0 1080 260 V-4" />
        </svg>
      </div>

      <div className="container-court relative">
        <SectionHeading
          tone="light"
          quarter="4th Qtr"
          label="Education"
          title={
            <>
              Draft
              <br />
              profile<span className="text-ball">.</span>
            </>
          }
          kicker="Studying AI full-time while shipping production systems with two startups."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* draft card */}
          <motion.div
            className="relative overflow-hidden rounded-[30px] bg-court p-8 text-chalk shadow-[0_40px_80px_-40px_rgb(0_0_0/0.7)] sm:p-10"
            initial={{ opacity: 0, y: 80, rotate: -4, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ type: 'spring', bounce: 0.4, duration: 1 }}
          >
            <Basketball className="absolute -bottom-24 -right-24 size-72 opacity-90" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_90%,transparent_20%,rgb(11_11_12/0.85)_60%)]" />
            <div className="relative">
              <span className="inline-flex rounded-md border border-ball/50 bg-ball/15 px-2.5 py-1 font-hud text-[11px] font-bold uppercase tracking-[0.24em] text-ball">
                Draft class
              </span>
              <div className="mt-6 font-display text-[clamp(120px,16vw,200px)] leading-[0.8] text-ball">&apos;27</div>
              <div className="mt-6 font-display text-3xl uppercase tracking-wide">B.Tech, Artificial Intelligence</div>
              <div className="mt-2 font-hud text-[13px] font-semibold uppercase tracking-[0.14em] text-chalk/70">VijayBhoomi University</div>
            </div>
          </motion.div>

          {/* path to the draft */}
          <ol className="relative grid gap-5">
            <span aria-hidden="true" className="absolute bottom-10 left-[27px] top-10 border-l-2 border-dashed border-court/25" />
            {education.map((item, i) => {
              const Icon = icons[i]
              return (
                <motion.li
                  key={item.school}
                  className="relative flex gap-5 rounded-[26px] border border-court/10 bg-white/50 p-6 backdrop-blur sm:p-7"
                  initial={{ opacity: 0, x: 60, scale: 0.92 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ type: 'spring', bounce: 0.45, duration: 0.9, delay: 0.15 + i * 0.15 }}
                >
                  <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-court text-ball">
                    <Icon size={22} />
                  </span>
                  <div>
                    <div className="font-hud text-[11px] font-bold uppercase tracking-[0.24em] text-ball-deep">{item.level}</div>
                    <h3 className="mt-2 font-display text-[clamp(30px,3.4vw,42px)] uppercase leading-[0.95]">{item.school}</h3>
                    <p className="mt-2 text-[15px] text-court/70">{item.detail}</p>
                    <span className="mt-4 inline-flex rounded-full border border-court/20 px-3 py-1 font-hud text-[11px] font-bold uppercase tracking-[0.16em] text-court/70">
                      {item.when}
                    </span>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
