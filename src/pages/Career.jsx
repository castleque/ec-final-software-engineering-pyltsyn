import Card from '../components/Card.jsx'
import { partners } from '../data/careers.js'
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
        <div className="cards professions">
          {text.professions.map((profession) => (
            <Card key={profession.id} title={profession.title} subtitle={profession.text} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>{career.benefitsTitle}</h2>
        <div className="cards">
          {text.benefits.map((benefit) => (
            <Card key={benefit.id} title={benefit.title} subtitle={benefit.text} />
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
      <section className="section">
        <h2>{career.storiesTitle}</h2>
        <div className="quote story">
          <img
            src="/student-aizhan.jpg"
            alt={career.storyName}
            width="600"
            height="900"
            loading="lazy"
          />
          <div className="quote-text">
            <p>{career.story}</p>
            <p className="quote-author">{career.storyAuthor}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>{career.internshipsTitle}</h2>
        <p>{career.internshipsText}</p>
        <div className="cards">
          {text.internshipSteps.map((step) => (
            <Card key={step.id} title={step.title} subtitle={step.text} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Career
