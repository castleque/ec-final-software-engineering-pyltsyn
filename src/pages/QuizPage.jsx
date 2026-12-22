import Quiz from '../components/Quiz.jsx'

function QuizPage() {
  return (
    <>
      <title>Тест | Инженерный колледж E|C</title>
      <h1>Подходит ли вам программирование?</h1>
      <p className="lead">Семь коротких вопросов. Выбирайте ответ, который больше похож на вас.</p>
      <Quiz />
    </>
  )
}

export default QuizPage
