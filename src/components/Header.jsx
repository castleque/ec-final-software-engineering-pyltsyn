import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import LanguageSwitch from './LanguageSwitch.jsx'
import { useLanguage } from '../i18n/language.js'
import { links } from '../data/links.js'

function Header({ title }) {
  const { text } = useLanguage()
  // На телефоне меню выезжает снизу, как панель в приложении EC
  const [open, setOpen] = useState(false)
  // Шапка прячется при прокрутке вниз и появляется при прокрутке вверх
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    function handleScroll() {
      const current = window.scrollY
      // Мелкие движения не считаем, чтобы шапка не дёргалась
      if (Math.abs(current - last) < 8) return
      setHidden(current > last && current > 120)
      last = current
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Открытое меню закрывается клавишей Escape
  useEffect(() => {
    if (!open) return
    function handleKey(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKey)
    // Пока меню открыто, страница под ним не прокручивается
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={hidden && !open ? 'header hidden' : 'header'}>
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

      {/* Затемнение под меню: нажатие мимо меню закрывает его */}
      <div className={open ? 'menu-shade open' : 'menu-shade'} onClick={() => setOpen(false)} />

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
