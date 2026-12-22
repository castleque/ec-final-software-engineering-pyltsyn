import { Link } from 'react-router'
import Card from '../components/Card.jsx'
import Logo from '../components/Logo.jsx'
import Points from '../components/Points.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import QuizCard from '../components/QuizCard.jsx'
import SlideTitle from '../components/SlideTitle.jsx'
import TextLink from '../components/TextLink.jsx'
import { programs } from '../data/programs.js'
import { useLanguage } from '../i18n/language.js'

function About() {
  const { text } = useLanguage()
  const { about, home } = text

  return (
    <>
      <title>{`${about.title} | ${text.college}`}</title>
      {/* Верх, цифры и карточки направлений такие же, как на главной */}
      <section className="hero">
        <Logo className="hero-logo" />
        <div className="hero-content">
          <p className="hero-label">{home.direction}</p>
          <h1>{about.title}</h1>
          <p>{about.lead}</p>
          <Link className="button" to="/plan">
            <SlideTitle>{about.plan}</SlideTitle>
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>{about.programsTitle}</h2>
        <div className="programs swipe">
          {programs.map((program) => (
            <ProgramCard
              key={program.id}
              id={program.id}
              image={program.image}
              title={text.programs[program.id]?.title ?? program.title}
              short={text.programs[program.id]?.short ?? program.short}
              more={home.more}
            />
          ))}
          <QuizCard title={home.chooseTitle} text={home.chooseText} buttonText={home.takeQuiz} />
        </div>
      </section>

      <section className="section">
        <h2>{about.factsTitle}</h2>
        <div className="stats facts">
          {text.facts.map((fact) => (
            <Card key={fact.id} title={fact.title} subtitle={fact.text} />
          ))}
        </div>
      </section>

      {/* Фото слева, справа заголовок, короткий текст и кнопки */}
      <section className="section study">
        <img src="/students/coding.jpg" alt="" width="1500" height="1000" loading="lazy" />
        <div className="study-text">
          <h2>{about.studyTitle}</h2>
          <p>{about.studyText}</p>
          <p>{about.studySubjects}</p>
          <div className="study-links">
            <Link to="/plan" className="button-blue">
              <SlideTitle>{about.studyPlan}</SlideTitle>
            </Link>
            <TextLink to="/technologies">{about.studyTechnologies}</TextLink>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>{about.skillsTitle}</h2>
        <Points items={text.skills} />
      </section>

      <section className="section">
        {/* То же расположение, но фото справа */}
        <div className="study photo-right">
          <img src="/students/college.jpg" alt="" width="1500" height="1000" loading="lazy" />
          <div className="study-text">
            <h2>{about.collegeTitle}</h2>
            <p>{about.collegeText}</p>
          </div>
        </div>
        <Points items={text.history} />
      </section>

      <section className="section">
        <h2>{about.missionTitle}</h2>
        <Points
          columns={2}
          items={text.mission.map(({ id, label, title, text }) => ({ id, title: label, lead: title, text }))}
        />
      </section>
    </>
  )
}

export default About
