// image — необязательная картинка сверху
function Card({ title, subtitle, image }) {
  return (
    <article className="card">
      {image && (
        <img className="card-image" src={image} alt="" width="800" height="1000" loading="lazy" />
      )}
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </article>
  )
}

export default Card
