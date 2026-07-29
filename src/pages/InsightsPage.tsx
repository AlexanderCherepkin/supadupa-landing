import { useState, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { insights } from '../data/insights'
import { useTranslation } from '../i18n/useTranslation'
import { SEO } from '../components/SEO'
import { Image } from '../components/Image'
import { extractLangFromPath } from '../i18n/LanguageContext'

const CATEGORIES = ['all', 'strategy', 'transition', 'design', 'purpose', 'cases'] as const

function estimateReadTime(content: any[]) {
  const words = content.reduce((acc, block) => {
    if (block.type === 'paragraph' || block.type === 'heading') {
      return acc + block.text.split(/\s+/).length
    }
    if (block.type === 'list') {
      return acc + block.items.join(' ').split(/\s+/).length
    }
    if (block.type === 'quote') {
      return acc + block.text.split(/\s+/).length
    }
    return acc
  }, 0)
  return Math.max(1, Math.round(words / 200))
}

export function InsightsPage() {
  const [t, lang] = useTranslation()
  const { pathname } = useLocation()
  const pathLang = extractLangFromPath(pathname) || 'en'
  const langPrefix = pathLang === 'en' ? '' : '/nl'
  const [activeCategory, setActiveCategory] = useState('all')

  const published = useMemo(() => insights.filter((p) => p.published), [])
  const filtered = useMemo(
    () =>
      activeCategory === 'all'
        ? published
        : published.filter((p) => p.category === activeCategory),
    [activeCategory, published]
  )

  return (
    <div className="insights-root min-h-screen bg-white">
      <SEO
        title="Insights"
        titleTemplate="Supa Dupa"
        description="Thoughts on purpose-driven brands, transition management and design that moves people."
        canonicalPath="/insights"
        ogImage="/images/strategy-team.jpg"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Supa Dupa Insights',
          url: '/insights',
          description:
            'Thoughts on purpose-driven brands, transition management and design that moves people.',
        }}
      />

      <section className="bg-supa-green text-supa-lime pt-32 pb-16 md:pt-48 md:pb-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6"
          >
            {t('insightsPage.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-2xl text-supa-lime/80 max-w-4xl"
          >
            {t('insightsPage.heroText')}
          </motion.p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16 reveal">
            <p className="text-lg md:text-xl text-supa-text max-w-3xl">
              {t('insightsPage.intro')}
            </p>
          </div>

          <div className="mb-10 reveal">
            <p className="text-sm font-semibold text-supa-green uppercase tracking-wider mb-3">
              {t('insightsPage.filterLabel')}
            </p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const label = t(`insightsPage.categories.${category}`)
                return (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-pill text-sm font-semibold border transition-all ${
                      activeCategory === category
                        ? 'bg-supa-green text-supa-lime border-supa-green'
                        : 'bg-white text-supa-green border-supa-grey hover:border-supa-green'
                    }`}
                    aria-pressed={activeCategory === category}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 reveal">
              <h3 className="text-2xl font-semibold text-supa-green mb-3">
                {t('insightsPage.emptyTitle')}
              </h3>
              <p className="text-supa-text">{t('insightsPage.emptyText')}</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post, index) => {
                const readTime = estimateReadTime(post.content[lang])
                return (
                  <motion.article
                    key={post.slug}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group bg-supa-lime rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                  >
                    <Link to={`${langPrefix}/insights/${post.slug}`} className="block">
                      <div className="aspect-[16/10] overflow-hidden">
                        <Image
                          src={post.image}
                          alt={post.title[lang]}
                          loading="lazy"
                          decoding="async"
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          objectFit="cover"
                          aspectRatio="16 / 10"
                          className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                          blurPlaceholder
                        />
                      </div>
                      <div className="p-6 md:p-8">
                        <div className="flex items-center gap-3 text-xs font-semibold text-supa-green/70 uppercase tracking-wider mb-3">
                          <span>{t(`insightsPage.categories.${post.category}`)}</span>
                          <span aria-hidden="true">•</span>
                          <span>{readTime} {t('insightsPage.article.readTime')}</span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-semibold text-supa-green mb-3 group-hover:text-supa-brown transition-colors">
                          {post.title[lang]}
                        </h3>
                        <p className="text-supa-text text-base mb-6 line-clamp-3">
                          {post.excerpt[lang]}
                        </p>
                        <span className="inline-flex items-center gap-2 text-supa-green font-semibold text-sm">
                          {t('common.readMore')}
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  </motion.article>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
