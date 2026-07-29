import { useRef, useSyncExternalStore } from 'react'
import { useScrollReveal, useStaggerReveal } from '../hooks/useGSAP'
import { useTranslation } from '../i18n/useTranslation'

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

export function AmbitionMarquee() {
  const sectionRef = useScrollReveal('ambition')
  const wordsRef = useRef<HTMLDivElement>(null)
  const [t] = useTranslation()
  const words = t('ambition.words') as string[]
  const isMobile = useIsMobile()
  useStaggerReveal(wordsRef, '.ambition-word')

  return (
    <section
      ref={sectionRef}
      id="ambition-scroll"
      className="bg-white py-20 md:py-32 overflow-hidden"
    >
      <div className="px-4 md:px-6 max-w-7xl mx-auto mb-10">
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-medium text-supa-green leading-tight">
          {words.map((word, i) => (
            <span key={i} className={`ambition-word inline-block mr-3 ${isMobile ? '' : 'opacity-0'}`}>
              {word}
            </span>
          ))}
        </h2>
      </div>

      <div className="relative w-full overflow-hidden py-8 bg-supa-lime">
        <div className="marquee-track animate-marquee will-change-transform">
          {[...Array(2)].map((_, set) => (
            <div key={set} className="flex items-center shrink-0">
              {words.map((word, i) => (
                <span
                  key={`${set}-${i}`}
                  className="text-supa-green text-marquee-mobile md:text-marquee font-bold whitespace-nowrap mx-6"
                >
                  {word}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
