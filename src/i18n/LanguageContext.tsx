import { createContext, useCallback, useState, useEffect, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { translations, type Language } from './translations'

const STORAGE_KEY = 'supadupa-lang'

export type TranslationFunction = (
  key: string,
  params?: Record<string, string | number>,
) => any

export interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  t: TranslationFunction
}

export const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: () => '',
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const value = useLanguageValue()

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

function useLanguageValue(): LanguageContextValue {
  const location = useLocation()
  const navigate = useNavigate()

  const pathLang = extractLangFromPath(location.pathname)
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null
    return saved === 'en' || saved === 'nl' ? saved : 'en'
  })

  // Sync context language with URL prefix whenever the path changes.
  useEffect(() => {
    if (pathLang && pathLang !== lang) {
      setLangState(pathLang)
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, pathLang)
      }
    }
  }, [pathLang, lang])

  const setLang = useCallback(
    (next: Language) => {
      setLangState(next)
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, next)
      }

      const currentPath = location.pathname
      const currentLang = extractLangFromPath(currentPath)
      const basePath = currentLang
        ? currentPath.replace(/^\/(en|nl)\//, '/').replace(/^\/(en|nl)$/, '/')
        : currentPath

      const targetPath =
        next === 'en'
          ? basePath === '/'
            ? '/'
            : basePath
          : basePath === '/'
            ? '/nl'
            : `/nl${basePath}`

      if (targetPath !== currentPath) {
        navigate(targetPath, { replace: true })
      }
    },
    [location.pathname, navigate],
  )

  const t: TranslationFunction = useCallback(
    (key, params) => {
      const value = key
        .split('.')
        .reduce((obj: unknown, k) => {
          if (obj == null) return undefined
          return (obj as Record<string, unknown>)[k]
        }, translations[lang] as unknown)

      if (value == null) return key
      if (typeof value !== 'string') return value
      if (!params) return value

      return value.replace(/\{\{(\w+)\}\}/g, (_, name) =>
        String(params[name] ?? `{{${name}}}`),
      )
    },
    [lang],
  )

  return { lang, setLang, t }
}

export function extractLangFromPath(pathname: string): Language | null {
  const match = pathname.match(/^\/(en|nl)(?:\/|$)/)
  return match ? (match[1] as Language) : null
}
