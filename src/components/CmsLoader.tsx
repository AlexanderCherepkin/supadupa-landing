import { useEffect } from 'react'
import { useCmsData } from '../data/useCmsData'
import { setWorkshopDates } from '../data/workshop'
import { cases } from '../data/cases'
import { insights } from '../data/insights'
import { careerPositions } from '../data/careers'
import { team, milestones, values } from '../data/team'
import { testimonials } from '../data/testimonials'

export function CmsLoader() {
  const { cases: cmsCases, insights: cmsInsights, careers: cmsCareers, team: cmsTeam, milestones: cmsMilestones, values: cmsValues, testimonials: cmsTestimonials, workshopDates: cmsWorkshopDates, loading } = useCmsData()

  useEffect(() => {
    if (loading) return
    if (cmsCases.length > 0) {
      cases.length = 0
      cases.push(...cmsCases)
    }
    if (cmsInsights.length > 0) {
      insights.length = 0
      insights.push(...cmsInsights)
    }
    if (cmsCareers.length > 0) {
      careerPositions.length = 0
      careerPositions.push(...cmsCareers)
    }
    if (cmsTeam.length > 0) {
      team.length = 0
      team.push(...cmsTeam)
    }
    if (cmsMilestones.length > 0) {
      milestones.length = 0
      milestones.push(...cmsMilestones)
    }
    if (cmsValues.length > 0) {
      values.length = 0
      values.push(...cmsValues)
    }
    if (cmsTestimonials.length > 0) {
      testimonials.length = 0
      testimonials.push(...cmsTestimonials)
    }
    if (cmsWorkshopDates.length > 0) {
      setWorkshopDates(cmsWorkshopDates)
    }
  }, [loading, cmsCases, cmsInsights, cmsCareers, cmsTeam, cmsMilestones, cmsValues, cmsTestimonials, cmsWorkshopDates])

  return null
}
