import Logo from './Logo.jsx'

// Сверху тёмный блок с логотипом EC, как на главном экране.
// value и result — главный итог проекта крупно: «1 200 пользователей»
function ProjectCard({ title, category, author, text, value, result }) {
  return (
    <article className="card project">
      <div className="project-cover">
        <Logo className="project-logo" />
        <p>{category}</p>
        <h2>{title}</h2>
      </div>
      <div className="project-body">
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
