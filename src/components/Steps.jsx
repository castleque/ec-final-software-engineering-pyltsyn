// Шаги по порядку: номера соединены линией, последний шаг — цель, он выделен
function Steps({ items }) {
  return (
    <ol className="steps">
      {items.map((item, index) => (
        <li key={item.id}>
          <span className="step-number">{index + 1}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

export default Steps
