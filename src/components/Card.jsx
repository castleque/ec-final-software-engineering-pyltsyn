import { Link } from 'react-router'
import SlideTitle from './SlideTitle.jsx'

// image — необязательная картинка сверху, to — ссылка: тогда нажимается вся карточка
function Card({ title, subtitle, image, to }) {
  return (
    <article className={to ? 'card link-card' : 'card'}>
      {image && (
        <img className="card-image" src={image} alt="" width="800" height="1000" loading="lazy" />
      )}
      <h2>
        {to ? (
          <Link to={to}>
            <SlideTitle>{title}</SlideTitle>
          </Link>
        ) : (
          title
        )}
      </h2>
      <p>{subtitle}</p>
    </article>
  )
}

export default Card
