import { Compass } from 'lucide-react'
import TextLink from './TextLink.jsx'

// Шестая карточка рядом с направлениями: ведёт на тест
function QuizCard({ title, text, buttonText }) {
  return (
    <article className="quiz-card link-card">
      <Compass className="quiz-card-icon" size={72} strokeWidth={1.5} aria-hidden="true" />
      <h3>{title}</h3>
      <p>{text}</p>
      <TextLink to="/quiz">{buttonText}</TextLink>
    </article>
  )
}

export default QuizCard
