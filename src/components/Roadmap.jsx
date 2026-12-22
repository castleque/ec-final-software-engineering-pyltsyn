import { useEffect, useState } from 'react'
import { useLanguage } from '../i18n/language.js'

const courses = [1, 2]

function Roadmap() {
  const { text } = useLanguage()
  const { plan } = text

  // Курс берём из localStorage, чтобы сайт запомнил выбор
  const [course, setCourse] = useState(
    () => Number(localStorage.getItem('course')) || 1,
  )

  // При каждой смене курса сохраняем его
  useEffect(() => {
    localStorage.setItem('course', course)
  }, [course])

  const visibleSemesters = text.semesters.filter(
    (semester) => semester.course === course,
  )

  return (
    <section className="roadmap">
      <div className="roadmap-top">
        <h2>{plan.course(course)}</h2>
        <div className="roadmap-buttons">
          {courses.map((number) => (
            <button
              key={number}
              type="button"
              className={number === course ? 'active' : ''}
              aria-pressed={number === course}
              aria-label={plan.course(number)}
              onClick={() => setCourse(number)}
            >
              {number}
            </button>
          ))}
        </div>
      </div>

      <div className="semesters">
        {visibleSemesters.map((semester) => (
          <article key={semester.id} className="semester">
            <p className="semester-number">{plan.semester(semester.id)}</p>
            <h3>{semester.title}</h3>
            <p className="semester-goal">{semester.goal}</p>
            <ul className="subjects">
              {semester.subjects.map((subject) => (
                <li key={subject.name}>
                  <strong>{subject.name}</strong>
                  <span>{subject.text}</span>
                </li>
              ))}
            </ul>
            <p className="semester-result">
              <strong>{plan.result}</strong> {semester.result}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Roadmap
