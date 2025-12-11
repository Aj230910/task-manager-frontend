import "./App.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { getDeviceId } from "./utils/device";

const API = "https://task-manager-backend-7a35.onrender.com/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editTaskId, setEditTaskId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const deviceId = getDeviceId();

  const loadTasks = async () => {
    const res = await axios.get(`${API}?deviceId=${deviceId}`);
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const saveTask = async () => {
    if (!title.trim()) return alert("Title cannot be empty");

    if (editTaskId) {
      await axios.put(`${API}/${editTaskId}`, { title, description });
      setEditTaskId(null);
    } else {
      await axios.post(API, { deviceId, title, description });
    }

    setTitle("");
    setDescription("");
    loadTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    loadTasks();
  };

  // Dark mode apply
  document.body.className = darkMode ? "dark" : "";

  return (
    <div className="wrapper fade-in">

      {/* HEADER */}
      <div className="header-row">
        <h1 className="heading">Task Manager</h1>
        <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌑"}
        </button>
      </div>

      {/* INPUT FORM */}
      <div className="card">
        <h2>{editTaskId ? "Edit Task" : "Add New Task"}</h2>

        <input
          placeholder="Task Title"
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description (optional)"
          className="input"
          style={{ height: "90px" }}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="btn-primary" onClick={saveTask}>
          {editTaskId ? "Update Task" : "Add Task"}
        </button>
      </div>

      {/* TASK LIST */}
      <div className="task-list">
        {tasks.map((task) => (
          <div key={task._id} className="task-card task-animate">
            <div>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
            </div>

            <div className="actions">
              <button
                className="btn-edit"
                onClick={() => {
                  setEditTaskId(task._id);
                  setTitle(task.title);
                  setDescription(task.description);
                }}
              >
                Edit
              </button>

              <button
                className="btn-delete"
                onClick={() => deleteTask(task._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {tasks.length === 0 && (
          <p className="empty">No tasks yet. Start adding!</p>
        )}
      </div>
    </div>
  );
}

export default App;
