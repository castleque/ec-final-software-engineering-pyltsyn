import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import Card from '../components/Card.jsx'
import ProgramRow from '../components/ProgramRow.jsx'
import StudyTopics from '../components/StudyTopics.jsx'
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

      <section className="section program-rows" aria-label={about.programsLabel}>
        {programs.map((program, index) => (
          <ProgramRow
            key={program.id}
            id={program.id}
            number={index + 1}
            en={program.en}
            image={program.image}
            title={text.programs[program.id]?.title ?? program.title}
            summary={text.programs[program.id]?.summary ?? program.summary}
            tags={text.programs[program.id]?.tags ?? program.tags}
            moreText={about.more}
            planText={about.plan}
          />
        ))}
      </section>

      <section className="section">
        <h2>{about.factsTitle}</h2>
        <div className="cards">
          {text.facts.map((fact) => (
            <Card key={fact.id} title={fact.title} subtitle={fact.text} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{about.studyTitle}</h2>
        <p>{about.studyText}</p>
        <div className="study">
          <StudyTopics topics={text.topics} />
          <img src="/students/coding.jpg" alt="" width="1500" height="1000" loading="lazy" />
        </div>
        <div className="study-links">
          <Link to="/plan" className="button-blue">
            {about.studyPlan} <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/technologies" className="button-blue">
            {about.studyTechnologies} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>{about.skillsTitle}</h2>
        <div className="cards">
          {text.skills.map((skill) => (
            <Card key={skill.id} title={skill.title} subtitle={skill.text} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{about.collegeTitle}</h2>
        <p>{about.collegeText}</p>
        <div className="cards">
          {text.history.map((item) => (
            <Card key={item.id} title={item.title} subtitle={item.text} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{about.missionTitle}</h2>
        <div className="cards mission">
          {text.mission.map((item) => (
            <article key={item.id} className="card">
              <span className="tag">{item.label}</span>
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
