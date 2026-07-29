import { useState, useRef, useSyncExternalStore } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useStaggerReveal } from '../hooks/useGSAP'
import { useTranslation } from '../i18n/useTranslation'
import { extractLangFromPath } from '../i18n/LanguageContext'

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

export function Transformation() {
  const [active, setActive] = useState(0)
  const cardsRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [t] = useTranslation()
  const { pathname } = useLocation()
  const pathLang = extractLangFromPath(pathname) || 'en'
  const langPrefix = pathLang === 'en' ? '' : '/nl'
  const services = t('transformation.services') as { title: string; text: string }[]
  const marqueeItems = t('transformation.marquee') as string[]
  const isMobile = useIsMobile()
  useStaggerReveal(cardsRef, '.service-card')

  return (
    <section
      ref={sectionRef}
      id="transformation"
      className="bg-white py-24 md:py-40 px-4 md:px-6"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: isMobile ? 0.45 : 0.7 }}
          className="text-2xl md:text-3xl lg:text-4xl font-medium text-supa-green max-w-4xl mb-6"
        >
          {t('transformation.intro')}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: isMobile ? 0.45 : 0.7, delay: 0.1 }}
          className="text-lg md:text-xl text-supa-text max-w-2xl mb-16 md:mb-24"
        >
          {t('transformation.lead')}
        </motion.p>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 mb-8">
          {services.map((service, index) => (
            <button
              key={service.title}
              onClick={() => setActive(index)}
              className={`service-card group text-left p-6 md:p-8 rounded-3xl border transition-all duration-300 opacity-0 hover:-translate-y-1 ${
                active === index
                  ? 'bg-supa-green text-white border-supa-green shadow-xl'
                  : 'bg-white text-supa-green border-supa-grey hover:border-supa-green hover:shadow-lg'
              }`}
            >
              <h5 className="text-lg md:text-xl font-semibold mb-4 flex items-center justify-between">
                {service.title}
                <span className={`w-2 h-2 rounded-full transition-all duration-300 ${active === index ? 'bg-supa-lime scale-125' : 'bg-supa-grey group-hover:bg-supa-lime'}`} />
              </h5>
              <AnimatePresence mode="wait">
                {active === index && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-base leading-relaxed"
                  >
                    {service.text}
                  </motion.p>
                )}
            </AnimatePresence>
            </button>
          ))}
        </div>

        <div className="mb-20 reveal">
          <Link
            to={`${langPrefix}/services`}
            className="group inline-flex items-center gap-2 text-supa-green font-semibold hover:text-supa-brown transition-colors"
          >
            {t('common.viewServices')}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="relative overflow-hidden py-6 border-y border-supa-grey">
          <div className="marquee-track animate-marquee-reverse will-change-transform">
            {[...Array(2)].map((_, set) => (
              <div key={set} className="flex items-center shrink-0">
                {marqueeItems.map((item, i) => (
                  <span
                    key={`${set}-${i}`}
                    className="text-supa-green text-2xl md:text-4xl font-semibold whitespace-nowrap mx-8 flex items-center gap-8"
                  >
                    {item}
                    <span className="w-2 h-2 rounded-full bg-supa-lime inline-block" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
