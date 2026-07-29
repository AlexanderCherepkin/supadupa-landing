export type CareerType = 'full-time' | 'part-time' | 'freelance' | 'internship'
export type CareerLevel = 'senior' | 'medior' | 'junior' | 'open'

export interface CareerPosition {
  id: string
  slug: string
  type: CareerType
  level: CareerLevel
  location: string
  published: boolean
  title: { en: string; nl: string }
  about: { en: string; nl: string }
  responsibilities: { en: string[]; nl: string[] }
  requirements: { en: string[]; nl: string[] }
  niceToHave?: { en: string[]; nl: string[] }
}

// Default career positions are loaded from CMS at runtime.
export const careerPositions: CareerPosition[] = [
  {
    id: 'career-strategist',
    slug: 'senior-brand-strategist',
    type: 'full-time',
    level: 'senior',
    location: 'Enschede / hybrid',
    published: true,
    title: { en: 'Senior Brand Strategist', nl: 'Senior Brand Strategist' },
    about: {
      en: 'You lead strategy projects for organisations in transition. From purpose and positioning to narrative and implementation, you turn complex stakeholder realities into clear, actionable direction.',
      nl: 'Jij leidt strategieprojecten voor organisaties in transitie. Van purpose en positionering tot verhaal en implementatie: je maakt complexe stakeholderrealiteiten helder en actiegericht.',
    },
    responsibilities: {
      en: ['Lead discovery and strategy workshops', 'Translate research into positioning, narrative and activation plans', 'Coach junior strategists and facilitate client teams'],
      nl: ['Leid discovery- en strategieworkshops', 'Vertaal onderzoek naar positionering, verhaal en activatieplannen', 'Coach junior strategen en faciliteer clientteams'],
    },
    requirements: {
      en: ['7+ years in brand or organisational strategy', 'Strong facilitation and storytelling skills', 'Fluent in English; Dutch is a strong plus'],
      nl: ['7+ jaar ervaring in merk- of organisatiestrategie', 'Sterke faciliterende en storytellingvaardigheden', 'Vloeiend Engels; Nederlands is een sterke pré'],
    },
    niceToHave: {
      en: ['Experience with mergers, scale-ups or public-sector transitions', 'Background in design, communications or change management'],
      nl: ['Ervaring met fusies, scale-ups of publieke transitie', 'Achtergrond in design, communicatie of changemanagement'],
    },
  },
  {
    id: 'career-designer',
    slug: 'brand-designer',
    type: 'full-time',
    level: 'medior',
    location: 'Enschede / hybrid',
    published: true,
    title: { en: 'Brand Designer', nl: 'Brand Designer' },
    about: {
      en: 'You shape visual identities and brand systems that work in the real world: from key visuals to templates, social assets and digital experiences.',
      nl: 'Jij vormt visuele identiteiten en merksystemen die werken in de praktijk: van key visuals tot templates, social assets en digitale experiences.',
    },
    responsibilities: {
      en: ['Design identity systems and campaign assets', 'Build scalable templates and toolkits', 'Collaborate with strategists and developers'],
      nl: ['Ontwerp identiteitssystemen en campagne-assets', 'Bouw schaalbare templates en toolkits', 'Samenwerken met strategen en developers'],
    },
    requirements: {
      en: ['4+ years of brand design experience', 'Strong portfolio showing identity and system work', 'Proficient in Figma and Adobe Creative Suite'],
      nl: ['4+ jaar ervaring als brand designer', 'Sterk portfolio met identiteits- en systeemwerk', 'Vaardig in Figma en Adobe Creative Suite'],
    },
    niceToHave: {
      en: ['Motion or 3D skills', 'Experience with design systems for web or product teams'],
      nl: ['Motion- of 3D-vaardigheden', 'Ervaring met designsystems voor web- of productteams'],
    },
  },
  {
    id: 'career-project-manager',
    slug: 'strategy-project-manager',
    type: 'full-time',
    level: 'medior',
    location: 'Enschede / hybrid',
    published: true,
    title: { en: 'Strategy Project Manager', nl: 'Strategy Project Manager' },
    about: {
      en: 'You keep complex brand and transition projects on track. You balance client expectations, team capacity and creative ambition without losing sight of the human side.',
      nl: 'Jij houdt complexe merk- en transitieprojecten op koers. Je balanceert clientverwachtingen, teamcapaciteit en creatieve ambitie zonder het menselijke aspect uit het oog te verliezen.',
    },
    responsibilities: {
      en: ['Plan and run multi-disciplinary projects', 'Manage client relationships and approvals', 'Guard scope, budget and timeline'],
      nl: ['Plan en begeleid multidisciplinaire projecten', 'Beheer clientrelaties en approvals', 'Bewaak scope, budget en timeline'],
    },
    requirements: {
      en: ['5+ years in project or account management', 'Experience in brand, agency or consulting environments', 'Excellent Dutch and English communication'],
      nl: ['5+ jaar ervaring als project- of accountmanager', 'Ervaring in merk-, bureau- of consultancy-omgevingen', 'Uitstekende Nederlandse en Engelse communicatie'],
    },
    niceToHave: {
      en: ['Familiarity with strategy and design processes', 'Certification in agile or change management'],
      nl: ['Kennis van strategie- en designprocessen', 'Certificering in agile of changemanagement'],
    },
  },
]

export function getCareerBySlug(slug: string): CareerPosition | undefined {
  return careerPositions.find((p) => p.slug === slug && p.published)
}
