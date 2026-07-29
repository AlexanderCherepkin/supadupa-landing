import { useContext } from 'react'
import { LanguageContext } from './LanguageContext'
import type { Language } from './translations'
import type { TranslationFunction } from './LanguageContext'

export function useTranslation(): [
  TranslationFunction,
  Language,
  (lang: Language) => void,
] {
  const ctx = useContext(LanguageContext)
  return [ctx.t, ctx.lang, ctx.setLang]
}
