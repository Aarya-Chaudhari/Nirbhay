'use client'

import { Languages } from 'lucide-react'
import { useI18n } from '@/lib/i18n/provider'
import { languages } from '@/lib/i18n/translations'

export default function LanguageSelect({ className = '' }: { className?: string }) {
  const { language, setLanguage, t } = useI18n()
  return (
    <label className={className}>
      <Languages size={16} aria-hidden="true" />
      <select aria-label={t('Choose language')} value={language} onChange={event => setLanguage(event.target.value as typeof language)}>
        {languages.map(option => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  )
}
