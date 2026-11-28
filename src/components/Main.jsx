// MAIN — the primary content of the page. Only one <main> per page!
// It simply stacks sections: the anatomy cards, an article and the playground.
import Annotated from './Annotated.jsx';
import FeatureCard from './FeatureCard.jsx';
import Article from './Article.jsx';
import Playground from './Playground.jsx';
import { anatomy } from '../data/content.js';

export default function Main() {
  return (
    <Annotated
      as="main"
      id="main"
      className="main"
      label="Main"
      tag="<main>"
      file="Main.jsx"
      color="teal"
      note="The primary content. Screen readers can jump straight here. Only one per page."
    >
      <Annotated
        as="section"
        id="anatomy"
        className="panel"
        label="Section"
        tag="<section>"
        file="Main.jsx"
        color="green"
        align="right"
        note="A themed block of content with its own heading. Cards below come from the anatomy array."
      >
        <h2>The anatomy of a web page</h2>
        <p>
          Every card is the <strong>same</strong> <code>FeatureCard</code> component, fed with different props.
        </p>
        <div className="card-grid">
          {anatomy.map((item) => (
            <FeatureCard key={item.id} {...item} />
          ))}
        </div>
      </Annotated>

      <Article />
      <Playground />
    </Annotated>
  );
}
