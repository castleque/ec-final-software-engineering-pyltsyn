import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import LanguageSwitch from './LanguageSwitch.jsx'
import { useLanguage } from '../i18n/language.js'
import { links } from '../data/links.js'

function Header({ title }) {
  const { text } = useLanguage()
  // На телефоне меню открывается кнопкой-бургером
  const [open, setOpen] = useState(false)

  // Открытое меню закрывается клавишей Escape
  useEffect(() => {
    if (!open) return
    function handleKey(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open])

  return (
    <header className="header">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-icon">
          <Logo className="brand-logo" />
        </span>
        <strong>{title}</strong>
      </Link>

      <LanguageSwitch className="language-top" />

      <button
        type="button"
        className="burger"
        aria-label={open ? text.closeMenu : text.openMenu}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>

      <nav className={open ? 'menu open' : 'menu'}>
        {/* На телефоне в шапке нет места, поэтому переключатель внутри меню */}
        <LanguageSwitch className="language-menu" />
        {links.map((link) => (
          <NavLink key={link} to={link} onClick={() => setOpen(false)}>
            {text.menu[link]}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Header
