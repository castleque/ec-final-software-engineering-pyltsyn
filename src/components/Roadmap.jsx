import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { programs } from '../data/programs.js'
import { useLanguage } from '../i18n/language.js'
import { subjectTexts } from '../i18n/subjects.js'

const courses = [1, 2]

// Возвращает семестры направления в одном виде: { course, subjects: [{ name, text }] }
function getSemesters(program, text, language) {
  // У программной инженерии есть подробный план с пояснениями
  if (program.id === 'software-engineering') {
    return text.semesters
  }

  // У остальных направлений названия и пояснения лежат отдельно, но в одном порядке
  const semesters = text.programDetails[program.id]?.semesters ?? program.semesters
  return semesters.map((semester, semesterIndex) => ({
    ...semester,
    course: semester.id <= 2 ? 1 : 2,
    subjects: semester.subjects.map((name, subjectIndex) => ({
      name,
      text: subjectTexts[language][program.id][semesterIndex][subjectIndex],
    })),
  }))
}

function Roadmap() {
  const { language, text } = useLanguage()
  const { plan } = text

  // Номер направления в списке: 0 — программная инженерия, наша тема
  const [index, setIndex] = useState(0)

  // Курс берём из localStorage, чтобы сайт запомнил выбор
  const [course, setCourse] = useState(
    () => Number(localStorage.getItem('course')) || 1,
  )

  // При каждой смене курса сохраняем его
  useEffect(() => {
    localStorage.setItem('course', course)
  }, [course])

  const program = programs[index]
  const title = text.programs[program.id]?.title ?? program.title
  const visibleSemesters = getSemesters(program, text, language).filter(
    (semester) => semester.course === course,
  )

  // step: 1 — вперёд, -1 — назад. После последнего снова идёт первое
  function changeProgram(step) {
    setIndex((index + step + programs.length) % programs.length)
  }

  return (
    <>
      <section className="roadmap">
        <div className="roadmap-program">
          <button type="button" aria-label={plan.previous} onClick={() => changeProgram(-1)}>
            <ChevronLeft size={36} aria-hidden="true" />
          </button>
          <div aria-live="polite">
            <h2 className="fade" key={program.id}>
              {title}
            </h2>
            <p>
              {index + 1} / {programs.length}
            </p>
          </div>
          <button type="button" aria-label={plan.next} onClick={() => changeProgram(1)}>
            <ChevronRight size={36} aria-hidden="true" />
          </button>
        </div>

        <div className="roadmap-top">
          <h3>{plan.course(course)}</h3>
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

        {/* Новый key запускает плавную смену при переключении курса и направления */}
        <div className="semesters fade" key={`${program.id}-${course}`}>
          {visibleSemesters.map((semester) => (
            <article key={semester.id} className="semester">
              <p className="semester-number">{plan.semester(semester.id)}</p>
              <h3>{semester.title}</h3>
              {semester.goal && <p className="semester-goal">{semester.goal}</p>}
              <ul className="subjects">
                {semester.subjects.map((subject) => (
                  <li key={subject.name}>
                    <strong>{subject.name}</strong>
                    {subject.text && <span>{subject.text}</span>}
                  </li>
                ))}
              </ul>
              {semester.result && (
                <p className="semester-result">
                  <strong>{plan.result}</strong> {semester.result}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <p className="plan-source">
        {plan.source} <a href={`https://${program.source}`}>{program.source}</a>
      </p>
    </>
  )
}

export default Roadmap
