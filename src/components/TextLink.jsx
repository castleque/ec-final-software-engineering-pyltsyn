import { Link } from 'react-router'

// Ссылка простым текстом, без блока
function TextLink({ to, label, children }) {
  return (
    <Link to={to} className="text-link" aria-label={label}>
      {children}
    </Link>
  )
}

export default TextLink
