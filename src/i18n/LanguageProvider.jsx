import { useEffect, useState } from 'react'
import { LanguageContext, texts } from './language.js'

// Хранит выбранный язык и отдаёт тексты всем компонентам внутри
function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language')
    return texts[saved] ? saved : 'ru'
  })

  // Запоминаем выбор и сообщаем язык браузеру и программам чтения с экрана
  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language
  }, [language])

  return (
    <LanguageContext value={{ language, setLanguage, text: texts[language] }}>
      {children}
    </LanguageContext>
  )
}

export default LanguageProvider
