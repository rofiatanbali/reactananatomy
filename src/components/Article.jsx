// ARTICLE — self-contained content (like a blog post) with a title, byline and body.
import Annotated from './Annotated.jsx';
import Tabs from './Tabs.jsx';
import { concepts } from '../data/content.js';

export default function Article() {
  // Plain JavaScript inside a component: format today's date
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <Annotated
      as="article"
      id="concepts"
      className="panel"
      label="Article"
      tag="<article>"
      file="Article.jsx"
      color="amber"
      align="right"
      note="Content that makes sense on its own, like a blog post. It has a heading, a byline and a body."
    >
      <header className="article-head">
        <h2>Six ideas that power every React app</h2>
        <p className="byline">
          By <strong>Anbali Rofiat</strong> · Updated <time>{today}</time> · 4 min read
        </p>
      </header>

      <p>
        Click through the tabs below. Each one is a tiny lesson — and the tabs themselves are a React component that
        uses <code>useState</code>.
      </p>

      <Tabs items={concepts} />
    </Annotated>
  );
}
