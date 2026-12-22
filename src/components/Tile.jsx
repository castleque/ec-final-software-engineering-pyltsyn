// Блок мозаики. className задаёт размер (big, wide) и цвет (blue, dark, light)
function Tile({ title, lead, text, className = '' }) {
  return (
    <article className={`tile ${className}`}>
      <h3>{title}</h3>
      {lead && <p className="tile-lead">{lead}</p>}
      <p>{text}</p>
    </article>
  )
}

export default Tile
