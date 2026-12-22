import { Link } from 'react-router'
import SlideTitle from './SlideTitle.jsx'

// Ссылка простым текстом, без блока: при наведении слева выезжает стрелка
function TextLink({ to, label, children }) {
  return (
    <Link to={to} className="text-link" aria-label={label}>
      <SlideTitle>{children}</SlideTitle>
    </Link>
  )
}

export default TextLink
