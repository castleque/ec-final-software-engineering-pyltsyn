import { Link } from 'react-router'
import Logo from '../components/Logo.jsx'
import Card from '../components/Card.jsx'
import Terminal from '../components/Terminal.jsx'
import ProgramCard from '../components/ProgramCard.jsx'
import QuizCard from '../components/QuizCard.jsx'
import AdmissionSteps from '../components/AdmissionSteps.jsx'
import SlideTitle from '../components/SlideTitle.jsx'
import { programs } from '../data/programs.js'
import { reasonLinks } from '../data/direction.js'
import { useLanguage } from '../i18n/language.js'

function Home() {
  const { text } = useLanguage()
  const { home } = text

  return (
    <>
      <title>{`${home.direction} | ${text.college}`}</title>
      <section className="hero">
        <Logo className="hero-logo" />
        <div className="hero-content">
          <p className="hero-label">{home.direction}</p>
          <h1>{home.title}</h1>
          <p>{home.lead}</p>
          <Link className="button" to="/contacts">
            <SlideTitle>{home.apply}</SlideTitle>
          </Link>
        </div>
      </section>

      <section className="stats">
        {text.stats.map((stat) => (
          <Card key={stat.id} title={stat.value} subtitle={stat.text} />
        ))}
      </section>

      <section className="section">
        <h2>{home.reasonsTitle}</h2>
        <div className="cards photo-cards swipe">
          {text.reasons.map((reason) => (
            <Card
              key={reason.id}
              title={reason.title}
              subtitle={reason.text}
              image={reasonLinks[reason.id].image}
              to={reasonLinks[reason.id].to}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{home.programsTitle}</h2>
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

      <section className="section" id="admission">
        <h2>{home.admissionTitle}</h2>
        <p className="lead">{home.admissionLead}</p>
        <AdmissionSteps
          steps={text.admissionSteps}
          applyText={home.applyOnline}
          askText={home.askQuestion}
        />
      </section>

      <section className="section study photo-right story director">
        <img
          src="/director.jpg"
          alt={home.directorName}
          width="1200"
          height="1389"
          loading="lazy"
        />
        <div className="study-text">
          <h2>{home.directorTitle}</h2>
          <p>{home.quote}</p>
          <p className="quote-author">{home.quoteAuthor}</p>
        </div>
      </section>

      <section className="section try">
        <div>
          <h2>{home.codeTitle}</h2>
          <p>{home.codeText}</p>
          <Link to="/quiz" className="button-blue">
            <SlideTitle>{home.takeQuiz}</SlideTitle>
          </Link>
        </div>
        <Terminal label={home.codeLabel} />
      </section>
    </>
  )
}

export default Home
