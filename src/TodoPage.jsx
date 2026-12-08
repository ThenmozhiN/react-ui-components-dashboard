import React, { useState } from 'react';

// src/TodoPage.jsx
            function TodoPage() {
  // Move your handlers here (e.g., handleAddTodo, handleListClick)
     
// Seed initial data to save time testing
const INITIAL_TODOS = [
  { id: 1, text: 'Review closure mechanics', category: 'JS', completed: true },
  { id: 2, text: 'Implement custom debounce', category: 'React', completed: false },
  { id: 3, text: 'Optimize DOM rendering tree', category: 'Architecture', completed: false },

];

  const [todos, setTodos] = useState(INITIAL_TODOS);
  const [filter, setFilter] = useState('All'); // 'All' | 'Active' | 'Completed'
  const [inputText, setInputText] = useState('');
  const [categoryText, setCategoryText] = useState('JS');

  const totalCount = todos.length;
  const completedCount = todos.filter(t => t.completed).length;
  const completionPercentage = totalCount ? Math.round((completedCount / totalCount) * 100) : 0;

  const categoryMetrics = todos.reduce((acc, current) => {
    acc[current.category] = (acc[current.category] || 0) + 1;
    return acc;
  }, {});

  const filteredTodos = todos.filter(todo => {
    if (filter === 'Active') return !todo.completed;
    if (filter === 'Completed') return todo.completed;
    return true; // 'All'
  });

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newTodo = {
      id: crypto.randomUUID(), // Modern native alternative to uuid library
      text: inputText.trim(),
      category: categoryText,
      completed: false
    };

    // Correct: Spreading into a new array to preserve immutability
    setTodos(prevTodos => [...prevTodos, newTodo]);
    setInputText('');
  };

  // --- 3. INTERVIEW FLASHPOINT: EVENT DELEGATION PATTERN ---
  // Instead of passing separate inline functions to 1,000 list rows, 
  // we catch actions dynamically via data attributes.
  const handleListClick = (e) => {
    const target = e.target;
    const action = target.getAttribute('data-action');
    const id = target.getAttribute('data-id');
    
    if (!action || !id) return;

    if (action === 'toggle') {
      setTodos(prev => prev.map(todo => 
        todo.id.toString() === id ? { ...todo, completed: !todo.completed } : todo
      ));
    }

    if (action === 'delete') {
      setTodos(prev => prev.filter(todo => todo.id.toString() !== id));
    }
  };
  return (
    <div>
        
     <main className="app-page"> 
            <div className="analytics">
              <h3>📊 Task List</h3>

              <p>
                Progress:
                 <strong>{completedCount} / {totalCount} ({completionPercentage}%)</strong>
              </p>

              <div>
                <strong>Distribution: </strong>

                {Object.entries(categoryMetrics).map(([cat, count]) => (
                  <span key={cat} className="category-metric">
                    {cat}: {count}
                  </span>
                ))}
              </div>
            </div>
            <form onSubmit={handleAddTodo} className="todo-form">
              <input
                type="text"
                placeholder="New task..."
                value={inputText}
                onChange={e => setInputText(e.target.value)}
              />

              <select
                value={categoryText}
                onChange={e => setCategoryText(e.target.value)}
              >
                <option value="JS">JS</option>
                <option value="React">React</option>
                <option value="Architecture">Architecture</option>
              </select>

              <button type="submit">Add</button>
            </form>
            {/* Filters */}
            <div className="filters">
              {['All', 'Active', 'Completed'].map(type => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={filter === type ? 'active-filter' : ''}
                >
                  {type}
                </button>
              ))}
            </div>
            {/* Todo List */}
            <ul onClick={handleListClick} className="todo-list">
              {filteredTodos.map(todo => (
                <li
                  key={todo.id}
                  className={todo.completed ? 'completed-todo' : ''}
                >
                  <div>
                    <span className="todo-category">
                      {todo.category}
                    </span>

                    {todo.text}
                  </div>

                  <div className="todo-actions">
                    <button
                      data-action="toggle"
                      data-id={todo.id}
                    >
                      {todo.completed ? 'Undo' : 'Done'}
                    </button>

                    <button
                      data-action="delete"
                      data-id={todo.id}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}

              {filteredTodos.length === 0 && (
                <p className="empty-message">
                  No items in this scope.
                </p>
              )}
            </ul>           
          </main>
         
    </div> 
  );
}

export default TodoPage;