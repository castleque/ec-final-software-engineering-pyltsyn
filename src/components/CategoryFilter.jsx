// categories — категории из данных, labels — их названия на выбранном языке
function CategoryFilter({ categories, labels, active, onChange }) {
  return (
    <div className="filter">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={category === active ? 'active' : ''}
          aria-pressed={category === active}
          onClick={() => onChange(category)}
        >
          {labels[category] ?? category}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
