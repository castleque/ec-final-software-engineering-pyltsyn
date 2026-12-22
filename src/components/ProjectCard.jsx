import Scene from './Scene.jsx'

// value и result — главный итог проекта крупно: «1 200 пользователей»
function ProjectCard({ scene, title, category, author, text, value, result }) {
  return (
    <article className="card project">
      <Scene name={scene} />
      <div className="project-body">
        <span className="tag">{category}</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <p className="project-result">
          <strong>{value}</strong> {result}
        </p>
        <p className="project-author">{author}</p>
      </div>
    </article>
  )
}

export default ProjectCard
