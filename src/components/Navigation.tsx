import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { Star, Menu, X, Sun, Moon, Search } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from './Logo'
import { useTranslation } from '../i18n/useTranslation'
import { useTheme } from '../i18n/useTheme'
import { SearchModalLazy } from './SearchModalLazy'

const NavigationOverlay = lazy(() =>
  import('./NavigationOverlay').then((m) => ({ default: m.NavigationOverlay }))
)

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()
  const [t, lang, setLang] = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const closeNav = () => setOpen(false)

  // Return focus to the menu button when the overlay closes.
  const wasOpenRef = useRef(open)
  useEffect(() => {
    if (wasOpenRef.current && !open && menuButtonRef.current) {
      menuButtonRef.current.focus()
    }
    wasOpenRef.current = open
  }, [open])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
        <nav className="flex items-center justify-between">
          <Link
            to={pathname.startsWith('/nl') ? '/nl/' : '/'}
            className="text-supa-green"
            aria-label={t('nav.aria.home')}
          >
            <Logo className="w-24 h-14 md:w-28 md:h-16" />
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={theme === 'light' ? t('nav.aria.darkMode') : t('nav.aria.lightMode')}
              title={theme === 'light' ? t('nav.aria.darkMode') : t('nav.aria.lightMode')}
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <div className="hidden md:flex items-center gap-1 text-sm font-medium">
              <button
                onClick={() => setLang('en')}
                className={`transition-colors ${lang === 'en' ? 'text-supa-green' : 'text-supa-text hover:text-supa-green'}`}
                aria-label="English"
              >
                {t('nav.lang.en')}
              </button>
              <span className="text-supa-text">|</span>
              <button
                onClick={() => setLang('nl')}
                className={`transition-colors ${lang === 'nl' ? 'text-supa-green' : 'text-supa-text hover:text-supa-green'}`}
                aria-label="Nederlands"
              >
                {t('nav.lang.nl')}
              </button>
            </div>

            <button
              onClick={() => setSearchOpen(true)}
              className="theme-toggle hidden sm:inline-flex"
              aria-label={t('nav.aria.openSearch')}
              title={`${t('nav.aria.openSearch')} (Ctrl+K)`}
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              ref={menuButtonRef}
              onClick={() => setOpen((prev) => !prev)}
              className="group flex items-center gap-2 bg-supa-lime text-supa-green rounded-pill px-4 py-3 font-semibold border border-supa-green hover:bg-supa-green hover:text-supa-lime transition-colors"
              aria-label={open ? t('nav.aria.closeMenu') : t('nav.aria.openMenu')}
              aria-expanded={open}
              aria-controls="mobile-menu-sheet"
            >
              <Star className="w-4 h-4 fill-current" />
              <span className="hidden sm:inline">{open ? t('nav.close') : t('nav.menu')}</span>
              <span className="sm:hidden w-4 h-4">{open ? <X /> : <Menu />}</span>
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <Suspense fallback={null}>
          <NavigationOverlay
            onClose={closeNav}
            onOpenSearch={() => {
              closeNav()
              setSearchOpen(true)
            }}
          />
        </Suspense>
      )}

      <SearchModalLazy open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
