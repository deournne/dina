'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MaskWords } from '@/components/reveal'
import { RoundButton } from '@/components/round-button'
import { TransitionLink } from '@/components/transition-link'
import { navItems, site, socials, whatsappHref, whatsappLabel } from '@/lib/site'

export function Footer({ showCta = true }: { showCta?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-35%', '0%'])
  const year = new Date().getFullYear()

  return (
    <footer ref={ref} className="relative z-0 overflow-hidden bg-ink text-foreground">
      <svg
        aria-hidden
        className="absolute left-0 top-0 z-10 h-[8vw] min-h-12 w-full fill-background"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
      >
        <path d="M0 0 H100 Q50 20 0 0 Z" />
      </svg>

      <motion.div style={{ y }} className="px-[5vw] pb-8 pt-[22vw] md:px-[3vw] md:pt-[14vw]">
        {showCta && (
          <div className="relative border-b pb-16 md:pb-24">
            <div className="flex items-center gap-4 md:gap-6">
              <span className="relative size-14 shrink-0 overflow-hidden rounded-full md:size-24">
                <Image
                  src="/images/portrait.png"
                  alt="Portrait placeholder of Dina Fitriani"
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </span>
              <h2 className="text-[clamp(3rem,10.5vw,12rem)] font-light leading-[0.95] tracking-tight">
                <MaskWords text="Let's work" />
              </h2>
            </div>
            <h2 className="text-[clamp(3rem,10.5vw,12rem)] font-light leading-[0.95] tracking-tight">
              <MaskWords text="together." delay={0.15} />
            </h2>

            <div className="absolute bottom-0 right-[2vw] translate-y-1/2 md:right-[8vw]">
              <RoundButton href="/contact" label="Get in touch" />
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-16 md:pt-20">
          <a
            href={`mailto:${site.email}`}
            className="rounded-full border px-6 py-3 text-base transition-colors duration-300 hover:bg-foreground hover:text-background md:px-8 md:py-4 md:text-lg"
          >
            {site.email}
          </a>
          <a
            href={whatsappHref}
            {...(site.whatsapp.number ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="rounded-full border px-6 py-3 text-base transition-colors duration-300 hover:bg-foreground hover:text-background md:px-8 md:py-4 md:text-lg"
          >
            {whatsappLabel}
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border px-6 py-3 text-base transition-colors duration-300 hover:bg-foreground hover:text-background md:px-8 md:py-4 md:text-lg"
          >
            LinkedIn
          </a>
          <a
            href={site.cv}
            className="rounded-full border px-6 py-3 text-base transition-colors duration-300 hover:bg-foreground hover:text-background md:px-8 md:py-4 md:text-lg"
          >
            Download CV
          </a>
        </div>

        <div className="mt-24 grid gap-10 text-sm md:mt-32 md:grid-cols-4">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Name
            </p>
            <p className="text-base">{site.name}</p>
            <p className="text-muted-foreground">{site.title}</p>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Location
            </p>
            <p className="text-base">{site.location}</p>
            <p className="text-muted-foreground">{year} © Edition</p>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Navigation
            </p>
            <ul className="space-y-1 text-base">
              {navItems.map((n) => (
                <li key={n.href}>
                  <TransitionLink href={n.href} className="hover:text-accent">
                    {n.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Socials
            </p>
            <ul className="space-y-1 text-base">
              {socials.map((s) => (
                <li key={s.label}>
                  <TransitionLink href={s.href} className="hover:text-accent">
                    {s.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
