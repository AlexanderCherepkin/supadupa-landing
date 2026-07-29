import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Monitor, MapPin, Users, CalendarDays } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'
import { getFutureWorkshopDates } from '../data/workshop'
import { trackEvent } from '../analytics'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PARTICIPANT_MAX = 8

interface FormState {
  name: string
  email: string
  phone: string
  organization: string
  participants: number
  format: 'online' | 'in-person' | ''
  notes: string
  website: string // honeypot
  consent: boolean
  brief: File | null
}

const emptyForm: FormState = {
  name: '',
  email: '',
  phone: '',
  organization: '',
  participants: 6,
  format: '',
  notes: '',
  website: '',
  consent: false,
  brief: null,
}

function formatDateLong(date: string, lang: string) {
  return new Date(date).toLocaleDateString(lang === 'nl' ? 'nl-NL' : 'en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function WorkshopBooking() {
  const [t, lang] = useTranslation()
  const dates = getFutureWorkshopDates()
  const [selectedDateId, setSelectedDateId] = useState<string | null>(dates[0]?.id || null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')
  const [statusError, setStatusError] = useState(false)

  const selectedDate = dates.find((d) => d.id === selectedDateId) || null

  useEffect(() => {
    if (selectedDate && !selectedDate.availableOnline && form.format === 'online') {
      setForm((f) => ({ ...f, format: '' }))
    }
    if (selectedDate && !selectedDate.availableInPerson && form.format === 'in-person') {
      setForm((f) => ({ ...f, format: '' }))
    }
  }, [selectedDate, form.format])

  const validateField = (name: keyof FormState, value: unknown) => {
    if (name === 'name') {
      return typeof value === 'string' && value.trim() ? '' : 'workshopPage.booking.nameLabel'
    }
    if (name === 'email') {
      if (typeof value !== 'string' || !value.trim()) return 'workshopPage.booking.emailLabel'
      return emailRegex.test(value) ? '' : 'workshopPage.booking.emailLabel'
    }
    if (name === 'format') {
      return value ? '' : 'workshopPage.booking.formatLabel'
    }
    if (name === 'participants') {
      const num = Number(value)
      return num >= 1 && num <= PARTICIPANT_MAX ? '' : 'workshopPage.booking.participantsLabel'
    }
    return ''
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name as keyof FormState, type === 'checkbox' ? String(checked) : value) }))
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target
    if (files && files[0]) {
      const file = files[0]
      if (file.size > 10 * 1024 * 1024) {
        setStatus(t('workshopPage.booking.briefLabel') + ' — file too large (max 10 MB)')
        setStatusError(true)
        setForm((f) => ({ ...f, [name]: null }))
        return
      }
      setStatus('')
      setStatusError(false)
      setForm((f) => ({ ...f, [name]: file }))
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name as keyof FormState, value) }))
  }

  const validateForm = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {
      name: validateField('name', form.name),
      email: validateField('email', form.email),
      format: validateField('format', form.format),
      participants: validateField('participants', form.participants),
      consent: !form.consent ? 'workshopPage.booking.consentRequired' : '',
    }
    setErrors(nextErrors)
    setTouched({ name: true, email: true, format: true, participants: true, consent: true })
    return !Object.values(nextErrors).some(Boolean)
  }

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    if (!selectedDate) return

    if (form.website) {
      setStatus(t('workshopPage.booking.thanks'))
      setStatusError(false)
      setForm(emptyForm)
      setTimeout(() => setStatus(''), 5000)
      return
    }

    setLoading(true)
    setStatus('')
    setStatusError(false)

    try {
      const cmsEnabled = Boolean(import.meta.env.VITE_API_URL)
      if (!cmsEnabled) {
        // Demo fallback: simulate success without backend.
        await new Promise((resolve) => setTimeout(resolve, 700))
        setStatus(t('workshopPage.booking.thanks'))
        setStatusError(false)
        setForm(emptyForm)
        setTouched({})
        const fileInput = document.getElementById('workshop-brief') as HTMLInputElement | null
        if (fileInput) fileInput.value = ''
        trackEvent('Workshop Request Submit', { date: selectedDate.date, page: window.location.pathname })
        return
      }

      const { website, brief, consent, ...textPayload } = form
      const body = new FormData()
      Object.entries(textPayload).forEach(([key, value]) => body.append(key, String(value)))
      body.append('consent', consent ? 'true' : 'false')
      body.append('date', selectedDate.date)
      body.append('dateLabel', formatDateLong(selectedDate.date, lang))
      body.append('lang', lang)
      if (brief) body.append('brief', brief)
      const res = await fetch(`${apiUrl}/api/workshop`, {
        method: 'POST',
        body,
      })
      const data = await res.json()

      if (data.ok) {
        setStatus(t('workshopPage.booking.thanks'))
        setStatusError(false)
        setForm(emptyForm)
        setTouched({})
        const fileInput = document.getElementById('workshop-brief') as HTMLInputElement | null
        if (fileInput) fileInput.value = ''
        trackEvent('Workshop Request Submit', { date: selectedDate.date, page: window.location.pathname })
      } else {
        setStatus(data.error || t('common.somethingWrong'))
        setStatusError(true)
      }
    } catch {
      setStatus(t('common.backendError'))
      setStatusError(true)
    } finally {
      setLoading(false)
    }
  }

  const errorText = (key?: string) => {
    if (!key) return ''
    if (key === 'workshopPage.booking.nameLabel') return t('contact.nameRequired')
    if (key === 'workshopPage.booking.emailLabel') {
      const email = form.email.trim()
      return email ? t('contact.emailInvalid') : t('contact.emailRequired')
    }
    if (key === 'workshopPage.booking.formatLabel') return t('workshopPage.booking.formatLabel') + ' required'
    if (key === 'workshopPage.booking.participantsLabel') return `Please enter 1–${PARTICIPANT_MAX} participants`
    if (key === 'workshopPage.booking.consentRequired') return t('contact.consentRequired')
    return t(key as never)
  }

  return (
    <section id="workshop-booking" className="bg-supa-lime py-20 md:py-32 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="reveal">
            <h2 className="text-3xl md:text-5xl font-semibold text-supa-green mb-4">
              {t('workshopPage.booking.title')}
            </h2>
            <p className="text-lg md:text-xl text-supa-text mb-8">
              {t('workshopPage.booking.subtitle')}
            </p>

            {dates.length === 0 ? (
              <div className="bg-white rounded-3xl p-6 md:p-8">
                <h3 className="text-xl font-semibold text-supa-green mb-2">
                  {t('workshopPage.booking.noDates')}
                </h3>
                <p className="text-supa-text">{t('workshopPage.booking.noDatesText')}</p>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-sm font-semibold text-supa-green uppercase tracking-wider">
                  {t('workshopPage.booking.availableDates')}
                </p>
                {dates.map((date) => (
                  <button
                    key={date.id}
                    type="button"
                    onClick={() => setSelectedDateId(date.id)}
                    className={`w-full text-left rounded-3xl p-4 md:p-5 border transition-all ${
                      selectedDateId === date.id
                        ? 'bg-supa-green text-supa-lime border-supa-green shadow-lg'
                        : 'bg-white text-supa-green border-supa-grey hover:border-supa-green'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-lg">
                        {formatDateLong(date.date, lang)}
                      </span>
                      {selectedDateId === date.id && <Check className="w-5 h-5" />}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm opacity-80">
                      {date.availableOnline && (
                        <span className="inline-flex items-center gap-1">
                          <Monitor className="w-4 h-4" /> {t('workshopPage.booking.formatOnline')}
                        </span>
                      )}
                      {date.availableInPerson && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-4 h-4" /> {t('workshopPage.booking.formatInPerson')}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-4 h-4" /> {date.spots} spots
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-3xl p-6 md:p-10"
          >
            <div className="absolute opacity-0 left-[-9999px]" aria-hidden="true">
              <label htmlFor="workshop-website">Website</label>
              <input
                id="workshop-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-1">
                <label htmlFor="workshop-name" className="sr-only">
                  {t('workshopPage.booking.nameLabel')}
                </label>
                <input
                  id="workshop-name"
                  type="text"
                  name="name"
                  placeholder={t('workshopPage.booking.nameLabel')}
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.name && touched.name ? 'true' : 'false'}
                  aria-describedby={errors.name && touched.name ? 'workshop-name-error' : undefined}
                  className={`w-full border rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green ${errors.name && touched.name ? 'border-red-500' : 'border-supa-green'}`}
                />
                {errors.name && touched.name && <p id="workshop-name-error" className="text-red-600 text-sm" role="alert">{errorText(errors.name)}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="workshop-email" className="sr-only">
                  {t('workshopPage.booking.emailLabel')}
                </label>
                <input
                  id="workshop-email"
                  type="email"
                  name="email"
                  placeholder={t('workshopPage.booking.emailLabel')}
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.email && touched.email ? 'true' : 'false'}
                  aria-describedby={errors.email && touched.email ? 'workshop-email-error' : undefined}
                  className={`w-full border rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green ${errors.email && touched.email ? 'border-red-500' : 'border-supa-green'}`}
                />
                {errors.email && touched.email && <p id="workshop-email-error" className="text-red-600 text-sm" role="alert">{errorText(errors.email)}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-1">
                <label htmlFor="workshop-organization" className="sr-only">
                  {t('workshopPage.booking.organizationLabel')}
                </label>
                <input
                  id="workshop-organization"
                  type="text"
                  name="organization"
                  placeholder={t('workshopPage.booking.organizationLabel')}
                  value={form.organization}
                  onChange={handleChange}
                  className="w-full border border-supa-green rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="workshop-phone" className="sr-only">
                  {t('workshopPage.booking.phoneLabel')}
                </label>
                <input
                  id="workshop-phone"
                  type="tel"
                  name="phone"
                  placeholder={t('workshopPage.booking.phoneLabel')}
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full border border-supa-green rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-1">
                <label htmlFor="workshop-format" className="sr-only">
                  {t('workshopPage.booking.formatLabel')}
                </label>
                <select
                  id="workshop-format"
                  name="format"
                  value={form.format}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.format && touched.format ? 'true' : 'false'}
                  aria-describedby={errors.format && touched.format ? 'workshop-format-error' : undefined}
                  className={`w-full border rounded-pill min-h-12 px-5 py-3 bg-transparent focus:outline-none focus:ring-2 focus:ring-supa-green ${errors.format && touched.format ? 'border-red-500' : 'border-supa-green'}`}
                >
                  <option value="" disabled>{t('workshopPage.booking.formatLabel')}</option>
                  {selectedDate?.availableOnline && (
                    <option value="online">{t('workshopPage.booking.formatOnline')}</option>
                  )}
                  {selectedDate?.availableInPerson && (
                    <option value="in-person">{t('workshopPage.booking.formatInPerson')}</option>
                  )}
                </select>
                {errors.format && touched.format && <p id="workshop-format-error" className="text-red-600 text-sm" role="alert">{errorText(errors.format)}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="workshop-participants" className="sr-only">
                  {t('workshopPage.booking.participantsLabel')}
                </label>
                <input
                  id="workshop-participants"
                  type="number"
                  name="participants"
                  min={1}
                  max={PARTICIPANT_MAX}
                  placeholder={t('workshopPage.booking.participantsLabel')}
                  value={form.participants}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.participants && touched.participants ? 'true' : 'false'}
                  aria-describedby={errors.participants && touched.participants ? 'workshop-participants-error' : undefined}
                  className={`w-full border rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green ${errors.participants && touched.participants ? 'border-red-500' : 'border-supa-green'}`}
                />
                <p className="text-xs text-supa-text/80 mt-1">{t('workshopPage.booking.participantsHint')}</p>
                {errors.participants && touched.participants && <p id="workshop-participants-error" className="text-red-600 text-sm" role="alert">{errorText(errors.participants)}</p>}
              </div>
            </div>

            <div className="space-y-1 mb-4">
              <label htmlFor="workshop-notes" className="sr-only">
                {t('workshopPage.booking.notesLabel')}
              </label>
              <textarea
                id="workshop-notes"
                name="notes"
                rows={4}
                placeholder={t('workshopPage.booking.notesPlaceholder')}
                value={form.notes}
                onChange={handleChange}
                className="w-full border border-supa-green rounded-3xl px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green resize-none"
              />
            </div>

            <div className="space-y-1 mb-4">
              <label htmlFor="workshop-brief" className="text-sm text-supa-green/70">
                {t('workshopPage.booking.briefLabel')}
              </label>
              <input
                id="workshop-brief"
                type="file"
                name="brief"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-supa-green file:text-supa-lime file:font-semibold"
              />
            </div>

            <div className="flex items-start gap-3">
              <input
                id="workshop-consent"
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={handleChange}
                aria-invalid={errors.consent && touched.consent ? 'true' : 'false'}
                aria-describedby={errors.consent && touched.consent ? 'workshop-consent-error' : undefined}
                className="mt-1 w-5 h-5 text-supa-green border-supa-green rounded focus:ring-supa-green"
              />
              <label htmlFor="workshop-consent" className="text-sm text-supa-text">
                {t('contact.consentText')}
              </label>
            </div>
            {errors.consent && touched.consent && (
              <p id="workshop-consent-error" className="text-red-600 text-sm" role="alert">{t('contact.consentRequired')}</p>
            )}

            <p className="text-sm text-supa-text mb-6">{t('workshopPage.booking.privacyNote')}</p>

            <button
              type="submit"
              disabled={loading || !selectedDate}
              className="group w-full bg-supa-green text-supa-lime rounded-pill px-6 py-4 font-semibold hover:bg-supa-brown transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.01]"
            >
              <CalendarDays className="w-5 h-5" />
              {loading ? t('common.sending') : t('workshopPage.booking.submit')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {status && (
              <p className={`text-sm mt-4 ${statusError ? 'text-red-600' : 'text-supa-green'}`} role="status" aria-live="polite">
                {status}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
