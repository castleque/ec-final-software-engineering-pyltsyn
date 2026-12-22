import { useState } from 'react'
import CategoryFilter from '../components/CategoryFilter.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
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

      <div className="cards two">
        {visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            image={project.image}
            title={text.projects[project.id]?.title ?? project.title}
            category={text.projectCategories[project.category] ?? project.category}
            author={text.projects[project.id]?.author ?? project.author}
            text={text.projects[project.id]?.text ?? project.text}
          />
        ))}
      </div>
    </>
  )
}

export default Projects
