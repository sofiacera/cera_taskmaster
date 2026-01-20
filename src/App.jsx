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

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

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
      </div>
    </>
  );
}

export default App;
