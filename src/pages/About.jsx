import { Link } from 'react-router'
import Points from '../components/Points.jsx'
import ProgramRow from '../components/ProgramRow.jsx'
import SlideTitle from '../components/SlideTitle.jsx'
import TextLink from '../components/TextLink.jsx'
import { programs } from '../data/programs.js'
import { useLanguage } from '../i18n/language.js'

function About() {
  const { text } = useLanguage()
  const { about } = text

  return (
    <>
      <title>{`${about.title} | ${text.college}`}</title>
      <h1>{about.title}</h1>
      <p className="lead">{about.lead}</p>

      <section className="section wide">
        <h2>{about.programsTitle}</h2>
        <div className="program-rows">
          {programs.map((program) => (
            <ProgramRow
              key={program.id}
              id={program.id}
              en={program.en}
              image={program.image}
              lightImage={program.lightImage}
              title={text.programs[program.id]?.title ?? program.title}
              summary={text.programs[program.id]?.summary ?? program.summary}
              tags={text.programs[program.id]?.tags ?? program.tags}
              moreText={about.more}
              planText={about.plan}
            />
          ))}
        </div>
      </section>

      <section className="section wide">
        <h2>{about.factsTitle}</h2>
        <Points items={text.facts} />
      </section>

      {/* Фото слева, справа заголовок, короткий текст и кнопки */}
      <section className="section wide study">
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

      <section className="section wide">
        <h2>{about.skillsTitle}</h2>
        <Points items={text.skills} />
      </section>

      <section className="section wide">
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

      <section className="section wide">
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
