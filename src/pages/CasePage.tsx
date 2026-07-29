import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Quote, Download } from 'lucide-react'
import { cases } from '../data/cases'
import { useStaggerReveal } from '../hooks/useGSAP'
import { useRef } from 'react'
import { useTranslation } from '../i18n/useTranslation'
import { SEO } from '../components/SEO'
import { Image } from '../components/Image'
import { ParallaxImage } from '../components/ParallaxImage'
import { CaseMetrics } from '../components/CaseMetrics'
import { CaseBeforeAfter } from '../components/CaseBeforeAfter'

export function CasePage() {
  const [t] = useTranslation()
  const { slug } = useParams<{ slug: string }>()
  const item = cases.find((c) => c.slug === slug)
  const galleryRef = useRef<HTMLDivElement>(null)
  const relatedRef = useRef<HTMLDivElement>(null)
  useStaggerReveal(galleryRef, '.gallery-item')
  useStaggerReveal(relatedRef, '.related-card')

  if (!item) {
    return <Navigate to="/work" replace />
  }

  const relatedCases = item.related
    .map((relatedSlug) => cases.find((c) => c.slug === relatedSlug))
    .filter(Boolean)

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Work',
        item: `/work`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: item.name,
        item: `/cases/${item.slug}`,
      },
    ],
  }

  const articleLd = item
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: `${item.name} — ${item.excerpt}`,
        description: item.challenge,
        image: `${item.image}`,
        datePublished: `${item.year}-01-01`,
        dateModified: `${item.year}-06-01`,
        author: {
          '@type': 'Organization',
          name: 'Supa Dupa',
          url: `/`,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Supa Dupa',
          url: `/`,
          logo: {
            '@type': 'ImageObject',
            url: `/favicon.svg`,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `/cases/${item.slug}`,
        },
      }
    : undefined

  const jsonLd = articleLd ? [breadcrumbLd, articleLd] : [breadcrumbLd]

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={item ? item.name : 'Case'}
        titleTemplate="Supa Dupa"
        description={item ? item.excerpt : 'Explore our work.'}
        canonicalPath={item ? `/cases/${item.slug}` : '/work'}
        ogImage={item ? item.image : '/images/brainstorming.jpg'}
        ogType="article"
        jsonLd={jsonLd}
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
              to="/work"
              className="group inline-flex items-center gap-2 text-supa-lime/80 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              {t('common.backToWork')}
            </Link>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6"
          >
            {item.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-2xl text-supa-lime/80 max-w-3xl"
          >
            {item.excerpt}
          </motion.p>

          {item.pdfUrl && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8"
            >
              <a
                href={item.pdfUrl}
                download
                className="group inline-flex items-center gap-3 bg-supa-lime text-supa-green rounded-pill px-6 py-3 font-semibold hover:bg-white transition-colors"
              >
                <Download className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {t('casePage.downloadPDF')}
              </a>
            </motion.div>
          )}
        </div>
      </section>

      {/* Hero image */}
      <section className="px-4 md:px-6 -mt-8 md:-mt-12">
        <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden">
          <ParallaxImage
            src={item.image}
            alt={item.name}
            className="w-full"
            aspectRatio="21 / 9"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1200px"
            speed={0.06}
            priority
          />
        </div>
      </section>

      {/* Meta */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 md:gap-12">
          <div>
            <p className="text-xs uppercase tracking-wider text-supa-text mb-2">{t('common.client')}</p>
            <p className="text-xl font-semibold text-supa-green">{item.client}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-supa-text mb-2">{t('common.year')}</p>
            <p className="text-xl font-semibold text-supa-green">{item.year}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-supa-text mb-2">{t('common.whatWeDid')}</p>
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-pill bg-supa-lime text-supa-green text-sm font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="pb-16 md:pb-24 px-4 md:px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-supa-green mb-4">{t('casePage.challenge')}</h2>
            <p className="text-lg text-supa-text leading-relaxed">{item.challenge}</p>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-supa-green mb-4">{t('casePage.result')}</h2>
            <p className="text-lg text-supa-text leading-relaxed">{item.result}</p>
          </div>
        </div>
      </section>

      {/* Metrics */}
      {item.metrics && item.metrics.length > 0 && (
        <section className="pb-16 md:pb-24 px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold text-supa-green mb-10">
              {t('casePage.metrics')}
            </h2>
            <CaseMetrics metrics={item.metrics} />
          </div>
        </section>
      )}

      {/* Approach */}
      <section className="bg-supa-lime py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold text-supa-green mb-10">{t('casePage.approach')}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {item.approach.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 md:p-8"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-supa-green text-supa-lime text-sm font-bold mb-4">
                  {index + 1}
                </span>
                <p className="text-lg text-supa-green font-medium">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      {item.quote && (
        <section className="py-16 md:py-24 px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-supa-green rounded-3xl p-8 md:p-12 text-supa-lime"
            >
              <Quote className="w-12 h-12 text-supa-lime/30 mb-6" />
              <blockquote className="text-2xl md:text-4xl font-medium leading-tight mb-8">
                {item.quote.text}
              </blockquote>
              <div>
                <p className="font-semibold">{item.quote.author}</p>
                <p className="text-supa-lime/70">{item.quote.role}</p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Before / After */}
      {item.beforeAfter && item.beforeAfter.length > 0 && (
        <section className="pb-16 md:pb-24 px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold text-supa-green mb-10">
              {t('casePage.beforeAfter')}
            </h2>
            <CaseBeforeAfter items={item.beforeAfter} />
          </div>
        </section>
      )}

      {/* Gallery */}
      <section className="pb-16 md:pb-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold text-supa-green mb-10">{t('casePage.impressions')}</h2>
          <div ref={galleryRef} className="grid md:grid-cols-3 gap-4 md:gap-6">
            {item.gallery.map((src, index) => (
              <div
                key={index}
                className="gallery-item rounded-2xl overflow-hidden aspect-[4/3] opacity-0"
              >
                <Image
                  src={src}
                  alt={`${item.name} project impression ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 768px) 33vw, 100vw"
                  objectFit="cover"
                  aspectRatio="4 / 3"
                  className="w-full h-full hover:scale-105 transition-transform duration-700"
                  blurPlaceholder
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related cases */}
      {relatedCases.length > 0 && (
        <section className="bg-white py-16 md:py-24 px-4 md:px-6 border-t border-supa-grey">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-bold text-supa-green mb-10">{t('casePage.moreCases')}</h2>
            <div ref={relatedRef} className="grid md:grid-cols-2 gap-6">
              {relatedCases.map((related) =>
                related ? (
                  <Link
                    key={related.slug}
                    to={`/cases/${related.slug}`}
                    className="related-card group relative block rounded-3xl overflow-hidden bg-supa-green text-white opacity-0"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <Image
                        src={related.image}
                        alt={related.name}
                        loading="lazy"
                        decoding="async"
                        sizes="(min-width: 768px) 50vw, 100vw"
                        objectFit="cover"
                        aspectRatio="16 / 10"
                        className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                        blurPlaceholder
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-supa-green via-supa-green/40 to-transparent" />
                    <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                      <span className="inline-block px-3 py-1 rounded-pill bg-supa-lime text-supa-green text-xs font-semibold uppercase tracking-wider mb-3 w-fit">
                        {related.category}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold mb-1">{related.name}</h3>
                      <p className="text-white/80 text-sm md:text-base max-w-md">{related.excerpt}</p>
                    </div>
                    <div className="absolute top-6 right-6 md:top-8 md:right-8 w-10 h-10 rounded-full bg-supa-lime text-supa-green flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </Link>
                ) : null
              )}
            </div>          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-supa-lime py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-supa-green mb-6">
            {t('workPage.ctaTitle')}
          </h2>
          <p className="text-lg md:text-xl text-supa-green/80 mb-8">
            {t('workPage.ctaText')}
          </p>
          <Link
            to="/"
            className="group inline-flex items-center gap-3 bg-supa-green text-supa-lime rounded-pill px-8 py-4 font-semibold hover:bg-white hover:text-supa-green transition-all hover:scale-105"
          >
            <span className="relative overflow-hidden">
              <span className="block group-hover:-translate-y-full transition-transform duration-300">{t('common.startProject')}</span>
              <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">{t('common.startProject')}</span>
            </span>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  )
}
