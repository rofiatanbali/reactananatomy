// FOOTER — the bottom of the page: brand blurb, link columns and a copyright line.
import Annotated from './Annotated.jsx';
import { footerColumns } from '../data/content.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <Annotated
      as="footer"
      id="footer"
      className="site-footer"
      label="Footer"
      tag="<footer>"
      file="Footer.jsx"
      color="indigo"
      note="Bottom of the page: extra links, contact details and the copyright line."
    >
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="logo" href="#top">
            <span className="logo-mark">⚛</span> anbalirofiat
          </a>
          <p>A small project to learn how a modern web page is put together — one component at a time.</p>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container footer-bottom">
        <small>© {year} ReactPage · Built for learning.</small>
        <a href="#top">↑ Back to top</a>
      </div>
    </Annotated>
  );
}
