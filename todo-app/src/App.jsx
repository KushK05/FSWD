import { useState } from 'react'

function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <div>
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        <strong>{todo.title}</strong> - {todo.description}
      </span>
      <span> [{todo.completed ? 'Completed' : 'Pending'}] </span>
      <button onClick={() => onToggle(todo.id)}>
        {todo.completed ? 'Undo' : 'Complete'}
      </button>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
  )
}

function AddTodo({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    onAdd(title, description)
    setTitle('')
    setDescription('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Add Todo</button>
    </form>
  )
}

function App() {
  const [todos, setTodos] = useState([])

  function addTodo(title, description) {
    setTodos([...todos, {
      id: Date.now(),
      title,
      description,
      completed: false
    }])
  }

  function deleteTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  function toggleTodo(id) {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  return (
    <div>
      <h1>Todo App</h1>
      <AddTodo onAdd={addTodo} />
      <hr />
      {todos.length === 0 && <p>No todos yet. Add one above!</p>}
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
        />
      ))}
    </div>
  )
}

export default App
