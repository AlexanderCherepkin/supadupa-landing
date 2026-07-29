import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Users,
  Target,
  Lightbulb,
  Sparkles,
  Quote,
  Calendar,
} from 'lucide-react'
import { useStaggerReveal } from '../hooks/useGSAP'
import { useTranslation } from '../i18n/useTranslation'
import { SEO } from '../components/SEO'
import { Image } from '../components/Image'
import { WorkshopBooking } from '../components/WorkshopBooking'
import { CalendlyButton } from '../components/CalendlyButton'

const outcomeIcons = [Target, Lightbulb, Users, Sparkles]

export function WorkshopPage() {
  const [t] = useTranslation()
  const outcomesRef = useRef<HTMLDivElement>(null)
  const agendaRef = useRef<HTMLDivElement>(null)
  const agenda = t('workshopPage.agenda') as { time: string; title: string; text: string }[]
  const outcomes = t('workshopPage.outcomes') as { title: string; text: string }[]
  const testimonials = t('workshopPage.testimonials') as { text: string; author: string; role: string }[]
  const forTeamsList = t('workshopPage.forTeamsList') as string[]
  useStaggerReveal(outcomesRef, '.outcome-card')
  useStaggerReveal(agendaRef, '.agenda-item')

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Brand Strategy Workshop"
        titleTemplate="Supa Dupa"
        description="A one-day brand strategy workshop for leadership teams ready to shape direction, align around a shared story, and turn ambition into movement. Book now."
        canonicalPath="/workshop"
        ogImage="/images/branding-docs.jpg"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: "Supa Dupa Brand Strategy Workshop",
          description:
            'A one-day brand strategy workshop for leadership teams ready to shape direction, align around a shared story, and turn ambition into movement.',
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          eventStatus: 'https://schema.org/EventScheduled',
          location: {
            '@type': 'Place',
            name: 'Spinnerij Oosterveld',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Rigtersbleek-Zandvoort 10',
              addressLocality: 'Enschede',
              postalCode: '7521 BE',
              addressCountry: 'NL',
            },
          },
          organizer: {
            '@type': 'Organization',
            name: 'Supa Dupa',
            url: '/',
          },
          offers: {
            '@type': 'Offer',
            url: '/?contact=1',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'EUR',
          },
        }}
      />
      {/* Hero */}
      <section className="relative bg-supa-green pt-32 pb-20 md:pt-48 md:pb-32 px-4 md:px-6 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/branding-docs.jpg"
            alt="Workshop materials"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            sizes="100vw"
            aspectRatio="16 / 9"
            objectFit="cover"
            className="w-full h-full opacity-20 scale-110"
            blurPlaceholder
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-supa-green/70 via-supa-green/90 to-supa-green" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-supa-lime/80 hover:text-white transition-colors mb-8"
            >
              <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
              {t('common.backToHome')}
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-supa-lime text-supa-green text-sm font-semibold mb-6"
              >
                <Sparkles className="w-4 h-4" />
                {t('common.discoverWorkshop')}
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-supa-lime mb-6"
              >
                {t('common.letsBuildGoodCompanies')}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg md:text-2xl text-supa-lime/80 max-w-2xl"
              >
                {t('workshopPage.heroText')}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="bg-white rounded-3xl p-6 md:p-8 text-supa-purple"
            >
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-supa-green" />
                <span className="font-semibold">{t('workshopPage.infoOneDay')}</span>
              </div>
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-5 h-5 text-supa-green" />
                <span className="font-semibold">{t('workshopPage.infoParticipants')}</span>
              </div>
              <a
                href="#workshop-booking"
                className="group w-full inline-flex items-center justify-center gap-2 bg-supa-green text-supa-lime rounded-pill px-6 py-4 font-semibold hover:bg-supa-lime hover:text-supa-green transition-all hover:scale-[1.01]"
              >
                <span className="relative overflow-hidden">
                  <span className="block group-hover:-translate-y-full transition-transform duration-300">{t('common.bookWorkshop')}</span>
                  <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">{t('common.bookWorkshop')}</span>
                </span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <WorkshopBooking />

      {/* Who it is for */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-supa-green mb-6">
              {t('workshopPage.forTeamsTitle')}
            </h2>
            <p className="text-lg md:text-xl text-supa-text leading-relaxed mb-6">
              {t('workshopPage.forTeamsText')}
            </p>
            <ul className="space-y-3">
              {forTeamsList.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-supa-text">
                  <CheckCircle2 className="w-5 h-5 text-supa-green mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto"
          >
            <Image
              src="/images/strategy-team.jpg"
              alt="Team in a strategy workshop"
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

      {/* Outcomes */}
      <section className="bg-supa-lime py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-supa-green mb-12 md:mb-16">
            {t('workshopPage.outcomesTitle')}
          </h2>
          <div ref={outcomesRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {outcomes.map((outcome, index) => {
              const Icon = outcomeIcons[index]!
              return (
                <div
                  key={outcome.title}
                  className="outcome-card bg-white rounded-2xl p-6 md:p-8 opacity-0 hover:-translate-y-1 transition-transform duration-300"
                >
                  <Icon className="w-8 h-8 text-supa-green mb-4" />
                  <h3 className="text-xl font-bold text-supa-green mb-2">{outcome.title}</h3>
                  <p className="text-supa-text">{outcome.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Agenda */}
      <section className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-supa-green mb-12 md:mb-16">
            {t('workshopPage.agendaTitle')}
          </h2>
          <div ref={agendaRef} className="space-y-4">
            {agenda.map((item) => (
              <div
                key={item.title}
                className="agenda-item group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 p-6 rounded-2xl border border-supa-grey hover:border-supa-green hover:bg-supa-lime/30 transition-all opacity-0"
              >
                <div className="flex items-center gap-3 text-supa-green font-bold md:w-24 shrink-0">
                  <Clock className="w-4 h-4" />
                  {item.time}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-supa-green mb-1">{item.title}</h3>
                  <p className="text-supa-text">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-supa-green py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-supa-lime mb-12 md:mb-16">
            {t('workshopPage.testimonialsTitle')}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-supa-lime rounded-3xl p-6 md:p-10 text-supa-green"
              >
                <Quote className="w-10 h-10 text-supa-green/30 mb-6" />
                <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-8">
                  {t.text}
                </blockquote>
                <div>
                  <p className="font-semibold">{t.author}</p>
                  <p className="text-supa-green/70">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-supa-green mb-6">
            {t('workshopPage.finalCTATitle')}
          </h2>
          <p className="text-lg md:text-xl text-supa-text mb-8">
            {t('workshopPage.finalCTAText')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#workshop-booking"
              className="group inline-flex items-center justify-center gap-3 bg-supa-green text-supa-lime rounded-pill px-8 py-4 font-semibold hover:bg-supa-lime hover:text-supa-green transition-all hover:scale-105"
            >
              <span className="relative overflow-hidden">
                <span className="block group-hover:-translate-y-full transition-transform duration-300">{t('common.requestWorkshop')}</span>
                <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">{t('common.requestWorkshop')}</span>
              </span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <CalendlyButton variant="secondary" />
          </div>
        </div>
      </section>
    </div>
  )
}
