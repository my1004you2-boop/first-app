import TodoItem from './TodoItem'

export default function TodoList({ todos, filter, onToggle, onEdit, onDelete }) {
  const filtered = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  if (filtered.length === 0) {
    return (
      <div className="empty-state">
        {filter === 'completed' ? '완료된 할 일이 없습니다.' : '할 일을 추가해보세요!'}
      </div>
    )
  }

  return (
    <ul className="todo-list">
      {filtered.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
