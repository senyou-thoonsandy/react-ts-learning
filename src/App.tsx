import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState<number>(0)

  return (
    <>
      <h1>Counter: {count}</h1>
      <section id="center">
        <button
          className="counter"
          onClick={() => setCount((count) => count - 1)}
        >
         - decrement
        </button>
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
         + increment
        </button>
         <button
          className="counter"
          onClick={() => setCount(0)}
        >
         Reset
        </button>
         <button
          className="counter"
          onClick={() => setCount((count) => count + 10)}
        >
         +10
        </button>
      </section>

    </>
  )
}

export default App
