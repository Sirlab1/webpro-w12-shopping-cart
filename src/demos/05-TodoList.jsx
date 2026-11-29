import { useState } from 'react';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  // Add: spread the old items and append a new one
  const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos((prev) => [...prev, { id: Date.now(), text: input.trim(), done: false }]);
    setInput('');
  };

  // Remove: filter creates a new array
  const removeTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));

  // Toggle: map creates a new array
  const toggleTodo = (id) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div>
      <form className="w12-inline" onSubmit={addTodo}>
        <div className="w12-field">
          <label htmlFor="todo-input">New task</label>
          <input
            id="todo-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Learn useState"
          />
        </div>
        <button type="submit" className="btn primary">
          Add
        </button>
      </form>

      {todos.length === 0 ? (
        <p className="w12-note">No tasks yet. Add one above.</p>
      ) : (
        <ul className="w12-list">
          {todos.map((t) => (
            <li key={t.id}>
              <input
                type="checkbox"
                id={`todo-${t.id}`}
                checked={t.done}
                onChange={() => toggleTodo(t.id)}
              />
              <label htmlFor={`todo-${t.id}`} className={t.done ? 'done' : undefined}>
                {t.text}
              </label>
              <button
                type="button"
                className="btn"
                onClick={() => removeTodo(t.id)}
                aria-label={`Remove ${t.text}`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="w12-note">
        {remaining} of {todos.length} tasks left
      </p>
    </div>
  );
}
