import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { NumberTicker } from '@/components/magicui/number-ticker'
import { Button } from '@/components/ui/button'
import { Basketball } from '@/components/basketball/Basketball'
import { sections } from '@/data/portfolio'
import { getGame, pointsFor, setGame, useGame } from '@/lib/game'
import { HEADER_OFFSET, scrollToTarget } from '@/lib/scroll'
import { cn } from '@/lib/utils'

const navItems = sections.slice(1)

export function Header() {
  const game = useGame()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const line = window.innerHeight * 0.45
      let current = 0
      sections.forEach((section, index) => {
        const el = document.getElementById(section.id)
        if (el && el.getBoundingClientRect().top <= line) current = index
      })
      setGame({ section: current, reached: Math.max(getGame().reached, current) })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id: string) => {
    setOpen(false)
    scrollToTarget(id, id === 'projects' ? 0 : -HEADER_OFFSET + 8)
  }

  const current = sections[game.section]

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled || open ? 'border-b border-chalk/10 bg-court/75 backdrop-blur-xl' : 'border-b border-transparent',
      )}
    >
      <div className="container-court flex h-[72px] items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            go('home')
          }}
          className="group flex items-center gap-2.5"
          aria-label="Aman Kumar, back to top"
        >
          <Basketball texture={false} className="size-8 transition-transform duration-500 group-hover:rotate-[200deg]" />
          <span className="font-display text-xl uppercase tracking-wide text-chalk">
            AK<span className="text-ball">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item, i) => {
            const active = game.section === i + 1
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  go(item.id)
                }}
                aria-current={active ? 'true' : undefined}
                className={cn(
                  'relative rounded-full px-3.5 py-2 font-hud text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors',
                  active ? 'text-chalk' : 'text-chalk/55 hover:text-chalk',
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-ball/50 bg-ball/15"
                    transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }}
                  />
                )}
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="flex items-stretch overflow-hidden rounded-lg border border-chalk/15 bg-black/60 font-hud text-[11px] font-bold uppercase tracking-[0.16em]"
            aria-label={`Scoreboard: ${current.quarter}, ${pointsFor(game)} points`}
            role="status"
          >
            <span className="flex items-center border-r border-chalk/15 px-2.5 py-1.5 text-ball">{current.quarter}</span>
            <span className="hidden items-center border-r border-chalk/15 px-2.5 py-1.5 text-chalk/60 sm:flex">{current.label}</span>
            <span className="flex items-center gap-1.5 px-2.5 py-1.5 text-chalk/60">
              PTS
              <NumberTicker value={pointsFor(game)} minDigits={2} className="text-gold" />
            </span>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile navigation"
            className="container-court grid gap-1 pb-5 lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  go(item.id)
                }}
                className="flex items-center justify-between border-t border-chalk/10 py-3.5 font-display text-2xl uppercase tracking-wide text-chalk"
              >
                {item.label}
                <span className="font-hud text-xs tracking-[0.2em] text-ball">{item.quarter}</span>
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
