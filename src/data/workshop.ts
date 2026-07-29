export interface WorkshopDate {
  id: string
  date: string
  availableOnline: boolean
  availableInPerson: boolean
  spots: number
  note?: string
}

// Default workshop dates are loaded from CMS at runtime.
function futureDate(offsetMonths: number, day: number): string {
  const d = new Date()
  d.setMonth(d.getMonth() + offsetMonths)
  d.setDate(day)
  return d.toISOString().split('T')[0]
}

const FALLBACK_DATES: WorkshopDate[] = [
  { id: 'ws-sep-online', date: futureDate(1, 12), availableOnline: true, availableInPerson: false, spots: 8, note: 'Online session, 09:30–12:30 CET' },
  { id: 'ws-oct-hybrid', date: futureDate(2, 8), availableOnline: true, availableInPerson: true, spots: 12, note: 'Hybrid: Enschede studio + online' },
  { id: 'ws-nov-online', date: futureDate(3, 14), availableOnline: true, availableInPerson: false, spots: 10, note: 'Online session, 09:30–12:30 CET' },
  { id: 'ws-jan-person', date: futureDate(5, 21), availableOnline: false, availableInPerson: true, spots: 14, note: 'In-person at Enschede studio' },
]

function generateId(date: string, index: number): string {
  return `ws-${date}-${index}`
}

function parseEnvDates(): WorkshopDate[] {
  const raw = import.meta.env.VITE_WORKSHOP_DATES
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item) => typeof item.date === 'string')
      .map((item, index) => ({
        id: item.id || generateId(item.date, index),
        date: item.date,
        availableOnline: Boolean(item.availableOnline),
        availableInPerson: Boolean(item.availableInPerson),
        spots: typeof item.spots === 'number' && item.spots > 0 ? item.spots : 8,
        note: item.note,
      }))
  } catch {
    console.warn('VITE_WORKSHOP_DATES is not valid JSON, using fallback dates.')
    return []
  }
}

let cmsDates: WorkshopDate[] = []

export function setWorkshopDates(dates: WorkshopDate[]) {
  cmsDates = dates
}

export function getWorkshopDates(): WorkshopDate[] {
  const envDates = parseEnvDates()
  if (envDates.length > 0) return envDates
  if (cmsDates.length > 0) return cmsDates
  return FALLBACK_DATES
}

export function getFutureWorkshopDates(): WorkshopDate[] {
  const today = new Date().toISOString().split('T')[0]
  return getWorkshopDates().filter((d) => d.date >= today)
}
