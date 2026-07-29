export interface Testimonial {
  quote: string
  author: string
  role: string
  logo: string
}

// Default testimonials are loaded from CMS at runtime.
export const testimonials: Testimonial[] = [
  {
    quote: 'Supa Dupa helped us turn a complex family history into one clear story. That story now drives every investor and employee conversation.',
    author: 'Marieke Haafkes',
    role: 'CEO, Haafkes',
    logo: '/images/haafkes.jpg',
  },
  {
    quote: 'The identity finally reflects the quality we have been building for decades. Our project enquiries grew immediately.',
    author: 'Erik Marcellinus',
    role: 'Managing Director, Marcellinus',
    logo: '/images/marcellinus.jpg',
  },
  {
    quote: 'During the merger, their narrative work kept residents, employees and municipalities aligned. That made the difference.',
    author: 'Jeroen van Dijk',
    role: 'Programme Director, Nieuwe Weme',
    logo: '/images/nieuweweme.jpg',
  },
  {
    quote: 'Our website now sells the conversation before we pick up the phone. Qualified leads doubled in the first quarter.',
    author: 'Jeroen Hartman',
    role: 'Commercial Director, Hartman',
    logo: '/images/hartman.jpg',
  },
]
