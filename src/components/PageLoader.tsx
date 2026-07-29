import { useState, useEffect, useSyncExternalStore } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Logo } from './Logo'

function prefersReducedMotion() {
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

export function PageLoader() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (prefersReducedMotion() || isMobile) {
      setLoading(false)
      return
    }

    // Simulate progress while waiting for load
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev
        const jump = Math.random() > 0.7 ? 8 : 3
        return Math.min(prev + jump, 90)
      })
    }, 120)

    const finishLoading = () => {
      setProgress(100)
      clearInterval(progressInterval)
      setTimeout(() => setLoading(false), 350)
    }

    if (document.readyState === 'complete') {
      finishLoading()
    } else {
      window.addEventListener('load', finishLoading)
    }

    // Safety cap: never show loader longer than 4s
    const safetyTimer = setTimeout(() => {
      finishLoading()
    }, 4000)

    return () => {
      clearTimeout(safetyTimer)
      clearInterval(progressInterval)
      window.removeEventListener('load', finishLoading)
    }
  }, [isMobile])

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-supa-green flex flex-col items-center justify-center"
          aria-hidden="true"
        >
          <div className="relative flex flex-col items-center gap-8">
            {/* Pulsing logo ring */}
            <div className="relative w-32 h-20">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full border border-supa-lime/20"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{
                    scale: [0.8, 1.6, 1.6],
                    opacity: [0, 0.4, 0],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: i * 0.35,
                    ease: 'easeOut',
                  }}
                />
              ))}

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Logo className="w-24 h-16 text-supa-lime" />
              </motion.div>
            </div>

            {/* Progress bar */}
            <div className="w-48 h-1 bg-supa-lime/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-supa-lime rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              />
            </div>

            {/* Percentage */}
            <motion.span
              className="text-supa-lime/60 text-sm font-medium tabular-nums"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {progress}%
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
