import { Check } from 'lucide-react'
import BigFacts from '../components/BigFacts.jsx'
import Logo from '../components/Logo.jsx'
import Scene from '../components/Scene.jsx'
import Steps from '../components/Steps.jsx'
import { partners, professionScenes } from '../data/careers.js'
import { useLanguage } from '../i18n/language.js'

function Career() {
  const { text } = useLanguage()
  const { career } = text

  return (
    <>
      <title>{`${career.title} | ${text.college}`}</title>
      <h1>{career.title}</h1>
      <p className="lead">{career.lead}</p>

      <section className="section">
        <h2>{career.professionsTitle}</h2>
        <p className="lead">{career.professionsLead}</p>
        <div className="professions swipe">
          {text.professions.map((profession) => (
            <article key={profession.id} className="card profession">
              <Scene name={professionScenes[profession.id]} />
              <div className="profession-text">
                <h3>{profession.title}</h3>
                <p>{profession.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{career.benefitsTitle}</h2>
        <p className="lead">{career.benefitsLead}</p>
        {/* Две стороны — два цвета: студенты синие, компании тёмные */}
        <div className="sides">
          {text.benefits.map((side) => (
            <article key={side.id} className={`side ${side.id}`}>
              <Logo className="side-logo" />
              <h3>{side.title}</h3>
              <ul>
                {side.items.map((item) => (
                  <li key={item.title}>
                    <Check size={22} aria-hidden="true" />
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{career.partnersTitle}</h2>
        <p>{career.partnersText}</p>
        <ul className="partners">
          {partners.map((partner) => (
            <li key={partner.id}>
              <img src={partner.logo} alt={text.partnerNames[partner.id] ?? partner.name} width="360" height="169" loading="lazy" />
            </li>
          ))}
        </ul>
      </section>

      {/* Источник: college.edu.kg/student-life */}
      <section className="section study photo-right story">
        <img
          src="/student-aizhan.jpg"
          alt={career.storyName}
          width="1000"
          height="1500"
          loading="lazy"
        />
        <div className="study-text">
          <h2>{career.storiesTitle}</h2>
          <p>{career.story}</p>
          <p className="quote-author">{career.storyAuthor}</p>
        </div>
      </section>

      <section className="section">
        <h2>{career.internshipsTitle}</h2>
        <p className="lead">{career.internshipsText}</p>
        <BigFacts items={text.internshipFacts} />
        <h3 className="subtitle">{career.stepsTitle}</h3>
        <Steps items={text.internshipSteps} />
        <h3 className="subtitle">{career.examplesTitle}</h3>
        <ul className="examples">
          {text.internshipExamples.map((example) => (
            <li key={example.id}>
              <strong>{example.title}</strong>
              {example.text}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default Career
