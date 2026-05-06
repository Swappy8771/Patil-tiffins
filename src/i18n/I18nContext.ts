import { createContext } from 'react'
import { translations, type Lang, type Translations } from './translations'

export type I18nContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  tr: Translations
  t: (path: string) => string
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export const STORAGE_KEY = 'sis.lang'

export function getStoredLang(): Lang | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'en' || v === 'mr' ? v : null
  } catch {
    return null
  }
}

export function getTranslations(lang: Lang): Translations {
  return translations[lang] as unknown as Translations
}

