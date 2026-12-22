import { Link } from 'react-router'
import Logo from '../components/Logo.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import SlideTitle from '../components/SlideTitle.jsx'
import TextLink from '../components/TextLink.jsx'
import Tile from '../components/Tile.jsx'
import { programs } from '../data/programs.js'
import { useLanguage } from '../i18n/language.js'

// Первый и последний навык — широкие цветные блоки
const skillStyles = { 1: 'wide dark', 6: 'wide blue' }

function About() {
  const { text } = useLanguage()
  const { about, home } = text

  return (
    <>
      <title>{`${about.title} | ${text.college}`}</title>
      {/* Верх такой же, как на главной */}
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

      {/* Наше направление — большой блок, остальные четыре вокруг него */}
      <section className="section">
        <h2>{about.programsTitle}</h2>
        <div className="mosaic mosaic-programs">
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
        </div>
      </section>

      <section className="section mosaic mosaic-study">
        <img src="/students/coding.jpg" alt="" width="1500" height="1000" loading="lazy" />
        <div className="tile blue">
          <h2>{about.studyTitle}</h2>
          <p className="tile-lead">{about.studyText}</p>
          <p>{about.studySubjects}</p>
          <div className="tile-links">
            <Link to="/plan" className="button">
              <SlideTitle>{about.studyPlan}</SlideTitle>
            </Link>
            <TextLink to="/technologies">{about.studyTechnologies}</TextLink>
          </div>
        </div>
        <div className="mosaic-facts">
          {text.facts.map((fact) => (
            <Tile key={fact.id} title={fact.title} text={fact.text} className="number" />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{about.skillsTitle}</h2>
        <div className="mosaic mosaic-skills">
          {text.skills.map((skill) => (
            <Tile
              key={skill.id}
              title={skill.title}
              text={skill.text}
              className={skillStyles[skill.id]}
            />
          ))}
        </div>
      </section>

      <section className="section mosaic mosaic-college">
        <div className="tile">
          <h2>{about.collegeTitle}</h2>
          <p>{about.collegeText}</p>
        </div>
        <img src="/students/college.jpg" alt="" width="1500" height="1000" loading="lazy" />
        {text.history.map((item) => (
          <Tile key={item.id} title={item.title} text={item.text} className="number" />
        ))}
      </section>

      <section className="section">
        <h2>{about.missionTitle}</h2>
        <div className="mosaic mosaic-mission">
          {text.mission.map((item) => (
            <Tile
              key={item.id}
              title={item.label}
              lead={item.title}
              text={item.text}
              className={item.id === 1 ? 'dark' : 'light'}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default About
