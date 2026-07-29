import { Helmet } from 'react-helmet-async'
import { useTranslation } from '../i18n/useTranslation'

interface Alternate {
  lang: string
  href: string
}

interface SEOProps {
  title?: string
  titleTemplate?: string
  description?: string
  canonical?: string
  canonicalPath?: string
  alternates?: Alternate[]
  ogImage?: string
  ogType?: 'website' | 'article' | 'profile'
  twitterImage?: string
  jsonLd?: Record<string, unknown>[] | Record<string, unknown>
  noindex?: boolean
  lang?: 'en' | 'nl'
}

export const SITE_ORIGIN = import.meta.env.VITE_SITE_ORIGIN || 'https://supadupa.nl'
const DEFAULT_OG_IMAGE = '/images/brainstorming.jpg'
const DEFAULT_TITLE = "Supa Dupa — Strategic brand agency for organisations in transition"
const DEFAULT_DESCRIPTION =
  "Supa Dupa helps leadership teams shape direction, guide transition, and turn strategy into stories that move people. Let's build good companies."

export function SEO({
  title,
  titleTemplate,
  description,
  canonical,
  canonicalPath,
  alternates,
  ogImage,
  ogType = 'website',
  twitterImage,
  jsonLd,
  noindex = false,
  lang,
}: SEOProps) {
  const [, currentLang] = useTranslation()
  const pageLang = lang || currentLang

  const pageTitle = title || DEFAULT_TITLE
  const fullTitle = titleTemplate ? `${pageTitle} | ${titleTemplate}` : pageTitle
  const pageDescription = description || DEFAULT_DESCRIPTION
  const pageCanonicalPath = canonicalPath || canonical || '/'
  const pageCanonical = canonical
    ? canonical.startsWith('http')
      ? canonical
      : `${SITE_ORIGIN}${canonical}`
    : `${SITE_ORIGIN}${pageCanonicalPath}`
  const pageOgImage = `${SITE_ORIGIN}${ogImage || DEFAULT_OG_IMAGE}`
  const pageTwitterImage = twitterImage ? `${SITE_ORIGIN}${twitterImage}` : pageOgImage
  const ogLocale = pageLang === 'nl' ? 'nl_NL' : 'en_US'

  const defaultAlternates: Alternate[] = alternates || [
    {
      lang: 'x-default',
      href: `${SITE_ORIGIN}${pageCanonicalPath === '/' ? '/' : pageCanonicalPath}`,
    },
    { lang: 'en', href: `${SITE_ORIGIN}${pageCanonicalPath === '/' ? '/' : pageCanonicalPath}` },
    { lang: 'nl', href: `${SITE_ORIGIN}/nl${pageCanonicalPath === '/' ? '' : pageCanonicalPath}` },
  ]

  const structuredData = jsonLd
    ? Array.isArray(jsonLd)
      ? jsonLd.map((data) => injectSiteOriginIntoJsonLd(data))
      : [injectSiteOriginIntoJsonLd(jsonLd)]
    : []

  return (
    <Helmet>
      <html lang={pageLang} />
      <title>{fullTitle}</title>
      <meta name="description" content={pageDescription} />
      <link rel="canonical" href={pageCanonical} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {defaultAlternates.map((alt) => (
        <link key={alt.lang} rel="alternate" hrefLang={alt.lang} href={alt.href} />
      ))}

      {/* Open Graph */}
      <meta property="og:site_name" content="Supa Dupa" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={pageCanonical} />
      <meta property="og:image" content={pageOgImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content={ogLocale} />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={pageTwitterImage} />

      {structuredData.map((data, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  )
}

/**
 * Recursively replace placeholder origins with SITE_ORIGIN inside JSON-LD.
 * Handles both 'github.com' legacy placeholders and any hard-coded origin.
 */
function injectSiteOriginIntoJsonLd(value: unknown): unknown {
  if (typeof value === 'string') {
    return value
      .replace(/https:\/\/github\.com/g, SITE_ORIGIN)
      .replace(/https:\/\/supadupa\.github\.com/g, SITE_ORIGIN)
  }
  if (Array.isArray(value)) {
    return value.map(injectSiteOriginIntoJsonLd)
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, injectSiteOriginIntoJsonLd(v)])
    )
  }
  return value
}
