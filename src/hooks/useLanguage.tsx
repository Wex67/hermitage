import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { ru } from '../locales/ru'
import { zh } from '../locales/zh-CN'
import type { Language } from '../types'

const dictionary = { ru, 'zh-CN': zh }
const LanguageContext = createContext({ language: 'ru' as Language, t: ru, setLanguage: (_: Language) => {} })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('hermitage-language') === 'zh-CN' ? 'zh-CN' : 'ru' }
    catch { return 'ru' }
  })

  useEffect(() => {
    document.documentElement.lang = language
    document.title = dictionary[language].brand + ' — ' + dictionary[language].collection
    try { localStorage.setItem('hermitage-language', language) } catch { /* Session-only preference */ }
  }, [language])

  return <LanguageContext.Provider value={{ language, t: dictionary[language], setLanguage }}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
