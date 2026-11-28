1. What is the difference between <header> and <nav>?
- <header> is used for introductory content at the top of a page or section. It can contain a logo, page title, or navigation links.
- <nav> is used specifically to contain navigation links that help users move around a website.
Example:
<header>
  <h1>My Profile Dashboard</h1>

  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
</header>

Think of it this way:
- Header = The top section of a page.
- Nav = The section containing links for navigation.
2. Why should a page have only one <main>?
The <main> element represents the primary content of a webpage.

A page should generally have only one <main> element because it helps browsers, screen readers, and assistive technologies identify the main content of the page.

It makes the webpage easier to understand and navigate.

Example:
<header>
  <h1>My Website</h1>
</header>

<main>
  <h2>Welcome!</h2>
  <p>This is the main content.</p>
</main>

<footer>
  <p>Copyright 2026</p>
</footer>

3. When would you use <article> instead of <section>?
Both elements are used to organize content, but they serve different purposes.
- <article> is used for independent content that can stand on its own, such as a blog post, news article, or forum post.
- <section> is used to group related content under a particular topic or heading.
Example of article:
<article>
  <h2>My Journey into React</h2>
  <p>I started learning React recently...</p>
</article>

Example of section:
<section>
  <h2>My Skills</h2>
  <p>HTML, CSS and React.</p>
</section>

Remember:
Article = Independent content.

Section = Group of related content.
React Questions
4. What is a component?
A component is a reusable piece of a React application.

Instead of writing all your code in one file, you divide your application into smaller parts.

For example, in your Profile Dashboard project, you can have:
- Header component
- Profile component
- Skills component
- Footer component
Each component handles a particular part of the application.

Example:
function Header() {
  return (
    <header>
      <h1>My Profile Dashboard</h1>
    </header>
  );
}

export default Header;

You can then use this component inside App.jsx.
5. Why do component names start with a capital letter?
React uses capital letters to identify custom components.

For example:
<Header />

React understands that Header is a custom component.

However:
<header></header>

React understands that header is a normal HTML element.

In simple terms:
- Capital letter = React component.
- Small letter = HTML element.
6. What are props? Give an example from this project.
Props (properties) are used to pass data from one component to another.

They allow components to receive information from their parent component.

For example, in your Profile Dashboard, you can pass your name and profession to the Profile component.

App.jsx
function App() {
  return (
    <Profile
      name="Rofiat"
      profession="Frontend Developer"
    />
  );
}

export default App;

Profile.jsx
function Profile(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.profession}</p>
    </div>
  );
}

export default Profile;

Here:
- name and profession are props.
- Rofiat and Frontend Developer are the values passed to the component.
7. What is state?
State is data that a component manages and can change over time.

When state changes, React automatically updates the parts of the screen that depend on that state.

For example, imagine you have a counter on your dashboard.
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Counter;

Here:
- count stores the current number.
- setCount changes the number.
- useState(0) sets the initial value to zero.
8. What happens when you call setCount?
When you call setCount, React updates the state value and schedules a re-render of the component.

For example:
setCount(count + 1);

If the current count is 0, calling this makes the count become 1.

React then updates the displayed number on the screen.

Important: You should not change state directly.

Avoid:
count = count + 1;

Use:
setCount(count + 1);

9. Why does every item in a .map() list need a key?
A key helps React identify each item in a list.

It helps React know which items have been added, removed, or updated.

For example:
const skills = ["HTML", "CSS", "React"];

function Skills() {
  return (
    <ul>
      {skills.map((skill, index) => (
        <li key={index}>{skill}</li>
      ))}
    </ul>
  );
}

export default Skills;

Here:
- .map() goes through each item in the array.
- skill represents each skill.
- key={index} gives each item a key.
Why is this important?

Without keys, React may show a warning in the console because it cannot reliably track each list item.






1. What is an Absolute Path?
An absolute path is the complete address or location of a file. It tells your computer exactly where to find that file, starting from the root location.
<img src="C:/Users/Rofiat/Desktop/project/image.jpg" />

2. What is a Relative Path?
A relative path tells your computer where a file is located in relation to the file you're currently working in.
<img src="images/profile.jpg" />


give example of 3 display properties we have in css with html example:

1. Display: Block
<div class="box">Box 1</div>
<div class="box">Box 2</div>
<div class="box">Box 3</div>

.box {
  display: block;
  background-color: lightblue;
  width: 200px;
  height: 50px;
  margin: 10px;
}

2. Display: Inline
<span>HTML</span>
<span>CSS</span>
<span>JavaScript</span>

span {
  display: inline;
  background-color: lightpink;
  margin: 10px;
}

3. Display: Inline-block

<div class="box">Box 1</div>
<div class="box">Box 2</div>
<div class="box">Box 3</div>

.box {
  display: inline-block;
  background-color: lightgreen;
  width: 150px;
  height: 100px;
  margin: 10px;
}

