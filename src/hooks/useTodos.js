import { useState, useEffect, useCallback } from 'react'
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../services/todoService'

export function useTodos() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadTodos = useCallback(async () => {
    try {
      setLoading(true)
      const data = await fetchTodos()
      setTodos(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTodos()
  }, [loadTodos])

  const addTodo = async (text) => {
    if (!text.trim()) return
    try {
      const todo = await createTodo(text.trim())
      setTodos((prev) => [todo, ...prev])
    } catch (err) {
      setError(err.message)
    }
  }

  const toggleTodo = async (id, completed) => {
    try {
      const updated = await updateTodo(id, { completed: !completed })
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
    } catch (err) {
      setError(err.message)
    }
  }

  const editTodo = async (id, text) => {
    if (!text.trim()) return
    try {
      const updated = await updateTodo(id, { text: text.trim() })
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)))
    } catch (err) {
      setError(err.message)
    }
  }

  const removeTodo = async (id) => {
    try {
      await deleteTodo(id)
      setTodos((prev) => prev.filter((t) => t.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  return { todos, loading, error, addTodo, toggleTodo, editTodo, removeTodo }
}
