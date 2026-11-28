// Plain JavaScript data. Components read from here and turn it into UI with .map()
// Tip for students: change a value, save, and watch the page update.

export const navLinks = [
  { label: 'Anatomy', href: '#anatomy' },
  { label: 'Concepts', href: '#concepts' },
  { label: 'Playground', href: '#playground' },
  { label: 'Contact', href: '#footer' },
];

// One card per part of a web page
export const anatomy = [
  {
    id: 'header',
    icon: '🧭',
    tag: '<header>',
    title: 'Header',
    file: 'Header.jsx',
    text: 'The top strip of the page. It usually holds the logo, the navigation and small actions such as a theme switch.',
  },
  {
    id: 'nav',
    icon: '🔗',
    tag: '<nav>',
    title: 'Navigation',
    file: 'Header.jsx',
    text: 'A group of links that help people move around the site. Screen readers can jump straight to it.',
  },
  {
    id: 'hero',
    icon: '🚀',
    tag: '<section>',
    title: 'Hero',
    file: 'Hero.jsx',
    text: 'The big first impression: a headline, a short promise and one or two buttons telling you what to do next.',
  },
  {
    id: 'main',
    icon: '📄',
    tag: '<main>',
    title: 'Main',
    file: 'Main.jsx',
    text: 'The primary content of the page. There should be only ONE <main> per page.',
  },
  {
    id: 'section',
    icon: '🧱',
    tag: '<section>',
    title: 'Section',
    file: 'Main.jsx',
    text: 'A themed block of content, normally with its own heading. Sections break a long page into chapters.',
  },
  {
    id: 'article',
    icon: '📰',
    tag: '<article>',
    title: 'Article',
    file: 'Article.jsx',
    text: 'Content that makes sense on its own, like a blog post or a news story. You could share it anywhere.',
  },
  {
    id: 'aside',
    icon: '📌',
    tag: '<aside>',
    title: 'Aside',
    file: 'Aside.jsx',
    text: 'Side content that is related but not essential: a table of contents, tags, a newsletter box, ads.',
  },
  {
    id: 'footer',
    icon: '⚓',
    tag: '<footer>',
    title: 'Footer',
    file: 'Footer.jsx',
    text: 'The bottom of the page: extra links, contact details, legal text and a copyright line.',
  },
];

// The tabs inside the Article — each one is a core React idea
export const concepts = [
  {
    id: 'components',
    title: 'Components',
    text: 'A component is a JavaScript function that returns JSX. Its name starts with a capital letter. Build small pieces, then combine them like LEGO.',
    code: `function Welcome() {
  return <h1>Hello, class!</h1>;
}

// use it like an HTML tag
<Welcome />`,
  },
  {
    id: 'props',
    title: 'Props',
    text: 'Props are the inputs of a component, just like function arguments. They flow one way: from parent to child.',
    code: `function Badge({ text, color }) {
  return <span className={color}>{text}</span>;
}

<Badge text="New" color="green" />
<Badge text="Hot" color="red" />`,
  },
  {
    id: 'state',
    title: 'State',
    text: 'State is memory inside a component. When you call the setter function, React re-renders the component with the new value.',
    code: `const [count, setCount] = useState(0);

<button onClick={() => setCount(count + 1)}>
  Clicked {count} times
</button>`,
  },
  {
    id: 'lists',
    title: 'Lists',
    text: 'Use .map() to turn an array of data into a list of elements. Every item needs a unique key so React can track it.',
    code: `const fruits = ['Mango', 'Banana', 'Orange'];

<ul>
  {fruits.map(fruit => (
    <li key={fruit}>{fruit}</li>
  ))}
</ul>`,
  },
  {
    id: 'conditions',
    title: 'Conditions',
    text: 'JSX is just JavaScript, so you can show or hide things with && or the ternary operator ? :',
    code: `{isLoggedIn ? <Dashboard /> : <LoginForm />}

{hasError && <p className="error">Something broke</p>}`,
  },
  {
    id: 'effects',
    title: 'Effects',
    text: 'useEffect runs code AFTER React has updated the screen. Use it to talk to the outside world: the document, timers, APIs.',
    code: `useEffect(() => {
  document.title = \`You clicked \${count} times\`;
}, [count]); // run again only when count changes`,
  },
];

export const tags = ['JSX', 'Props', 'State', 'Hooks', 'Events', 'Lists', 'Forms', 'CSS', 'Semantic HTML'];

export const footerColumns = [
  {
    title: 'Learn',
    links: [
      { label: 'React docs', href: 'https://react.dev' },
      { label: 'MDN Web Docs', href: 'https://developer.mozilla.org' },
      { label: 'JavaScript.info', href: 'https://javascript.info' },
    ],
  },
  {
    title: 'This project',
    links: [
      { label: 'Anatomy', href: '#anatomy' },
      { label: 'Concepts', href: '#concepts' },
      { label: 'Playground', href: '#playground' },
    ],
  },
  {
    title: 'Class',
    links: [
      { label: 'Homework ideas', href: '#footer' },
      { label: 'Ask a question', href: '#footer' },
      { label: 'Back to top', href: '#top' },
    ],
  },
];
