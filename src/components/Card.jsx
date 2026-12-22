// image — необязательная картинка сверху карточки
function Card({ title, subtitle, image }) {
  return (
    <article className="card">
      {image && (
        <img className="card-image" src={image} alt="" width="900" height="600" loading="lazy" />
      )}
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </article>
  )
}

export default Card