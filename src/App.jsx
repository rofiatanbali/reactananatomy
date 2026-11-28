// APP — the root component. Read it top to bottom and you can read the whole page:
// Header → Hero → (Main + Aside side by side) → Footer.
import { TeachingProvider } from './TeachingContext.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Main from './components/Main.jsx';
import Aside from './components/Aside.jsx';
import Footer from './components/Footer.jsx';
import TeachingToggle from './components/TeachingToggle.jsx';

export default function App() {
  return (
    <TeachingProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />
      <Hero />

      {/* A wrapper that puts <main> and <aside> next to each other (CSS grid) */}
      <div className="container layout">
        <Main />
        <Aside />
      </div>

      <Footer />
      <TeachingToggle />
    </TeachingProvider>
  );
}
