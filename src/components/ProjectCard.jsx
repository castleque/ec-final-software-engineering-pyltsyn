function ProjectCard({ title, category, author, text }) {
  return (
    <article className="card project">
      <span className="tag">{category}</span>
      <h2>{title}</h2>
      <p>{text}</p>
      <p className="project-author">{author}</p>
    </article>
  )
}

export default ProjectCard
