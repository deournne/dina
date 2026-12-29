'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const words = ['Marketing', 'Brand', 'Strategy', 'Visual Communication']

function Row({ reverse }: { reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ['-30%', '0%'] : ['0%', '-30%'])

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        style={{ x }}
        className="flex w-max items-center gap-[4vw] whitespace-nowrap text-[clamp(3.5rem,11vw,12rem)] font-light leading-[1.05] tracking-[-0.04em]"
      >
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-[4vw]">
            <span className={i % 2 === 0 ? 'text-foreground' : 'text-muted-foreground'}>{w}</span>
            <span className="size-[1.2vw] min-h-2 min-w-2 rounded-full bg-accent" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export function SlidingText() {
  return (
    <section aria-hidden className="relative overflow-hidden py-16 md:py-28">
      <Row />
      <Row reverse />
    </section>
  )
}
