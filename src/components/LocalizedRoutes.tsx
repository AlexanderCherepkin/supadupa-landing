import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, type ReactNode, lazy, Suspense } from 'react'
import { useLenis } from '../hooks/useLenis'
import { useIsMobile } from '../hooks/useIsMobile'
import { Navigation } from './Navigation'
import { Footer } from './Footer'
import { CmsLoader } from './CmsLoader'
import { HomePage } from '../pages/HomePage'
import { extractLangFromPath } from '../i18n/LanguageContext'

const WorkPage = lazy(() => import('../pages/WorkPage').then((m) => ({ default: m.WorkPage })))
const CasePage = lazy(() => import('../pages/CasePage').then((m) => ({ default: m.CasePage })))
const AboutPage = lazy(() => import('../pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const PrivacyPage = lazy(() => import('../pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })))
const WorkshopPage = lazy(() => import('../pages/WorkshopPage').then((m) => ({ default: m.WorkshopPage })))
const ServicesPage = lazy(() => import('../pages/ServicesPage').then((m) => ({ default: m.ServicesPage })))
const InsightsPage = lazy(() => import('../pages/InsightsPage').then((m) => ({ default: m.InsightsPage })))
const InsightPage = lazy(() => import('../pages/InsightPage').then((m) => ({ default: m.InsightPage })))
const CareersPage = lazy(() => import('../pages/CareersPage').then((m) => ({ default: m.CareersPage })))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))

const CustomCursorLazy = lazy(() =>
  import('./CustomCursor').then((m) => ({ default: m.CustomCursor }))
)

const PageLoaderLazy = lazy(() =>
  import('./PageLoader').then((m) => ({ default: m.PageLoader }))
)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function PageShell({ children }: { children: ReactNode }) {
  useLenis()
  const isMobile = useIsMobile()

  return (
    <div className="relative">
      <Suspense fallback={null}>
        <CustomCursorLazy />
      </Suspense>
      {!isMobile && (
        <Suspense fallback={null}>
          <PageLoaderLazy />
        </Suspense>
      )}
      <ScrollToTop />
      <CmsLoader />
      <Navigation />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<div className="h-screen w-full bg-[#052d1a]" />}>
          {children}
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

function LanguageRoutes() {
  const location = useLocation()
  const pathLang = extractLangFromPath(location.pathname)

  // Any path without a recognised language prefix falls through to the
  // redirect route at the bottom, which picks a sensible default.
  const langPrefix = pathLang ? `/${pathLang}` : ''

  return (
    <PageShell>
      <Routes location={location}>
        <Route path={`${langPrefix}/`} element={<HomePage />} />
        <Route path={`${langPrefix}/work`} element={<WorkPage />} />
        <Route path={`${langPrefix}/cases/:slug`} element={<CasePage />} />
        <Route path={`${langPrefix}/about`} element={<AboutPage />} />
        <Route path={`${langPrefix}/privacy`} element={<PrivacyPage />} />
        <Route path={`${langPrefix}/workshop`} element={<WorkshopPage />} />
        <Route path={`${langPrefix}/services`} element={<ServicesPage />} />
        <Route path={`${langPrefix}/insights`} element={<InsightsPage />} />
        <Route path={`${langPrefix}/insights/:slug`} element={<InsightPage />} />
        <Route path={`${langPrefix}/careers`} element={<CareersPage />} />
        <Route path={`${langPrefix}/*`} element={<NotFoundPage />} />

        <Route path="*" element={<LanguageRedirect />} />
      </Routes>
    </PageShell>
  )
}

function LanguageRedirect() {
  const location = useLocation()

  useEffect(() => {
    if (typeof window === 'undefined') return

    const saved = localStorage.getItem('supadupa-lang') as 'en' | 'nl' | null
    const browserLang = navigator.language.toLowerCase().startsWith('nl') ? 'nl' : 'en'
    const targetLang = saved === 'en' || saved === 'nl' ? saved : browserLang

    // Preserve the original path but prepend the language prefix.
    const basePath = location.pathname === '/' ? '' : location.pathname
    const targetPath =
      targetLang === 'en'
        ? basePath === ''
          ? '/'
          : basePath
        : basePath === ''
          ? '/nl'
          : `/nl${basePath}`

    window.location.replace(targetPath)
  }, [location.pathname])

  return null
}

export function LocalizedRoutes() {
  return (
    <Routes>
      <Route path="/*" element={<LanguageRoutes />} />
    </Routes>
  )
}
