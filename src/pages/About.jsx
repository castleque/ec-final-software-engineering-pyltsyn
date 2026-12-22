import { Link } from 'react-router'
import BigFacts from '../components/BigFacts.jsx'
import Logo from '../components/Logo.jsx'
import ProgramRow from '../components/ProgramRow.jsx'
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
        <p className="lead">{about.factsLead}</p>
        <BigFacts items={text.facts} />
      </section>

      {/* Фото справа, слева заголовок, короткий текст и кнопки */}
      <section className="section wide study photo-right photo-square">
        <img src="/students/coding.jpg" alt="" width="1500" height="1000" loading="lazy" />
        <div className="study-text">
          <h2>{about.studyTitle}</h2>
          <p>
            {about.studyText} {about.studySubjects}
          </p>
          <div className="study-links">
            <Link to="/plan" className="button-blue">
              {about.studyPlan}
            </Link>
            <TextLink to="/technologies">{about.studyTechnologies}</TextLink>
          </div>
        </div>
      </section>

      {/* Фото и блок стоят на месте, пока при прокрутке не закрасятся все шесть цифр */}
      <section className="section wide skills-scroll">
        <div className="skills">
          <img src="/students/practice.jpg" alt="" width="800" height="1000" loading="lazy" />
          <div className="skills-list">
            <h2>{about.skillsTitle}</h2>
            <p className="skills-lead">{about.skillsLead}</p>
            <ol className="skills-card">
              {text.skills.map((skill, index) => (
                <li key={skill.id} className="skill" style={{ '--index': index }}>
                  <span className="skill-number">{skill.id}</span>
                  <div className="skill-text">
                    <h3>{skill.title}</h3>
                    <p>{skill.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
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
        <BigFacts items={text.history} />
      </section>

      <section className="section wide">
        <h2>{about.missionTitle}</h2>
        <div className="mission">
          {text.mission.map((item) => (
            <article key={item.id}>
              <Logo className="mission-logo" />
              <p className="mission-label">{item.label}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default About
