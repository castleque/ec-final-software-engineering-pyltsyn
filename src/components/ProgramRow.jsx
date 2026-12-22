import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

// Направление: большое квадратное фото с одной стороны, открытый текст с другой.
// Ссылки — строки между тонкими линиями, стрелка справа
function ProgramRow({ id, en, title, image, summary, moreText, planText }) {
  return (
    <article className="program-row">
      <img src={image} alt="" width="900" height="600" loading="lazy" />
      <div className="program-row-text">
        <p className="program-label">{en}</p>
        <h3>{title}</h3>
        <p className="program-summary">{summary}</p>
        <div className="program-links">
          <Link to={`/programs/${id}`} aria-label={`${moreText}: ${title}`}>
            {moreText}
            <ArrowRight size={22} aria-hidden="true" />
          </Link>
          <Link to={`/programs/${id}#plan`} aria-label={`${planText}: ${title}`}>
            {planText}
            <ArrowRight size={22} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProgramRow
