# ⚛ React Page Anatomy

A small, modern React project that explains **every part of a web page** — header, nav, hero, main,
section, article, aside and footer — with each part built as its own React component.

Turn on **Teaching mode** (the switch at the bottom-right of the page) and every component gets a
colored outline and a label. Hover a label to see the HTML tag, a one-line explanation and which
file the code lives in.

## Start it (no `npm install` needed)

```bash
npm run dev
```

Then open **http://localhost:5173** (it also tries to open your browser by itself).

- You only need **Node.js 18 or newer** (`node -v` to check).
- Edit any file in `src/`, save, and the browser reloads automatically.
- Typos show up as a big red message in the browser, not a blank page.

## Why there is no `npm install`

React is already included in `vendor/react.js`, and `server.mjs` is a tiny dev server that
converts `.jsx` to JavaScript on the fly. So the whole thing runs with plain Node.

This is great for the classroom. For a real project you would use **Vite**
(`npm create vite@latest`) — copy the `src/` folder across and it works the same way.
(In Vite you can drop the `.jsx` / `.js` file extensions from imports and import CSS from JS.)

## Project map

```
index.html            the one HTML page — React draws into <div id="root">
server.mjs            the dev server (static files + JSX compiler + live reload)
vendor/               React and Babel (so nothing needs installing)
src/
  main.jsx            entry point: puts <App /> on the page
  App.jsx             the whole page, top to bottom
  TeachingContext.jsx shared "Teaching mode" state (Context + custom hook)
  styles.css          all the CSS (variables, dark mode, responsive grid)
  data/content.js     the text and lists the components display
  components/
    Annotated.jsx     wrapper that draws the teaching outlines and labels
    Header.jsx        <header> with logo + <nav> + menu button
    ThemeToggle.jsx   light / dark switch  (useState + useEffect)
    Hero.jsx          big headline and buttons
    Main.jsx          <main> and the anatomy <section>
    FeatureCard.jsx   one reusable card, used 8 times (props + .map)
    Article.jsx       <article> with a byline
    Tabs.jsx          tabbed lessons (useState + lists)
    Playground.jsx    Counter + Greeter (state, events, conditions)
    Aside.jsx         <aside> with Widget, tags and a newsletter form
    Footer.jsx        <footer> with link columns
    TeachingToggle.jsx the floating switch
```

## Suggested lesson plan

1. **The page** — Turn Teaching mode on. Walk top to bottom naming each tag: header, nav, main, section, article, aside, footer.
2. **Components** — Open `App.jsx`: the page *is* a list of components. Open `Footer.jsx` and change some text.
3. **Props** — `FeatureCard.jsx`: one component, eight different cards. Add a ninth item to `anatomy` in `data/content.js`.
4. **Lists** — Look at `.map()` in `Header.jsx` (nav links) and `Aside.jsx` (tags). Why does each item need a `key`?
5. **State** — `Playground.jsx`: Counter and Greeter. Change `step` and `start`.
6. **Effects & Context** — `ThemeToggle.jsx` (useEffect) and `TeachingContext.jsx` (shared state).
7. **CSS** — `styles.css`: change `--accent` at the top and the whole page changes color.

## Ideas for homework

- Add a new section component (e.g. `Testimonials.jsx`) and place it in `Main.jsx`.
- Add a fourth footer column in `data/content.js`.
- Make the "Topics" chips filter something.
- Wrap your new component in `<Annotated>` so it shows up in Teaching mode.
