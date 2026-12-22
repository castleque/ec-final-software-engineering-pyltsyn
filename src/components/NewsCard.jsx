import { Link } from 'react-router'
import SlideTitle from './SlideTitle.jsx'

function NewsCard({ id, date, category, title, short }) {
  return (
    <article className="card link-card">
      <p className="news-meta">
        <span className="tag">{category}</span> {date}
      </p>
      <h2>
        <Link to={`/news/${id}`}>
          <SlideTitle>{title}</SlideTitle>
        </Link>
      </h2>
      <p>{short}</p>
    </article>
  )
}

export default NewsCard
