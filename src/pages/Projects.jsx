import { useState } from 'react'
import CategoryFilter from '../components/CategoryFilter.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Steps from '../components/Steps.jsx'
import { projects, projectCategories } from '../data/projects.js'
import { useLanguage } from '../i18n/language.js'

function Projects() {
  const { text } = useLanguage()
  const { projectsPage } = text
  const [category, setCategory] = useState('Все')

  const visibleProjects =
    category === 'Все'
      ? projects
      : projects.filter((project) => project.category === category)

  return (
    <>
      <title>{`${projectsPage.title} | ${text.college}`}</title>
      <h1>{projectsPage.title}</h1>
      <p className="lead">{projectsPage.lead}</p>

      <CategoryFilter
        categories={projectCategories}
        labels={text.projectCategories}
        active={category}
        onChange={setCategory}
      />

      {/* key: после смены фильтра ряд снова начинается с первой карточки */}
      <div className="cards two swipe" key={category}>
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            value={text.projects[project.id]?.value ?? project.value}
            result={text.projects[project.id]?.result ?? project.result}
            title={text.projects[project.id]?.title ?? project.title}
            category={text.projectCategories[project.category] ?? project.category}
            author={text.projects[project.id]?.author ?? project.author}
            text={text.projects[project.id]?.text ?? project.text}
          />
        ))}
      </div>

      <section className="section">
        <h2>{projectsPage.stepsTitle}</h2>
        <p className="lead">{projectsPage.stepsLead}</p>
        <Steps items={projectsPage.steps} />
      </section>
    </>
  )
}

export default Projects
