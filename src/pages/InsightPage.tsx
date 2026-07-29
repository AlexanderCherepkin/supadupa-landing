import { useMemo } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getInsightBySlug, getAdjacentSlugs, insights, type InsightBlock } from '../data/insights'
import { useTranslation } from '../i18n/useTranslation'
import { SEO } from '../components/SEO'
import { Image } from '../components/Image'
import { extractLangFromPath } from '../i18n/LanguageContext'
import { NotFoundPage } from './NotFoundPage'

function formatDate(date: string, lang: string) {
  return new Date(date).toLocaleDateString(lang === 'nl' ? 'nl-NL' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function estimateReadTime(content: InsightBlock[]) {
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

function renderBlock(block: InsightBlock, _lang: string, index: number) {
  switch (block.type) {
    case 'paragraph':
      return (
        <p
          key={index}
          className="text-lg md:text-xl text-supa-text leading-relaxed mb-6"
        >
          {block.text}
        </p>
      )
    case 'heading':
      return (
        <h2
          key={index}
          className="text-2xl md:text-3xl font-semibold text-supa-green mt-12 mb-6"
        >
          {block.text}
        </h2>
      )
    case 'quote':
      return (
        <blockquote
          key={index}
          className="relative bg-supa-lime/30 rounded-r-3xl pl-12 md:pl-16 pr-6 py-8 my-10"
        >
          <span className="absolute top-5 left-4 text-supa-lime text-5xl md:text-6xl font-serif leading-none select-none" aria-hidden="true">“</span>
          <p className="relative text-xl md:text-2xl lg:text-3xl font-semibold text-supa-green leading-snug mb-4">
            {block.text}
          </p>
          {(block.author || block.role) && (
            <cite className="not-italic text-supa-text">
              {block.author}
              {block.author && block.role && ' · '}
              {block.role}
            </cite>
          )}
        </blockquote>
      )
    case 'list':
      return (
        <ul key={index} className="list-disc pl-6 md:pl-8 mb-8 space-y-2">
          {block.items.map((item, i) => (
            <li key={i} className="text-lg md:text-xl text-supa-text">
              {item}
            </li>
          ))}
        </ul>
      )
    default:
      return null
  }
}

export function InsightPage() {
  const { slug } = useParams()
  const [t, lang] = useTranslation()
  const { pathname } = useLocation()
  const pathLang = extractLangFromPath(pathname) || 'en'
  const langPrefix = pathLang === 'en' ? '' : '/nl'

  const post = useMemo(() => getInsightBySlug(slug || ''), [slug])
  const adjacent = useMemo(() => getAdjacentSlugs(slug || ''), [slug])
  if (!post) {
    return <NotFoundPage />
  }

  const content = post.content[lang]
  const readTime = estimateReadTime(content)
  const related = insights
    .filter(
      (p) =>
        p.published &&
        p.slug !== post.slug &&
        (p.category === post.category || p.tags.some((tag) => post.tags.includes(tag)))
    )
    .slice(0, 3)

  return (
    <article className="insight-page min-h-screen bg-white">
      <SEO
        title={post.title[lang]}
        titleTemplate="Supa Dupa"
        description={post.excerpt[lang]}
        canonicalPath={`/insights/${post.slug}`}
        ogImage={post.image}
        ogType="article"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Insights',
                item: `/insights`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: post.title[lang],
                item: `/insights/${post.slug}`,
              },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title[lang],
            description: post.excerpt[lang],
            image: `${post.image}`,
            datePublished: post.date,
            author: {
              '@type': 'Organization',
              name: post.author,
            },
            publisher: {
              '@type': 'Organization',
              name: 'Supa Dupa',
              logo: {
                '@type': 'ImageObject',
                url: `/favicon.svg`,
              },
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `/insights/${post.slug}`,
            },
          },
        ]}
      />

      <section className="bg-supa-green text-supa-lime pt-32 pb-16 md:pt-48 md:pb-24 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <Link
              to={`${langPrefix}/insights`}
              className="group inline-flex items-center gap-2 text-supa-lime/80 hover:text-supa-lime transition-colors text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              {t('insightsPage.backToInsights')}
            </Link>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-6"
          >
            {post.title[lang]}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap items-center gap-4 text-sm text-supa-lime/80"
          >
            <span>
              {t('insightsPage.article.published')} {formatDate(post.date, lang)}
            </span>
            <span aria-hidden="true">•</span>
            <span>
              {readTime} {t('insightsPage.article.readTime')}
            </span>
            <span aria-hidden="true">•</span>
            <span>{post.author}</span>
          </motion.div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 md:px-6 -mt-8 md:-mt-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-3xl overflow-hidden aspect-[16/9] shadow-xl"
        >
          <Image
            src={post.image}
            alt={post.title[lang]}
            loading="eager"
            decoding="async"
            sizes="(min-width: 1024px) 50vw, 100vw"
            objectFit="cover"
            aspectRatio="16 / 9"
            className="w-full h-full"
            blurPlaceholder
          />
        </motion.div>
      </div>

      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          {content.map((block, index) => renderBlock(block, lang, index))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-supa-lime py-20 md:py-32 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-semibold text-supa-green mb-10 reveal">
              {t('insightsPage.article.relatedTitle')}
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`${langPrefix}/insights/${item.slug}`}
                  className="group bg-white rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title[lang]}
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 768px) 33vw, 100vw"
                      objectFit="cover"
                      aspectRatio="16 / 10"
                      className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                      blurPlaceholder
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold text-supa-green/70 uppercase tracking-wider">
                      {t(`insightsPage.categories.${item.category}`)}
                    </span>
                    <h3 className="text-lg font-semibold text-supa-green mt-2 group-hover:text-supa-brown transition-colors">
                      {item.title[lang]}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 md:py-24 px-4 md:px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {adjacent.prev ? (
            <Link
              to={`${langPrefix}/insights/${adjacent.prev}`}
              className="group flex items-center gap-3 text-supa-green hover:text-supa-brown transition-colors"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="font-semibold">{t('insightsPage.backToInsights')}</span>
            </Link>
          ) : (
            <span />
          )}

          <Link
            to={`${langPrefix}/insights`}
            className="inline-flex items-center gap-2 bg-supa-green text-supa-lime rounded-pill px-6 py-3 font-semibold hover:bg-supa-lime hover:text-supa-green transition-colors"
          >
            {t('insightsPage.backToInsights')}
          </Link>

          {adjacent.next ? (
            <Link
              to={`${langPrefix}/insights/${adjacent.next}`}
              className="group flex items-center gap-3 text-supa-green hover:text-supa-brown transition-colors"
            >
              <span className="font-semibold">{t('common.readMore')}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </section>
    </article>
  )
}
