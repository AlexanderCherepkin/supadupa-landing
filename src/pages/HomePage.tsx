import { useEffect, lazy, Suspense } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { AmbitionMarquee } from '../components/AmbitionMarquee'
import { SEO } from '../components/SEO'

const WorkSlider = lazy(() => import('../components/WorkSlider').then((m) => ({ default: m.WorkSlider })))
const Transformation = lazy(() => import('../components/Transformation').then((m) => ({ default: m.Transformation })))
const Updates = lazy(() => import('../components/Updates').then((m) => ({ default: m.Updates })))
const Impact = lazy(() => import('../components/Impact').then((m) => ({ default: m.Impact })))
const GuideDownload = lazy(() => import('../components/GuideDownload').then((m) => ({ default: m.GuideDownload })))
const Contact = lazy(() => import('../components/Contact').then((m) => ({ default: m.Contact })))

export function HomePage() {
  const [searchParams] = useSearchParams()

  useEffect(() => {
    if (searchParams.get('contact') === '1') {
      const target = document.getElementById('get-in-touch')
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [searchParams])

  return (
    <>
      <SEO
        title="Strategic brand agency for organisations in transition"
        titleTemplate="Supa Dupa"
        description="Supa Dupa helps leadership teams shape direction, guide transition, and turn strategy into stories that move people. Let's build good companies."
        canonicalPath="/"
        ogImage="/images/brainstorming.jpg"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Supa Dupa',
          url: '/',
          logo: '/favicon.svg',
          image: '/images/brainstorming.jpg',
          description:
            'Supa Dupa helps leadership teams shape direction, guide transition, and turn strategy into stories that move people.',
          slogan: "Let's build good companies.",
          sameAs: [
            'https://www.linkedin.com/company/supadupanl/',
            'https://www.instagram.com/supadupanl/',
          ],
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+31-53-234-0188',
            contactType: 'sales',
            availableLanguage: ['English', 'Dutch'],
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Rigtersbleek-Zandvoort 10',
            addressLocality: 'Enschede',
            postalCode: '7521 BE',
            addressCountry: 'NL',
          },
        }}
      />
      <Hero />
      <Suspense fallback={<div className="h-[80vh] w-full bg-supa-green" />}>
        <WorkSlider />
      </Suspense>
      <AmbitionMarquee />
      <Suspense fallback={null}>
        <Transformation />
      </Suspense>
      <Suspense fallback={null}>
        <Updates />
      </Suspense>
      <Suspense fallback={null}>
        <Impact />
      </Suspense>
      <Suspense fallback={null}>
        <GuideDownload />
      </Suspense>
      <Suspense fallback={null}>
        <Contact />
      </Suspense>
    </>
  )
}
