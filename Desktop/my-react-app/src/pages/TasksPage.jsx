import { useState, useEffect } from 'react'

function TaskManager() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('All')

  // Load tasks from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('tasks')) || []
    setTasks(saved)
  }, [])

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (input.trim() === '') return
    setTasks([...tasks, { id: Date.now(), text: input, completed: false }])
    setInput('')
  }

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true
    if (filter === 'Active') return !task.completed
    if (filter === 'Completed') return task.completed
  })

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Task Manager</h2>
      <div className="flex mb-4 space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add new task"
          className="border p-2 flex-1 rounded"
        />
        <button onClick={addTask} className="bg-blue-600 text-white px-4 rounded hover:bg-blue-500">
          Add
        </button>
      </div>

      <div className="mb-4 space-x-2">
        {['All', 'Active', 'Completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded border ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul>
        {filteredTasks.map(task => (
          <li key={task.id} className="flex justify-between items-center mb-2 p-2 border rounded">
            <span className={task.completed ? 'line-through text-gray-500' : ''}>{task.text}</span>
            <div className="space-x-2">
              <button onClick={() => toggleComplete(task.id)} className="text-green-600 hover:underline">
                {task.completed ? 'Undo' : 'Complete'}
              </button>
              <button onClick={() => deleteTask(task.id)} className="text-red-600 hover:underline">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TaskManager
