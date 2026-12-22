import Card from '../components/Card.jsx'
import Roadmap from '../components/Roadmap.jsx'
import { useLanguage } from '../i18n/language.js'

function Plan() {
  const { text } = useLanguage()
  const { plan } = text

  return (
    <>
      <title>{`${plan.title} | ${text.college}`}</title>
      <h1>{plan.title}</h1>
      <p className="lead">{plan.lead}</p>

      <div className="cards plan-facts">
        {text.planFacts.map((fact) => (
          <Card key={fact.id} title={fact.title} subtitle={fact.text} />
        ))}
      </div>

      <Roadmap />

      <p className="plan-source">
        {plan.source}{' '}
        <a href="https://college.edu.kg/academics/software-engineering">
          college.edu.kg/academics/software-engineering
        </a>
      </p>
    </>
  )
}

export default Plan
