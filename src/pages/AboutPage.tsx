import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowRight, ExternalLink } from 'lucide-react'
import { team, milestones, values } from '../data/team'
import { useStaggerReveal, useScrollReveal } from '../hooks/useGSAP'
import { useTranslation } from '../i18n/useTranslation'
import { SEO } from '../components/SEO'
import { Image } from '../components/Image'

export function AboutPage() {
  const [t] = useTranslation()
  const teamRef = useRef<HTMLDivElement>(null)
  const valuesRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const scrollRef = useScrollReveal('.about-root')

  useStaggerReveal(teamRef, '.team-card')
  useStaggerReveal(valuesRef, '.value-card')
  useStaggerReveal(timelineRef, '.timeline-item')

  return (
    <div className="about-root min-h-screen bg-white" ref={scrollRef as React.RefObject<HTMLDivElement>}>
      <SEO
        title="About"
        titleTemplate="Supa Dupa"
        description="Supa Dupa is a brand transformation studio. We help organisations find direction, build identity and create momentum — so they can grow with purpose."
        canonicalPath="/about"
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
            {t('aboutPage.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-2xl text-supa-lime/80 max-w-4xl"
          >
            {t('aboutPage.heroText')}
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="reveal">
            <h2 className="text-3xl md:text-5xl font-semibold text-supa-green mb-6">
              {t('aboutPage.storyTitle')}
            </h2>
            <div className="space-y-5 text-lg text-supa-text">
              {(t('aboutPage.storyParagraphs') as string[]).map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden aspect-[4/3]"
          >
            <Image
              src="/images/brainstorming.jpg"
              alt="Supa Dupa team in a strategy workshop"
              loading="lazy"
              decoding="async"
              sizes="(min-width: 1024px) 50vw, 100vw"
              objectFit="cover"
              aspectRatio="4 / 3"
              className="w-full h-full"
              blurPlaceholder
            />
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-supa-lime py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16 reveal">
            <h2 className="text-3xl md:text-5xl font-semibold text-supa-green mb-4">{t('aboutPage.valuesTitle')}</h2>
            <p className="text-lg md:text-xl text-supa-green/80 max-w-3xl">
              {t('aboutPage.valuesText')}
            </p>
          </div>

          <div ref={valuesRef} className="grid md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="value-card group bg-white rounded-3xl p-8 md:p-10 opacity-0 hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              >
                <span className="text-supa-green/40 text-5xl md:text-6xl font-bold leading-none mb-6 block">
                  0{index + 1}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold text-supa-green mb-3">{value.title}</h3>
                <p className="text-supa-text text-base md:text-lg">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16 reveal">
            <h2 className="text-3xl md:text-5xl font-semibold text-supa-green mb-4">{t('aboutPage.teamTitle')}</h2>
            <p className="text-lg md:text-xl text-supa-text max-w-3xl">
              {t('aboutPage.teamText')}
            </p>
          </div>

          <div ref={teamRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.id}
                className="team-card group relative rounded-3xl overflow-hidden bg-supa-green text-white opacity-0"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    objectFit="cover"
                    aspectRatio="3 / 4"
                    className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                    blurPlaceholder
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-supa-green via-supa-green/40 to-transparent" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="text-xl md:text-2xl font-bold mb-1">{member.name}</h3>
                  <p className="text-supa-lime text-sm font-semibold uppercase tracking-wider mb-3">{member.role}</p>
                  <p className="text-white/80 text-sm mb-4">{member.bio}</p>
                  {member.linkedIn && (
                    <a
                      href={member.linkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-white/80 hover:text-supa-lime transition-colors text-sm font-semibold"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {t('aboutPage.connect')}
                    </a>
                  )}
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-supa-lime text-supa-green flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-supa-green text-supa-lime py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16 reveal">
            <h2 className="text-3xl md:text-5xl font-semibold mb-4">{t('aboutPage.timelineTitle')}</h2>
            <p className="text-lg md:text-xl text-supa-lime/80 max-w-3xl">
              {t('aboutPage.timelineText')}
            </p>
          </div>

          <div ref={timelineRef} className="relative border-l border-supa-lime/30 ml-3 md:ml-6 space-y-12 md:space-y-16">
            {milestones.map((milestone) => (
              <div
                key={milestone.year}
                className="timeline-item relative pl-8 md:pl-12 opacity-0"
              >
                <span className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-supa-lime border-4 border-supa-green" />
                <span className="inline-block px-4 py-1 rounded-pill bg-supa-lime text-supa-green text-sm font-bold mb-3">
                  {milestone.year}
                </span>
                <h3 className="text-xl md:text-3xl font-semibold mb-2">{milestone.title}</h3>
                <p className="text-supa-lime/80 text-base md:text-lg max-w-3xl">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-32 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center reveal">
          <h2 className="text-3xl md:text-5xl font-semibold text-supa-green mb-6">
            {t('aboutPage.ctaTitle')}
          </h2>
          <p className="text-lg md:text-xl text-supa-text max-w-2xl mx-auto mb-10">
            {t('aboutPage.ctaText')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/?contact=1"
              className="group inline-flex items-center gap-3 bg-supa-green text-supa-lime rounded-pill px-8 py-4 font-semibold hover:bg-supa-lime hover:text-supa-green transition-all hover:scale-105"
            >
              <span className="relative overflow-hidden">
                <span className="block group-hover:-translate-y-full transition-transform duration-300">{t('common.startConversation')}</span>
                <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">{t('common.startConversation')}</span>
              </span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 text-supa-green font-semibold hover:text-supa-brown transition-colors"
            >
              {t('common.seeOurWork')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/careers"
              className="group inline-flex items-center gap-2 text-supa-green font-semibold hover:text-supa-brown transition-colors"
            >
              {t('common.applyNow')}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
