import Quiz from '../components/Quiz.jsx'
import { useLanguage } from '../i18n/language.js'

function QuizPage() {
  const { text } = useLanguage()
  const { quiz } = text

  return (
    <>
      <title>{`${quiz.menuTitle} | ${text.college}`}</title>
      <h1>{quiz.title}</h1>
      <p className="lead">{quiz.lead}</p>
      <Quiz />
    </>
  )
}

export default QuizPage
