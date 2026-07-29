import { useState, useEffect, useSyncExternalStore } from 'react'
import { motion } from 'framer-motion'
import { Download, ArrowRight, Check } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'
import { trackEvent } from '../analytics'

const FORM_STORAGE_KEY = 'supadupa-guide-draft'
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface FormState {
  email: string
  name: string
  website: string // honeypot
  consent: boolean
}

const emptyForm: FormState = { email: '', name: '', website: '', consent: false }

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

export function GuideDownload() {
  const [t] = useTranslation()
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState('')
  const [statusError, setStatusError] = useState(false)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const saved = localStorage.getItem(FORM_STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        setForm((f) => ({ ...f, ...parsed, website: '' }))
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const { website, ...draft } = form
    localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(draft))
  }, [form])

  const validateEmail = (value: string) => {
    if (!value.trim()) return 'guide.emailRequired'
    if (!emailRegex.test(value)) return 'guide.emailInvalid'
    return ''
  }

  const validateName = (value: string) => {
    if (!value.trim()) return 'guide.nameRequired'
    return ''
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target
    const checked = type === 'checkbox' ? e.target.checked : undefined
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validate(name as keyof FormState, type === 'checkbox' ? String(checked) : value) }))
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validate(name as keyof FormState, value) }))
  }

  const validate = (name: keyof FormState, value: string) => {
    if (name === 'email') return validateEmail(value)
    if (name === 'name') return validateName(value)
    return ''
  }

  const validateForm = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {
      email: validateEmail(form.email),
      name: validateName(form.name),
      consent: !form.consent ? 'guide.consentRequired' : '',
    }
    setErrors(nextErrors)
    setTouched({ email: true, name: true, consent: true })
    return !Object.values(nextErrors).some(Boolean)
  }

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000'

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    window.URL.revokeObjectURL(url)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    if (form.website) {
      setSubmitted(true)
      setStatus(t('guide.thanks'))
      setStatusError(false)
      setForm(emptyForm)
      localStorage.removeItem(FORM_STORAGE_KEY)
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
        setStatus(t('guide.thanks'))
        setStatusError(false)
        setForm(emptyForm)
        setTouched({})
        trackEvent('Guide Download Submit', { page: window.location.pathname })
        localStorage.removeItem(FORM_STORAGE_KEY)
        return
      }

      const { website, consent, ...payload } = form
      const res = await fetch(`${apiUrl}/api/guide-download`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, consent: consent ? 'true' : 'false' }),
      })

      if (res.ok) {
        const blob = await res.blob()
        downloadBlob(blob, '5-questions-before-a-rebrand.pdf')
        setSubmitted(true)
        setStatus(t('guide.thanks'))
        setStatusError(false)
        setForm(emptyForm)
        setTouched({})
        trackEvent('Guide Download Submit', { page: window.location.pathname })
        localStorage.removeItem(FORM_STORAGE_KEY)
      } else {
        const data = await res.json().catch(() => ({}))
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
    <section className="bg-supa-lime py-20 md:py-32 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.45 : 0.6 }}
              className="inline-flex items-center gap-2 bg-supa-green text-supa-lime rounded-full px-4 py-2 text-sm font-semibold mb-6"
            >
              <Download className="w-4 h-4" />
              {t('guide.freeDownload')}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.45 : 0.7, delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold text-supa-green mb-6"
            >
              {t('guide.title')}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.45 : 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-supa-green/80 mb-8"
            >
              {t('guide.description')}
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: isMobile ? 0.45 : 0.6, delay: 0.3 }}
              className="space-y-3"
            >
              {(t('guide.bullets') as unknown as string[])?.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3 text-supa-green">
                  <Check className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              )) || (
                <>
                  <li className="flex items-start gap-3 text-supa-green">
                    <Check className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{Array.isArray(t('guide.bullets')) ? '' : t('guide.bullets')}</span>
                  </li>
                </>
              )}
            </motion.ul>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: isMobile ? 0.45 : 0.7, delay: 0.2 }}
            className="bg-white rounded-3xl p-6 md:p-10 shadow-xl"
          >
            <h3 className="text-xl md:text-2xl font-semibold text-supa-green mb-2">{t('guide.formTitle')}</h3>
            <p className="text-supa-text mb-6">{t('guide.formSubtitle')}</p>

            <div className="space-y-4">
              <div className="absolute opacity-0 left-[-9999px]" aria-hidden="true">
                <label htmlFor="guide-website">Website</label>
                <input
                  id="guide-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="guide-name" className="sr-only">{t('guide.nameLabel')}</label>
                <input
                  id="guide-name"
                  type="text"
                  name="name"
                  placeholder={t('guide.namePlaceholder')}
                  required
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full border rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-text/60 focus:outline-none focus:ring-2 focus:ring-supa-lime text-supa-green ${errors.name && touched.name ? 'border-red-500' : 'border-supa-grey'}`}
                />
                {errors.name && touched.name && (
                  <p className="text-red-600 text-sm">{errorText(errors.name)}</p>
                )}
              </div>

              <div className="space-y-1">
                <label htmlFor="guide-email" className="sr-only">{t('guide.emailLabel')}</label>
                <input
                  id="guide-email"
                  type="email"
                  name="email"
                  placeholder={t('guide.emailPlaceholder')}
                  required
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full border rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-text/60 focus:outline-none focus:ring-2 focus:ring-supa-lime text-supa-green ${errors.email && touched.email ? 'border-red-500' : 'border-supa-grey'}`}
                />
                {errors.email && touched.email && (
                  <p className="text-red-600 text-sm">{errorText(errors.email)}</p>
                )}
              </div>

              <div className="flex items-start gap-3">
                <input
                  id="guide-consent"
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                  className="mt-1 w-5 h-5 text-supa-green border-supa-grey rounded focus:ring-supa-lime"
                />
                <label htmlFor="guide-consent" className="text-sm text-supa-text">
                  {t('contact.consentText')}
                </label>
              </div>
              {errors.consent && touched.consent && (
                <p className="text-red-600 text-sm">{t('contact.consentRequired')}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group w-full bg-supa-green text-supa-lime rounded-pill px-6 py-4 font-semibold hover:bg-supa-lime hover:text-supa-green border border-supa-green transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.01]"
              >
                <span className="relative overflow-hidden">
                  <span className="block group-hover:-translate-y-full transition-transform duration-300">
                    {loading ? t('common.sending') : submitted ? t('guide.sent') : t('guide.cta')}
                  </span>
                  <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-300">
                    {loading ? t('common.sending') : submitted ? t('guide.sent') : t('guide.cta')}
                  </span>
                </span>
                {submitted ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
              </button>

              {status && (
                <p className={`text-sm mt-3 ${statusError ? 'text-red-600' : 'text-supa-green'}`} role="status" aria-live="polite">
                  {status}
                </p>
              )}
            </div>

            <p className="text-xs text-supa-text/70 mt-4">{t('guide.privacyNote')}</p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
