import { createContext, useContext, useEffect, useState } from 'react'
import { CONTENT } from '../data/content'

const Ctx = createContext(null)
const KEY = 'mr-lang'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = localStorage.getItem(KEY)
    if (saved === 'en' || saved === 'fr') return saved
    return (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en'
  })
  useEffect(() => {
    try { localStorage.setItem(KEY, lang) } catch (e) {}
    document.documentElement.lang = lang
  }, [lang])
  return (
    <Ctx.Provider value={{ lang, setLang, c: CONTENT[lang] }}>{children}</Ctx.Provider>
  )
}

export const useI18n = () => useContext(Ctx)
export const useContent = () => useContext(Ctx).c
