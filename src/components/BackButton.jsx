import { ArrowLeft } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router'

// Возвращает на страницу, с которой пришли.
// Если страницу открыли по прямой ссылке, возвращаться некуда — тогда открываем fallback
function BackButton({ fallback, children }) {
  const navigate = useNavigate()
  // У самой первой страницы в этой вкладке key всегда 'default'
  const { key } = useLocation()

  return (
    <button
      type="button"
      className="back-button"
      onClick={() => (key === 'default' ? navigate(fallback) : navigate(-1))}
    >
      <ArrowLeft size={20} aria-hidden="true" />
      {children}
    </button>
  )
}

export default BackButton
