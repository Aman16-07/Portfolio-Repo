import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  quarter: string
  label: string
  title: ReactNode
  kicker?: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}

export function SectionHeading({ quarter, label, title, kicker, tone = 'dark', className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between', className)}>
      <div>
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
        >
          <span className="rounded-[4px] border border-current px-1.5 py-0.5 leading-none">{quarter}</span>
          <span className={tone === 'light' ? 'text-court/55' : 'text-chalk-muted'}>{label}</span>
        </motion.div>
        <motion.h2
          className={cn('section-title mt-5', tone === 'light' ? 'text-court' : 'text-chalk')}
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: 'spring', bounce: 0.4, duration: 0.9 }}
        >
          {title}
        </motion.h2>
      </div>
      {kicker && (
        <motion.p
          className={cn('max-w-sm text-[15px] leading-7', tone === 'light' ? 'text-court/70' : 'text-chalk-muted')}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {kicker}
        </motion.p>
      )}
    </div>
  )
}
