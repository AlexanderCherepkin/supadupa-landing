import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { useTranslation } from '../i18n/useTranslation'
import { SEO } from '../components/SEO'

export function NotFoundPage() {
  const [t] = useTranslation()
  return (
    <>
      <SEO title="Page not found" titleTemplate="Supa Dupa" description="The page you are looking for does not exist or has been moved." canonicalPath="/404" noindex />
      <section className="min-h-screen bg-supa-green text-supa-lime flex items-center justify-center px-4 md:px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl text-center"
      >
        <p className="text-sm md:text-base font-medium uppercase tracking-wider mb-4 text-supa-lime/80">
          {t('notFound.label')}
        </p>
        <h1 className="text-6xl md:text-8xl font-extrabold mb-6">404</h1>
        <p className="text-lg md:text-2xl text-supa-lime/90 mb-10">
          {t('notFound.message')}
        </p>
        <Link
          to="/"
          className="group inline-flex items-center gap-3 bg-supa-lime text-supa-green rounded-pill px-6 py-4 font-semibold hover:bg-white hover:scale-105 transition-all"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          {t('notFound.backHome')}
        </Link>
      </motion.div>
    </section>
    </>
  )
}
