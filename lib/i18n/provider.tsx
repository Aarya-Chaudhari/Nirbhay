'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { languages, translate, type Language, type TranslationKey } from './translations'

type I18nContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: TranslationKey) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)
const STORAGE_KEY = 'nirbhay-language-v1'

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('English')

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && languages.includes(stored as Language)) {
      setLanguage(stored as Language)
    } else {
      try {
        const demo = JSON.parse(window.localStorage.getItem('nirbhay-demo-v1') ?? '{}') as { language?: string }
        if (demo.language && languages.includes(demo.language as Language)) setLanguage(demo.language as Language)
      } catch {
        window.localStorage.removeItem('nirbhay-demo-v1')
      }
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language)
    document.documentElement.lang = language === 'हिन्दी' ? 'hi' : language === 'मराठी' ? 'mr' : 'en'
  }, [language])

  const value = useMemo<I18nContextValue>(() => ({
    language,
    setLanguage,
    t: (key) => translate(language, key),
  }), [language])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) throw new Error('useI18n must be used within I18nProvider')
  return context
}
