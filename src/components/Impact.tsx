import { useState, useRef, useSyncExternalStore } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useStaggerReveal } from '../hooks/useGSAP'
import { useTranslation } from '../i18n/useTranslation'
import { testimonials } from '../data/testimonials'

const clients = ['Marcellinus', 'NieuweWeme', 'Haafkes', 'Hartman', 'de Vakmakers', 'B-Corps']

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

export function Impact() {
  const [index, setIndex] = useState(0)
  const clientsRef = useRef<HTMLDivElement>(null)
  const [t] = useTranslation()
  const isMobile = useIsMobile()
  useStaggerReveal(clientsRef, '.client-card')

  const next = () => setIndex((i) => (i + 1) % testimonials.length)
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="impact" className="bg-white py-24 md:py-40 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h6
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-semibold text-supa-text uppercase tracking-wider mb-4"
        >
          {t('impact.label')}
        </motion.h6>

        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: isMobile ? 0.45 : 0.7 }}
          className="text-2xl md:text-4xl lg:text-5xl font-medium text-supa-green max-w-4xl mb-16 md:mb-24"
        >
          {t('impact.title')}
        </motion.h3>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative bg-supa-lime rounded-3xl p-8 md:p-12 min-h-[360px] flex flex-col justify-between">
            <Quote className="w-10 h-10 text-supa-green/30 mb-6" />
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: isMobile ? 12 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isMobile ? -12 : -20 }}
                transition={{ duration: isMobile ? 0.25 : 0.4 }}
              >
                {testimonials[index] ? (
                  <>
                    <p className="text-lg md:text-2xl text-supa-green font-medium leading-relaxed mb-8">
                      {testimonials[index].quote}
                    </p>
                    <div>
                      <p className="font-semibold text-supa-green">{testimonials[index].author}</p>
                      <p className="text-supa-text">{testimonials[index].role}</p>
                    </div>
                  </>
                ) : (
                  <p className="text-lg text-supa-green/70">{t('impact.loading')}</p>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-4 mt-8">
              <button
                onClick={prev}
                disabled={testimonials.length === 0}
                className="group p-3 rounded-full border border-supa-green text-supa-green hover:bg-supa-green hover:text-supa-lime hover:scale-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label={t('impact.prevAria')}
              >
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <button
                onClick={next}
                disabled={testimonials.length === 0}
                className="group p-3 rounded-full border border-supa-green text-supa-green hover:bg-supa-green hover:text-supa-lime hover:scale-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label={t('impact.nextAria')}
              >
                <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </button>
              <div className="ml-auto flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      i === index ? 'bg-supa-green' : 'bg-supa-green/30'
                    }`}
                    aria-label={t('impact.goto', { index: i + 1 })}
                  />
                ))}
              </div>
            </div>
          </div>

          <div ref={clientsRef} className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {clients.map((client) => (
              <div
                key={client}
                className="client-card group flex items-center justify-center h-24 md:h-32 border border-supa-grey rounded-2xl text-supa-green font-semibold text-lg md:text-xl hover:border-supa-green hover:bg-supa-green hover:text-supa-lime hover:-translate-y-1 hover:shadow-lg transition-all duration-300 opacity-0"
              >
                <span className="group-hover:tracking-wide transition-all duration-300">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
