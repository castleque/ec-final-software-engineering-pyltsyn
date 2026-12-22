import { Link, useParams } from 'react-router'
import { programs } from '../data/programs.js'
import { useLanguage } from '../i18n/language.js'
import NotFound from './NotFound.jsx'
import SlideTitle from '../components/SlideTitle.jsx'

function ProgramPage() {
  const { text } = useLanguage()
  const { programPage } = text
  // id направления берётся из адреса /programs/:id
  const { id } = useParams()
  const found = programs.find((item) => item.id === id)

  if (!found) {
    return <NotFound />
  }

  // Перевод заменяет русские тексты, картинка остаётся общей
  const program = { ...found, ...text.programs[id], ...text.programDetails[id] }

  return (
    <>
      <title>{`${program.title} | ${text.college}`}</title>
      <Link to="/" className="back-link">
        {programPage.back}
      </Link>

      <section className="program-hero">
        <div>
          <h1>{program.title}</h1>
          <p className="lead">{program.lead}</p>
          <ul className="program-facts">
            {programPage.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <a className="button-blue" href="https://college.edu.kg/admissions">
            <SlideTitle>{text.home.applyOnline}</SlideTitle>
          </a>
        </div>
        <img src={program.image} alt="" width="900" height="600" />
      </section>

      <section className="section">
        <h2>{programPage.features}</h2>
        <div className="cards">
          {program.features.map((feature) => (
            <article key={feature.title} className="card">
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="plan">
        <h2>{text.plan.title}</h2>
        <div className="semesters program-semesters">
          {program.semesters.map((semester) => (
            <article key={semester.id}>
              <h3>{semester.title}</h3>
              <p>{text.plan.semester(semester.id)}</p>
              <ul className="bars">
                {semester.subjects.map((subject) => (
                  <li key={subject}>{subject}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{programPage.careers}</h2>
        <ul className="program-careers">
          {program.careers.map((career) => (
            <li key={career}>{career}</li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default ProgramPage
