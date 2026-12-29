'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Magnetic } from '@/components/magnetic'
import { TransitionLink } from '@/components/transition-link'
import { cn } from '@/lib/utils'

export function RoundButton({
  href,
  label,
  className,
}: {
  href: string
  label: string
  className?: string
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <Magnetic className={cn('inline-block', className)}>
      <TransitionLink
        href={href}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex size-32 items-center justify-center overflow-hidden rounded-full bg-foreground text-background md:size-44"
      >
        <AnimatePresence>
          {hovered && (
            <motion.span
              aria-hidden
              initial={{ y: '100%', borderRadius: '50%' }}
              animate={{ y: '0%', borderRadius: '0%' }}
              exit={{ y: '100%', borderRadius: '50%' }}
              transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-0 bg-accent"
            />
          )}
        </AnimatePresence>
        <span className="relative z-10 text-base font-normal md:text-lg">{label}</span>
      </TransitionLink>
    </Magnetic>
  )
}
