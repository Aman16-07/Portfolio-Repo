import { motion } from 'motion/react'
import { ArrowDown, AtSign, Github, Linkedin } from 'lucide-react'
import { Ripple } from '@/components/magicui/ripple'
import { ShimmerButton } from '@/components/magicui/shimmer-button'
import BlurText from '@/components/reactbits/BlurText'
import Magnet from '@/components/reactbits/Magnet'
import ShinyText from '@/components/reactbits/ShinyText'
import { Button } from '@/components/ui/button'
import { profile } from '@/data/portfolio'
import { scrollToTarget } from '@/lib/scroll'
import { cn } from '@/lib/utils'

function DropLetters({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={cn('block', className)} aria-hidden="true">
      {Array.from(text).map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="inline-block"
          initial={{ y: '-120%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', bounce: 0.55, duration: 1.1, delay: delay + i * 0.07 }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  )
}

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-asphalt">
      {/* the court */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="hero-clay bg-clay absolute inset-0" />
        <div className="hero-line absolute inset-0 bg-chalk/90" />
        <svg className="absolute -right-[18%] bottom-[-30%] hidden h-[120%] text-chalk/25 lg:block" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="290" stroke="currentColor" strokeWidth="3" />
          <circle cx="300" cy="300" r="120" stroke="currentColor" strokeWidth="3" strokeDasharray="10 12" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_18%_45%,rgb(0_0_0/0.15),rgb(0_0_0/0.62)_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-court" />
      </div>

      <div className="container-court relative grid min-h-[100svh] items-center gap-6 pb-32 pt-24 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <ShinyText
              color="#a8a196"
              shineColor="#ffffff"
              speed={3}
              delay={1.5}
              className="font-hud text-[12px] font-bold uppercase tracking-[0.28em]"
            >
              #{profile.jersey} · {profile.role} · {profile.location}
            </ShinyText>
          </motion.div>

          <h1 className="relative mt-5 font-display uppercase leading-[0.84] tracking-[0.01em]">
            <span className="sr-only">
              {profile.firstName} {profile.lastName}
            </span>
            <DropLetters text={profile.firstName} className="text-[clamp(96px,26vw,150px)] text-chalk lg:text-[clamp(120px,11.6vw,200px)]" />
            <DropLetters
              text={profile.lastName}
              delay={0.3}
              className="text-[clamp(96px,26vw,150px)] text-ball [text-shadow:0_6px_0_rgb(0_0_0/0.35)] lg:text-[clamp(120px,11.6vw,200px)]"
            />
          </h1>

          <motion.dl
            className="mt-9 grid max-w-xl grid-cols-2 border-y border-chalk/15 sm:grid-cols-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            {profile.bio.map((item, i) => (
              <div key={item.label} className={cn(
                  'border-chalk/15 py-3 pr-3',
                  i % 2 === 1 ? 'border-l pl-3' : 'pl-0',
                  i === 2 && 'sm:border-l sm:pl-3',
                  i < 2 && 'border-b sm:border-b-0',
                )}>
                <dt className="font-hud text-[10px] font-bold uppercase tracking-[0.22em] text-chalk-muted">{item.label}</dt>
                <dd className="mt-1 font-display text-xl uppercase tracking-wide text-chalk">{item.value}</dd>
              </div>
            ))}
          </motion.dl>

          <BlurText
            text={profile.summary}
            trigger="load"
            delay={45}
            stepDuration={0.3}
            className="mt-6 max-w-[30rem] text-[16px] leading-7 text-chalk/75"
          />

          <motion.div
            className="mt-7 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.45 }}
          >
            <Magnet padding={60} magnetStrength={4}>
              <ShimmerButton
                shimmerColor="#ffd2b0"
                background="linear-gradient(135deg,#f26a1b,#c2410c)"
                className="h-12 gap-2 px-7 font-hud text-[13px] font-bold uppercase tracking-[0.14em] text-court"
                onClick={() => scrollToTarget('projects')}
              >
                Watch the highlights <ArrowDown size={16} />
              </ShimmerButton>
            </Magnet>
            <Button variant="outline" onClick={() => scrollToTarget('contact')}>
              Let&apos;s talk
            </Button>
          </motion.div>

          <motion.div
            className="mt-6 flex flex-wrap items-center gap-5 font-hud text-[12px] font-semibold uppercase tracking-[0.16em] text-chalk/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.7 }}
          >
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition-colors hover:text-ball">
              <Github size={15} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition-colors hover:text-ball">
              <Linkedin size={15} /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 transition-colors hover:text-ball">
              <AtSign size={15} /> Email
            </a>
          </motion.div>
        </div>

        {/* the ball itself lives in <ShotOverlay>; this box tells it where to sit */}
        <div className="relative flex items-center justify-end lg:justify-center">
          <div className="relative">
            <Ripple mainCircleSize={260} numCircles={5} mainCircleOpacity={0.2} className="-inset-[65%] opacity-70" />
            <div data-ball-anchor className="relative aspect-square w-[min(64vw,290px)] sm:w-[min(46vw,360px)] lg:w-[min(34vw,460px)]" />
            <div data-ball-shadow className="absolute -bottom-[7%] left-[19%] h-[9%] w-[62%] rounded-[50%] bg-black/60 blur-xl" />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-20 left-0 right-0">
        <div className="container-court flex items-center gap-3 font-hud text-[11px] font-bold uppercase tracking-[0.22em] text-chalk/55">
          <span className="cue-bounce inline-block size-2 rounded-full bg-ball" />
          The shot is up — keep scrolling to see if it drops
        </div>
      </div>
      <div className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 items-center gap-3 font-hud text-[11px] font-bold uppercase tracking-[0.3em] text-chalk/50 [writing-mode:vertical-rl] xl:flex">
        <span className="text-ball">01</span>
        <span className="h-10 w-px bg-chalk/30" />
        Tip-off
      </div>
    </section>
  )
}
