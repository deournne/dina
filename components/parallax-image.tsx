'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

export function ParallaxImage({
  src,
  alt,
  className,
  sizes = '100vw',
  amount = 12,
  priority,
  position = 'center',
}: {
  src: string
  alt: string
  className?: string
  sizes?: string
  amount?: number
  priority?: boolean
  position?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])

  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: 'inset(12% 0% 0% 0%)', opacity: 0 }}
      animate={inView ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 } : {}}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      className={cn('relative overflow-hidden bg-muted', className)}
    >
      <motion.div style={{ y, scale: 1 + (amount * 2) / 100 }} className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </motion.div>
    </motion.div>
  )
}
