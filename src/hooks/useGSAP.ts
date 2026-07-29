import { useEffect, useRef, useSyncExternalStore } from 'react'

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function useIsMobile() {
  return useSyncExternalStore(
    (callback) => {
      if (typeof window === 'undefined') return () => {}
      const mq = window.matchMedia('(pointer: coarse)')
      const listener = () => callback()
      mq.addEventListener('change', listener)
      return () => mq.removeEventListener('change', listener)
    },
    () => (typeof window !== 'undefined' ? window.matchMedia('(pointer: coarse)').matches : false),
    () => false
  )
}

type GSAPModule = {
  gsap: any
  ScrollTrigger: any
}

let gsapPromise: Promise<GSAPModule> | null = null

function loadGSAP(): Promise<GSAPModule> {
  if (!gsapPromise) {
    gsapPromise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([gsapModule, scrollTriggerModule]) => {
        const gsap = gsapModule.default
        gsap.registerPlugin(scrollTriggerModule.ScrollTrigger)
        return { gsap, ScrollTrigger: scrollTriggerModule.ScrollTrigger }
      }
    )
  }
  return gsapPromise
}

/**
 * Reusable scroll reveal: fade + slide up with GSAP ScrollTrigger.
 * Elements with .reveal will animate when they enter the viewport.
 */
export function useScrollReveal(_scopeSelector: string) {
  const containerRef = useRef<HTMLElement | null>(null)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile) return
    if (prefersReducedMotion()) return

    let ctx: any = null
    let raf = 0
    let cancelled = false

    loadGSAP().then(({ gsap }) => {
      if (cancelled) return
      raf = requestAnimationFrame(() => {
        ctx = gsap.context(() => {
          const targets = gsap.utils.toArray('.reveal') as HTMLElement[]
          if (targets.length === 0) return

          targets.forEach((el: HTMLElement) => {
            gsap.fromTo(
              el,
              { y: 40, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: el,
                  start: 'top 85%',
                  toggleActions: 'play none none none',
                },
              }
            )
          })
        }, containerRef)
      })
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      ctx?.revert()
    }
  }, [isMobile])

  return containerRef
}

/**
 * Hero parallax on the background image.
 * Skip on mobile to reduce main-thread animation cost.
 */
export function useHeroParallax(bgRef: React.RefObject<HTMLElement | null>, disabled = false) {
  useEffect(() => {
    if (disabled) return
    if (prefersReducedMotion()) return
    if (!bgRef.current) return

    let ctx: any = null
    let raf = 0
    let cancelled = false

    loadGSAP().then(({ gsap }) => {
      if (cancelled) return
      raf = requestAnimationFrame(() => {
        ctx = gsap.context(() => {
          gsap.to(bgRef.current, {
            yPercent: 20,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: bgRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })
        }, bgRef)
      })
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      ctx?.revert()
    }
  }, [bgRef, disabled])
}

/**
 * Stagger reveal for a grid/list container.
 */
export function useStaggerReveal(containerRef: React.RefObject<HTMLElement | null>, childSelector: string) {
  const isMobile = useIsMobile()

  useEffect(() => {
    if (isMobile) return
    if (prefersReducedMotion()) return
    if (!containerRef.current) return

    let ctx: any = null
    let raf = 0
    let cancelled = false

    loadGSAP().then(({ gsap }) => {
      if (cancelled) return
      raf = requestAnimationFrame(() => {
        ctx = gsap.context(() => {
          const children = gsap.utils.toArray(childSelector) as HTMLElement[]
          if (children.length === 0) return

          gsap.fromTo(
            children,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 80%',
                toggleActions: 'play none none none',
              },
            }
          )
        }, containerRef)
      })
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      ctx?.revert()
    }
  }, [containerRef, childSelector, isMobile])
}
