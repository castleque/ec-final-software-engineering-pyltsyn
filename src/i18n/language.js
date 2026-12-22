import { createContext, useContext } from 'react'
import { ru } from './ru.js'
import { ky } from './ky.js'
import { en } from './en.js'

// Все тексты по языкам: texts.ru, texts.ky, texts.en
export const texts = { ru, ky, en }

// Кнопки переключателя
export const languages = [
  { code: 'ru', label: 'РУ', name: 'Русский' },
  { code: 'ky', label: 'КЫ', name: 'Кыргызча' },
  { code: 'en', label: 'EN', name: 'English' },
]

export const LanguageContext = createContext(null)

// Возвращает язык (language), функцию смены (setLanguage) и тексты (text)
export function useLanguage() {
  return useContext(LanguageContext)
}
