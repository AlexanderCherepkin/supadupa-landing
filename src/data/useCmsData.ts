import { useEffect, useState, useRef } from 'react'
import { loadCases, loadInsights, loadCareers, loadTeam, loadTestimonials, loadWorkshopDates } from './cms'

interface CmsData {
  cases: any[]
  insights: any[]
  careers: any[]
  team: any[]
  milestones: any[]
  values: any[]
  testimonials: any[]
  workshopDates: any[]
  loading: boolean
  error: string | null
}

let cache: Partial<CmsData> | null = null

export function useCmsData(): CmsData {
  const [data, setData] = useState<CmsData>({
    cases: cache?.cases ?? [],
    insights: cache?.insights ?? [],
    careers: cache?.careers ?? [],
    team: cache?.team ?? [],
    milestones: cache?.milestones ?? [],
    values: cache?.values ?? [],
    testimonials: cache?.testimonials ?? [],
    workshopDates: cache?.workshopDates ?? [],
    loading: !cache,
    error: null,
  })
  const fetched = useRef(false)

  useEffect(() => {
    if (fetched.current || cache) {
      if (cache && data.loading) setData((d) => ({ ...d, loading: false }))
      return
    }
    fetched.current = true

    Promise.all([
      loadCases(),
      loadInsights(),
      loadCareers(),
      loadTeam(),
      loadTestimonials(),
      loadWorkshopDates(),
    ])
      .then(([cases, insights, careers, teamData, testimonials, workshopDates]) => {
        const next: Partial<CmsData> = {
          cases,
          insights,
          careers,
          team: teamData.team,
          milestones: teamData.milestones,
          values: teamData.values,
          testimonials,
          workshopDates,
        }
        cache = next
        setData((d) => ({
          ...d,
          ...next,
          loading: false,
          error: null,
        }))
      })
      .catch((err) => {
        setData((d) => ({ ...d, loading: false, error: err.message }))
      })
  }, [])

  return data
}

export function clearCmsCache() {
  cache = null
}
