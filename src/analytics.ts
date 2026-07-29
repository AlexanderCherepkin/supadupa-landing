type PlausibleEvent =
  | 'Contact Form Submit'
  | 'Career Application Submit'
  | 'Workshop Request Submit'
  | 'Guide Download Submit'
  | 'Search Open'
  | 'Search Select'
  | 'Calendly Open'
  | 'Page Not Found'
  | 'pageview'

interface PlausibleWindow extends Window {
  plausible?: (event: PlausibleEvent, options?: { props?: Record<string, string | number> }) => void
}

export function trackEvent(event: PlausibleEvent, props?: Record<string, string | number>) {
  if (typeof window === 'undefined') return
  const plausible = (window as PlausibleWindow).plausible
  if (typeof plausible === 'function') {
    try {
      plausible(event, props ? { props } : undefined)
    } catch {
      // Ignore analytics errors to avoid breaking user flow.
    }
  }
}

export function trackPageview() {
  if (typeof window === 'undefined') return
  const plausible = (window as PlausibleWindow).plausible
  if (typeof plausible === 'function') {
    try {
      plausible('pageview')
    } catch {
      // Ignore.
    }
  }
}
