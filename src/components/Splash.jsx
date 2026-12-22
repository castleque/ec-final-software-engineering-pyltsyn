import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'

// Заставка, как в приложении EC: логотип становится чётким, растёт и открывает сайт.
// Показываем один раз за посещение, помним об этом в sessionStorage
function Splash({ title }) {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('splash'))

  useEffect(() => {
    sessionStorage.setItem('splash', 'shown')
  }, [])

  if (!visible) return null

  function handleEnd(event) {
    // Ждём конца анимации самой заставки, а не логотипа внутри неё
    if (event.target === event.currentTarget) setVisible(false)
  }

  return (
    <div className="splash" aria-hidden="true" onAnimationEnd={handleEnd}>
      <span className="splash-icon">
        <Logo className="splash-logo" />
      </span>
      <p>
        {title}
        <span className="splash-dots">
          <i />
          <i />
          <i />
        </span>
      </p>
    </div>
  )
}

export default Splash
