'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useApp } from '@/components/app-provider'
import { MaskWords } from '@/components/reveal'
import { site } from '@/lib/site'

export function Hero() {
  const { loaded } = useApp()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const titleX = useTransform(scrollYProgress, [0, 1], ['0%', '-8%'])
  const circleOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  return (
    <section
      ref={ref}
      className="relative flex min-h-svh flex-col justify-between overflow-hidden px-[5vw] pb-10 pt-28 md:px-[3vw] md:pb-12 md:pt-36"
    >
      <div className="relative z-10 flex items-start justify-between">
        <MaskWords
          as="p"
          text={site.title}
          when={loaded}
          delay={0.6}
          className="max-w-[16rem] text-sm uppercase tracking-[0.18em] text-muted-foreground md:max-w-none md:text-base"
        />
      </div>

      <motion.div
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={loaded ? { clipPath: 'inset(0% 0% 0% 0%)' } : {}}
        transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
        className="absolute right-[5vw] top-[16vh] z-0 aspect-[4/5] w-[58vw] max-w-[30rem] overflow-hidden md:right-[10vw] md:top-[12vh] md:w-[26vw]"
      >
        <motion.div style={{ y: portraitY }} className="absolute inset-x-0 -top-[10%] h-[120%]">
          <Image
            src="/images/portrait.png"
            alt="Editorial portrait placeholder for Dina Fitriani"
            fill
            priority
            sizes="(min-width: 768px) 26vw, 58vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>

      <div className="relative z-10 mt-[38vh] md:mt-[30vh]">
        <motion.h1
          style={{ x: titleX }}
          className="text-[clamp(3.75rem,19vw,8rem)] font-light leading-[0.9] tracking-[-0.04em] md:text-[clamp(5rem,13.4vw,17rem)] md:whitespace-nowrap"
        >
          <span className="block md:inline">
            <MaskWords text="Dina" when={loaded} delay={0.7} />
          </span>
          <span className="block md:ml-[0.22em] md:inline">
            <MaskWords text="Fitriani—" when={loaded} delay={0.85} />
          </span>
        </motion.h1>

        <div className="mt-10 flex items-end justify-between gap-8 md:mt-14">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-lg font-light leading-snug text-foreground md:text-2xl"
          >
            {site.tagline}
          </motion.p>

          <motion.div
            style={{ opacity: circleOpacity }}
            className="relative hidden size-28 shrink-0 items-center justify-center md:flex"
            aria-hidden
          >
            <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 size-full">
              <defs>
                <path id="circle-text" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-foreground text-[8.6px] uppercase tracking-[0.18em]">
                <textPath href="#circle-text">Based in Indonesia • Based in Indonesia •</textPath>
              </text>
            </svg>
            <ArrowDown className="size-5" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
