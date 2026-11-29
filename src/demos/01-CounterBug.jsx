export default function CounterBug() {
  let count = 0; // a regular variable: reset to 0 on every render

  function handleClick() {
    count++; // React does not know about this change
    console.log('count is now', count);
  }

  return (
    <div>
      <p className="w12-big">Count: {count}</p>
      <button type="button" className="btn primary" onClick={handleClick}>
        +1
      </button>
      <p className="w12-note">
        Click the button, then open the console (F12). The number in the console goes
        up, but the screen never changes, because React was not told to re-render.
      </p>
    </div>
  );
}
