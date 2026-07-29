import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'
import { trackEvent } from '../analytics'

interface CalendlyButtonProps {
  variant?: 'primary' | 'secondary'
  className?: string
  labelKey?: string
}

export function CalendlyButton({ variant = 'primary', className = '', labelKey }: CalendlyButtonProps) {
  const [t] = useTranslation()
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const url = import.meta.env.VITE_CALENDLY_URL

  const handleOpen = () => {
    if (!url) return
    setOpen(true)
    trackEvent('Calendly Open', { page: window.location.pathname })
  }

  const handleClose = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.classList.add('lenis-stopped')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('lenis-stopped')
    }
  }, [open, handleClose])

  useEffect(() => {
    if (!open || !url) return
    const scriptId = 'calendly-inline-script'
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script')
      script.id = scriptId
      script.src = 'https://assets.calendly.com/assets/external/widget.js'
      script.async = true
      document.body.appendChild(script)
    }
    // Calendly requires the DOM node to exist before init; give it a tick.
    const timer = setTimeout(() => {
      const win = window as typeof window & { Calendly?: { initInlineWidget: (opts: Record<string, unknown>) => void } }
      if (win.Calendly && wrapperRef.current) {
        win.Calendly.initInlineWidget({
          url,
          parentElement: wrapperRef.current,
          prefill: {},
          utm: {},
        })
      }
    }, 100)
    return () => clearTimeout(timer)
  }, [open, url])

  const label = labelKey ? t(labelKey as never) : t('common.bookCall' as never)

  const base =
    variant === 'primary'
      ? 'group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-supa-green text-supa-lime rounded-pill px-6 py-4 font-semibold hover:bg-supa-lime hover:text-supa-green transition-all hover:scale-[1.01]'
      : 'group inline-flex items-center gap-2 text-supa-lime font-semibold hover:text-white transition-colors'

  if (!url) return null

  return (
    <>
      <button type="button" onClick={handleOpen} className={`${base} ${className}`}>
        <Calendar className="w-5 h-5" />
        {label}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-supa-green/80 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose()
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-supa-grey">
                <h3 className="text-lg font-semibold text-supa-green">{t('calendly.title' as never)}</h3>
                <button
                  type="button"
                  onClick={handleClose}
                  className="text-supa-green/60 hover:text-supa-green transition-colors"
                  aria-label={t('nav.close' as never)}
                >
                  <span className="sr-only">{t('nav.close' as never)}</span>
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-1">
                <div ref={wrapperRef} className="calendly-inline-widget w-full h-[70vh] min-h-[500px]" data-url={url} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
