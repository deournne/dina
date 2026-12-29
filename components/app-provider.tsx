'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { motion, useAnimationControls, type Variants } from 'framer-motion'
import Lenis from 'lenis'
import { Loader } from '@/components/loader'
import { labelFor } from '@/lib/site'

type AppContextValue = {
  loaded: boolean
  navigate: (href: string) => void
  isTransitioning: boolean
}

const AppContext = createContext<AppContextValue>({
  loaded: false,
  navigate: () => {},
  isTransitioning: false,
})

export const useApp = () => useContext(AppContext)

const EASE = [0.76, 0, 0.24, 1] as const

const overlayVariants: Variants = {
  initial: { y: '112vh', transition: { duration: 0 } },
  cover: { y: '0vh', transition: { duration: 0.8, ease: EASE } },
  exit: { y: '-112vh', transition: { duration: 0.8, ease: EASE } },
}

const labelVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  cover: { opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const controls = useAnimationControls()
  const lenisRef = useRef<Lenis | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [label, setLabel] = useState('')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const busy = useRef(false)
  const pending = useRef(false)
  const startExit = useCallback(() => setLoaded(true), [])

  useEffect(() => {
    // Lenis' built-in observer resizes synchronously inside the callback, which
    // triggers "ResizeObserver loop completed with undelivered notifications".
    // Resizing is deferred to the next frame instead.
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      autoResize: false,
    })
    lenisRef.current = lenis
    lenis.stop()

    let resizeFrame = 0
    const scheduleResize = () => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(() => lenis.resize())
    }
    const observer = new ResizeObserver(scheduleResize)
    observer.observe(document.documentElement)
    observer.observe(document.body)
    window.addEventListener('resize', scheduleResize)

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    })
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(resizeFrame)
      observer.disconnect()
      window.removeEventListener('resize', scheduleResize)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    // Browsers report this loop warning for harmless layout feedback (e.g.
    // framer-motion's scroll tracking); it is not a real failure.
    const onError = (event: ErrorEvent) => {
      if (event.message?.includes('ResizeObserver loop')) {
        event.stopImmediatePropagation()
      }
    }
    window.addEventListener('error', onError)
    return () => window.removeEventListener('error', onError)
  }, [])

  useEffect(() => {
    if (loaded) lenisRef.current?.start()
  }, [loaded])

  const finishTransition = useCallback(async () => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
    await new Promise((r) => setTimeout(r, 300))
    await controls.start('exit')
    controls.set('initial')
    busy.current = false
    pending.current = false
    setIsTransitioning(false)
  }, [controls])

  useEffect(() => {
    if (!pending.current) return
    finishTransition()
  }, [pathname, finishTransition])

  const navigate = useCallback(
    async (href: string) => {
      if (busy.current) return
      const [path, hash] = href.split('#')
      const cleanPath = path.split('?')[0] || pathname

      if (cleanPath === pathname) {
        const target = hash ? document.getElementById(hash) : null
        lenisRef.current?.scrollTo(target ?? 0)
        return
      }

      busy.current = true
      setIsTransitioning(true)
      setLabel(labelFor(cleanPath))
      await controls.start('cover')
      pending.current = true
      router.push(href)
      // Safety net in case the route never commits.
      setTimeout(() => {
        if (pending.current) finishTransition()
      }, 5000)
    },
    [controls, finishTransition, pathname, router],
  )

  return (
    <AppContext.Provider value={{ loaded, navigate, isTransitioning }}>
      {children}

      <motion.div
        aria-hidden
        initial="initial"
        animate={controls}
        variants={overlayVariants}
        className="pointer-events-none fixed inset-x-0 top-0 z-[100] flex h-svh items-center justify-center bg-ink will-change-transform"
        style={{ pointerEvents: isTransitioning ? 'auto' : 'none' }}
      >
        <svg
          className="absolute bottom-full left-0 h-[12vh] w-full fill-ink"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
        >
          <path d="M0 10 Q50 -10 100 10 Z" />
        </svg>
        <svg
          className="absolute left-0 top-full h-[12vh] w-full fill-ink"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
        >
          <path d="M0 0 Q50 20 100 0 Z" />
        </svg>
        <motion.p
          variants={labelVariants}
          className="flex items-center gap-4 text-[clamp(2.5rem,6vw,5.5rem)] font-light tracking-tight text-foreground"
        >
          <span className="size-3 rounded-full bg-accent md:size-4" />
          {label}
        </motion.p>
      </motion.div>

      <Loader onStartExit={startExit} />
    </AppContext.Provider>
  )
}
