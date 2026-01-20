import { useState } from "react";
import "./App.css";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState([]);
  
  const addTask = () => {
    if (!inputValue.trim()) return;
    setTasks([...tasks, inputValue]);
    setInputValue("");
  };
  
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };
  
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  
  const pendingTasksCount = tasks.length;

  return (
    <>
      {/* Animated Background */}
      <div className="neon-bg"></div>

      <div className="app-container">
        <h1>Task Master</h1>

        <div className="input-group">
          <input
            type="text"
            placeholder="Add new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={addTask}>Add</button>
        </div>

        <ul>
          {tasks.map((task, index) => (
            <li key={index}>
              {task}
              <button
                className="delete-btn"
                onClick={() => deleteTask(index)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
        
        <p className="task-count">You have {pendingTasksCount} pending tasks.</p>
      </div>
    </>
  );
}

export default App;