import { useRef, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay, EffectFade, A11y } from 'swiper/modules'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../hooks/useGSAP'
import { useTranslation } from '../i18n/useTranslation'
import { Image } from './Image'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  { name: 'Marcellinus', slug: 'de-marcellinus', image: '/images/marcellinus.jpg' },
  { name: 'NieuweWeme', slug: 'nieuweweme', image: '/images/nieuweweme.jpg' },
  { name: 'Haafkes', slug: 'haafkes', image: '/images/haafkes.jpg' },
  { name: 'Hartman', slug: 'hartman', image: '/images/hartman.jpg' },
  { name: 'de Vakmakers', slug: 'de-vakmakers', image: '/images/vakmakers.jpg' },
]

export function WorkSlider() {
  const [t] = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { scale: 0.95, borderRadius: '2rem' },
        {
          scale: 1,
          borderRadius: '0rem',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 20%',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="ambition"
      className="relative h-[80vh] md:h-screen bg-supa-green overflow-hidden"
    >
      <Swiper
        modules={[Pagination, Autoplay, EffectFade, A11y]}
        effect="fade"
        speed={800}
        autoplay={{ delay: 7000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        a11y={{
          prevSlideMessage: t('workSlider.a11y.prev'),
          nextSlideMessage: t('workSlider.a11y.next'),
          firstSlideMessage: t('workSlider.a11y.first'),
          lastSlideMessage: t('workSlider.a11y.last'),
          paginationBulletMessage: t('workSlider.a11y.goTo', { index: '{{index}}' }),
        }}
        className="h-full w-full"
      >
        {projects.map((project) => (
          <SwiperSlide key={project.slug} className="relative h-full w-full group">
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src={project.image}
                alt={project.name}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 768px) 100vw, 80vw"
                objectFit="cover"
                className="w-full h-full scale-100 group-hover:scale-110 transition-transform duration-1000 ease-out"
                blurPlaceholder={false}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 flex items-end justify-between">
              <a
                href={`/cases/${project.slug}`}
                className="group inline-flex items-center gap-3 bg-supa-lime text-supa-green rounded-pill px-5 py-3 md:px-6 md:py-4 font-semibold hover:bg-white hover:scale-105 transition-all z-10"
              >
                <span className="relative overflow-hidden">
                  <span className="block group-hover:-translate-y-full transition-transform duration-300">{t('workSlider.discover', { name: project.name })}</span>
                  <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">{t('workSlider.discover', { name: project.name })}</span>
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
