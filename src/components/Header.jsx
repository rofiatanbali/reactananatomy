// HEADER — the top of the page: logo + navigation + actions.
// It contains another Annotated element (the <nav>) to show that components can nest.
import { useState } from 'react';
import Annotated from './Annotated.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { navLinks } from '../data/content.js';

export default function Header() {
  // State: is the mobile menu open?
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Annotated
      as="header"
      className="site-header"
      label="Header"
      tag="<header>"
      file="Header.jsx"
      color="indigo"
      note="Top of the page. Holds the logo, the navigation and small actions."
    >
      <div className="container header-inner">
        <a className="logo" href="#top">
          <span className="logo-mark">⚛</span> anbalirofiat
        </a>

        <Annotated
          as="nav"
          className={menuOpen ? 'nav open' : 'nav'}
          aria-label="Main navigation"
          label="Nav"
          tag="<nav>"
          file="Header.jsx"
          color="sky"
          align="right"
          note="A group of links. We build it from the navLinks array with .map()."
        >
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
        </Annotated>

        <div className="header-actions">
          <ThemeToggle />
          <button
            className="icon-btn menu-btn"
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </Annotated>
  );
}
