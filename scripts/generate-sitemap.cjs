// Generate public/sitemap.xml and public/robots.txt from the site configuration.
// Run with: node scripts/generate-sitemap.cjs

const fs = require('fs')
const path = require('path')

const SITE_ORIGIN = process.env.VITE_SITE_ORIGIN || 'https://supadupa.nl'
const PUBLIC_DIR = path.join(__dirname, '..', 'public')

const LANGUAGES = ['en', 'nl']
const DEFAULT_LANG = 'en'

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/work', priority: '0.9', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/services', priority: '0.9', changefreq: 'weekly' },
  { path: '/insights', priority: '0.8', changefreq: 'weekly' },
  { path: '/careers', priority: '0.8', changefreq: 'weekly' },
  { path: '/workshop', priority: '0.8', changefreq: 'monthly' },
  { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
]

const caseSlugs = [
  'de-marcellinus',
  'nieuweweme',
  'haafkes',
  'hartman',
  'de-vakmakers',
  'b-corps',
]

const insightSlugs = [
  'purpose-driven-brands',
  'transition-management-trust',
  'design-that-moves',
]

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function today() {
  return new Date().toISOString().split('T')[0]
}

function localisedPath(path, lang) {
  if (path === '/') return lang === DEFAULT_LANG ? '/' : `/${lang}/`
  return lang === DEFAULT_LANG ? path : `/${lang}${path}`
}

function buildHreflang(path) {
  return LANGUAGES.map((lang) => {
    const href = `${SITE_ORIGIN}${localisedPath(path, lang)}`
    return `    <xhtml:link rel="alternate" hreflang="${lang === DEFAULT_LANG ? 'x-default' : lang}" href="${escapeXml(href)}" />`
  }).join('\n')
}

function buildSitemap() {
  const urls = [
    ...staticRoutes.map((route) => ({
      path: route.path,
      priority: route.priority,
      changefreq: route.changefreq,
      lastmod: today(),
    })),
    ...caseSlugs.map((slug) => ({
      path: `/cases/${slug}`,
      priority: '0.7',
      changefreq: 'monthly',
      lastmod: today(),
    })),
    ...insightSlugs.map((slug) => ({
      path: `/insights/${slug}`,
      priority: '0.7',
      changefreq: 'monthly',
      lastmod: today(),
    })),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (url) => `  <url>
    <loc>${escapeXml(`${SITE_ORIGIN}${localisedPath(url.path, DEFAULT_LANG)}`)}</loc>
${buildHreflang(url.path)}
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), xml, 'utf8')
  console.log(`Generated public/sitemap.xml with ${urls.length} URLs and hreflang variants.`)
}

function buildRobots() {
  const robots = `User-agent: *
Allow: /
Disallow: /privacy

Host: ${SITE_ORIGIN.replace(/^https?:\/\//, '')}
Sitemap: ${SITE_ORIGIN}/sitemap.xml
`
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robots, 'utf8')
  console.log('Generated public/robots.txt.')
}

if (!fs.existsSync(PUBLIC_DIR)) {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true })
}

buildSitemap()
buildRobots()
