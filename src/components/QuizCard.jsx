import { Link } from 'react-router'
import { Compass } from 'lucide-react'

// Шестая карточка рядом с направлениями: ведёт на тест
function QuizCard({ title, text, buttonText }) {
  return (
    <article className="quiz-card">
      <Compass className="quiz-card-icon" size={72} strokeWidth={1.5} aria-hidden="true" />
      <h3>{title}</h3>
      <p>{text}</p>
      <Link to="/quiz" className="button">
        {buttonText}
      </Link>
    </article>
  )
}

export default QuizCard
