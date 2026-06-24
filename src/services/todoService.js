// 현재: localStorage 기반 구현
// Supabase 연결 시: 이 파일의 함수들만 수정하면 됩니다

const STORAGE_KEY = 'todos'

function loadFromStorage() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

function saveToStorage(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

export async function fetchTodos() {
  // Supabase 전환 시:
  // const { data, error } = await supabase.from('todos').select('*').order('created_at', { ascending: false })
  // if (error) throw error
  // return data
  return loadFromStorage()
}

export async function createTodo(text) {
  // Supabase 전환 시:
  // const { data, error } = await supabase.from('todos').insert([{ text, completed: false }]).select().single()
  // if (error) throw error
  // return data
  const todo = {
    id: crypto.randomUUID(),
    text,
    completed: false,
    created_at: new Date().toISOString(),
  }
  const todos = loadFromStorage()
  saveToStorage([todo, ...todos])
  return todo
}

export async function updateTodo(id, updates) {
  // Supabase 전환 시:
  // const { data, error } = await supabase.from('todos').update(updates).eq('id', id).select().single()
  // if (error) throw error
  // return data
  const todos = loadFromStorage()
  const updated = todos.map((t) => (t.id === id ? { ...t, ...updates } : t))
  saveToStorage(updated)
  return updated.find((t) => t.id === id)
}

export async function deleteTodo(id) {
  // Supabase 전환 시:
  // const { error } = await supabase.from('todos').delete().eq('id', id)
  // if (error) throw error
  const todos = loadFromStorage()
  saveToStorage(todos.filter((t) => t.id !== id))
}
