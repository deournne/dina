'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const greetings = [
  'Hello',
  'Halo',
  'Bonjour',
  'Ciao',
  'Olá',
  'やあ',
  'Hallå',
  'Guten tag',
  '안녕',
]

export function Loader({ onStartExit }: { onStartExit: () => void }) {
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (index === greetings.length - 1) {
      const t = setTimeout(() => {
        setLeaving(true)
        onStartExit()
      }, 450)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setIndex((i) => i + 1), index === 0 ? 1000 : 160)
    return () => clearTimeout(t)
  }, [index, onStartExit])

  if (gone) return null

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      initial={{ y: '0vh' }}
      animate={{ y: leaving ? '-112vh' : '0vh' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: leaving ? 0.15 : 0 }}
      onAnimationComplete={() => leaving && setGone(true)}
      className="fixed inset-x-0 top-0 z-[200] flex h-svh items-center justify-center bg-ink text-foreground"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: leaving ? 0.3 : 0.9, delay: leaving ? 0 : 0.1 }}
        className="flex items-center gap-4 text-[clamp(2.5rem,6vw,5.5rem)] font-light tracking-tight"
      >
        <span className="size-3 rounded-full bg-accent md:size-4" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={index} exit={{ opacity: 0 }} transition={{ duration: 0 }}>
            {greetings[index]}
          </motion.span>
        </AnimatePresence>
      </motion.p>
      <svg
        className="absolute left-0 top-full h-[12vh] w-full fill-ink"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M0 0 Q50 20 100 0 Z" />
      </svg>
    </motion.div>
  )
}
