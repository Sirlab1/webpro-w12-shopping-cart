import { useState } from 'react';

export default function UserForm() {
  // One useState call per independent piece of state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      {submitted ? (
        <div role="status">
          <p>
            Thanks, {name || 'friend'}! Email: {email || '(none)'}, Age: {age || '(none)'}
          </p>
          <div className="w12-row w12-mt">
            <button type="button" className="btn" onClick={() => setSubmitted(false)}>
              Edit again
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="w12-field">
            <label htmlFor="uf-name">Name</label>
            <input id="uf-name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="w12-field">
            <label htmlFor="uf-email">Email</label>
            <input id="uf-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="w12-field">
            <label htmlFor="uf-age">Age</label>
            <input id="uf-age" type="number" value={age} onChange={(e) => setAge(e.target.value)} />
          </div>
          <button type="submit" className="btn primary">
            Submit
          </button>
        </form>
      )}

      <div className="w12-state" aria-label="State right now">
        <pre>{JSON.stringify({ name, email, age, submitted }, null, 2)}</pre>
      </div>
    </div>
  );
}
