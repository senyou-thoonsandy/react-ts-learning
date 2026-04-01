import { type FormEvent, useState } from 'react'
import CustomButton from './components/CustomButton'
import CustomCheckbox from './components/CustomCheckbox'

type TodoItem = {
  id: number
  text: string
  done: boolean
}

type FilterType = 'all' | 'done' | 'remaining'

function TodoListApp() {
  // Stores the text inside the input box.
  const [inputText, setInputText] = useState('')

  // Stores all todo items.
  const [todos, setTodos] = useState<TodoItem[]>([])

  // Stores which list the user wants to see.
  const [filter, setFilter] = useState<FilterType>('all')

  const totalCount = todos.length
  const doneCount = todos.filter((todo) => todo.done).length
  const remainingCount = totalCount - doneCount

  const visibleTodos = todos.filter((todo) => {
    if (filter === 'done') {
      return todo.done
    }

    if (filter === 'remaining') {
      return !todo.done
    }

    return true
  })

  let statusText = 'No list items yet'

  if (totalCount > 0 && remainingCount > 0) {
    statusText = 'Still working'
  }

  if (totalCount > 0 && remainingCount === 0) {
    statusText = 'All items done'
  }

  const handleAddTodo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const newTodoText = inputText.trim()

    if (newTodoText === '') {
      return
    }

    const newTodo: TodoItem = {
      id: Date.now(),
      text: newTodoText,
      done: false,
    }

    setTodos((currentTodos) => [newTodo, ...currentTodos])
    setInputText('')
  }

  const handleToggleDone = (id: number) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            done: !todo.done,
          }
        }

        return todo
      }),
    )
  }

  const containerStyle = {
    width: '100%',
    maxWidth: '720px',
    marginRight: 'auto',
    padding: '24px',
    textAlign: 'left' as const,
  }

  const formStyle = {
    display: 'flex',
    gap: '12px',
    width: '100%',
    marginBottom: '16px',
  }

  const inputStyle = {
    flex: 1,
    padding: '10px 12px',
  }

  const buttonRowStyle = {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap' as const,
    marginBottom: '16px',
  }

  const listStyle = {
    width: '100%',
    paddingLeft: '20px',
  }

  const itemStyle = {
    marginBottom: '10px',
  }

  const itemRowStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    flexWrap: 'wrap' as const,
  }

  return (
    <div style={containerStyle}>
      <h1>My Todo List </h1>

      <form onSubmit={handleAddTodo} style={formStyle}>
        <input
          style={inputStyle}
          type="text"
          placeholder="Add new list"
          value={inputText}
          onChange={(event) => setInputText(event.target.value)}
        />
        <CustomButton type="submit" value="Add List" />
      </form>

      <div>
        <p>Show Status: {statusText}</p>
      </div>

      <div style={buttonRowStyle}>
        <CustomButton variant="outlined" name="all-button" value={`Total List (${totalCount})`} onClick={() => setFilter('all')} />
        <CustomButton variant="outlined" name="done-button" value={`Done List (${doneCount})`} onClick={() => setFilter('done')} />
        <CustomButton variant="outlined" name="remaining-button" value={`Remaining List (${remainingCount})`} onClick={() => setFilter('remaining')} />
      </div>

      <h2>
        {filter === 'all' && 'Total List'}
        {filter === 'done' && 'Done List'}
        {filter === 'remaining' && 'Remaining List'}
      </h2>

      {visibleTodos.length === 0 ? (
        <p>No items to show.</p>
      ) : (
        <ul style={listStyle}>
          {visibleTodos.map((todo) => (
            <li key={todo.id} style={itemStyle}>
              <div style={itemRowStyle}>
                <label>
                  <CustomCheckbox
                    checked={todo.done}
                    color={todo.done ? 'success' : 'primary'}
                    onChange={() => handleToggleDone(todo.id)}
                  />
                  {todo.text}
                </label>
                <CustomButton
                  color={todo.done ? 'success' : 'primary'}
                  onClick={() => handleToggleDone(todo.id)}
                  value={todo.done ? 'Undo' : 'Mark Done'}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default TodoListApp
