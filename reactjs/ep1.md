# REACT JS

# Episode 1: React Inception & Fundamentals

## Core Concepts

### 1. The Setup: CDNs and Crossorigin

Before build tools like Webpack or Vite, React can be injected directly into an HTML file using CDNs (Content Delivery Networks).

* **What is a CDN?** A network of geographically distributed servers that deliver static assets (like React's library files) quickly to users based on their location.
* **Why `crossorigin`?** When you fetch scripts from a different domain (like `unpkg.com`), the browser restricts error logging for security. Adding `crossorigin` allows the browser to capture and display detailed error messages from the React library if something breaks.

### 2. The Separation of Powers: React vs. ReactDOM

React is deliberately split into two separate libraries:

* **`react` (Core):** Handles the internal logic, state, and the creation of elements (the Virtual DOM). It has no idea what a browser, an HTML tag, or a mobile screen is.
* **`react-dom` (The Bridge):** Takes the elements created by React and translates them into actual HTML DOM operations.

> **Architectural Insight:** This separation is why you can use the exact same React core logic to build mobile apps. If you swap `react-dom` for `react-native`, the core library remains identical, but the output targets iOS and Android components instead of web browsers.

### 3. `React.createElement` is Just JavaScript

Many developers think React *is* JSX. It's not. `React.createElement()` is the core API.

* **Signature:** `React.createElement(type, props, ...children)`
* **The Big Reveal:** When you log `React.createElement("h3", {}, "Hello")` to the console, **it does not return an HTML element.** It returns a plain JavaScript Object. This object is what we call a **React Element** (or a Virtual DOM node).
* **DOM Manipulation is Expensive:** Updating the real DOM is the most costly operation in the browser. By keeping everything as lightweight JS objects first, React can calculate the most efficient way to update the real DOM later.

### 4. Constructing the Tree

* **Nesting:** You create nested structures by passing a `React.createElement` call as the third argument (the child) of another `createElement` call.
* **Siblings:** To render multiple elements at the same level, you pass an **Array** of `React.createElement` objects as the third argument.

### 5. React is a Library, Not a Framework

Frameworks (like Angular) usually dictate how you structure your entire application and take control of the whole HTML document. React is a **library** because it only cares about the specific DOM element you point it to:

```javascript
const root = ReactDOM.createRoot(document.getElementById("root"));

```

You can drop React into a single `<div>` of a legacy 10-year-old application, and it will run perfectly inside that box without affecting the rest of the page.

---

## 🎯 Interview Questions (Episode 1)

These are the types of questions you might encounter in a mid-level frontend interview at a strong product company:

**Q1: What exactly does `React.createElement` return? Is it an HTML node?**

* **Answer:** No, it returns a plain JavaScript object. This object represents a Virtual DOM node. It contains properties like `type` (e.g., 'h1', 'div'), `props` (attributes like `id` or `class`), and `children`. It only becomes an actual HTML node when `ReactDOM.createRoot().render()` processes it.

**Q2: If I have existing HTML inside my `<div id="root">Hello World</div>`, what happens to it when `root.render()` is called?**

* **Answer:** The `render()` method will completely overwrite and replace any existing DOM elements inside that root node with the React elements you passed to it. The original "Hello World" text will be deleted.

**Q3: Why is React considered a "Library" and not a "Framework"?**

* **Answer:** A framework implies inversion of control—the framework calls your code and dictates the architecture. React is a library because it is simply a tool for rendering UI. You can invoke it in just a tiny fraction of your webpage (like a single widget) or use it for the whole page. It also leaves routing, state management, and data fetching up to other libraries, rather than dictating a built-in solution.

**Q4: Why does React use an array to create sibling elements?**

* **Answer:** Because `React.createElement` only accepts a single `children` argument in its third position. To represent multiple distinct children that belong to the same parent, they must be grouped into a single data structure, which is an array of objects. *(Note: React later introduced Fragments to help handle siblings cleanly in JSX).*

**Q5: Why did the React team split React into `react` and `react-dom` packages?**

* **Answer:** To decouple the component logic from the rendering environment. The `react` package handles state, hooks, and element creation. By keeping this environment-agnostic, you can pair `react` with `react-dom` for the web, `react-native` for mobile iOS/Android, or even `react-three-fiber` for 3D graphics, maximizing code reuse.

---