import React, { useState, useEffect } from "react";
import "../App.css";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

useEffect(() => {
  try {
    const saved = localStorage.getItem("tasks");
    if (saved && saved !== "undefined") {
      setTasks(JSON.parse(saved));
    }
  } catch (err) {
    console.error("Error loading tasks:", err);
    setTasks([]);
  }
}, []);

useEffect(() => {
  if (tasks.length > 0) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
}, [tasks]);

  const handleAddTask = () => {
    if (newTask.trim() === "") return;

    const task = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  };

  const handleToggle = (id) => {
    setTasks(tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const filteredTasks =
    filter === "all"
      ? tasks : filter === "active"
      ? tasks.filter((t) => !t.completed) : tasks.filter((t) => t.completed);

  return (
    <div className="app">
      <h1>To-Do List</h1>

      <div className="input-section">
        <input type="text" placeholder="Add a new task..."
        value={newTask} onChange={(e) => setNewTask(e.target.value)}/>
        <button onClick={handleAddTask}>Add</button>
      </div>

      <div className="filters">
        <button className={filter === "all" ? "activeFilter" : ""}
        onClick={() => setFilter("all")}>All</button>

        <button className={filter === "active" ? "activeFilter" : ""}
        onClick={() => setFilter("active")}>Active</button>

        <button className={filter === "completed" ? "activeFilter" : ""}
        onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <ul className="task-list scroll-area">
        {filteredTasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>
            <div className="task-content">
              <input type="checkbox" checked={task.completed}
              onChange={() => handleToggle(task.id)}/>
              <span>{task.text}</span>
            </div>
            <button id="btn" onClick={() => handleDelete(task.id)}>Delete</button>
          </li>
        ))}
      </ul>

      <div className="footer">
        <h4><span>{tasks.filter((t) => !t.completed).length} items left</span></h4>
        <button className="clearBtn" onClick={clearCompleted}>Clear completed</button>
      </div>
    </div>
  );
}

export default Todo;