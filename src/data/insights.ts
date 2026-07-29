export type InsightBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string; author?: string; role?: string }
  | { type: 'list'; items: string[] }

export interface InsightPost {
  slug: string
  date: string
  author: string
  authorRole: string
  category: 'strategy' | 'transition' | 'design' | 'purpose' | 'cases'
  tags: string[]
  image: string
  published: boolean
  title: { en: string; nl: string }
  excerpt: { en: string; nl: string }
  content: { en: InsightBlock[]; nl: InsightBlock[] }
}

// Default insights are loaded from CMS at runtime.
export const insights: InsightPost[] = [
  {
    slug: 'purpose-led-transition',
    date: '2024-11-12',
    author: 'Daan van der Veen',
    authorRole: 'Strategy Director',
    category: 'strategy',
    tags: ['purpose', 'transition', 'leadership'],
    image: '/images/strategy-team.jpg',
    published: true,
    title: { en: 'Purpose-led transition: strategy that sticks', nl: 'Doelgerichte transitie: strategie die blijft plakken' },
    excerpt: { en: 'How leadership teams can turn a vague purpose statement into a practical compass for decisions.', nl: 'Hoe leiderschapsteams een vaag purpose-statement omzetten in een praktisch kompas voor beslissingen.' },
    content: {
      en: [
        { type: 'paragraph', text: 'Most organisations have a purpose statement. Few use it as a decision-making tool. This gap is what we call the “purpose cliff”: a beautiful sentence on the wall that has no grip on daily trade-offs.' },
        { type: 'heading', text: 'From statement to compass' },
        { type: 'paragraph', text: 'The first step is to translate purpose into three strategic tensions. What will we always prioritise? What will we never sacrifice? What will we stop doing?' },
        { type: 'list', items: ['Make the purpose specific to your customer and employee moments', 'Connect it to investment and portfolio decisions', 'Use it as a hiring and promotion filter'] },
        { type: 'quote', text: 'Purpose is not a campaign. It is the quiet judge in every meeting room.', author: 'Daan van der Veen', role: 'Strategy Director' },
        { type: 'paragraph', text: 'When leadership uses purpose this way, it stops being marketing and becomes governance. Employees feel it. Customers sense it. And transitions become coherent rather than chaotic.' },
      ],
      nl: [
        { type: 'paragraph', text: 'De meeste organisaties hebben een purpose-statement. Weinigen gebruiken het als besluitvormingsinstrument. Deze kloof noemen wij de “purpose-afgrond”: een mooie zin aan de muur zonder greep op dagelijkse afwegingen.' },
        { type: 'heading', text: 'Van statement naar kompas' },
        { type: 'paragraph', text: 'De eerste stap is om purpose te vertalen naar drie strategische spanningen. Waar geven we altijd prioriteit aan? Waar offeren we nooit op? Wat stoppen we mee?' },
        { type: 'list', items: ['Maak de purpose specifiek voor klant- en medewerkermomenten', 'Koppel het aan investerings- en portfoliobeslissingen', 'Gebruik het als selectie- en promotiefilter'] },
        { type: 'quote', text: 'Purpose is geen campagne. Het is de stille rechter in elke vergaderzaal.', author: 'Daan van der Veen', role: 'Strategy Director' },
        { type: 'paragraph', text: 'Als het leiderschap purpose op deze manier gebruikt, wordt het geen marketing maar governance. Medewerkers voelen het. Klanten merken het. En transities worden samenhangend in plaats van chaotisch.' },
      ],
    },
  },
  {
    slug: 'brand-as-internal-platform',
    date: '2024-09-03',
    author: 'Lotte Dekker',
    authorRole: 'Brand Director',
    category: 'design',
    tags: ['brand', 'culture', 'alignment'],
    image: '/images/branding-docs.jpg',
    published: true,
    title: { en: 'Brand as an internal platform', nl: 'Merk als intern platform' },
    excerpt: { en: 'The strongest brand systems do not live in guidelines — they live in the tools people use every day.', nl: 'De sterkste merksystemen leven niet in richtlijnen — ze leven in de tools die mensen dagelijks gebruiken.' },
    content: {
      en: [
        { type: 'paragraph', text: 'A rebrand often ends with a PDF. Six months later the sales team has its own deck, the recruitment team another one, and the LinkedIn page looks like a different company.' },
        { type: 'heading', text: 'Systems, not ceremonies' },
        { type: 'paragraph', text: 'We design brand systems as platforms: templates, modules, rules and examples that live where work happens.' },
        { type: 'list', items: ['Slide systems with locked logic and flexible stories', 'Social kits that keep quality without bottlenecks', 'Naming and messaging tools for new propositions'] },
        { type: 'quote', text: 'A brand is only as strong as the worst PowerPoint it survives.', author: 'Lotte Dekker', role: 'Brand Director' },
        { type: 'paragraph', text: 'When brand becomes infrastructure, consistency stops being a compliance problem and becomes a creative advantage.' },
      ],
      nl: [
        { type: 'paragraph', text: 'Een rebrand eindigt vaak met een PDF. Zes maanden later heeft het salesteam zijn eigen deck, recruitment een ander, en de LinkedIn-pagina lijkt op een ander bedrijf.' },
        { type: 'heading', text: 'Systemen, geen ceremonies' },
        { type: 'paragraph', text: 'Wij ontwerpen merksystemen als platforms: templates, modules, regels en voorbeelden die leven waar het werk gebeurt.' },
        { type: 'list', items: ['Slidesystemen met vaste logica en flexibele verhalen', 'Social kits die kwaliteit behouden zonder bottlenecks', 'Naam- en messagingtools voor nieuwe proposities'] },
        { type: 'quote', text: 'Een merk is maar zo sterk als de slechtste PowerPoint die het overleeft.', author: 'Lotte Dekker', role: 'Brand Director' },
        { type: 'paragraph', text: 'Als merk infrastructuur wordt, houdt consistentie op een compliance-probleem te zijn en wordt het een creatief voordeel.' },
      ],
    },
  },
  {
    slug: 'merger-narrative',
    date: '2024-06-20',
    author: 'Sanne Jansen',
    authorRole: 'Communications Lead',
    category: 'transition',
    tags: ['merger', 'narrative', 'stakeholders'],
    image: '/images/business-plan.jpg',
    published: true,
    title: { en: 'The narrative that carries a merger', nl: 'Het verhaal dat een fusie draagt' },
    excerpt: { en: 'Why the best merger communications start with a shared story, not a slide deck.', nl: 'Waarom de beste fusiecommunicatie begint met een gedeeld verhaal, niet met een presentatie.' },
    content: {
      en: [
        { type: 'paragraph', text: 'Mergers fail when people fill the silence with fear. The antidote is a clear, repeated narrative that answers three questions: Why us? Why now? What stays the same?' },
        { type: 'heading', text: 'Answer before anxiety does' },
        { type: 'paragraph', text: 'We build merger narratives with leadership teams weeks before any public announcement. The goal is internal confidence before external launch.' },
        { type: 'list', items: ['Map stakeholder anxieties and decision moments', 'Co-create the story with the combined leadership team', 'Train managers to tell it in their own words'] },
        { type: 'quote', text: 'People do not resist change. They resist being changed.', author: 'Sanne Jansen', role: 'Communications Lead' },
        { type: 'paragraph', text: 'When employees recognise themselves in the narrative, they become carriers instead of critics.' },
      ],
      nl: [
        { type: 'paragraph', text: 'Fusies mislukken wanneer mensen de stilte vullen met angst. Het tegengif is een duidelijk, herhaald verhaal dat drie vragen beantwoordt: Waarom wij? Waarom nu? Wat blijft hetzelfde?' },
        { type: 'heading', text: 'Antwoord voordat angst dat doet' },
        { type: 'paragraph', text: 'Wij bouwen fusieverhalen met leiderschapsteams weken voordat een publieke aankondiging plaatsvindt. Het doel is intern vertrouwen vóór externe lancering.' },
        { type: 'list', items: ['In kaart brengen van bezorgdheden en beslismomenten per stakeholder', 'Het verhaal co-creëren met het gezamenlijke leiderschapsteam', 'Managers trainen om het in eigen woorden te vertellen'] },
        { type: 'quote', text: 'Mensen verzetten zich niet tegen verandering. Ze verzetten zich tegen veranderd worden.', author: 'Sanne Jansen', role: 'Communications Lead' },
        { type: 'paragraph', text: 'Wanneer medewerkers zichzelf herkennen in het verhaal, worden ze dragers in plaats van critici.' },
      ],
    },
  },
]

export function getInsightBySlug(slug: string): InsightPost | undefined {
  return insights.find((p) => p.slug === slug && p.published)
}

export function getAdjacentSlugs(slug: string): { prev?: string; next?: string } {
  const published = insights.filter((p) => p.published)
  const index = published.findIndex((p) => p.slug === slug)
  if (index === -1) return {}
  return {
    prev: published[index - 1]?.slug,
    next: published[index + 1]?.slug,
  }
}
