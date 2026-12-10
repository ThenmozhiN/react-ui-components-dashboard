import React, { useState, useEffect } from "react";
import "./Css/TodoList.css";

// Starting tasks come from DummyJSON (real API call).
// Add / Edit / Delete are handled in React state and saved in localStorage,
// because DummyJSON does not really store new data.
const API_URL = "https://dummyjson.com/todos?limit=2";
const STORAGE_KEY = "todos";

function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  // Load saved tasks, or fetch the starting tasks the first time
useEffect(() => {
  const loadTodos = async () => {
    try {
      setLoading(true);

      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        setTodos(JSON.parse(saved));
      } else {
        const response = await fetch(API_URL);
        const data = await response.json();
        setTodos(data.todos);
      }

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoaded(true);
    }
  };

  loadTodos();
}, []);

  // Save every change (only after the first load is finished)
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // ignore storage errors
    }
  }, [todos, loaded]);

  // ADD / UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    if (editingId !== null) {
      setTodos(
        todos.map((item) =>
          item.id === editingId ? { ...item, todo: task } : item
        )
      );
    } else {
      setTodos([...todos, { id: Date.now(), todo: task, completed: false }]);
    }

    setTask("");
    setEditingId(null);
    setError("");
  };

  // EDIT - Load selected task into input
  const handleEdit = (item) => {
    setTask(item.todo);
    setEditingId(item.id);
  };

  // DELETE
  const handleDelete = (id) => {
    setTodos(todos.filter((item) => item.id !== id));

    if (editingId === id) {
      setTask("");
      setEditingId(null);
    }
  };

  // RESET - clear saved tasks and load the sample list again
  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    window.location.reload();
  };

  return (
    <div className="todo-container">
    
    <h2>My Todo List</h2>

   
 

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <form className="todo-input" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button type="submit">
          {editingId !== null ? "Update" : "Add"}
        </button>

        {editingId !== null && (
          <button
            type="button"
            onClick={() => {
              setTask("");
              setEditingId(null);
            }}
          >
            Cancel
          </button>
        )}

       
      </form>

      {!loading && loaded && todos.length === 0 && (
        <p>No tasks yet. Add your first task above.</p>
      )}

      <ul className="todo-list">
        {todos.map((item) => (
          <li key={item.id}>
            <span>{item.todo}</span>

            <div className="todo-actions">
              <button onClick={() => handleEdit(item)}>Edit</button>

              <button onClick={() => handleDelete(item.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
       <div className="todo-footer">
       <button type="button" onClick={handleReset}>
        Reset
      </button>
      </div>
    </div>
  );
}

export default TodoPage;