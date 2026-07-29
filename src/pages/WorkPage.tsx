import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react'
import { cases, categories } from '../data/cases'
import { useStaggerReveal } from '../hooks/useGSAP'
import { useTranslation } from '../i18n/useTranslation'
import { SEO } from '../components/SEO'
import { ParallaxImage } from '../components/ParallaxImage'

export function WorkPage() {
  const [t] = useTranslation()
  const [filter, setFilter] = useState<string>('all')
  const filtered = filter === 'all' ? cases : cases.filter((c) => c.category === filter)

  const gridRef = useRef<HTMLDivElement>(null)
  useStaggerReveal(gridRef, '.case-card')

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Work"
        titleTemplate="Supa Dupa"
        description="A selection of companies we helped become stronger on the inside and more recognisable on the outside. Explore our strategy, identity, transition and digital work."
        canonicalPath="/work"
        ogImage="/images/marcellinus.jpg"
      />
      {/* Hero header */}
      <section className="bg-supa-green text-supa-lime pt-32 pb-16 md:pt-48 md:pb-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6"
          >
            {t('workPage.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-2xl text-supa-lime/80 max-w-3xl"
          >
            {t('workPage.intro')}
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-supa-grey px-4 md:px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4 overflow-x-auto no-scrollbar">
          <SlidersHorizontal className="w-5 h-5 text-supa-text shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`shrink-0 px-4 py-2 rounded-pill text-sm font-semibold transition-all ${
                filter === cat.value
                  ? 'bg-supa-green text-supa-lime'
                  : 'bg-supa-grey/50 text-supa-green hover:bg-supa-grey'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Cases grid */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div ref={gridRef} className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6 lg:gap-8">
          {filtered.map((item) => (
            <Link
              key={item.slug}
              to={`/cases/${item.slug}`}
              className="case-card group relative block rounded-3xl overflow-hidden bg-supa-green text-white opacity-0"
            >
              <ParallaxImage
                src={item.image}
                alt={item.name}
                className="aspect-[4/3] transition-transform duration-700 group-hover:scale-105"
                aspectRatio="4 / 3"
                sizes="(min-width: 768px) 50vw, 100vw"
                speed={0.08}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-supa-green via-supa-green/40 to-transparent" />
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <span className="inline-block px-3 py-1 rounded-pill bg-supa-lime text-supa-green text-xs font-semibold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="text-white/70 text-sm font-medium">{item.year}</span>
                </div>
                <div>
                  <h2 className="text-2xl md:text-4xl font-bold mb-2">{item.name}</h2>
                  <p className="text-white/80 text-base md:text-lg max-w-md mb-4">{item.excerpt}</p>
                  {item.metrics && item.metrics.length > 0 && (
                    <div className="mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-supa-lime text-supa-green text-sm font-bold">
                        {item.metrics[0].value}
                        <span className="font-medium opacity-80">{item.metrics[0].label}</span>
                      </span>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-pill border border-white/30 text-xs font-medium text-white/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute top-6 right-6 md:top-8 md:right-8 w-10 h-10 rounded-full bg-supa-lime text-supa-green flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="max-w-7xl mx-auto text-center py-20 text-supa-text">
            <p className="text-xl">{t('common.noCasesFound')}</p>
          </div>
        )}
      </section>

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
            to="/?contact=1"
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
