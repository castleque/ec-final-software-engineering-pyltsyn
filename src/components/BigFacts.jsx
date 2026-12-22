// Крупные цифры в одном белом блоке: значение большим шрифтом и пояснение под ним
function BigFacts({ items }) {
  return (
    <div className="big-facts">
      {items.map((item) => (
        <article key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  )
}

export default BigFacts
