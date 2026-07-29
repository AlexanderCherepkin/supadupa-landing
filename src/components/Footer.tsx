import { Link } from 'react-router-dom'
import { useTranslation } from '../i18n/useTranslation'

export function Footer() {
  const [t] = useTranslation()
  return (
    <footer className="bg-supa-green text-white/60 py-8 px-4 md:px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <p>{t('footer.copyright')}</p>
        <div className="flex items-center gap-6">
          <Link
            to="/work"
            className="hover:text-supa-lime transition-colors"
          >
            {t('common.work')}
          </Link>
          <Link
            to="/about"
            className="hover:text-supa-lime transition-colors"
          >
            {t('common.about')}
          </Link>
          <Link
            to="/services"
            className="hover:text-supa-lime transition-colors"
          >
            {t('common.services')}
          </Link>
          <Link
            to="/insights"
            className="hover:text-supa-lime transition-colors"
          >
            {t('common.insights')}
          </Link>
          <Link
            to="/careers"
            className="hover:text-supa-lime transition-colors"
          >
            {t('common.applyNow')}
          </Link>
          <Link
            to="/privacy"
            className="hover:text-supa-lime transition-colors"
          >
            {t('common.privacy')}
          </Link>
        </div>
      </div>
    </footer>
  )
}
