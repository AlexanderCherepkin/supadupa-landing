import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, MapPin, Clock, BarChart3, Check, X } from 'lucide-react'
import { careerPositions, type CareerPosition } from '../data/careers'
import { useTranslation } from '../i18n/useTranslation'
import { SEO } from '../components/SEO'
import { Image } from '../components/Image'
import { extractLangFromPath } from '../i18n/LanguageContext'
import { trackEvent } from '../analytics'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface ApplicationForm {
  name: string
  email: string
  phone: string
  portfolio: string
  motivation: string
  cv: string
  website: string // honeypot
  consent: boolean
  cvFile: File | null
  portfolioFile: File | null
}

const emptyForm: ApplicationForm = {
  name: '',
  email: '',
  phone: '',
  portfolio: '',
  motivation: '',
  cv: '',
  website: '',
  consent: false,
  cvFile: null,
  portfolioFile: null,
}

export function CareersPage() {
  const [t, lang] = useTranslation()
  const { pathname } = useLocation()
  const pathLang = extractLangFromPath(pathname) || 'en'
  const langPrefix = pathLang === 'en' ? '' : '/nl'

  const [selectedRole, setSelectedRole] = useState<CareerPosition | null>(null)
  const [form, setForm] = useState<ApplicationForm>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof ApplicationForm, string>>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')
  const [statusError, setStatusError] = useState(false)

  const openPositions = careerPositions.filter((p) => p.published)

  const validateField = (name: keyof ApplicationForm, value: string) => {
    if (name === 'name' && !value.trim()) return 'careersPage.validation.nameRequired'
    if (name === 'email') {
      if (!value.trim()) return 'careersPage.validation.emailRequired'
      if (!emailRegex.test(value)) return 'careersPage.validation.emailInvalid'
    }
    if (name === 'motivation' && !value.trim()) return 'careersPage.validation.motivationRequired'
    return ''
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name as keyof ApplicationForm, type === 'checkbox' ? String(checked) : value) }))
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
    setErrors((prev) => ({ ...prev, [name]: validateField(name as keyof ApplicationForm, value) }))
  }

  const validateForm = () => {
    const nextErrors: Partial<Record<keyof ApplicationForm, string>> = {
      name: validateField('name', form.name),
      email: validateField('email', form.email),
      motivation: validateField('motivation', form.motivation),
      consent: !form.consent ? 'careersPage.validation.consentRequired' : '',
    }
    setErrors(nextErrors)
    setTouched({ name: true, email: true, motivation: true, consent: true })
    return !Object.values(nextErrors).some(Boolean)
  }

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000'

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    if (!selectedRole) return

    if (form.website) {
      setStatus(t('careersPage.form.thanks'))
      setStatusError(false)
      setForm(emptyForm)
      setSelectedRole(null)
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
        setStatus(t('careersPage.form.thanks'))
        setStatusError(false)
        setForm(emptyForm)
        setTouched({})
        trackEvent('Career Application Submit', { role: selectedRole.title[lang], page: window.location.pathname })
        setSelectedRole(null)
        return
      }

      const { website, cvFile, portfolioFile, consent, ...textPayload } = form
      const body = new FormData()
      Object.entries(textPayload).forEach(([key, value]) => body.append(key, String(value)))
      body.append('consent', consent ? 'true' : 'false')
      body.append('role', selectedRole.title[lang])
      body.append('roleSlug', selectedRole.slug)
      body.append('lang', lang)
      if (cvFile) body.append('cvFile', cvFile)
      if (portfolioFile) body.append('portfolioFile', portfolioFile)
      const res = await fetch(`${apiUrl}/api/careers`, {
        method: 'POST',
        body,
      })
      const data = await res.json()

      if (data.ok) {
        setStatus(t('careersPage.form.thanks'))
        setStatusError(false)
        setForm(emptyForm)
        setTouched({})
        trackEvent('Career Application Submit', { role: selectedRole.title[lang], page: window.location.pathname })
        setSelectedRole(null)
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

  useEffect(() => {
    if (selectedRole) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedRole])

  const errorText = (key?: string) => (key ? t(key as never) : '')

  return (
    <div className="careers-root min-h-screen bg-white">
      <SEO
        title="Join us"
        titleTemplate="Supa Dupa"
        description="Join Supa Dupa. Open roles in strategy, project coordination and design for people who believe in better brands and better business."
        canonicalPath="/careers"
        ogImage="/images/strategy-team.jpg"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Supa Dupa',
          url: '/',
          logo: '/favicon.svg',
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

      <section className="bg-supa-green text-supa-lime pt-32 pb-16 md:pt-48 md:pb-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6"
          >
            {t('careersPage.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-2xl text-supa-lime/80 max-w-4xl"
          >
            {t('careersPage.heroText')}
          </motion.p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16 reveal">
            <p className="text-lg md:text-xl text-supa-text max-w-3xl">
              {t('careersPage.intro')}
            </p>
          </div>

          {openPositions.length === 0 ? (
            <div className="text-center py-20 reveal bg-supa-lime rounded-3xl">
              <h3 className="text-2xl font-semibold text-supa-green mb-3">
                {t('careersPage.noRolesTitle')}
              </h3>
              <p className="text-supa-text max-w-xl mx-auto mb-8">{t('careersPage.noRolesText')}</p>
              <Link
                to={`${langPrefix}/?contact=1`}
                className="inline-flex items-center gap-2 bg-supa-green text-supa-lime rounded-pill px-6 py-3 font-semibold hover:bg-supa-brown transition-colors"
              >
                {t('common.startConversation')}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {openPositions.map((position, index) => (
                <motion.div
                  key={position.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-supa-lime rounded-3xl p-8 md:p-10 hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-4 text-xs font-semibold text-supa-green/70 uppercase tracking-wider">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {position.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {position.type.replace('-', ' ')}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <BarChart3 className="w-3.5 h-3.5" />
                      {position.level}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-semibold text-supa-green mb-4">
                    {position.title[lang]}
                  </h3>

                  <p className="text-supa-text text-base md:text-lg mb-8">
                    {position.about[lang]}
                  </p>

                  <button
                    onClick={() => setSelectedRole(position)}
                    className="inline-flex items-center gap-2 text-supa-green font-semibold group-hover:text-supa-brown transition-colors"
                  >
                    {t('common.applyNow')}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {openPositions.length > 0 && (
        <section className="bg-supa-green text-supa-lime py-20 md:py-32 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="reveal">
                <h2 className="text-3xl md:text-5xl font-semibold mb-6">
                  {t('careersPage.ctaTitle')}
                </h2>
                <p className="text-lg md:text-xl text-supa-lime/80 mb-8">
                  {t('careersPage.ctaText')}
                </p>
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <Link
                    to={`${langPrefix}/?contact=1`}
                    className="group inline-flex items-center gap-3 bg-supa-lime text-supa-green rounded-pill px-8 py-4 font-semibold hover:bg-white transition-all hover:scale-105"
                  >
                    {t('careersPage.ctaPrimary')}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to={`${langPrefix}/work`}
                    className="group inline-flex items-center gap-2 text-supa-lime font-semibold hover:text-white transition-colors"
                  >
                    {t('careersPage.ctaSecondary')}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="rounded-3xl overflow-hidden aspect-[4/3]"
              >
                <Image
                  src="/images/brainstorming.jpg"
                  alt="Supa Dupa team"
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  objectFit="cover"
                  aspectRatio="4 / 3"
                  className="w-full h-full"
                  blurPlaceholder
                />
              </motion.div>
            </div>
          </div>
        </section>
      )}

      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-supa-green/90 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
            onClick={() => setSelectedRole(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 md:p-10 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedRole(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-supa-lime text-supa-green hover:bg-supa-green hover:text-supa-lime transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-8">
                <h2 className="text-2xl md:text-4xl font-semibold text-supa-green mb-2">
                  {selectedRole.title[lang]}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-sm text-supa-text">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {selectedRole.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {selectedRole.type.replace('-', ' ')}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BarChart3 className="w-4 h-4" />
                    {selectedRole.level}
                  </span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <div>
                  <h4 className="text-lg font-semibold text-supa-green mb-3">
                    {t('careersPage.positionsTitle')}
                  </h4>
                  <ul className="space-y-2">
                    {selectedRole.responsibilities[lang].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-supa-text">
                        <Check className="w-4 h-4 text-supa-green shrink-0 mt-1" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-supa-green mb-3">
                    {t('careersPage.details.level')}
                  </h4>
                  <ul className="space-y-2">
                    {selectedRole.requirements[lang].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-supa-text">
                        <Check className="w-4 h-4 text-supa-green shrink-0 mt-1" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {selectedRole.niceToHave && (
                <div className="mb-10">
                  <h4 className="text-lg font-semibold text-supa-green mb-3">Nice to have</h4>
                  <ul className="flex flex-wrap gap-2">
                    {selectedRole.niceToHave[lang].map((item) => (
                      <li
                        key={item}
                        className="px-3 py-1 rounded-pill bg-supa-lime text-supa-green text-sm font-medium"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <form onSubmit={handleSubmit} className="bg-supa-lime rounded-3xl p-6 md:p-8">
                <h3 className="text-xl font-semibold text-supa-green mb-6">
                  {t('careersPage.form.title', { role: selectedRole.title[lang] })}
                </h3>

                <div className="absolute opacity-0 left-[-9999px]" aria-hidden="true">
                  <label htmlFor="career-website">Website</label>
                  <input
                    id="career-website"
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
                    <label htmlFor="career-name" className="sr-only">
                      {t('careersPage.form.nameLabel')}
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      name="name"
                      placeholder={t('careersPage.form.nameLabel')}
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={errors.name && touched.name ? 'true' : 'false'}
                      aria-describedby={errors.name && touched.name ? 'career-name-error' : undefined}
                      className={`w-full border rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green ${errors.name && touched.name ? 'border-red-500' : 'border-supa-green'}`}
                    />
                    {errors.name && touched.name && (
                      <p id="career-name-error" className="text-red-600 text-sm" role="alert">{errorText(errors.name)}</p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="career-email" className="sr-only">
                      {t('careersPage.form.emailLabel')}
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      name="email"
                      placeholder={t('careersPage.form.emailLabel')}
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={errors.email && touched.email ? 'true' : 'false'}
                      aria-describedby={errors.email && touched.email ? 'career-email-error' : undefined}
                      className={`w-full border rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green ${errors.email && touched.email ? 'border-red-500' : 'border-supa-green'}`}
                    />
                    {errors.email && touched.email && (
                      <p id="career-email-error" className="text-red-600 text-sm" role="alert">{errorText(errors.email)}</p>
                    )}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-1">
                    <label htmlFor="career-phone" className="sr-only">
                      {t('careersPage.form.phoneLabel')}
                    </label>
                    <input
                      id="career-phone"
                      type="tel"
                      name="phone"
                      placeholder={t('careersPage.form.phoneLabel')}
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full border border-supa-green rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="career-portfolio" className="sr-only">
                      {t('careersPage.form.portfolioLabel')}
                    </label>
                    <input
                      id="career-portfolio"
                      type="url"
                      name="portfolio"
                      placeholder={t('careersPage.form.portfolioLabel')}
                      value={form.portfolio}
                      onChange={handleChange}
                      className="w-full border border-supa-green rounded-pill min-h-12 px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green"
                    />
                  </div>
                </div>

                <div className="space-y-1 mb-2">
                  <label htmlFor="career-cv" className="sr-only">
                    {t('careersPage.form.cvLabel')}
                  </label>
                  <textarea
                    id="career-cv"
                    name="cv"
                    placeholder={t('careersPage.form.cvPlaceholder')}
                    rows={4}
                    value={form.cv}
                    onChange={handleChange}
                    className="w-full border border-supa-green rounded-3xl px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green resize-none"
                  />
                </div>
                <p className="text-xs text-supa-text/80 mb-4">{t('careersPage.form.cvHint')}</p>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-1">
                    <label htmlFor="career-cv-file" className="text-sm text-supa-text">Upload CV (PDF, DOC, max 10 MB)</label>
                    <input
                      id="career-cv-file"
                      type="file"
                      name="cvFile"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-supa-green file:text-supa-lime file:font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="career-portfolio-file" className="text-sm text-supa-text">Upload portfolio (PDF, max 10 MB)</label>
                    <input
                      id="career-portfolio-file"
                      type="file"
                      name="portfolioFile"
                      accept=".pdf,.doc,.docx,image/png,image/jpeg"
                      onChange={handleFileChange}
                      className="block w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-supa-green file:text-supa-lime file:font-semibold"
                    />
                  </div>
                </div>

                <div className="space-y-1 mb-4">
                  <label htmlFor="career-motivation" className="sr-only">
                    {t('careersPage.form.motivationLabel')}
                  </label>
                  <textarea
                    id="career-motivation"
                    name="motivation"
                    placeholder={t('careersPage.form.motivationLabel')}
                    rows={4}
                    value={form.motivation}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.motivation && touched.motivation ? 'true' : 'false'}
                    aria-describedby={errors.motivation && touched.motivation ? 'career-motivation-error' : undefined}
                    className={`w-full border rounded-3xl px-5 py-3 bg-transparent placeholder:text-supa-green/60 focus:outline-none focus:ring-2 focus:ring-supa-green resize-none ${errors.motivation && touched.motivation ? 'border-red-500' : 'border-supa-green'}`}
                  />
                  {errors.motivation && touched.motivation && (
                    <p id="career-motivation-error" className="text-red-600 text-sm" role="alert">{errorText(errors.motivation)}</p>
                  )}
                </div>

                <div className="flex items-start gap-3">
                  <input
                    id="career-consent"
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={handleChange}
                    className="mt-1 w-5 h-5 text-supa-green border-supa-green rounded focus:ring-supa-green"
                  />
                  <label htmlFor="career-consent" className="text-sm text-supa-text">
                    {t('contact.consentText')}
                  </label>
                </div>
                {errors.consent && touched.consent && (
                  <p className="text-red-600 text-sm">{t('careersPage.validation.consentRequired')}</p>
                )}

                <p className="text-sm text-supa-text mb-6">{t('careersPage.form.privacyNote')}</p>

                <button
                  type="submit"
                  disabled={loading}
                  className="group w-full bg-supa-green text-supa-lime rounded-pill px-6 py-4 font-semibold hover:bg-supa-brown transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed hover:scale-[1.01]"
                >
                  {loading ? t('common.sending') : t('careersPage.form.submit')}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                {status && (
                  <p className={`text-sm mt-4 ${statusError ? 'text-red-600' : 'text-supa-green'}`} role="status" aria-live="polite">
                    {status}
                  </p>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
