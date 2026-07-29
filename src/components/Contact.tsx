import { useEffect, useState, useSyncExternalStore } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Phone, Globe, Mail, AtSign, MapPin } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'
import { trackEvent } from '../analytics'

const FORM_STORAGE_KEY = 'supadupa-contact-draft'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRegex = /^[\d\s\+\-\(\)\.]{7,}$/

function validateEmail(value: string) {
  if (!value) return 'contact.emailRequired'
  if (!emailRegex.test(value)) return 'contact.emailInvalid'
  return ''
}

function validatePhone(value: string) {
  if (!value) return ''
  return phoneRegex.test(value) ? '' : 'contact.phoneInvalid'
}

function useIsMobile() {
  return useSyncExternalStore(
    (callback) => {
      if (typeof window === 'undefined') return () => {}
      const mq = window.matchMedia('(pointer: coarse)')
      const listener = () => callback()
      mq.addEventListener('change', listener)
      return () => mq.removeEventListener('change', listener)
    },
    () => (typeof window !== 'undefined' ? window.matchMedia('(pointer: coarse)').matches : false),
    () => false
  )
}

interface FormState {
  name: string
  phone: string
  organization: string
  email: string
  message: string
  website: string // honeypot
  consent: boolean
  brief: File | null
  logo: File | null
}

const emptyForm: FormState = {
  name: '',
  phone: '',
  organization: '',
  email: '',
  message: '',
  website: '',
  consent: false,
  brief: null,
  logo: null,
}

export function Contact() {
  const [t, lang] = useTranslation()
  const isMobile = useIsMobile()
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState('')
  const [statusError, setStatusError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  // Restore draft from localStorage on mount.
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const saved = localStorage.getItem(FORM_STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        setForm((f) => ({ ...f, ...parsed, website: '' }))
      }
    } catch {
      // Ignore corrupt storage.
    }
  }, [])

  // Persist draft to localStorage on every change, excluding honeypot.
  useEffect(() => {
    if (typeof window === 'undefined') return
    const { website, ...draft } = form
    localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(draft))
  }, [form])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
      setForm((f) => ({ ...f, [name]: files[0] }))
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name as keyof FormState, value) }))
  }

  const validateField = (name: keyof FormState, value: string) => {
    if (name === 'email') return validateEmail(value)
    if (name === 'phone') return validatePhone(value)
    if (name === 'name' && !value.trim()) return 'contact.nameRequired'
    return ''
  }

  const validateForm = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {
      name: !form.name.trim() ? 'contact.nameRequired' : '',
      email: validateEmail(form.email),
      phone: validatePhone(form.phone),
      consent: !form.consent ? 'contact.consentRequired' : '',
    }
    setErrors(nextErrors)
    setTouched({ name: true, email: true, phone: true, consent: true })
    return !Object.values(nextErrors).some(Boolean)
  }

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    // Honeypot trap: if a bot filled the hidden field, silently "succeed".
    if (form.website) {
      setSubmitted(true)
      setStatus(t('common.thanksContact'))
      setStatusError(false)
      setForm(emptyForm)
      if (typeof window !== 'undefined') localStorage.removeItem(FORM_STORAGE_KEY)
      setTimeout(() => {
        setSubmitted(false)
        setStatus('')
      }, 5000)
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
        setSubmitted(true)
        setStatus(t('common.thanksContact'))
        setStatusError(false)
        setForm(emptyForm)
        setTouched({})
        trackEvent('Contact Form Submit', { page: window.location.pathname })
        if (typeof window !== 'undefined') localStorage.removeItem(FORM_STORAGE_KEY)
        return
      }

      const { website, brief, logo, consent, ...textPayload } = form
      const body = new FormData()
      Object.entries(textPayload).forEach(([key, value]) => body.append(key, String(value)))
      body.append('consent', consent ? 'true' : 'false')
      if (brief) body.append('brief', brief)
      if (logo) body.append('logo', logo)
      body.append('lang', lang)
      const res = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        body,
      })
      const data = await res.json()

      if (data.ok) {
        setSubmitted(true)
        setStatus(data.message)
        setStatusError(false)
        setForm(emptyForm)
        setTouched({})
        trackEvent('Contact Form Submit', { page: window.location.pathname })
        if (typeof window !== 'undefined') localStorage.removeItem(FORM_STORAGE_KEY)
      } else {
        setStatus(data.error || t('common.somethingWrong'))
        setStatusError(true)
      }
    } catch {
      setStatus(t('common.backendError'))
      setStatusError(true)
    } finally {
      setLoading(false)
      if (!statusError) {
        setTimeout(() => {
          setSubmitted(false)
          setStatus('')
        }, 5000)
      }
    }
  }

  const errorText = (key?: string) => (key ? t(key as never) : '')

  return (
    <section id="get-in-touch" className="bg-supa-green text-white py-24 md:py-40 px-4 md:px-6 overflow-hidden"
    >
      <div className="relative w-full overflow-hidden py-6 mb-12 md:mb-20">
        <div className="marquee-track animate-marquee">
          {[...Array(4)].map((_, set) => (
            <span
              key={set}
              className="text-supa-lime text-marquee-mobile md:text-marquee font-bold whitespace-nowrap mx-8"
            >
              {t('contact.marquee')}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.45 : 0.7 }}
              className="text-3xl md:text-5xl lg:text-6xl font-semibold mb-6"
            >
              {t('contact.title')}
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.45 : 0.7, delay: 0.1 }}
              className="text-lg md:text-xl text-white/80 max-w-xl mb-10"
            >
              {t('contact.description')}
            </motion.p>

            <motion.button
              type="button"
              onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.45 : 0.7, delay: 0.2 }}
              className="group inline-flex items-center gap-3 bg-supa-lime text-supa-green rounded-pill px-6 py-4 font-semibold hover:bg-white hover:scale-105 transition-all"
            >
              <span className="relative overflow-hidden">
                <span className="block group-hover:-translate-y-full transition-transform duration-300">{t('contact.ctaPrimary')}</span>
                <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">{t('contact.ctaPrimary')}</span>
              </span>
              <span className="text-sm font-medium">{t('contact.ctaSecondary')}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <div className="grid sm:grid-cols-2 gap-8 mt-16">
              <a href="tel:+31532340188" className="flex items-start gap-3 group p-2 -m-2 rounded-xl hover:bg-white/5 transition-colors"
              >
                <Phone className="w-5 h-5 text-supa-lime mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-wider mb-1">{t('contact.phoneLabel')}</p>
                  <p className="text-xl font-semibold group-hover:text-supa-lime transition-colors">+31 53 234 0188</p>
                </div>
              </a>

              <a href="https://www.linkedin.com/company/supadupanl/" className="flex items-start gap-3 group p-2 -m-2 rounded-xl hover:bg-white/5 transition-colors"
              >
                <Globe className="w-5 h-5 text-supa-lime mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-wider mb-1">{t('contact.linkedinLabel')}</p>
                  <p className="text-xl font-semibold group-hover:text-supa-lime transition-colors">@SupaDupaNL</p>
                </div>
              </a>

              <a href="mailto:hello@supadupa.nl" className="flex items-start gap-3 group p-2 -m-2 rounded-xl hover:bg-white/5 transition-colors"
              >
                <Mail className="w-5 h-5 text-supa-lime mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-wider mb-1">{t('contact.emailLabel')}</p>
                  <p className="text-xl font-semibold group-hover:text-supa-lime transition-colors">hello@supadupa.nl</p>
                </div>
              </a>

              <a href="https://www.instagram.com/supadupanl/" className="flex items-start gap-3 group p-2 -m-2 rounded-xl hover:bg-white/5 transition-colors"
              >
                <AtSign className="w-5 h-5 text-supa-lime mt-1 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-wider mb-1">{t('contact.instagramLabel')}</p>
                  <p className="text-xl font-semibold group-hover:text-supa-lime transition-colors">@SupaDupaNL</p>
                </div>
              </a>

              <div className="flex items-start gap-3 sm:col-span-2 p-2 -m-2">
                <MapPin className="w-5 h-5 text-supa-lime mt-1" />
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-wider mb-1">{t('contact.locationLabel')}</p>
                  <p className="text-xl font-semibold">Rigtersbleek-Zandvoort 10 7521 BE Enschede</p>
                </div>
              </div>
            </div>
          </div>

          <motion.form
            id="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: isMobile ? 0.45 : 0.7, delay: 0.2 }}
            className="bg-white rounded-3xl p-6 md:p-10 text-supa-purple"
          >
            <h4 className="text-xl md:text-2xl font-semibold mb-6">{t('contact.formTitle')}</h4>

            <div className="space-y-3">
              {/* Honeypot field: hidden from humans, attractive to bots. */}
              <div className="absolute opacity-0 left-[-9999px]" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-name" className="sr-only">{t('contact.formNameLabel')}</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder={t('contact.namePlaceholder')}
                  required
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.name && touched.name ? 'true' : 'false'}
                  aria-describedby={errors.name && touched.name ? 'contact-name-error' : undefined}
                  className={`w-full border rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-purple/60 focus:outline-none focus:ring-2 focus:ring-supa-lime ${errors.name && touched.name ? 'border-red-500' : 'border-supa-purple'}`}
                />
                {errors.name && touched.name && (
                  <p id="contact-name-error" className="text-red-600 text-sm" role="alert">{errorText(errors.name)}</p>
                )}
              </div>
              <div className="space-y-1">
                <label htmlFor="contact-phone" className="sr-only">{t('contact.formPhoneLabel')}</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder={t('contact.phonePlaceholder')}
                  value={form.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.phone && touched.phone ? 'true' : 'false'}
                  aria-describedby={errors.phone && touched.phone ? 'contact-phone-error' : undefined}
                  className={`w-full border rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-purple/60 focus:outline-none focus:ring-2 focus:ring-supa-lime ${errors.phone && touched.phone ? 'border-red-500' : 'border-supa-purple'}`}
                />
                {errors.phone && touched.phone && (
                  <p id="contact-phone-error" className="text-red-600 text-sm" role="alert">{errorText(errors.phone)}</p>
                )}
              </div>
              <div className="space-y-1">
                <label htmlFor="contact-organization" className="sr-only">{t('contact.formOrganizationLabel')}</label>
                <input
                  id="contact-organization"
                  type="text"
                  name="organization"
                  placeholder={t('contact.organizationPlaceholder')}
                  value={form.organization}
                  onChange={handleChange}
                  className="w-full border border-supa-purple rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-purple/60 focus:outline-none focus:ring-2 focus:ring-supa-lime"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="contact-email" className="sr-only">{t('contact.formEmailLabel')}</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder={t('contact.emailPlaceholder')}
                  required
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.email && touched.email ? 'true' : 'false'}
                  aria-describedby={errors.email && touched.email ? 'contact-email-error' : undefined}
                  className={`w-full border rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-purple/60 focus:outline-none focus:ring-2 focus:ring-supa-lime ${errors.email && touched.email ? 'border-red-500' : 'border-supa-purple'}`}
                />
                {errors.email && touched.email && (
                  <p id="contact-email-error" className="text-red-600 text-sm" role="alert">{errorText(errors.email)}</p>
                )}
              </div>
              <div className="space-y-1">
                <label htmlFor="contact-message" className="sr-only">{t('contact.formMessageLabel')}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder={t('contact.messagePlaceholder')}
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full border border-supa-purple rounded-3xl px-5 py-3 bg-transparent placeholder:text-supa-purple/60 focus:outline-none focus:ring-2 focus:ring-supa-lime resize-none"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  id="contact-consent"
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                  aria-invalid={errors.consent && touched.consent ? 'true' : 'false'}
                  aria-describedby={errors.consent && touched.consent ? 'contact-consent-error' : undefined}
                  className="mt-1 w-5 h-5 text-supa-green border-supa-purple rounded focus:ring-supa-lime"
                />
                <label htmlFor="contact-consent" className="text-sm text-supa-purple/80">
                  {t('contact.consentText')}
                </label>
              </div>
              {errors.consent && touched.consent && (
                <p id="contact-consent-error" className="text-red-600 text-sm" role="alert">{t('contact.consentRequired')}</p>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="contact-brief" className="text-sm text-supa-purple/70">Attach a brief (PDF, DOC, max 10 MB)</label>
                  <input
                    id="contact-brief"
                    type="file"
                    name="brief"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-supa-green file:text-supa-lime file:font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="contact-logo" className="text-sm text-supa-purple/70">Attach a logo (PNG, JPG, SVG, max 10 MB)</label>
                  <input
                    id="contact-logo"
                    type="file"
                    name="logo"
                    accept="image/png,image/jpeg,image/svg+xml"
                    onChange={handleFileChange}
                    className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-supa-green file:text-supa-lime file:font-semibold"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group w-full bg-supa-lime text-supa-green rounded-pill px-6 py-4 font-semibold hover:bg-supa-green hover:text-supa-lime transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.01]"
              >
                <span className="relative overflow-hidden">
                  <span className="block group-hover:-translate-y-full transition-transform duration-300">{loading ? t('common.sending') : submitted ? t('common.thanksContact') : t('common.sendMessage')}</span>
                  <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">{loading ? t('common.sending') : submitted ? t('common.thanksContact') : t('common.sendMessage')}</span>
                </span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              {status && (
                <p className={`text-sm mt-3 ${statusError ? 'text-red-600' : 'text-supa-green'}`} role="status" aria-live="polite">
                  {status}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
