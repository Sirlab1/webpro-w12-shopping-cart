import { useState } from 'react';
import ShoppingCart from './ShoppingCart.jsx';
import CounterBug from './demos/01-CounterBug.jsx';
import CounterState from './demos/02-CounterState.jsx';
import UserForm from './demos/03-UserForm.jsx';
import ProfileForm from './demos/04-ProfileForm.jsx';
import TodoList from './demos/05-TodoList.jsx';
import SearchPage from './demos/06-SearchPage.jsx';
import CounterWithHistory from './demos/07-CounterWithHistory.jsx';

const DEMOS = [
  {
    id: 'bug',
    label: 'Counter bug',
    title: 'The problem: a regular variable',
    concept: 'A normal variable is reset on every render, and React cannot see it change.',
    Component: CounterBug,
  },
  {
    id: 'counter',
    label: 'useState counter',
    title: 'useState and functional updates',
    concept: 'The setter schedules a re-render. The functional form always uses the latest value.',
    Component: CounterState,
  },
  {
    id: 'form',
    label: 'User form',
    title: 'Multiple useState calls',
    concept: 'One useState call for each independent piece of state.',
    Component: UserForm,
  },
  {
    id: 'object',
    label: 'Profile form',
    title: 'State with objects (spread)',
    concept: 'Never mutate state. Spread the old object and replace one field.',
    Component: ProfileForm,
  },
  {
    id: 'todos',
    label: 'Todo list',
    title: 'State with arrays',
    concept: 'Add with spread, remove with filter, toggle with map.',
    Component: TodoList,
  },
  {
    id: 'lift',
    label: 'Search page',
    title: 'Lifting state up',
    concept: 'The parent owns the state. SearchBar sends events up, ResultList reads props down.',
    Component: SearchPage,
  },
  {
    id: 'history',
    label: 'Counter with history',
    title: 'Challenge: counter with history',
    concept: 'Two state variables, count and history. Undo goes back to the previous value.',
    Component: CounterWithHistory,
  },
];

export default function App() {
  const [tab, setTab] = useState('cart');
  const demo = DEMOS.find((d) => d.id === tab);

  return (
    <div className="w12">
      <nav className="w12-nav" aria-label="Week 12 tasks">
        <ul>
          <li>
            <button
              type="button"
              className="w12-tab"
              aria-current={tab === 'cart' ? 'page' : undefined}
              onClick={() => setTab('cart')}
            >
              Shopping cart (homework)
            </button>
          </li>
          {DEMOS.map((d) => (
            <li key={d.id}>
              <button
                type="button"
                className="w12-tab"
                aria-current={tab === d.id ? 'page' : undefined}
                onClick={() => setTab(d.id)}
              >
                {d.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* The cart stays mounted (just hidden) so your cart is kept when you switch tabs */}
      <div hidden={tab !== 'cart'}>
        <ShoppingCart />
      </div>

      {demo && (
        <section className="w12-demo" aria-labelledby="demo-title">
          <h1 id="demo-title">{demo.title}</h1>
          <p className="w12-concept">{demo.concept}</p>
          <demo.Component />
        </section>
      )}
    </div>
  );
}
