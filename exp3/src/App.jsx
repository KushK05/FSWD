import { useState, useEffect } from 'react'

// Components and Props 

function Greeting({ name }) {
  return <h2>Hello, {name}!</h2>
}

function UserCard({ username, age }) {
  return (
    <div>
      <p>Name: {username}</p>
      <p>Age: {age}</p>
    </div>
  )
}

// State and Lifecycle ---

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return <p>Current Time: {time}</p>
}

// Handling Events (Counter) ---

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

function ToggleMessage() {
  const [visible, setVisible] = useState(false)

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? 'Hide' : 'Show'} Message
      </button>
      {visible && <p>This message is conditionally rendered!</p>}
    </div>
  )
}

function App() {
  const [name, setName] = useState('Student')

  return (
    <div>
      <h1>Exp 3 - React Basics</h1>
      <hr />
      <h3>1. Components and Props</h3>
      <Greeting name="Kushagra" />
      <Greeting name="Java" />
      <UserCard username="Kush" age={19} />
      <hr />
      <h3>2. State and Lifecycle</h3>
      <Clock />
      <hr />
      <h3>3. Handling Events (Counter)</h3>
      <Counter />
      <hr />
      <label>
        Change greeting name:{' '}
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <Greeting name={name} />
      <hr />
      <h3>4. Conditional Rendering</h3>
      <ToggleMessage />
    </div>
  )
}

export default App
