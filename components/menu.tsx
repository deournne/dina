'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { TransitionLink } from '@/components/transition-link'
import { navItems, site, socials } from '@/lib/site'

const EASE = [0.76, 0, 0.24, 1] as const

export function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname()
  const [hovered, setHovered] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink/70"
          />
          <motion.aside
            key="panel"
            aria-label="Menu"
            initial={{ x: '125%' }}
            animate={{ x: '0%' }}
            exit={{ x: '125%' }}
            transition={{ duration: 0.8, ease: EASE }}
            className="fixed right-0 top-0 z-50 flex h-svh w-full flex-col justify-between bg-ink px-[8vw] pb-10 pt-28 text-foreground md:w-[42rem] md:px-16 md:pb-14 md:pt-32"
          >
            <svg
              aria-hidden
              className="absolute right-full top-0 hidden h-full w-[100px] fill-ink md:block"
              viewBox="0 0 100 1000"
              preserveAspectRatio="none"
            >
              <path d="M100 0 L100 1000 Q-60 500 100 0 Z" />
            </svg>

            <div>
              <p className="mb-10 border-b pb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground md:mb-12">
                Navigation
              </p>
              <ul className="flex flex-col gap-1">
                {navItems.map((item, i) => {
                  const active = pathname === item.href
                  const dim = hovered !== null && hovered !== item.href
                  return (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div
                        initial={{ y: '110%', rotate: 4 }}
                        animate={{ y: '0%', rotate: 0 }}
                        exit={{ y: '110%', rotate: 4 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.07 }}
                      >
                        <TransitionLink
                          href={item.href}
                          onMouseEnter={() => setHovered(item.href)}
                          onMouseLeave={() => setHovered(null)}
                          className="group flex items-center gap-4 py-1 text-[clamp(2.75rem,8vw,4.25rem)] font-light leading-[1.1] tracking-tight transition-opacity duration-300"
                          style={{ opacity: dim ? 0.35 : 1 }}
                        >
                          <span
                            aria-hidden
                            className={`size-3 shrink-0 rounded-full bg-accent transition-transform duration-300 ${
                              active ? 'scale-100' : 'scale-0 group-hover:scale-100'
                            }`}
                          />
                          <span className="transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-2">
                            {item.label}
                          </span>
                        </TransitionLink>
                      </motion.div>
                    </li>
                  )
                })}
              </ul>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Socials
              </p>
              <ul className="flex flex-wrap gap-x-8 gap-y-2 text-base">
                {socials.map((s) => (
                  <li key={s.label}>
                    <TransitionLink
                      href={s.href}
                      className="underline-offset-4 transition-colors hover:text-accent hover:underline"
                    >
                      {s.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-muted-foreground">
                {site.name} — {site.location}
              </p>
            </motion.div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
