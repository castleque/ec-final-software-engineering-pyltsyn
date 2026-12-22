import { Link } from 'react-router'
import SlideTitle from './SlideTitle.jsx'

function ProgramCard({ id, title, image, short, more }) {
  return (
    <article className="program-card link-card">
      <img src={image} alt="" width="900" height="600" loading="lazy" />
      <div className="program-card-body">
        <h3>
          <SlideTitle>{title}</SlideTitle>
        </h3>
        <p>{short}</p>
        <Link to={`/programs/${id}`} className="button-blue" aria-label={`${more}: ${title}`}>
          {more}
        </Link>
      </div>
    </article>
  )
}

export default ProgramCard
