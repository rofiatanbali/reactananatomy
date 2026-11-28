// HERO — the first thing visitors see: big headline + call-to-action buttons.
import Annotated from './Annotated.jsx';

// A multi-line string that shows how React builds this very page
const TREE = `<App>
 ├─ <Header>
 │    ├─ <nav>
 │    └─ <ThemeToggle />
 ├─ <Hero />            ← you are here
 ├─ <main>
 │    ├─ <section>  <FeatureCard /> × 8
 │    ├─ <article>  <Tabs />
 │    └─ <section>  <Counter /> <Greeter />
 ├─ <aside>
 │    └─ <Widget /> × 3
 └─ <Footer />`;

export default function Hero() {
  return (
    <Annotated
      as="section"
      className="hero"
      label="Hero"
      tag="<section>"
      file="Hero.jsx"
      color="rose"
      note="The first impression: a headline, a promise and buttons that say what to do next."
    >
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Learn by looking · React for beginners</p>
          <h1>
            See every part of a <span className="gradient-text">modern web page</span>
          </h1>
          <p className="lead">
            Header, navigation, main, article, aside and footer — all built as small React components. Switch on
            Teaching mode and the page explains itself.
          </p>
          <div className="hero-buttons">
            <a className="btn btn-primary" href="#anatomy">
              Explore the anatomy
            </a>
            <a className="btn btn-ghost" href="#playground">
              Try the playground
            </a>
          </div>
        </div>

        <figure className="code-card">
          <figcaption>
            <i></i>
            <i></i>
            <i></i>
            <span>component tree</span>
          </figcaption>
          <pre>
            <code>{TREE}</code>
          </pre>
        </figure>
      </div>
    </Annotated>
  );
}
