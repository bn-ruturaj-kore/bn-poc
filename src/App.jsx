import { useRef, useState } from 'react'
import './App.css'

function App() {
  const [taskText, setTaskText] = useState('')
  const [tasks, setTasks] = useState([])
  const nextId = useRef(0)

  function addTask(event) {
    event.preventDefault()
    const text = taskText.trim()
    if (!text) return

    const task = { id: nextId.current++, text, completed: false }
    setTasks((currentTasks) => [...currentTasks, task])
    setTaskText('')
  }

  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  return (
    <main className="todo">
      <h1>To-Do List</h1>
      <p className="intro">Keep track of your daily tasks.</p>

      <form className="task-form" onSubmit={addTask}>
        <label htmlFor="task">New task</label>
        <div className="task-entry">
          <input
            id="task"
            type="text"
            value={taskText}
            onChange={(event) => setTaskText(event.target.value)}
            placeholder="What needs to be done?"
          />
          <button type="submit">Add task</button>
        </div>
      </form>

      {tasks.length === 0 ? (
        <p className="empty">No tasks yet. Add one above to get started.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li className="task" key={task.id}>
              <label className={task.completed ? 'task-label completed' : 'task-label'}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span>{task.text}</span>
              </label>
              <button
                className="delete"
                type="button"
                aria-label={`Delete ${task.text}`}
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
