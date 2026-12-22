import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { programs } from '../data/programs.js'
import { useLanguage } from '../i18n/language.js'
import { semesterTexts } from '../i18n/semesterTexts.js'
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
    // Описание и итог семестра
    ...semesterTexts[language][program.id][semesterIndex],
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
  const semesters = getSemesters(program, text, language)

  // На телефоне семестры стоят в ряд, и их листают пальцем
  const track = useRef(null)
  // Семестр, к которому лента едет после нажатия кнопки курса
  const target = useRef(null)
  const [current, setCurrent] = useState((course - 1) * 2)

  // Ширина одного шага ленты: от начала семестра до начала следующего
  function getStep() {
    const [first, second] = track.current.children
    return second.offsetLeft - first.offsetLeft
  }

  // Ставим ленту на выбранный курс. После смены направления это всегда первый
  useEffect(() => {
    const saved = Number(localStorage.getItem('course')) || 1
    track.current.scrollLeft = (saved - 1) * 2 * getStep()
  }, [index])

  // Пролистали до семестра — кнопка курса переключается сама
  function handleScroll() {
    const { scrollLeft, clientWidth, scrollWidth } = track.current
    if (scrollWidth <= clientWidth) return
    const position = Math.round(scrollLeft / getStep())
    // Пока лента едет к выбранному курсу, семестры по пути не считаем
    if (target.current !== null && target.current !== position) return
    target.current = null
    setCurrent(position)
    setCourse(semesters[position].course)
  }

  function chooseCourse(number) {
    setCourse(number)
    const first = semesters.findIndex((semester) => semester.course === number)
    setCurrent(first)
    const { clientWidth, scrollWidth, scrollLeft } = track.current
    if (scrollWidth > clientWidth && Math.round(scrollLeft / getStep()) !== first) {
      target.current = first
      track.current.scrollTo({ left: first * getStep(), behavior: 'smooth' })
    }
  }

  // step: 1 — вперёд, -1 — назад. После последнего снова идёт первое
  function changeProgram(step) {
    setIndex((index + step + programs.length) % programs.length)
    // Другое направление начинаем с начала: первый курс, первый семестр
    target.current = null
    setCourse(1)
    setCurrent(0)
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
                onClick={() => chooseCourse(number)}
              >
                {number}
              </button>
            ))}
          </div>
        </div>

        {/* Точки видны только на телефоне: какой семестр открыт из четырёх */}
        <div className="semester-dots" aria-hidden="true">
          {semesters.map((semester, position) => (
            <span key={semester.id} className={position === current ? 'active' : ''} />
          ))}
        </div>

        {/* На компьютере видны два семестра выбранного курса, на телефоне — лента */}
        <div
          className="semesters"
          ref={track}
          onScroll={handleScroll}
          onTouchStart={() => {
            target.current = null
          }}
        >
          {semesters.map((semester) => (
            <article
              key={`${program.id}-${semester.id}`}
              className={`semester fade ${semester.course === course ? '' : 'other-course'}`}
            >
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
