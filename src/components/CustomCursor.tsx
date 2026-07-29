import { useEffect, useState, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const SELECTORS =
  'a, button, [role="button"], .case-card, .work-card, .insight-card, .related-card, .gallery-item, .service-card, input[type="submit"]'

function isTouchDevice() {
  if (typeof window === 'undefined') return true
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(hover: none)').matches ||
    window.matchMedia('(any-pointer: coarse)').matches
  )
}

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(() => isTouchDevice())
  const initializedRef = useRef(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    const checkMobile = () => setIsMobile(isTouchDevice())
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    if (isMobile || initializedRef.current) return

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    const handleHoverStart = () => setIsHovering(true)
    const handleHoverEnd = () => setIsHovering(false)

    const addListeners = () => {
      const elements = document.querySelectorAll(SELECTORS)
      elements.forEach((el) => {
        el.addEventListener('mouseenter', handleHoverStart)
        el.addEventListener('mouseleave', handleHoverEnd)
      })
      return elements
    }

    let tracked: NodeListOf<Element> | null = null
    let observer: MutationObserver | null = null

    const init = () => {
      if (initializedRef.current) return
      initializedRef.current = true

      window.addEventListener('mousemove', handleMouseMove)
      document.body.addEventListener('mouseleave', handleMouseLeave)
      document.body.addEventListener('mouseenter', handleMouseEnter)

      tracked = addListeners()
      observer = new MutationObserver(() => {
        if (!tracked) return
        tracked.forEach((el) => {
          el.removeEventListener('mouseenter', handleHoverStart)
          el.removeEventListener('mouseleave', handleHoverEnd)
        })
        tracked = addListeners()
      })
      observer.observe(document.body, { childList: true, subtree: true })
    }

    // Defer initialisation until the user moves the mouse or the main thread is idle.
    const startOnce = () => {
      window.removeEventListener('mousemove', startOnce)
      init()
    }
    window.addEventListener('mousemove', startOnce, { passive: true })

    const idleHandle = 'requestIdleCallback' in window ? window.requestIdleCallback(init, { timeout: 2000 }) : null

    return () => {
      window.removeEventListener('mousemove', startOnce)
      if (idleHandle) window.cancelIdleCallback(idleHandle)
      if (!initializedRef.current) return
      window.removeEventListener('mousemove', handleMouseMove)
      document.body.removeEventListener('mouseleave', handleMouseLeave)
      document.body.removeEventListener('mouseenter', handleMouseEnter)
      if (tracked) {
        tracked.forEach((el) => {
          el.removeEventListener('mouseenter', handleHoverStart)
          el.removeEventListener('mouseleave', handleHoverEnd)
        })
      }
      observer?.disconnect()
    }
  }, [cursorX, cursorY, isMobile])

  if (isMobile) return null

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div
        className="rounded-full bg-supa-lime"
        animate={{
          width: isHovering ? 48 : 12,
          height: isHovering ? 48 : 12,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.div>
  )
}
