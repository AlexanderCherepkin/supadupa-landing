import Fuse from 'fuse.js'
import { cases } from '../data/cases'
import { insights } from '../data/insights'
import { translations } from '../i18n/translations'

export type SearchResultType = 'case' | 'insight' | 'service' | 'page'

export interface SearchResult {
  id: string
  type: SearchResultType
  title: string
  description: string
  path: string
  tags?: string[]
}

const staticPages: { id: string; title: string; description: string; path: string; tags: string[] }[] = [
  { id: 'home', title: 'Home', description: 'Strategic brand agency for organisations in transition.', path: '/', tags: ['home', 'agency', 'brand'] },
  { id: 'work', title: 'Work', description: 'A selection of strategy, identity, transition and digital cases.', path: '/work', tags: ['work', 'cases', 'portfolio'] },
  { id: 'about', title: 'About', description: 'Meet the team, values and story of Supa Dupa.', path: '/about', tags: ['about', 'team', 'story'] },
  { id: 'services', title: 'Services', description: 'Strategy, transition, design and workshops.', path: '/services', tags: ['services', 'strategy', 'design'] },
  { id: 'insights', title: 'Insights', description: 'Articles on purpose-driven brands and transition.', path: '/insights', tags: ['insights', 'blog', 'articles'] },
  { id: 'careers', title: 'Careers', description: 'Open roles and ways to join Supa Dupa.', path: '/careers', tags: ['careers', 'jobs', 'join'] },
  { id: 'workshop', title: 'Workshop', description: 'One-day brand strategy workshop for leadership teams.', path: '/workshop', tags: ['workshop', 'strategy', 'training'] },
  { id: 'contact', title: 'Contact', description: 'Get in touch with Supa Dupa.', path: '/?contact=1', tags: ['contact', 'hello', 'email'] },
]

function buildIndex(lang: 'en' | 'nl'): SearchResult[] {
  const entries: SearchResult[] = []

  // Cases
  cases.forEach((item) => {
    entries.push({
      id: `case-${item.slug}`,
      type: 'case',
      title: item.name,
      description: item.excerpt,
      path: `/cases/${item.slug}`,
      tags: item.tags,
    })
  })

  // Insights
  insights.forEach((item) => {
    const meta = lang === 'nl' ? item.title.nl : item.title.en
    const excerpt = lang === 'nl' ? item.excerpt.nl : item.excerpt.en
    entries.push({
      id: `insight-${item.slug}`,
      type: 'insight',
      title: meta,
      description: excerpt,
      path: `/insights/${item.slug}`,
      tags: item.tags,
    })
  })

  // Services (from translations)
  const services = translations[lang].servicesPage?.services as { title: string; summary: string; text: string }[] | undefined
  services?.forEach((service, index) => {
    entries.push({
      id: `service-${index}`,
      type: 'service',
      title: service.title,
      description: `${service.summary} ${service.text}`,
      path: '/services',
      tags: ['service'],
    })
  })

  // Static pages
  staticPages.forEach((page) => {
    entries.push({
      id: `page-${page.id}`,
      type: 'page',
      title: page.title,
      description: page.description,
      path: page.path,
      tags: page.tags,
    })
  })

  return entries
}

const fuseInstances: Record<'en' | 'nl', Fuse<SearchResult> | null> = { en: null, nl: null }

function getFuse(lang: 'en' | 'nl') {
  if (!fuseInstances[lang]) {
    const entries = buildIndex(lang)
    fuseInstances[lang] = new Fuse(entries, {
      keys: [
        { name: 'title', weight: 0.45 },
        { name: 'description', weight: 0.3 },
        { name: 'tags', weight: 0.2 },
        { name: 'type', weight: 0.05 },
      ],
      threshold: 0.35,
      includeScore: true,
      minMatchCharLength: 2,
      ignoreLocation: true,
    })
  }
  return fuseInstances[lang]!
}

export function search(query: string, lang: 'en' | 'nl', limit = 8): SearchResult[] {
  const trimmed = query.trim()
  if (!trimmed) return []
  const fuse = getFuse(lang)
  return fuse.search(trimmed, { limit }).map((r) => r.item)
}

export function clearSearchCache() {
  fuseInstances.en = null
  fuseInstances.nl = null
}
