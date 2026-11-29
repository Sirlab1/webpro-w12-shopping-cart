import { useState, useRef } from 'react';

const FRUITS = [
  'Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry', 'Grape', 'Kiwi', 'Lemon',
  'Mango', 'Orange', 'Peach', 'Pear', 'Pineapple', 'Strawberry', 'Watermelon',
];

// Pretend API call: filters a local list after a short delay
function fetchResults(q) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(FRUITS.filter((f) => f.toLowerCase().includes(q.toLowerCase())));
    }, 250);
  });
}

// Child 1 triggers updates through a callback prop (events flow UP)
function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');
  return (
    <div className="w12-field">
      <label htmlFor="fruit-search">Search fruits</label>
      <input
        id="fruit-search"
        type="text"
        value={input}
        autoComplete="off"
        placeholder="Try “an”"
        onChange={(e) => {
          setInput(e.target.value);
          onSearch(e.target.value);
        }}
      />
    </div>
  );
}

// Child 2 reads the parent's state through props (data flows DOWN)
function ResultList({ query, results }) {
  return (
    <div aria-live="polite">
      <p className="w12-note">
        {results.length} result{results.length === 1 ? '' : 's'}
        {query ? ` for “${query}”` : ''}
      </p>
      <ul className="w12-chips">
        {results.map((fruit) => (
          <li key={fruit}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

// The parent owns the state
export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(FRUITS);
  const latestRequest = useRef(0);

  const handleSearch = async (q) => {
    setQuery(q);
    const id = ++latestRequest.current;
    const data = await fetchResults(q);
    if (id === latestRequest.current) setResults(data); // ignore out-of-date answers
  };

  return (
    <>
      <SearchBar onSearch={handleSearch} />
      <ResultList query={query} results={results} />
    </>
  );
}
