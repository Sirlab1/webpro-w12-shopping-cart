import { useState } from 'react';

// Challenge: counter with history (two state variables)
export default function CounterWithHistory() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([0]);

  // Every change goes through here, so history always stays in sync
  const update = (next) => {
    if (next === count) return;
    setCount(next);
    setHistory((prev) => [...prev, next]);
  };

  // Undo: go back to the previous value and drop the last history item
  const undo = () => {
    if (history.length < 2) return;
    setCount(history[history.length - 2]);
    setHistory((prev) => prev.slice(0, -1));
  };

  return (
    <div>
      <p className="w12-big" aria-live="polite">
        {count}
      </p>

      <div className="w12-row">
        <button type="button" className="btn primary" onClick={() => update(count + 1)}>
          +1
        </button>
        <button type="button" className="btn" onClick={() => update(count - 1)}>
          −1
        </button>
        <button type="button" className="btn" onClick={() => update(0)}>
          Reset
        </button>
        <button type="button" className="btn" onClick={undo} disabled={history.length < 2}>
          Undo
        </button>
      </div>

      <p className="w12-note">History (last 5): [{history.slice(-5).join(', ')}]</p>
    </div>
  );
}
