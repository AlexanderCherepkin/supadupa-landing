import { cases as fallbackCases } from './cases'
import { insights as fallbackInsights } from './insights'
import { careerPositions as fallbackCareers } from './careers'
import { team as fallbackTeam, milestones as fallbackMilestones, values as fallbackValues } from './team'
import { testimonials as fallbackTestimonials } from './testimonials'
import { getWorkshopDates as getFallbackWorkshopDates } from './workshop'

const API_URL = import.meta.env.VITE_API_URL

async function fetchJson<T>(path: string): Promise<T> {
  if (!API_URL) {
    throw new Error('CMS API URL not configured; using built-in fallback data.')
  }
  const res = await fetch(`${API_URL}/api/content${path}`)
  if (!res.ok) throw new Error(`Failed to load ${path}: ${res.status}`)
  return res.json() as T
}

export async function loadCases() {
  return fetchJson<any[]>('/cases').catch(() => fallbackCases)
}

export async function loadInsights() {
  return fetchJson<any[]>('/insights').catch(() => fallbackInsights)
}

export async function loadCareers() {
  return fetchJson<any[]>('/careers').catch(() => fallbackCareers)
}

export async function loadTeam() {
  return fetchJson<{ team: any[]; milestones: any[]; values: any[] }>('/team').catch(() => ({
    team: fallbackTeam,
    milestones: fallbackMilestones,
    values: fallbackValues,
  }))
}

export async function loadTestimonials() {
  return fetchJson<any[]>('/testimonials').catch(() => fallbackTestimonials)
}

export async function loadWorkshopDates() {
  return fetchJson<any[]>('/workshop-dates').catch(() => getFallbackWorkshopDates())
}
