function ProjectCard({ title, category, author, text, image }) {
  return (
    <article className="media-card project">
      <img src={image} alt="" width="1100" height="733" loading="lazy" />
      <div className="media-card-body">
        <span className="tag">{category}</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <p className="project-author">{author}</p>
      </div>
    </article>
  )
}

export default ProjectCard
