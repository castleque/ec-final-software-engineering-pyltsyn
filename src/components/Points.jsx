// Короткие пункты в колонках: заголовок и текст под тонкой линией
function Points({ items, columns = 3 }) {
  return (
    <div className={columns === 2 ? 'points two' : 'points'}>
      {items.map((item) => (
        <article key={item.id} className="point">
          <h3>{item.title}</h3>
          {item.lead && <p className="point-lead">{item.lead}</p>}
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  )
}

export default Points
