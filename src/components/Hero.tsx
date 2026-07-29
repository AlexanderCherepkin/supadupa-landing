import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { useHeroParallax } from '../hooks/useGSAP'
import { useTranslation } from '../i18n/useTranslation'
import { useIsMobile } from '../hooks/useIsMobile'
import { Image } from './Image'

export function Hero() {
  const bgRef = useRef<HTMLImageElement>(null)
  const [t] = useTranslation()
  const isMobile = useIsMobile()
  useHeroParallax(bgRef as React.RefObject<HTMLElement | null>, isMobile)

  return (
    <section
      id="work"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-supa-green"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <span ref={bgRef} className="absolute inset-0">
          <Image
            src="/images/brainstorming.jpg"
            alt={t('hero.alt')}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            sizes="100vw"
            aspectRatio="16 / 9"
            objectFit="cover"
            className={`w-full h-full opacity-30 ${isMobile ? 'scale-100' : 'scale-110 will-change-transform'}`}
            blurPlaceholder={!isMobile}
          />
        </span>
      </div>

      {/* Animated mesh overlay - reduced on mobile */}
      <div className="absolute inset-0 overflow-hidden">
        {!isMobile && (
          <>
            <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(211,247,115,0.25),transparent_60%)] animate-pulse" />
            <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-[radial-gradient(circle_at_70%_70%,rgba(211,247,115,0.15),transparent_60%)] animate-pulse" style={{ animationDelay: '1s' }} />
          </>
        )}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full border border-supa-lime/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full border border-supa-lime/10" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-supa-green/50 via-supa-green/70 to-supa-green/90" />

      <div
        className="relative z-10 text-center px-4 max-w-6xl mx-auto hero-content"
        style={{ perspective: '1000px' }}
      >
        <h5 className="hero-fade-up text-supa-lime text-sm md:text-base font-medium mb-4">
          {t('hero.welcome')}
        </h5>

        <h1 className="hero-fade-up-lg text-supa-lime text-[18svw] md:text-[19svw] font-extrabold leading-none tracking-[-0.5rem] mb-6">
          Supa Dupa
        </h1>

        <h6 className="hero-fade-up text-supa-lime text-sm md:text-base font-medium mb-3">
          {t('hero.weAre')}
        </h6>

        <p className="hero-fade-up text-supa-lime text-base md:text-lg max-w-xl mx-auto mb-10">
          {t('hero.subtitle')}
        </p>

        <a
          href="#ambition"
          className="hero-fade-up group inline-flex items-center gap-2 bg-supa-lime text-supa-green rounded-pill px-6 py-4 font-semibold hover:bg-white hover:scale-105 transition-all"
        >
          <span className="relative overflow-hidden">
            <span className="block group-hover:-translate-y-full transition-transform duration-300">{t('hero.cta')}</span>
            <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">{t('hero.cta')}</span>
          </span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-supa-lime/70 text-xs">
        {t('hero.scroll')}
      </div>
    </section>
  )
}
