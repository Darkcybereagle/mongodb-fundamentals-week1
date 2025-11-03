import { useState } from "react";

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, input]);
      setInput("");
    }
  };

  const removeTask = (index) => {
        setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">Task Manager</h2>
      <div className="mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a task"
          className="border px-2 py-1 rounded"
        />
        <button
          onClick={addTask}
          className="ml-2 px-4 py-1 bg-blue-500 text-white rounded"
        >
          Add
        </button>
      </div>
      <ul className="list-disc pl-6">
        {tasks.map((task, index) => (
          <li key={index} className="mb-2 flex justify-between items-center">
            {task}
            <button
              onClick={() => removeTask(index)}
              className="ml-2 px-2 py-1 bg-red-500 text-white rounded"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
