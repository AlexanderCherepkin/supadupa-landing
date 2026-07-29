import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X, Sun, Moon, Search } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from '../i18n/useTranslation'
import { extractLangFromPath } from '../i18n/LanguageContext'
import { useTheme } from '../i18n/useTheme'
import { useIsMobile } from '../hooks/useIsMobile'

const homeLinks = [
  { labelKey: 'nav.links.work', href: '#work', to: '/work' },
  { labelKey: 'nav.links.about', href: '#about', to: '/about' },
  { labelKey: 'nav.links.services', href: '#services', to: '/services' },
  { labelKey: 'nav.links.insights', href: '#insights', to: '/insights' },
  { labelKey: 'nav.links.careers', href: '#careers', to: '/careers' },
  { labelKey: 'nav.links.ambition', href: '#ambition', to: null },
  { labelKey: 'nav.links.transition', href: '#transformation', to: null },
  { labelKey: 'nav.links.impact', href: '#impact', to: null },
  { labelKey: 'nav.links.contact', href: '#get-in-touch', to: null },
]

const FOCUSABLE =
  'a[href], button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])'

function getFocusables(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => !el.hasAttribute('disabled') && el.offsetParent !== null
  )
}

interface NavigationOverlayProps {
  onClose: () => void
  onOpenSearch: () => void
}

export function NavigationOverlay({ onClose, onOpenSearch }: NavigationOverlayProps) {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [t, lang, setLang] = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const overlayRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()

  const pathLang = extractLangFromPath(pathname) || 'en'
  const langPrefix = pathLang === 'en' ? '' : '/nl'

  const localise = (to: string | null, href: string) => {
    if (!to) return href.startsWith('#') ? href : `${langPrefix}${href}`
    return `${langPrefix}${to}`
  }

  const handleLinkClick = (href: string, to: string | null) => {
    onClose()
    if (!isHome && to) {
      return
    }
    if (!isHome && href.startsWith('#')) {
      window.location.href = `${langPrefix}${href}`
      return
    }
    if (href.startsWith('#')) {
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  useEffect(() => {
    const container = isMobile ? sheetRef.current : overlayRef.current
    if (!container) return

    const focusables = getFocusables(container)
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    first?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab' || focusables.length === 0) return

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('lenis-stopped')
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('lenis-stopped')
    }
  }, [isMobile, onClose])

  return (
    <>
      {isMobile && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="bottom-sheet-backdrop md:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={sheetRef}
            id="mobile-menu-sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.15}
            onDragEnd={(_event, info) => {
              if (info.offset.y > 120) onClose()
            }}
            className="fixed inset-x-0 bottom-0 z-50 bg-supa-lime rounded-t-3xl px-6 pt-4 pb-8 md:hidden flex flex-col max-h-[85vh] shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.aria.menu')}
          >
            <div className="mx-auto mb-4 bottom-sheet-handle" />
            <div className="flex items-center justify-between mb-6">
              <span className="text-supa-green font-bold text-lg">{t('nav.menu')}</span>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-sm font-medium md:hidden mr-2">
                  <button
                    onClick={() => {
                      onClose()
                      setLang('en')
                    }}
                    className={`transition-colors ${lang === 'en' ? 'text-supa-green' : 'text-supa-text hover:text-supa-green'}`}
                    aria-label="English"
                  >
                    {t('nav.lang.en')}
                  </button>
                  <span className="text-supa-text">|</span>
                  <button
                    onClick={() => {
                      onClose()
                      setLang('nl')
                    }}
                    className={`transition-colors ${lang === 'nl' ? 'text-supa-green' : 'text-supa-text hover:text-supa-green'}`}
                    aria-label="Nederlands"
                  >
                    {t('nav.lang.nl')}
                  </button>
                </div>
                <button
                  onClick={() => {
                    onClose()
                    onOpenSearch()
                  }}
                  className="theme-toggle"
                  aria-label={t('nav.aria.openSearch')}
                  title={`${t('nav.aria.openSearch')} (Ctrl+K)`}
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  onClick={toggleTheme}
                  className="theme-toggle"
                  aria-label={theme === 'light' ? t('nav.aria.darkMode') : t('nav.aria.lightMode')}
                  title={theme === 'light' ? t('nav.aria.darkMode') : t('nav.aria.lightMode')}
                >
                  {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-supa-green text-supa-lime"
                  aria-label={t('nav.aria.closeMenu')}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <nav className="flex flex-col gap-3 overflow-y-auto no-scrollbar">
              {homeLinks.map((link, index) => {
                const destination = localise(link.to, link.href)
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {destination.startsWith('#') ? (
                      <a
                        href={destination}
                        onClick={() => handleLinkClick(link.href, link.to)}
                        className="block text-supa-green text-2xl font-semibold py-2 hover:opacity-70 transition-opacity"
                      >
                        {t(link.labelKey)}
                      </a>
                    ) : (
                      <Link
                        to={destination}
                        onClick={() => onClose()}
                        className="block text-supa-green text-2xl font-semibold py-2 hover:opacity-70 transition-opacity"
                      >
                        {t(link.labelKey)}
                      </Link>
                    )}
                  </motion.div>
                )
              })}
            </nav>
          </motion.div>
        </>
      )}

      {!isMobile && (
        <motion.div
          ref={overlayRef}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.625, 0.05, 0, 1] }}
          className="menu-overlay fixed inset-0 z-40 bg-supa-lime rounded-2xl m-2 p-8 md:p-12 hidden md:flex flex-col justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.aria.menu')}
        >
          <nav className="flex flex-col gap-2 md:gap-4">
            {homeLinks.map((link, index) => {
              const destination = localise(link.to, link.href)
              return (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {destination.startsWith('#') ? (
                    <a
                      href={destination}
                      onClick={() => handleLinkClick(link.href, link.to)}
                      className="menu-overlay__link inline-block text-supa-green text-5xl md:text-7xl lg:text-menu font-semibold leading-none hover:opacity-70 transition-opacity"
                    >
                      {t(link.labelKey)}
                    </a>
                  ) : (
                    <Link
                      to={destination}
                      onClick={() => onClose()}
                      className="menu-overlay__link inline-block text-supa-green text-5xl md:text-7xl lg:text-menu font-semibold leading-none hover:opacity-70 transition-opacity"
                    >
                      {t(link.labelKey)}
                    </Link>
                  )}
                </motion.div>
              )
            })}
          </nav>
        </motion.div>
      )}
    </>
  )
}
