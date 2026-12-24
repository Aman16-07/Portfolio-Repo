import { motion } from 'motion/react'
import { ArrowUpRight, AtSign, Github, Instagram, Linkedin, MapPin } from 'lucide-react'
import { ShimmerButton } from '@/components/magicui/shimmer-button'
import { NumberTicker } from '@/components/magicui/number-ticker'
import Magnet from '@/components/reactbits/Magnet'
import { buttonVariants } from '@/components/ui/button'
import { profile } from '@/data/portfolio'
import { pointsFor, useGame } from '@/lib/game'
import { cn } from '@/lib/utils'

const socials = [
  { label: 'GitHub', href: profile.github, Icon: Github },
  { label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin },
  { label: 'Instagram', href: profile.instagram, Icon: Instagram },
]

/** The court under the hoop. The hoop itself is drawn by <ShotOverlay> at [data-hoop-anchor]. */
function HoopCourt() {
  const game = useGame()
  return (
    <div className="bg-hardwood relative mx-auto h-[330px] w-full max-w-[460px] overflow-hidden rounded-[32px] border border-chalk/10 shadow-[0_50px_90px_-40px_rgb(0_0_0/0.9)] sm:h-[400px]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_10%,rgb(255_210_170/0.22),transparent_70%)]" />
      <svg aria-hidden="true" viewBox="0 0 460 400" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[46%] w-full">
        <polygon points="150,40 310,40 400,400 60,400" fill="#b4472b" fillOpacity="0.55" />
        <g fill="none" stroke="#f3ecdf" strokeOpacity="0.55" strokeWidth="3">
          <polygon points="150,40 310,40 400,400 60,400" />
          <ellipse cx="230" cy="40" rx="80" ry="16" />
          <line x1="0" y1="40" x2="460" y2="40" strokeOpacity="0.25" />
        </g>
      </svg>
      {/* hoop + floor anchors */}
      <div data-hoop-anchor className="absolute left-1/2 top-7 aspect-[160/200] w-[134px] -translate-x-1/2 sm:top-9 sm:w-[167px]" />
      <div data-hoop-floor className="absolute inset-x-0 bottom-[30%] h-px" />

      <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-chalk/10 bg-black/65 px-4 py-2.5 font-hud text-[11px] font-bold uppercase tracking-[0.2em] backdrop-blur">
        <span className={cn('transition-colors', game.scored ? 'text-gold' : 'text-chalk/55')}>{game.scored ? 'Buzzer beater!' : 'Final seconds…'}</span>
        <span className="flex items-center gap-2 text-chalk/55">
          AK <NumberTicker value={pointsFor(game)} minDigits={2} className="font-display text-xl text-ball" />
        </span>
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="container-court relative flex flex-col gap-4 border-t border-chalk/10 pb-20 pt-6 sm:pb-28 font-hud text-[11px] font-semibold uppercase tracking-[0.16em] text-chalk/45 sm:flex-row sm:items-center sm:justify-between">
      <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
      <div className="flex gap-4 text-chalk/60">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-ball">
          <Github size={16} />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-ball">
          <Linkedin size={16} />
        </a>
        <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="transition-colors hover:text-ball">
          <Instagram size={16} />
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email" className="transition-colors hover:text-ball">
          <AtSign size={16} />
        </a>
      </div>
    </footer>
  )
}

export function Contact() {
  return (
    <section id="contact" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-court">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_25%_45%,rgb(242_106_27/0.16),transparent_70%)]" />
      <div className="container-court relative grid flex-1 items-center gap-12 pb-14 pt-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <HoopCourt />
        </div>

        <div className="order-1 lg:order-2">
          <motion.div className="eyebrow" initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="rounded-[4px] border border-current px-1.5 py-0.5 leading-none">Final</span>
            <span className="text-chalk-muted">Contact</span>
          </motion.div>
          <motion.h2
            className="section-title mt-5 text-chalk"
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ type: 'spring', bounce: 0.4, duration: 0.9 }}
          >
            Let&apos;s get in
            <br />
            the game<span className="text-ball">.</span>
          </motion.h2>
          <motion.p
            aria-hidden="true"
            className="-mt-2 ml-[40%] w-max -rotate-6 font-brush text-[clamp(28px,4.5vw,52px)] leading-none text-ball"
            initial={{ opacity: 0, scale: 1.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', bounce: 0.5, duration: 0.7, delay: 0.3 }}
          >
            game on!
          </motion.p>
          <p className="mt-6 max-w-md text-[16px] leading-7 text-chalk-muted">
            Have a product idea, an interesting problem, or an opportunity to work together? I&apos;d love to hear about it.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Magnet padding={50} magnetStrength={4} wrapperClassName="w-full sm:w-auto">
              <ShimmerButton
                onClick={() => {
                  window.location.href = `mailto:${profile.email}`
                }}
                shimmerColor="#ffd2b0"
                background="linear-gradient(135deg,#f26a1b,#c2410c)"
                className="h-12 w-full gap-2 px-7 font-hud text-[13px] font-bold uppercase tracking-[0.14em] text-court sm:w-auto"
              >
                <AtSign size={16} /> Email me
              </ShimmerButton>
            </Magnet>
            {/* phones: three equal tiles; wider screens: a row of pills */}
            <div className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ variant: 'outline' }),
                    'h-auto flex-col gap-1.5 rounded-2xl px-2 py-3 text-[10px] tracking-[0.12em] sm:h-12 sm:flex-row sm:gap-2 sm:rounded-full sm:px-6 sm:py-0 lg:px-4 xl:px-6 sm:text-[13px] sm:tracking-[0.14em]',
                  )}
                >
                  <Icon size={16} /> {label} <ArrowUpRight size={14} className="hidden sm:block" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-chalk/10 pt-5 font-hud text-[12px] font-semibold uppercase tracking-[0.16em] text-chalk/55 sm:flex-row sm:items-center sm:justify-between">
            <a href={`mailto:${profile.email}`} className="normal-case tracking-[0.04em] text-chalk transition-colors hover:text-ball">
              {profile.email}
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} /> Bangalore, India · IST
            </span>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  )
}
