import React, { useMemo, useState } from 'react'
import { I18nContext, getStoredLang, getTranslations, STORAGE_KEY, type I18nContextValue } from './I18nContext'
import type { Lang } from './translations'

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => getStoredLang() ?? 'mr')

  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore
    }
  }

  const tr = getTranslations(lang)

  const t = useMemo(() => {
    return (path: string) => {
      const parts = path.split('.').filter(Boolean)
      let cur: unknown = tr
      for (const p of parts) {
        if (typeof cur !== 'object' || cur === null) return path
        cur = (cur as Record<string, unknown>)[p]
      }
      return typeof cur === 'string' ? cur : path
    }
  }, [tr])

  const value = useMemo<I18nContextValue>(() => ({ lang, setLang, tr, t }), [lang, tr, t])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
