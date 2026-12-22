import TechItem from '../components/TechItem.jsx'
import { technologies } from '../data/technologies.js'
import { useLanguage } from '../i18n/language.js'

function Technologies() {
  const { text } = useLanguage()
  const { technologiesPage } = text

  return (
    <>
      <title>{`${technologiesPage.title} | ${text.college}`}</title>
      <h1>{technologiesPage.title}</h1>
      <p>{technologiesPage.lead}</p>
      <ul className="techs">
        {technologies.map((tech) => (
          <TechItem
            key={tech.id}
            icon={tech.icon}
            name={tech.name}
            purpose={text.technologies[tech.id]?.purpose ?? tech.purpose}
            semester={text.plan.semester(tech.semester)}
          />
        ))}
      </ul>
    </>
  )
}

export default Technologies
