import { useState } from 'react';

export default function CounterState() {
  const [count, setCount] = useState(0);

  // Safe: functional updates always use the latest value
  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  // Three updates inside ONE click
  const addThreeStale = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };
  const addThreeSafe = () => {
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
    setCount((prev) => prev + 1);
  };

  return (
    <div>
      <p className="w12-big" aria-live="polite">
        {count}
      </p>

      <div className="w12-row">
        <button type="button" className="btn" onClick={decrement}>
          −1
        </button>
        <button type="button" className="btn primary" onClick={increment}>
          +1
        </button>
        <button type="button" className="btn" onClick={reset}>
          Reset
        </button>
      </div>

      <div className="w12-row w12-mt">
        <button type="button" className="btn" onClick={addThreeStale}>
          +3 (stale: setCount(count + 1) ×3)
        </button>
        <button type="button" className="btn" onClick={addThreeSafe}>
          +3 (functional: prev =&gt; prev + 1 ×3)
        </button>
      </div>
      <p className="w12-note">
        The stale version only adds 1, because count is the same snapshot for all three
        calls. The functional version adds 3.
      </p>
    </div>
  );
}
