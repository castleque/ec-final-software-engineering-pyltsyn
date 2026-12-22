import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { useLanguage } from '../i18n/language.js'

// Сумма баллов за ответы на выбранные вопросы
function countScore(questions, answers) {
  return questions.reduce((sum, question) => sum + answers[question.id], 0)
}

function Quiz() {
  const { text } = useLanguage()
  const { quiz } = text
  const { questions, results, topics } = quiz

  // Номер текущего вопроса и баллы за ответы: номер вопроса → баллы
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})

  const finished = current === questions.length

  function handleAnswer(id, points) {
    setAnswers({ ...answers, [id]: points })
    setCurrent(current + 1)
  }

  function restart() {
    setCurrent(0)
    setAnswers({})
  }

  if (finished) {
    const score = countScore(questions, answers)
    // Берём первый результат, для которого хватает баллов
    const result = results.find((item) => score >= item.min)

    return (
      <section className="quiz fade">
        <p className="quiz-step">{quiz.result(score, questions.length * 2)}</p>
        <h2>{result.title}</h2>
        <p>{result.text}</p>

        {/* Баллы по темам: видно, в чём человек силён */}
        <h3>{quiz.strengths}</h3>
        <dl className="quiz-topics">
          {Object.entries(topics).map(([topic, name]) => {
            const topicQuestions = questions.filter((question) => question.topic === topic)
            const percent = Math.round(
              (countScore(topicQuestions, answers) / (topicQuestions.length * 2)) * 100,
            )
            return (
              <div key={topic}>
                <dt>{name}</dt>
                <dd>{percent}%</dd>
                <div className="quiz-progress">
                  <span style={{ width: `${percent}%` }}></span>
                </div>
              </div>
            )
          })}
        </dl>

        <p className="quiz-hint">{result.advice}</p>
        <div className="quiz-next">
          {/* Если баллов мало, предлагаем другие направления, а не поступление */}
          <Link to={result.min === 0 ? '/about' : '/#admission'} className="button-blue">
            {result.min === 0 ? quiz.compare : quiz.apply}
          </Link>
          <button type="button" className="button-light" onClick={restart}>
            {quiz.again}
          </button>
        </div>
      </section>
    )
  }

  const question = questions[current]

  return (
    <section className="quiz">
      <p className="quiz-step">{quiz.step(current + 1, questions.length)}</p>
      <div className="quiz-progress">
        <span style={{ width: `${(current / questions.length) * 100}%` }}></span>
      </div>
      <div key={question.id} className="fade">
        <h2>{question.text}</h2>
        <div className="quiz-answers">
          {question.answers.map((answer) => (
            <button key={answer.text} type="button" onClick={() => handleAnswer(question.id, answer.points)}>
              {answer.text}
            </button>
          ))}
        </div>
        <p className="quiz-hint">
          <strong>{quiz.why}.</strong> {question.hint}
        </p>
        {current > 0 && (
          <button type="button" className="back-button" onClick={() => setCurrent(current - 1)}>
            <ArrowLeft size={20} aria-hidden="true" />
            {quiz.back}
          </button>
        )}
      </div>
    </section>
  )
}

export default Quiz
