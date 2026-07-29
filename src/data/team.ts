export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
  linkedIn?: string
}

export interface Milestone {
  year: string
  title: string
  description: string
}

export interface Value {
  title: string
  description: string
}

// Default team data is loaded from CMS at runtime.
export const team: TeamMember[] = [
  {
    id: 'daan',
    name: 'Daan van der Veen',
    role: 'Strategy Director',
    bio: 'Daan helps leadership teams find direction in transition. He believes clarity is the fastest form of strategy.',
    image: '/images/strategy-team.jpg',
    linkedIn: 'https://www.linkedin.com/in/example',
  },
  {
    id: 'lotte',
    name: 'Lotte Dekker',
    role: 'Brand Director',
    bio: 'Lotte builds brand systems that scale. From identity to internal platforms, she makes consistency feel effortless.',
    image: '/images/design-team.jpg',
    linkedIn: 'https://www.linkedin.com/in/example',
  },
  {
    id: 'sanne',
    name: 'Sanne Jansen',
    role: 'Communications Lead',
    bio: 'Sanne turns strategy into stories that move people. She specialises in merger, purpose and transition narratives.',
    image: '/images/business-plan.jpg',
    linkedIn: 'https://www.linkedin.com/in/example',
  },
  {
    id: 'tim',
    name: 'Tim Bos',
    role: 'Digital Director',
    bio: 'Tim bridges brand and digital. He designs experiences that make strategy tangible from the first click.',
    image: '/images/hartman.jpg',
    linkedIn: 'https://www.linkedin.com/in/example',
  },
  {
    id: 'marit',
    name: 'Marit Koster',
    role: 'Project Lead',
    bio: 'Marit keeps complex projects human. She balances timelines, teams and client expectations with calm precision.',
    image: '/images/brainstorming.jpg',
    linkedIn: 'https://www.linkedin.com/in/example',
  },
]

export const milestones: Milestone[] = [
  { year: '2015', title: 'Studio founded', description: 'Supa Dupa started as a small brand studio in Enschede.' },
  { year: '2018', title: 'Transition practice', description: 'We focused on organisations in change: mergers, scale-ups and legacy brands.' },
  { year: '2021', title: 'Strategy + digital', description: 'Digital execution became a core part of every brand programme.' },
  { year: '2024', title: 'International clients', description: 'Selected projects across the Netherlands, Germany and Belgium.' },
]

export const values: Value[] = [
  { title: 'Clarity first', description: 'We reduce complexity until the right direction becomes obvious.' },
  { title: 'Make it real', description: 'Strategy only matters when it shows up in decisions, tools and behaviour.' },
  { title: 'Move together', description: 'We work with our clients, not next to them. Alignment beats spectacle.' },
]
