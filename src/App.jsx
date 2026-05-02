import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  function addTodo() {
    if (!input.trim()) return
    setTodos([...todos, { id: Date.now(), text: input, done: false }])
    setInput('')
  }

  function toggleTodo(id) {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ))
  }

  function deleteTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', background: 'white', padding: '2rem', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h1 style={{ marginBottom: '1rem', color: '#333' }}>📝 Meri Todo List</h1>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
          placeholder="Kaam likho..."
          style={{ flex: 1, padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' }}
        />
        <button
          onClick={addTodo}
          style={{ padding: '8px 16px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' }}
        >
          Add
        </button>
      </div>

      {todos.length === 0 && (
        <p style={{ color: '#aaa', textAlign: 'center', padding: '1rem' }}>Koi todo nahi abhi!</p>
      )}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', marginBottom: '8px', background: '#f9f9f9', borderRadius: '6px', border: '1px solid #eee' }}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{ cursor: 'pointer', textDecoration: todo.done ? 'line-through' : 'none', color: todo.done ? '#aaa' : '#333', flex: 1 }}
            >
              {todo.done ? '✅' : '⬜'} {todo.text}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', padding: '4px 10px', cursor: 'pointer', marginLeft: '8px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {todos.length > 0 && (
        <p style={{ textAlign: 'right', color: '#888', fontSize: '13px', marginTop: '8px' }}>
          Total: {todos.length} | Done: {todos.filter(t => t.done).length}
        </p>
      )}
    </div>
  )
}

export default App