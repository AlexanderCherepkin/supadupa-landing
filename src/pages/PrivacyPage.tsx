import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Shield, Mail, Cookie, ExternalLink } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'
import { SEO } from '../components/SEO'

export function PrivacyPage() {
  const [t] = useTranslation()
  const sections = t('privacyPage.sections') as Array<{
    title: string
    paragraphs: string[]
    icon?: 'cookie'
    bullets?: string[]
    domain?: string
    email?: string
  }>

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Privacy Statement"
        titleTemplate="Supa Dupa"
        description="We care about your privacy. This page explains what data we collect, how we use it, and how we keep it safe."
        canonicalPath="/privacy"
        noindex
      />
      {/* Header */}
      <section className="bg-supa-green text-supa-lime pt-32 pb-16 md:pt-48 md:pb-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-supa-lime/80 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              {t('common.backToHome')}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-start gap-4"
          >
            <div className="hidden sm:flex items-center justify-center w-14 h-14 rounded-2xl bg-supa-lime text-supa-green shrink-0">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6">
                {t('privacyPage.title')}
              </h1>
              <p className="text-lg md:text-2xl text-supa-lime/80 max-w-3xl">
                {t('privacyPage.intro')}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none text-supa-text">
            <p className="text-supa-green font-semibold text-sm uppercase tracking-wider mb-2">{t('privacyPage.effectiveLabel')}</p>
            <p className="text-supa-text mb-10">{t('privacyPage.lastUpdated')}</p>

            <div className="space-y-12">
              {sections.map((section, index) => (
                <article key={section.title}>
                  <h2 className="text-2xl md:text-3xl font-semibold text-supa-green mb-4 flex items-center gap-3">
                    {section.icon === 'cookie' ? (
                      <Cookie className="w-7 h-7 text-supa-green" />
                    ) : (
                      <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-supa-lime text-supa-green text-lg font-bold">
                        {index + 1}
                      </span>
                    )}
                    {section.title}
                  </h2>

                  {section.bullets && (
                    <ul className="list-disc pl-6 space-y-2 mb-4">
                      {section.bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {section.paragraphs.map((paragraph, i) => {
                    const isLast = i === section.paragraphs.length - 1
                    return (
                      <p key={i}>
                        {paragraph}
                        {isLast && section.domain && (
                          <>
                            <a
                              href={section.domain}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-supa-green hover:text-supa-brown transition-colors font-medium"
                            >
                              {section.domain.replace(/^https?:\/\//, '')}
                              <ExternalLink className="w-4 h-4" />
                            </a>
                            . {t('privacyPage.domainNote')}
                          </>
                        )}
                        {isLast && section.email && (
                          <>
                            <a
                              href={`mailto:${section.email}`}
                              className="inline-flex items-center gap-1 text-supa-green hover:text-supa-brown transition-colors font-medium"
                            >
                              <Mail className="w-4 h-4" />
                              {section.email}
                            </a>
                            .
                          </>
                        )}
                      </p>
                    )
                  })}
                </article>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-10 border-t border-supa-grey">
            <p className="text-supa-text">
              {t('privacyPage.closing')}
              <Link to="/?contact=1" className="text-supa-green hover:text-supa-brown transition-colors font-medium">
                {t('privacyPage.getInTouch')}
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
