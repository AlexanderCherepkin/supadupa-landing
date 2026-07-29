export interface CaseMetric {
  label: string
  value: string
  change?: 'positive' | 'negative' | 'neutral'
  context?: string
}

export interface CaseStudy {
  id: string
  slug: string
  name: string
  client: string
  category: 'strategy' | 'identity' | 'digital' | 'transition'
  year: string
  image: string
  excerpt: string
  tags: string[]
  challenge: string
  approach: string[]
  result: string
  metrics?: CaseMetric[]
  beforeAfter?: {
    before: string
    after: string
    caption?: string
  }[]
  pdfUrl?: string
  quote?: {
    text: string
    author: string
    role: string
  }
  gallery: string[]
  related: string[]
}

// Default cases are kept as fallback until CMS data loads.
export const cases: CaseStudy[] = [
  {
    id: 'case-marcellinus',
    slug: 'marcellinus',
    name: 'Marcellinus',
    client: 'Marcellinus',
    category: 'identity',
    year: '2024',
    image: '/images/marcellinus.jpg',
    excerpt: 'Repositioning a heritage construction brand for a new generation of housing projects.',
    tags: ['brand strategy', 'visual identity', 'website'],
    challenge: 'Marcellinus was seen as a traditional contractor while its portfolio had shifted toward sustainable, design-led housing.',
    approach: ['Stakeholder interviews across board, project and sales teams', 'Competitive positioning around “future-proof craft”', 'Identity system, website and pitch deck'],
    result: 'A unified brand narrative and 40% increase in inbound project enquiries within six months.',
    metrics: [
      { label: 'Inbound enquiries', value: '+40%', change: 'positive', context: 'within 6 months' },
      { label: 'Pitch win rate', value: '+18%', change: 'positive' },
    ],
    quote: { text: 'The new identity finally reflects the quality we have been building for decades.', author: 'Erik Marcellinus', role: 'Managing Director' },
    gallery: ['/images/marcellinus.jpg', '/images/design-team.jpg'],
    related: ['haafkes', 'nieuweweme'],
  },
  {
    id: 'case-haafkes',
    slug: 'haafkes',
    name: 'Haafkes',
    client: 'Haafkes',
    category: 'strategy',
    year: '2023',
    image: '/images/haafkes.jpg',
    excerpt: 'Strategy and story for a family-owned real-estate developer entering new markets.',
    tags: ['strategy', 'narrative', 'transition'],
    challenge: 'Haafkes needed to articulate its purpose across three generations of leadership and multiple regional markets.',
    approach: ['Family and executive strategy workshops', 'Purpose and narrative framework', 'Internal launch campaign'],
    result: 'Leadership alignment on a shared purpose and a repositioned market story used in every investor conversation.',
    metrics: [
      { label: 'Employee clarity score', value: '+32%', change: 'positive' },
      { label: 'Investor meetings', value: '+25%', change: 'positive' },
    ],
    quote: { text: 'For the first time we all tell the same story about who we are and why it matters.', author: 'Marieke Haafkes', role: 'CEO' },
    gallery: ['/images/haafkes.jpg', '/images/strategy-team.jpg'],
    related: ['marcellinus', 'hartman'],
  },
  {
    id: 'case-nieuweweme',
    slug: 'nieuweweme',
    name: 'Nieuwe Weme',
    client: 'Nieuwe Weme',
    category: 'transition',
    year: '2023',
    image: '/images/nieuweweme.jpg',
    excerpt: 'Guiding a regional housing association through merger communications and brand transition.',
    tags: ['transition', 'communications', 'stakeholder alignment'],
    challenge: 'A merger of three associations needed a clear, reassuring narrative for residents, municipalities and employees.',
    approach: ['Stakeholder mapping and risk analysis', 'Transition narrative and naming architecture', 'Launch campaign and employee toolkit'],
    result: 'Smooth merger communications with 90% positive resident sentiment in follow-up research.',
    metrics: [
      { label: 'Positive resident sentiment', value: '90%', change: 'positive' },
      { label: 'Employee confusion', value: '-45%', change: 'positive' },
    ],
    gallery: ['/images/nieuweweme.jpg', '/images/branding-docs.jpg'],
    related: ['haafkes', 'vakmakers'],
  },
  {
    id: 'case-hartman',
    slug: 'hartman',
    name: 'Hartman',
    client: 'Hartman',
    category: 'digital',
    year: '2024',
    image: '/images/hartman.jpg',
    excerpt: 'Digital-first repositioning of a technical services company into a platform brand.',
    tags: ['digital', 'platform strategy', 'website'],
    challenge: 'Hartman’s expertise was hidden behind a product-catalog mindset; the market needed a partner, not a supplier.',
    approach: ['Customer journey research', 'Platform positioning and service design', 'New website and sales tooling'],
    result: 'A digital experience that doubled qualified leads and shortened the first sales call by 30%.',
    metrics: [
      { label: 'Qualified leads', value: '+100%', change: 'positive' },
      { label: 'First-call duration', value: '-30%', change: 'positive' },
    ],
    quote: { text: 'Our website now sells the conversation before we pick up the phone.', author: 'Jeroen Hartman', role: 'Commercial Director' },
    gallery: ['/images/hartman.jpg', '/images/business-plan.jpg'],
    related: ['marcellinus', 'nieuweweme'],
  },
  {
    id: 'case-vakmakers',
    slug: 'vakmakers',
    name: 'Vakmakers',
    client: 'Vakmakers',
    category: 'identity',
    year: '2022',
    image: '/images/vakmakers.jpg',
    excerpt: 'A brand identity that turns craft pride into a scalable hiring and sales engine.',
    tags: ['identity', 'employer brand', 'campaign'],
    challenge: 'Vakmakers struggled to attract young talent despite strong project work and culture.',
    approach: ['Culture and talent research', 'Employer brand platform “made by makers”', 'Campaign, social templates and recruitment tooling'],
    result: '35% more qualified applicants and stronger regional brand recognition.',
    metrics: [
      { label: 'Qualified applicants', value: '+35%', change: 'positive' },
      { label: 'Social engagement', value: '+60%', change: 'positive' },
    ],
    gallery: ['/images/vakmakers.jpg', '/images/branding-docs.jpg'],
    related: ['hartman', 'haafkes'],
  },
]

export function getCasePdfUrl(slug: string): string | undefined {
  return cases.find((c) => c.slug === slug)?.pdfUrl
}

export const categories = [
  { value: 'all', label: 'All work' },
  { value: 'strategy', label: 'Strategy' },
  { value: 'identity', label: 'Identity' },
  { value: 'transition', label: 'Transition' },
  { value: 'digital', label: 'Digital' },
] as const
