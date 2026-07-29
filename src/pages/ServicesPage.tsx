import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Clock, Users } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'
import { SEO } from '../components/SEO'
import { Image } from '../components/Image'
import { CalendlyButton } from '../components/CalendlyButton'
import { extractLangFromPath } from '../i18n/LanguageContext'
import { useLocation } from 'react-router-dom'

const SERVICE_IMAGES = [
  '/images/strategy-team.jpg',
  '/images/brainstorming.jpg',
  '/images/design-team.jpg',
  '/images/branding-docs.jpg',
]

export function ServicesPage() {
  const [t] = useTranslation()
  const { pathname } = useLocation()
  const pathLang = extractLangFromPath(pathname) || 'en'
  const langPrefix = pathLang === 'en' ? '' : '/nl'

  const services = t('servicesPage.services') as {
    title: string
    summary: string
    text: string
    deliverables: string[]
    format: string
    audience: string
    outcome?: string
  }[]

  const process = t('servicesPage.process') as { title: string; text: string }[]

  return (
    <div className="services-root min-h-screen bg-white">
      <SEO
        title="Services"
        titleTemplate="Supa Dupa"
        description="Supa Dupa helps leadership teams with strategy development, transition management, design that moves and brand strategy workshops."
        canonicalPath="/services"
        ogImage="/images/strategy-team.jpg"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Supa Dupa',
          url: '/',
          logo: '/favicon.svg',
          sameAs: [
            'https://www.linkedin.com/company/supadupanl/',
            'https://www.instagram.com/supadupanl/',
          ],
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+31-53-234-0188',
            contactType: 'sales',
            availableLanguage: ['English', 'Dutch'],
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Rigtersbleek-Zandvoort 10',
            addressLocality: 'Enschede',
            postalCode: '7521 BE',
            addressCountry: 'NL',
          },
        }}
      />

      {/* Hero */}
      <section className="bg-supa-green text-supa-lime pt-32 pb-16 md:pt-48 md:pb-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6"
          >
            {t('servicesPage.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-2xl text-supa-lime/80 max-w-4xl"
          >
            {t('servicesPage.heroText')}
          </motion.p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-5xl font-semibold text-supa-green mb-6">
              {t('servicesPage.intro')}
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-lg md:text-xl text-supa-text">
              {t('servicesPage.lead')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services detail */}
      <section className="bg-supa-lime py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto space-y-20 md:space-y-32">
          {services.map((service, index) => {
            const isReversed = index % 2 === 1
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  isReversed ? 'lg:direction-rtl' : ''
                }`}
              >
                <div className={`${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="rounded-3xl overflow-hidden aspect-[4/3]">
                    <Image
                      src={SERVICE_IMAGES[index] || '/images/brainstorming.jpg'}
                      alt={service.title}
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      objectFit="cover"
                      aspectRatio="4 / 3"
                      className="w-full h-full"
                      blurPlaceholder
                    />
                  </div>
                </div>
                <div className={`${isReversed ? 'lg:order-1' : ''}`}>
                  <span className="inline-block px-3 py-1 rounded-pill bg-supa-green text-supa-lime text-xs font-bold uppercase tracking-wider mb-4">
                    {service.format}
                  </span>
                  <h3 className="text-2xl md:text-4xl font-semibold text-supa-green mb-3">
                    {service.title}
                  </h3>
                  <p className="text-lg md:text-xl text-supa-green/80 font-medium mb-6">
                    {service.summary}
                  </p>
                  <p className="text-base md:text-lg text-supa-text mb-8">
                    {service.text}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-supa-text"
                      >
                        <Check className="w-5 h-5 text-supa-green shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {service.outcome && (
                    <p className="text-base md:text-lg text-supa-green font-medium mb-6">
                      {service.outcome}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-supa-green/70">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {service.format}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      {service.audience}
                    </span>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-semibold text-supa-green mb-4">
              {t('servicesPage.processTitle')}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-supa-lime rounded-3xl p-8 md:p-10"
              >
                <span className="text-supa-green/40 text-5xl md:text-6xl font-bold leading-none mb-6 block">
                  0{index + 1}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-supa-green mb-3">
                  {step.title}
                </h3>
                <p className="text-supa-text text-base md:text-lg">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-supa-green text-supa-lime py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-semibold mb-6">
            {t('servicesPage.ctaTitle')}
          </h2>
          <p className="text-lg md:text-xl text-supa-lime/80 mb-10">
            {t('servicesPage.ctaText')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={`${langPrefix}/?contact=1`}
              className="group inline-flex items-center justify-center gap-3 bg-supa-lime text-supa-green rounded-pill px-8 py-4 font-semibold hover:bg-white hover:text-supa-green transition-all hover:scale-105"
            >
              <span className="relative overflow-hidden">
                <span className="block group-hover:-translate-y-full transition-transform duration-300">
                  {t('servicesPage.ctaPrimary')}
                </span>
                <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">
                  {t('servicesPage.ctaPrimary')}
                </span>
              </span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <CalendlyButton variant="secondary" />
          </div>
        </div>
      </section>
    </div>
  )
}
