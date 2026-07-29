import { useRef, useSyncExternalStore } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStaggerReveal } from '../hooks/useGSAP'
import { useTranslation } from '../i18n/useTranslation'
import { Image } from './Image'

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

export function Updates() {
  const cardsRef = useRef<HTMLDivElement>(null)
  const [t] = useTranslation()
  const isMobile = useIsMobile()
  useStaggerReveal(cardsRef, '.update-card')

  return (
    <section id="updates" className="bg-supa-lime py-24 md:py-40 px-4 md:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: isMobile ? 0.45 : 0.7 }}
          className="text-3xl md:text-5xl lg:text-6xl font-semibold text-supa-green mb-6"
        >
          {t('updates.title')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: isMobile ? 0.45 : 0.7, delay: 0.1 }}
          className="text-lg md:text-xl text-supa-green/80 max-w-3xl mb-16 md:mb-24"
        >
          {t('updates.description')}
        </motion.p>

        <div ref={cardsRef} className="grid md:grid-cols-2 gap-6">
          <Link
            to="/workshop"
            className="update-card group relative bg-supa-green text-white rounded-3xl p-8 md:p-12 min-h-[420px] flex flex-col justify-between hover:shadow-2xl transition-all duration-500 overflow-hidden opacity-0 hover:-translate-y-1"
          >
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src="/images/branding-docs.jpg"
                alt="Brand strategy workshop"
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 50vw, 100vw"
                objectFit="cover"
                className="w-full h-full opacity-20 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"
                blurPlaceholder={false}
              />
            </div>
            <div className="relative z-10 flex items-center gap-2 text-supa-lime text-sm font-semibold">
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              {t('updates.card1.label')}
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl md:text-4xl font-semibold mb-4">{t('updates.card1.heading')}</h3>
              <div className="inline-flex items-center gap-2 bg-supa-lime text-supa-green rounded-pill px-5 py-3 font-semibold group-hover:bg-white transition-colors">
                <span className="relative overflow-hidden">
                  <span className="block group-hover:-translate-y-full transition-transform duration-300">{t('updates.card1.cta')}</span>
                  <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">{t('updates.card1.cta')}</span>
                </span>
                <span className="text-sm">{t('updates.card1.hint')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>

          <Link
            to="/?contact=1"
            className="update-card group relative bg-white text-supa-green rounded-3xl p-8 md:p-12 min-h-[420px] flex flex-col justify-between hover:shadow-xl transition-all duration-500 overflow-hidden opacity-0 hover:-translate-y-1"
          >
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src="/images/design-team.jpg"
                alt="Creative team collaboration"
                loading="lazy"
                decoding="async"
                sizes="(min-width: 768px) 50vw, 100vw"
                objectFit="cover"
                className="w-full h-full opacity-10 group-hover:opacity-20 group-hover:scale-105 transition-all duration-700"
                blurPlaceholder={false}
              />
            </div>
            <div className="relative z-10 flex items-center gap-2 text-supa-green text-sm font-semibold">
              <Zap className="w-4 h-4 group-hover:rotate-12 transition-transform" />
              {t('updates.card2.label')}
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl md:text-4xl font-semibold mb-4">{t('updates.card2.heading')}</h3>
              <div className="inline-flex items-center gap-2 bg-supa-lime text-supa-green rounded-pill px-5 py-3 font-semibold group-hover:bg-supa-green group-hover:text-supa-lime transition-colors"
              >
                <span className="relative overflow-hidden">
                  <span className="block group-hover:-translate-y-full transition-transform duration-300">{t('updates.card2.cta')}</span>
                  <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">{t('updates.card2.cta')}</span>
                </span>
                <span className="text-sm">{t('updates.card2.hint')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-20 md:mt-32 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8"
          >
            <span className="text-xl md:text-3xl font-medium text-supa-green">{t('updates.bottom.before')}</span>
            <ArrowRight className="w-8 h-8 text-supa-green hidden md:block group-hover:translate-x-1 transition-transform" />
            <span className="text-3xl md:text-5xl font-bold text-supa-green">{t('updates.bottom.after')}</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
