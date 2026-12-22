import TextLink from './TextLink.jsx'

function ProgramCard({ id, title, image, short, more }) {
  return (
    <article className="program-card link-card">
      <img src={image} alt="" width="900" height="600" loading="lazy" />
      <div className="program-card-body">
        <h3>{title}</h3>
        <p>{short}</p>
        <TextLink to={`/programs/${id}`} label={`${more}: ${title}`}>
          {more}
        </TextLink>
      </div>
    </article>
  )
}

export default ProgramCard
