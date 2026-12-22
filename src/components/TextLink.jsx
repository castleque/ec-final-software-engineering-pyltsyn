import { Link } from 'react-router'

// Второстепенная ссылка: белая округлая кнопка
function TextLink({ to, label, children }) {
  return (
    <Link to={to} className="text-link" aria-label={label}>
      {children}
    </Link>
  )
}

export default TextLink
