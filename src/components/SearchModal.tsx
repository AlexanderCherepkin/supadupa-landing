import { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, ArrowRight, FileText, Briefcase, BookOpen, Layout } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'
import { search, type SearchResult, type SearchResultType } from '../search'
import { Link } from 'react-router-dom'

const typeIcons: Record<SearchResultType, typeof FileText> = {
  case: Briefcase,
  insight: BookOpen,
  service: Layout,
  page: FileText,
}

const typeLabels = {
  case: 'search.typeCase',
  insight: 'search.typeInsight',
  service: 'search.typeService',
  page: 'search.typePage',
}

export function SearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [t, lang] = useTranslation()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const results = useMemo(() => search(query, lang, 10), [query, lang])

  const grouped = useMemo(() => {
    const map: Partial<Record<SearchResultType, SearchResult[]>> = {}
    results.forEach((r) => {
      if (!map[r.type]) map[r.type] = []
      map[r.type]!.push(r)
    })
    return map
  }, [results])

  const flatResults = useMemo(() => results, [results])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
      document.body.classList.add('lenis-stopped')
    } else {
      setQuery('')
      setActiveIndex(0)
      document.body.classList.remove('lenis-stopped')
    }
    return () => document.body.classList.remove('lenis-stopped')
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (!flatResults.length) return
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((prev) => (prev + 1) % flatResults.length)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((prev) => (prev - 1 + flatResults.length) % flatResults.length)
      } else if (e.key === 'Enter' && flatResults[activeIndex]) {
        e.preventDefault()
        window.location.href = flatResults[activeIndex].path
        onClose()
      }
    },
    [flatResults, activeIndex, onClose]
  )

  useEffect(() => {
    if (!open) return
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, handleKeyDown])

  useEffect(() => {
    const el = containerRef.current?.querySelector(`[data-index="${activeIndex}"]`)
    if (el) {
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
    }
  }, [activeIndex])

  if (!open) return null

  let globalIndex = 0

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-supa-green/90 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-4 top-[10vh] md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl z-[70] bg-white rounded-3xl shadow-2xl overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t('search.title')}
          >
            <div className="flex items-center gap-3 px-4 py-4 border-b border-supa-grey">
              <Search className="w-5 h-5 text-supa-text" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('search.placeholder')}
                className="flex-1 bg-transparent text-lg text-supa-green placeholder:text-supa-text/50 focus:outline-none"
                aria-label={t('search.inputLabel')}
              />
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-supa-lime text-supa-green transition-colors"
                aria-label={t('search.close')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto no-scrollbar p-2">
              {query.trim() && flatResults.length === 0 && (
                <div className="px-4 py-10 text-center text-supa-text">
                  <p className="text-lg font-medium mb-1">{t('search.noResults')}</p>
                  <p className="text-sm">{t('search.tryAgain')}</p>
                </div>
              )}

              {Object.entries(grouped).map(([type, items]) => {
                if (!items?.length) return null
                const Icon = typeIcons[type as SearchResultType]
                return (
                  <div key={type} className="mb-2">
                    <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-supa-text/70">
                      {t(typeLabels[type as SearchResultType])}
                    </div>
                    {items.map((result) => {
                      const isActive = globalIndex === activeIndex
                      const index = globalIndex++
                      return (
                        <Link
                          key={result.id}
                          to={result.path}
                          onClick={onClose}
                          data-index={index}
                          className={`flex items-start gap-3 px-4 py-3 rounded-2xl transition-colors ${
                            isActive ? 'bg-supa-lime' : 'hover:bg-supa-grey/30'
                          }`}
                        >
                          <div className={`p-2 rounded-full ${isActive ? 'bg-supa-green text-supa-lime' : 'bg-supa-grey/50 text-supa-green'}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-supa-green truncate">{result.title}</p>
                            <p className="text-sm text-supa-text line-clamp-2">{result.description}</p>
                          </div>
                          <ArrowRight className={`w-4 h-4 shrink-0 mt-1 transition-transform ${isActive ? 'translate-x-1 text-supa-green' : 'text-supa-text/50'}`} />
                        </Link>
                      )
                    })}
                  </div>
                )
              })}

              {!query.trim() && (
                <div className="px-4 py-10 text-center text-supa-text">
                  <Search className="w-10 h-10 mx-auto mb-3 text-supa-grey" />
                  <p className="text-lg font-medium">{t('search.emptyTitle')}</p>
                  <p className="text-sm">{t('search.emptyHint')}</p>
                </div>
              )}
            </div>

            <div className="px-4 py-2 border-t border-supa-grey text-xs text-supa-text/70 flex items-center justify-between">
              <span>{t('search.hint')}</span>
              <span className="hidden sm:inline">↵ {t('search.select')}</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
