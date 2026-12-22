import { Link } from 'react-router'
import SlideTitle from './SlideTitle.jsx'

// Фото есть только у новостей, где оно сделано на самом событии
// featured — самая свежая новость: крупная карточка, фото слева, текст справа
function NewsCard({ id, date, category, title, short, image, featured }) {
  return (
    <article className={featured ? 'media-card link-card featured' : 'media-card link-card'}>
      {image && <img src={image} alt="" width="1100" height="733" />}
      <div className="media-card-body">
        <p className="news-meta">
          <span className="tag">{category}</span> {date}
        </p>
        <h2>
          <Link to={`/news/${id}`}>
            <SlideTitle>{title}</SlideTitle>
          </Link>
        </h2>
        <p>{short}</p>
      </div>
    </article>
  )
}

export default NewsCard
