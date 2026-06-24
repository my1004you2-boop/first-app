const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행 중' },
  { value: 'completed', label: '완료' },
]

export default function TodoFilter({ filter, onFilterChange, todos }) {
  const activeCount = todos.filter((t) => !t.completed).length
  const completedCount = todos.filter((t) => t.completed).length

  return (
    <div className="todo-filter">
      <div className="filter-buttons">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={`btn btn-filter ${filter === value ? 'active' : ''}`}
          >
            {label}
          </button>
        ))}
      </div>
      <span className="todo-stats">
        진행 중 {activeCount} · 완료 {completedCount}
      </span>
    </div>
  )
}
