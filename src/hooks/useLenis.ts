import { useEffect, useRef } from 'react'
import type Lenis from 'lenis'

function isTouchDevice() {
  if (typeof window === 'undefined') return true
  return window.matchMedia('(pointer: coarse)').matches
}

export function useLenis() {
  const lenisRef = useRef<Lenis | null>(null)
  const rafIdRef = useRef<number | null>(null)
  const isActiveRef = useRef(true)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return
    // Disable smooth-scroll on mobile to save CPU/battery and reduce INP risk.
    if (isTouchDevice()) return

    let lenis: Lenis | null = null

    const setup = async () => {
      const { default: Lenis } = await import('lenis')
      lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
      })
      lenisRef.current = lenis

      function tick(time: number) {
        if (!isActiveRef.current) return
        lenis?.raf(time)
        rafIdRef.current = requestAnimationFrame(tick)
      }
      rafIdRef.current = requestAnimationFrame(tick)

      const handleVisibilityChange = () => {
        if (document.hidden) {
          isActiveRef.current = false
          if (rafIdRef.current !== null) {
            cancelAnimationFrame(rafIdRef.current)
            rafIdRef.current = null
          }
        } else {
          isActiveRef.current = true
          if (rafIdRef.current === null) {
            rafIdRef.current = requestAnimationFrame(tick)
          }
        }
      }
      document.addEventListener('visibilitychange', handleVisibilityChange)

      // Anchor links smooth scroll
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
          const href = (anchor as HTMLAnchorElement).getAttribute('href')
          if (!href || href === '#') return
          const target = document.querySelector(href)
          if (target) {
            e.preventDefault()
            lenis?.scrollTo(target as HTMLElement, { offset: 0 })
          }
        })
      })

      return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
    }

    // Defer Lenis setup until after the first paint to avoid forced reflow.
    let cleanupVisibility: (() => void) | null = null

    const rafHandle = requestAnimationFrame(() => {
      setup().then((cleanup) => {
        cleanupVisibility = cleanup
      })
    })

    return () => {
      cancelAnimationFrame(rafHandle)
      cleanupVisibility?.()
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
      lenis?.destroy()
      lenisRef.current = null
    }
  }, [])

  return lenisRef
}
