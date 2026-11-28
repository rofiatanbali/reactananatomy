// PLAYGROUND — two live mini-components so students can see props & state work.
import { useState } from 'react';
import Annotated from './Annotated.jsx';

// Props with default values: <Counter /> or <Counter start={10} step={5} />
function Counter({ start = 0, step = 1 }) {
  const [count, setCount] = useState(start);

  return (
    <div className="mini">
      <h3>Counter</h3>
      <p className="big-number">{count}</p>
      <div className="mini-row">
        <button className="btn btn-small" onClick={() => setCount(count - step)}>
          − {step}
        </button>
        <button className="btn btn-small btn-primary" onClick={() => setCount(count + step)}>
          + {step}
        </button>
        <button className="btn btn-small btn-ghost" onClick={() => setCount(start)}>
          Reset
        </button>
      </div>
    </div>
  );
}

// A "controlled input": React state is the single source of truth for the text box
function Greeter() {
  const [name, setName] = useState('');

  return (
    <div className="mini">
      <h3>Greeter</h3>
      <label htmlFor="name-input">Type your name</label>
      <input
        id="name-input"
        type="text"
        placeholder="e.g. Amina"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      {/* Conditional rendering: show one thing or another */}
      {name.trim() ? (
        <p className="greeting">Hello, {name.trim()}! 👋</p>
      ) : (
        <p className="hint">Waiting for a name…</p>
      )}
    </div>
  );
}

export default function Playground() {
  return (
    <Annotated
      as="section"
      id="playground"
      className="panel"
      label="Section"
      tag="<section>"
      file="Playground.jsx"
      color="green"
      align="right"
      note="A themed block with its own heading. Here: two small components that use state."
    >
      <h2>Playground</h2>
      <p>Same component, different props. Click, type, and watch React re-render only what changed.</p>
      <div className="mini-grid">
        <Counter />
        <Counter start={100} step={10} />
        <Greeter />
      </div>
    </Annotated>
  );
}
