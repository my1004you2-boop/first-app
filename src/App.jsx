import { useState } from 'react'
import { useTodos } from './hooks/useTodos'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoFilter from './components/TodoFilter'
import './App.css'

function App() {
  const [filter, setFilter] = useState('all')
  const { todos, loading, error, addTodo, toggleTodo, editTodo, removeTodo } = useTodos()

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>📝 Todo App</h1>
          <p className="subtitle">오늘의 할 일을 관리하세요</p>
        </header>

        <TodoForm onAdd={addTodo} />

        {error && <div className="error-banner">오류: {error}</div>}

        <TodoFilter
          filter={filter}
          onFilterChange={setFilter}
          todos={todos}
        />

        {loading ? (
          <div className="loading">불러오는 중...</div>
        ) : (
          <TodoList
            todos={todos}
            filter={filter}
            onToggle={toggleTodo}
            onEdit={editTodo}
            onDelete={removeTodo}
          />
        )}
      </div>
    </div>
  )
}

export default App
