// ASIDE — side content that is related to the page but not essential.
// Widget is a small component that uses `children` to wrap whatever we put inside it.
import { useState } from 'react';
import Annotated from './Annotated.jsx';
import { anatomy, tags } from '../data/content.js';

function Widget({ title, children }) {
  return (
    <section className="widget">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    if (email.includes('@')) setSent(true);
  }

  if (sent) {
    return <p className="success">🎉 Thanks! Pretend we sent a mail to {email}.</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="email-input" className="sr-only">
        Email address
      </label>
      <input
        id="email-input"
        type="email"
        placeholder="you@school.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <button className="btn btn-primary btn-block" type="submit">
        Subscribe
      </button>
    </form>
  );
}

export default function Aside() {
  // State: which tag is selected? (null = none)
  const [activeTag, setActiveTag] = useState(null);

  return (
    <Annotated
      as="aside"
      className="aside"
      aria-label="Sidebar"
      label="Aside"
      tag="<aside>"
      file="Aside.jsx"
      color="rose"
      align="right"
      note="Related but not essential content: a table of contents, tags, a signup box."
    >
      <Widget title="On this page">
        <ul className="toc">
          <li>
            <a href="#anatomy">The anatomy</a>
          </li>
          <li>
            <a href="#concepts">Six ideas</a>
          </li>
          <li>
            <a href="#playground">Playground</a>
          </li>
          <li>
            <a href="#footer">Footer</a>
          </li>
        </ul>
        <p className="muted small">{anatomy.length} page parts explained</p>
      </Widget>

      <Widget title="Topics">
        <div className="tag-list">
          {tags.map((tag) => (
            <button
              key={tag}
              className={tag === activeTag ? 'chip active' : 'chip'}
              aria-pressed={tag === activeTag}
              onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            >
              {tag}
            </button>
          ))}
        </div>
        {activeTag && <p className="muted small">You picked: {activeTag}</p>}
      </Widget>

      <Widget title="Class newsletter">
        <Newsletter />
      </Widget>
    </Annotated>
  );
}
