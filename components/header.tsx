'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useApp } from '@/components/app-provider'
import { Magnetic } from '@/components/magnetic'
import { Menu } from '@/components/menu'
import { TransitionLink } from '@/components/transition-link'
import { navItems, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Header() {
  const pathname = usePathname()
  const { loaded } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [desktop, setDesktop] = useState(true)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 120))

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const update = () => setDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setOpen(false), 900)
    return () => clearTimeout(t)
  }, [pathname])

  const showButton = scrolled || open || !desktop

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={loaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-[5vw] pt-6 md:px-[3vw] md:pt-8"
      >
        <TransitionLink href="/" className="group flex items-center gap-1.5 text-sm md:text-base" aria-label={`${site.name} — home`}>
          <span className="text-lg leading-none">©</span>
          <span className="flex overflow-hidden whitespace-nowrap">
            <span className="inline-block max-w-[8rem] opacity-60 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:max-w-0 group-hover:opacity-0">
              Portfolio by&nbsp;
            </span>
            <span>D</span>
            <span className="inline-block max-w-0 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:max-w-[3rem]">
              ina
            </span>
            <span className="pl-[0.3em]">F</span>
            <span className="inline-block max-w-0 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:max-w-[5rem]">
              itriani
            </span>
          </span>
        </TransitionLink>

        <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
          {navItems
            .filter((n) => n.href !== '/')
            .map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  className="group relative flex flex-col items-center py-2 text-base"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      'absolute -bottom-0.5 size-1 scale-0 rounded-full bg-foreground transition-transform duration-300 group-hover:scale-100',
                      active && 'scale-100',
                    )}
                  />
                </TransitionLink>
              )
            })}
        </nav>
      </motion.header>

      <motion.div
        initial={false}
        animate={{ scale: showButton ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        className="fixed right-[5vw] top-4 z-[60] md:right-[2vw] md:top-5"
      >
        <Magnetic strength={0.25}>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="relative flex size-16 items-center justify-center rounded-full bg-foreground text-background md:size-20"
          >
            <span className="relative block h-3 w-7">
              <span
                className={cn(
                  'absolute left-0 h-px w-full bg-background transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]',
                  open ? 'top-1/2 rotate-45' : 'top-0',
                )}
              />
              <span
                className={cn(
                  'absolute left-0 h-px w-full bg-background transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]',
                  open ? 'top-1/2 -rotate-45' : 'bottom-0',
                )}
              />
            </span>
          </button>
        </Magnetic>
      </motion.div>

      <Menu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
