import { languages, useLanguage } from '../i18n/language.js'

function LanguageSwitch({ className }) {
  const { language, setLanguage, text } = useLanguage()

  return (
    <div className={`language ${className}`} role="group" aria-label={text.language}>
      {languages.map((item) => (
        <button
          key={item.code}
          type="button"
          lang={item.code}
          aria-label={item.name}
          aria-pressed={language === item.code}
          onClick={() => setLanguage(item.code)}
        >
          {item.label}
        </button>
      ))}
    </div>
  )
}

export default LanguageSwitch
