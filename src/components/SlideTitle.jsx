import { ArrowRight } from 'lucide-react'

// Заголовок карточки-ссылки: при наведении слева выезжает стрелка, текст сдвигается вправо
function SlideTitle({ children }) {
  return (
    <span className="slide-title">
      <ArrowRight className="slide-arrow" size={22} aria-hidden="true" />
      <span className="slide-text">{children}</span>
    </span>
  )
}

export default SlideTitle
