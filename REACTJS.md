# React JS Notes

> **Episodes 1 to 9, 11 and 12:** notes from the course "Namaste React". Small mistakes in them were corrected on 2026-12-20.  
> **New on 2026-12-20:** everything else, in own words and with own examples.  
> **Tested:** the code of the new parts ran with React 19.3, Redux Toolkit 2, React Router 7 and Vitest 5, and the project and the last three machine-coding tasks also in Chrome. The class names were checked with Tailwind CSS 4.3. The times come from one laptop.  
> **Checked, not run:** Jest with Parcel (from the official docs).  
> **Related notes:** [JavaScript](JAVASCRIPT.md) · [Node.js and TypeScript](NODEJS.md) · [Data structures and algorithms](DSA.md) · [React Native](REACT_NATIVE.md)

**Short on time?** Go to the [Revision Sheet](#revision-sheet). **Interview next week?** There's a [plan for seven days](#one-week-before-the-interview).

- [Episode 1: React Inception & Fundamentals](#episode-1-react-inception--fundamentals)
- [Episode 2: Igniting Our App](#episode-2-igniting-our-app-the-build-pipeline)
- [Episode 3: Laying the Foundation](#episode-3-laying-the-foundation-jsx--components)
- [Episode 4: Talk is Cheap, Show Me the Code](#episode-4-talk-is-cheap-show-me-the-code-props-maps-and-keys)
- [Episode 5: Let's Get Hooked](#episode-5-lets-get-hooked-state--react-fiber)
- [Episode 6: Exploring the World](#episode-6-exploring-the-world-microservices--useeffect)
- [Episode 7: Finding the Path](#episode-7-finding-the-path-react-router--spa-architecture)
- [Episode 8: Class Components & The React Lifecycle](#episode-8-class-components--the-react-lifecycle)
- [Episode 9: Optimizing Our App](#episode-9-optimizing-our-app-custom-hooks--lazy-loading)
- [Episode 10: Time to Look Good (Tailwind CSS)](#episode-10-time-to-look-good-tailwind-css)
- [Episode 11: Data is the New Oil](#episode-11-data-is-the-new-oil-hocs-state-lifting--context-api)
- [Episode 12: Redux Store Deep Dive](#episode-12--redux-store-deep-dive)
- [Episode 13: Time for the Test](#episode-13-time-for-the-test)
- [Episodes 14 to 16: One Bigger Project](#episodes-14-to-16-one-bigger-project)
- [Bonus 1: useRef, useMemo, useCallback and memo](#bonus-1-useref-usememo-usecallback-and-memo)
- [Bonus 2: Machine Coding](#bonus-2-machine-coding), twelve tasks with tested code
- [Bonus 3: Sharper Answers](#bonus-3-sharper-answers): [better answers](#better-answers-for-episodes-1-to-12), [what else they ask](#what-else-they-ask), [new in React 19](#new-in-react-19)
- [Revision Sheet](#revision-sheet)

---

# Episode 1: React Inception & Fundamentals

## Core Concepts

### 1. The Setup: CDNs and Crossorigin

Before build tools like Webpack or Vite, React can be injected directly into an HTML file using CDNs (Content Delivery Networks).

* **What is a CDN?** A network of geographically distributed servers that deliver static assets (like React's library files) quickly to users based on their location.
* **Today:** since React 19 there are no files for a plain `<script src>` any more. You use a bundler (Episode 2), or an ESM CDN such as `esm.sh`.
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
* **Siblings:** To render multiple elements at the same level, you pass them one after the other: `React.createElement("div", {}, first, second)`. An **Array** as the third argument works too, but then every element in it needs a `key`.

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

**Q4: How do you create sibling elements with `React.createElement`?**

* **Answer:** After the props, it takes as many children as you like: `createElement("div", {}, first, second)`. You can also pass an array, and that's what `.map()` gives you. Then every element needs a `key`, because in an array the order can change. *(In JSX, siblings without an extra `<div>` go into a Fragment: `<>…</>`.)*

**Q5: Why did the React team split React into `react` and `react-dom` packages?**

* **Answer:** To decouple the component logic from the rendering environment. The `react` package handles state, hooks, and element creation. By keeping this environment-agnostic, you can pair `react` with `react-dom` for the web, `react-native` for mobile iOS/Android, or even `react-three-fiber` for 3D graphics, maximizing code reuse.

---



# Episode 2: Igniting Our App (The Build Pipeline)

## Core Concepts

### 1. The Package Manager (`npm`)

React itself is just a UI library; it doesn't handle compiling, bundling, or serving your app. To make an app production-ready, we need external tools.

* **What is npm?** The default package manager for the Node.js environment. It helps us fetch, install, and manage third-party packages.
* **`package.json`:** The configuration file for npm. It acts as a manifest, keeping track of what packages your project uses, script commands, and metadata.
* **Dependencies vs. DevDependencies:**
* `dependencies` (Normal): Packages required for the application to run in production (e.g., `react`, `react-dom`).
* `devDependencies` (`-D`): Packages only needed during development and building (e.g., `parcel`, `jest`, `eslint`). These are not included in the final production code.



### 2. Versioning Rules: `^` vs `~` *(Correction)*

It's crucial to understand how npm automatically handles version updates (Semantic Versioning: `Major.Minor.Patch`):

* **`^` (Caret - Default):** Allows **Minor** and **Patch** updates. (e.g., `^2.16.4` will automatically update to `2.17.0` if it comes out, but will **NOT** update to `3.0.0`). This is generally safe as minor updates shouldn't break your code.
* **`~` (Tilde):** Allows ONLY **Patch** updates (bug fixes). (e.g., `~2.16.4` will update to `2.16.5`, but **NOT** `2.17.0`).
* *Note on Major Updates:* Neither symbol will automatically pull a major version (like v2 to v3) because major versions contain breaking changes.

### 3. The Source of Truth: `package-lock.json`

* While `package.json` says "I need version `^2.16.4`", the `package-lock.json` locks in the **exact** version installed (e.g., exactly `2.16.5`).
* **Integrity Hash:** It includes a cryptographic hash of the package. This guarantees that the exact same code running on your local machine is the exact same code that gets deployed to production, preventing "it works on my machine" bugs.

### 4. `node_modules`: The Black Hole

* This folder contains the actual downloaded code of the packages.
* **Transitive Dependencies:** You might install only 2 packages, but `node_modules` will contain hundreds. Why? Because the packages you installed rely on other packages, which rely on others.
* *Rule of Thumb:* **Never push `node_modules` to GitHub.** Anyone can recreate it using the tracked `package.json` and `package-lock.json` files by simply running `npm install`.

### 5. The Bundler: Parcel

A bundler (like Webpack, Parcel, or Vite) is the workhorse of modern web development. Parcel specifically gives us superpowers out of the box:

* **HMR (Hot Module Replacement):** Automatically updates the browser UI when you save a file without doing a full page refresh.
* **Caching (`.parcel-cache`):** Makes subsequent builds incredibly fast by remembering what hasn't changed.
* **Tree Shaking:** Removes dead/unused code from your final bundle.
* **Minification & Compression:** Removes whitespace and renames variables to make the file sizes tiny.
* **Differential Bundling:** Analyzes `browserslist` and compiles different bundles (one modern, one legacy) so older browsers can still run your app.

### 6. The `type="module"` Fix

When you stop using CDNs and start using `npm` to install React, you have to use `import React from "react"` in your `app.js`.

* Standard HTML `<script>` tags don't understand ES6 `import/export` syntax.
* Adding `<script type="module" src="./app.js"></script>` tells the browser to treat the file as an ES module, allowing imports to work properly.

---

## 🎯 Interview Questions (Episode 2)

These questions test your understanding of the build ecosystem, which is critical for senior/product-based interviews.

**Q1: Why should we never commit `node_modules` to version control (Git), and how do other developers run the app without it?**

* **Answer:** `node_modules` is massive and contains hundreds of megabytes of third-party code. Committing it bloats the repository. Furthermore, some packages compile differently depending on the operating system (Mac vs. Windows). Other developers just need the `package.json` and `package-lock.json` files; running `npm install` fetches the exact right packages for their specific environment.

**Q2: What is the exact difference between `package.json` and `package-lock.json`?**

* **Answer:** `package.json` is an approximation; it holds the requested version ranges (using `^` or `~`). `package-lock.json` holds the exact, locked-down versions of every dependency and its transitive dependencies, along with an integrity hash. This ensures deterministic builds across all environments.

**Q3: (System Design / Performance) React makes DOM manipulation fast, but what makes the React app actually load fast for the user over the network?**

* **Answer:** The Bundler (Parcel/Webpack/Vite). React itself doesn't shrink file sizes. The bundler makes the app fast by performing Tree Shaking (removing unused code), Minification (shrinking the code footprint), Image Optimization, and Code Splitting (breaking the app into smaller chunks so the user only downloads what they need for the current page).

**Q4: What is Tree Shaking?**

* **Answer:** Tree shaking is a form of dead code elimination used by bundlers. If you import a utility library that has 100 functions, but you only use 2 of them, the bundler "shakes the tree" and removes the remaining 98 unused functions from the final production bundle, significantly reducing the file size.

**Q5: If Parcel uses a file watcher to do Hot Module Replacement (HMR), how does it work so quickly?**

* **Answer:** Parcel uses an extremely fast file-watching algorithm written in lower-level languages (like C++/Rust). When a file is saved, it doesn't rebuild the whole app; it uses the `.parcel-cache` to instantly rebuild only the specific module that changed and injects it directly into the running browser.


---


# Episode 3: Laying the Foundation (JSX & Components)

## Core Concepts

### 1. NPM Scripts (The Industry Standard)

Instead of typing out long commands like `npx parcel index.html` every time, the industry standard is to configure scripts in `package.json`.

* **Setup:**
```json
"scripts": {
  "start": "parcel index.html",
  "build": "parcel build index.html"
}

```


  **Usage:** Run `npm start` (or `npm run start` / `npm run dev`) for the local dev server. Run `npm run build` for the production bundle. 

### 2. The Truth About JSX
*   **JSX is NOT HTML:** It is HTML-*like* syntax. Browsers and JavaScript engines (like V8) have no idea what JSX is. It is not valid pure JavaScript.
*   **The Conversion Flow:** JSX is just syntactic sugar for developers. Behind the scenes: 
    `JSX` ➡️ transpiled to ➡️ `React.createElement()` (since React 17: `jsx()`) ➡️ returns a ➡️ `JS Object` (React Element) ➡️ rendered to ➡️ `HTML DOM`.
*   **Attributes:** Because JSX is closer to JavaScript than HTML, we use `camelCase` for attributes (e.g., `className` instead of `class`, `tabIndex` instead of `tabindex`).

### 3. Babel: The Unsung Hero
*   If the browser can't read JSX, how does it work? **Babel**.
*   Babel is a JavaScript compiler/transpiler. Before your code reaches the JS engine, Babel intercepts the JSX and translates it into standard `React.createElement()` calls that the browser can execute.
*   *Bonus:* Babel also transpiles modern ES6+ JavaScript into older versions of JavaScript, ensuring your app runs on older browsers (like Internet Explorer).

### 4. React Elements vs. React Components
This is a crucial distinction:
*   **React Element:** A plain JavaScript object created by `React.createElement()` (or by writing JSX). It describes what you want to see on the screen.
    *   *Example:* `const heading = <h1>Hello</h1>;`
*   **React Component:** A JavaScript function (or class) that *returns* a React Element (JSX). 
    *   *Functional Component:* Just a normal JS function that returns some JSX.
    *   *Example:* `const HeadingComponent = () => { return <h1>Hello</h1>; }`
    *   **Rule:** Component names MUST start with a Capital letter so Babel knows it's a custom React component, not a standard HTML tag like `<div>` or `<span>`.

### 5. Component Composition
Component Composition is the act of putting one component inside another. It is the core philosophy of React—building complex UIs from small, reusable building blocks.
```jsx
const Title = () => <h1>Namaste React</h1>;

const Container = () => (
  <div>
    <Title /> {/* This is Component Composition */}
    <h2>Episode 3</h2>
  </div>
);

```

### 6. The Power of `{ }` (Executing JS inside JSX)

You can inject any valid JavaScript **expression** inside JSX using curly braces `{}`.

* *Careful:* `<Title/>` and `{Title()}` look the same on the screen, but they aren't the same. With `{Title()}` React doesn't know that there's a component. If `Title` has hooks, they belong to the parent then, and the app breaks as soon as `Title` is hidden once. Always write `<Title/>`.

### 7. Security: JSX Prevents XSS (Cross-Site Scripting)

If an API returns malicious user data (like `<script>stealCookies()</script>`), and you render it inside your JSX using `{}`, React automatically **escapes** the data before rendering it. The malicious HTML tags are shown as harmless text. The one way around this protection is `dangerouslySetInnerHTML`.

---

## 🎯 Interview Questions (Episode 3)

These questions test if you understand the mechanics beneath the syntax—perfect for screening out developers who only know how to memorize code.

**Q1: What is the fundamental difference between a React Element and a React Component?**

* **Answer:** A React Element is a plain JavaScript object that describes a DOM node (created via JSX or `React.createElement`). It is static. A React Component is a function (or class) that *returns* a React Element. Components can hold logic, accept inputs (props), and be reused, whereas elements are just the building blocks returned by the components.

**Q2: What happens exactly when you write `const el = <h1>Hello</h1>`? How does it reach the browser?**

* **Answer:** Browsers don't understand JSX. When the build process runs, a transpiler like Babel converts that JSX into `React.createElement('h1', null, 'Hello')`. When executed in the browser, that function returns a JS object (Virtual DOM node). Finally, `root.render()` takes that object and creates the actual physical HTML DOM element.

**Q3: Can we write functional components using standard `function` declarations instead of arrow functions?**

* **Answer:** Yes, absolutely. A functional component is literally just a JavaScript function. `function Title() { return <h1>Hi</h1>; }` is perfectly valid. Arrow functions are just used for brevity and cleaner syntax.

**Q4: How does React protect against Cross-Site Scripting (XSS) attacks out of the box?**

* **Answer:** When you embed data into JSX using curly braces `{}`, React DOM automatically escapes those values before rendering them. It sanitizes the input by converting special characters into HTML entities. Therefore, if a malicious user tries to inject a `<script>` tag, React will render it purely as text on the screen, preventing the browser from executing it as code.

**Q5: Why do custom React components need to start with a Capital letter?**

* **Answer:** It is a requirement for Babel. When Babel transpiles JSX, it looks at the first letter. If it's lowercase (like `<div>`), Babel assumes it's a native HTML element and compiles it to a string: `React.createElement('div')`. If it's uppercase (like `<Header>`), Babel knows it's a custom function/component and passes the reference: `React.createElement(Header)`. If you use lowercase for custom components, React will try to find a non-existent HTML tag and fail.


---

# Episode 4: Talk is Cheap, Show Me the Code (Props, Maps, and Keys)

## Core Concepts

### 1. Props: Arguments for Components

* **What are they?** "Props" (short for Properties) are simply arguments passed to a React Component. Since functional components are literally just JavaScript functions, props are how you pass dynamic data into them.
* **The Object Structure:** React takes all the attributes you attach to a component (like `<RestaurantCard resData={data} />`) and wraps them into a single JavaScript object called `props`.
* **Destructuring on the Fly:** Instead of typing `props.resData.info.name` everywhere, it is an industry best practice to destructure the object immediately. You can do this inside the function body or directly in the parameter list: `const RestaurantCard = ({ resData }) => { ... }`.

### 2. Inline CSS in JSX

* **The Syntax (`{{}}`):** In standard HTML, inline styles are strings: `<div style="color: red;">`. In JSX, inline styles must be passed as a JavaScript object.
* *Why two curly braces?* The outer `{}` tells JSX, "I am about to write some JavaScript." The inner `{}` is the actual JavaScript object literal containing the style properties.
* *Example:* `<h3 style={{ color: "orange", backgroundColor: "black" }}>` (Note the camelCase for properties).

### 3. Config Driven UI

* **The Enterprise Standard:** Large-scale applications (like Swiggy, Uber, or Amazon) do not hardcode UI structures for different cities or users. Instead, the backend API sends a "Configuration Object" (JSON data).
* The React frontend reads this config and dynamically builds the UI on the fly (e.g., showing a carousel in Bangalore but a grid in Delhi, all driven by the backend data).

### 4. Functional Programming: The Power of `map()`

* Instead of using standard `for` loops to render multiple components, React developers use the array `.map()` method.
* **Why?** `map()` transforms an array of data into an array of JSX elements. React can take that resulting array of elements and render them directly into the DOM.

### 5. The Critical Importance of `key`

* **The Problem:** If you map over a list of 10 restaurants without keys, and a new restaurant is added at the top, React can only compare **by position**. The old first card becomes the new restaurant, the second becomes the old first, and so on: all 10 cards are changed and one is added. That's slow, and what belongs to a card (a typed text, a checked box) stays with the wrong restaurant.
* **The Solution:** By providing a unique `key` (like a database ID), you give React a way to track each specific element. When the data changes, React's Reconciliation Algorithm (Diffing Algorithm) compares the keys and updates *only* the specific component that changed, leaving the rest untouched.

### 6. The Anti-Pattern: Never Use `index` as a Key

* While `map((data, index) => ...)` gives you an index, using it as a key (`key={index}`) is dangerous.
* **Why?** If you sort, filter, or delete an item from the list, the indexes of all the remaining items will shift. React will misidentify the components, leading to broken state (e.g., the wrong image showing up on the wrong restaurant card) and unnecessary re-renders. Always use a unique identifier like `data.info.id`.

---

## 🎯 Interview Questions (Episode 4)

**Q1: What is a Config Driven UI, and why is it used in large applications?**

* **Answer:** A Config Driven UI is an architecture where the UI layout and content are dictated by the data (configuration) sent from the backend, rather than being hardcoded in the frontend. It allows businesses to change the app's appearance dynamically (like running promotional campaigns or showing location-specific layouts) without requiring a new frontend code deployment.

**Q2: How does React handle passing multiple attributes to a component?**

* **Answer:** React gathers all the attributes and children passed to a custom component and bundles them into a single JavaScript object called `props`. This object is then passed as the first argument to the component function.

**Q3: Why must we use a `key` prop when mapping over an array in React?**

* **Answer:** Keys help React identify which items have changed, been added, or been removed. During the rendering phase, React uses these keys in its Diffing Algorithm to optimize DOM updates. Without keys, React compares by position: after an insert at the top it has to change every row, and the state of a row stays with the wrong item.

**Q4: React documentation explicitly warns against using the array `index` as a key. Why?**

* **Answer:** The array index is tied to the position of the item, not the item itself. If the order of the items changes (due to sorting, inserting at the top, or deleting an item in the middle), the indexes will shift. This confuses React's reconciliation process, causing it to reuse the wrong components, which can lead to severe UI bugs and state mixing.

**Q5: What is the difference between mapping an array in standard JS versus mapping inside JSX?**

* **Answer:** In standard JavaScript, `map` transforms an array of values into a new array of values. Inside JSX, we use `map` to transform an array of raw data objects into an array of React Elements (Virtual DOM nodes), which React then safely injects into the actual DOM.

---


# Episode 5: Let's Get Hooked (State & React Fiber)

## Core Concepts

### 1. File Structure & Best Practices

* **Don't Overthink It:** React does not enforce a strict folder structure. The industry standard is to keep things simple: group files by features inside a `src/components` folder.
* **Constants & Utils:** Never hardcode mock data or configuration URLs directly inside component files. Keep them in a dedicated `utils.js` or `constants.js` file and import them where needed. This keeps components clean and makes updating data easier.

### 2. Exporting & Importing

There are two ways to export modules in JavaScript/React:

* **Default Export:** Used when a file exports only one main component.
* *Syntax:* `export default ComponentName;`
* *Import:* `import ComponentName from './path';` (You can name the import whatever you want).
* *Rule:* A file can only have ONE default export.


* **Named Export:** Used when exporting multiple variables/functions from a single file.
* *Syntax:* `export const ComponentName = () => {}`
* *Import:* `import { ComponentName } from './path';` (The name must match exactly).


* *Note:* You can absolutely have both named exports and a default export in the same file!

### 3. The Core Problem: Data Layer vs. UI Layer

If you define a normal JavaScript variable (like `let resList = [...]`) and update it on a button click, the *data* updates, but the *UI does not change*.

* Standard HTML/JS requires you to manually select the DOM element and update its `innerHTML`.
* **Why we need React:** React solves this exact problem. It automatically keeps the Data Layer and the UI Layer perfectly in sync.

### 4. React Hooks (`useState`)

To make React watch a variable and update the UI when it changes, we must use a Hook.

* **What is a Hook?** It is just a normal JavaScript utility function written by Facebook developers. It gives functional components "superpowers."
* **`useState`:** The hook used to create state variables.
* *Syntax:* `const [filterResList, setFilterResList] = useState(resList);`
* *How it works:* When you call the updater function (`setFilterResList`), React automatically re-renders the component to reflect the new data on the screen.


* **The JavaScript Behind It:** `useState` simply returns an array with two elements: `[currentValue, updaterFunction]`. Writing `const [val, setVal] = useState(5)` is just standard JavaScript array destructuring on the fly!

### 5. The Engine: Virtual DOM & React Fiber

React is incredibly fast at DOM manipulation. Here is the architecture that makes it possible:

* **The Virtual DOM:** It is NOT the actual HTML DOM. It is a lightweight, nested JavaScript Object representation of the actual DOM (i.e., the React Elements we discussed in previous episodes).
* **The Diffing Algorithm:** When a state variable changes, React creates a *new* Virtual DOM. It then compares the New Virtual DOM with the Old Virtual DOM. Finding the difference between two JS objects is mathematically much faster than reading the actual HTML DOM.
* **Reconciliation & React Fiber:** Once the difference (the "diff") is calculated, React goes to the actual browser DOM and updates *only* the specific nodes that changed (e.g., swapping out 10 cards for 3 filtered cards), leaving the rest of the page untouched.
* *React Fiber:* Introduced in React 16, Fiber is the new reconciliation engine. Its main superpower is **incremental rendering**—the ability to pause, abort, or split rendering work into chunks across multiple frames, prioritizing urgent updates (like typing) over ones you marked as not urgent (like a long list of results, with `startTransition`).



---

## 🎯 Interview Questions (Episode 5)

**Q1: Why do we use React hooks like `useState` instead of normal JavaScript variables?**

* **Answer:** Normal JavaScript variables do not trigger a UI update when their values change. `useState` binds the data layer to the UI layer. When the state variable is updated using its setter function, it triggers React's reconciliation cycle, causing the component to re-render and reflect the new data on the screen.

**Q2: What exactly is the Virtual DOM?**

* **Answer:** The Virtual DOM is a lightweight, in-memory representation of the actual browser DOM. In React, it is essentially a tree of plain JavaScript objects (React Elements) that map to the physical UI elements.

**Q3: Explain the Diffing Algorithm and how it relates to the Virtual DOM.**

* **Answer:** When a component's state or props change, React generates a new Virtual DOM tree. The Diffing Algorithm compares this new tree against the previous Virtual DOM tree to identify exactly what changed. Once the exact differences are found, React batches these changes and updates the actual physical DOM in one highly optimized operation.

**Q4: What is React Fiber and what problem does it solve?**

* **Answer:** React Fiber is the core reconciliation algorithm introduced in React 16. The old architecture (Stack Reconciler) processed updates synchronously, which could drop frames and cause the UI to stutter on complex updates. Fiber solves this by enabling incremental rendering—breaking rendering work into small chunks, allowing React to pause and prioritize high-priority tasks (like user input animations) before finishing lower-priority UI updates.

**Q5: If I write `const arr = useState(10)`, what does `arr` contain?**

* **Answer:** `useState` returns an array of exactly two items. `arr[0]` will be the current state value (which is `10` initially), and `arr[1]` will be the setter function used to update that value. We typically use array destructuring `const [val, setVal] = useState(10)` purely for cleaner, more readable syntax.


---

# Episode 6: Exploring the World (Microservices & `useEffect`)

## Core Concepts

### 1. Architecture: Monolith vs. Microservices

Before writing code, we need to understand how the industry structures large applications.

* **Monolith:** The old way. The UI, API, Database connection, SMS service, and Authentication are all crammed into one massive project. If you want to change a button color, you have to compile and deploy the entire backend and frontend again.
* **Microservices:** The modern, product-based company standard. Every feature is a separate, independent project (e.g., UI Service, Auth Service, Email Service).
* *Single Responsibility Principle:* Each service does exactly one thing perfectly.
* *Separation of Concerns:* The UI doesn't care how the database works; it just expects JSON from an API.
* *Tech-Agnostic:* The UI can be written in React, the Auth service in Java, and the Data pipeline in Python. They communicate with each other over specific ports via APIs.



### 2. The Shimmer UI (Modern UX)

* **The Problem:** Waiting for an API to return data leaves the screen blank. Showing a spinning loader is the old standard, but it causes a jarring layout shift when the data finally loads.
* **The Solution:** A "Shimmer UI". We render fake, empty cards that mimic the exact layout of the actual data. This makes the app feel significantly faster and prevents layout shifts.
* **The Render Cycle:** Load ➡️ Render (Shimmer) ➡️ API Call ➡️ Re-render (Actual Data).

### 3. The `useEffect` Hook & The Render Cycle

This is arguably the most important hook in React. It takes two arguments: a callback function and an optional dependency array.

* **When does the callback run?** It does **NOT** run immediately. React renders the component first, paints the UI on the screen, and *then* calls the `useEffect` function.
* **The Dependency Array Cheat Sheet:**
* `useEffect(() => { ... }, [])`: Empty array. Runs **once** after the initial render. Perfect for fetching initial API data. (In development, StrictMode runs it twice on purpose, to test your cleanup.)
* `useEffect(() => { ... }, [searchText])`: Array with variables. Runs on the initial render, and then runs again *only* when `searchText` changes.
* `useEffect(() => { ... })`: No array. Runs after *every single render*. (Usually a bad idea, can cause infinite loops).



### 4. Why typing doesn't trigger the API again

When you type in the search box, `setSearchText(e.target.value)` updates the state. React immediately re-renders the `Body` component.

* Because your `fetchData` is inside `useEffect(..., [])`, React checks the array. Has anything inside `[]` changed? No. So it skips calling the API again.
* *Note:* Never say React is fast "because of the Virtual DOM." It is fast because the **Reconciliation Algorithm (React Fiber)** efficiently diffs the old and new Virtual DOMs and only updates the specific input box on the screen, not the whole page.

### 5. The "Master List" Architecture (Fixing the Search Bug)

* **The Bug:** If you search for "Pizza", `listOfRestaurants` gets filtered down to 2 cards. If you clear the search box, the other 18 cards are gone forever because you mutated the original data!
* **The Fix:** You need two state variables.
* `listOfRestaurants`: The **Source of Truth**. It holds all 20 cards from the API. You *never* modify this after the initial load.
* `filteredRestaurants`: The **UI State**. This is what you actually `map()` over in the JSX. When searching, you filter the data from `listOfRestaurants` and store the result here.
* **Even simpler:** keep only the list and the **search text** in state, and calculate the rest while rendering: `const filtered = list.filter((r) => r.name.includes(searchText))`. Then the two lists can never contradict each other.



---

## 🎯 Interview Questions (Episode 6)

**Q1: Explain the difference between Monolithic and Microservice architecture.**

* **Answer:** A monolithic architecture combines all application logic (UI, API, database access) into a single, tightly coupled codebase, meaning a small change requires deploying the entire system. Microservices break the application into small, independent services based on business capabilities. They communicate via APIs, allowing teams to develop, scale, and deploy services independently using different technology stacks.

**Q2: What is the exact execution order of a functional component containing a `useEffect` hook with an API call?**

* **Answer:** 1. The component function is executed (initial render). 2. The JSX is returned and React paints the UI to the DOM (often showing a loading state or shimmer UI). 3. The callback function inside `useEffect` is executed, triggering the API call. 4. When the API returns, state is updated. 5. The state update triggers a re-render of the component with the new data.

**Q3: If I remove the dependency array completely from `useEffect`, what happens?**

* **Answer:** If there is no dependency array, the `useEffect` callback will run after the initial render, and then it will run again after *every single subsequent re-render* of that component. If that effect also updates a state variable, it will cause an infinite rendering loop.

**Q4: Why do we use a Shimmer UI instead of a traditional spinning loader?**

* **Answer:** A Shimmer UI improves perceived performance by immediately showing the user the structural layout of the content they are waiting for. It also prevents "Cumulative Layout Shift" (CLS), a major UX and SEO issue where the page jumps around drastically when the actual data finally replaces a tiny loading spinner.

**Q5: In a search feature, why do we need two separate state variables (like `allRestaurants` and `filteredRestaurants`)?**

* **Answer:** We need to preserve the original dataset (the source of truth) fetched from the API. If we only use one state variable and filter it, we lose the rest of the data. By keeping the original list intact in `allRestaurants`, we can always filter from that full list and update `filteredRestaurants` (the UI state) whenever the search query changes.

---


# Episode 7: Finding the Path (React Router & SPA Architecture)

## Core Concepts

### 1. Deep Dive: `useEffect` Dependency Array

The dependency array `[]` dictates exactly when the `useEffect` callback function runs.

* **No Array:** `useEffect(() => { ... })`
* Runs after the *initial render* AND after *every single re-render* of the component. (Default behavior, rarely used).


* **Empty Array:** `useEffect(() => { ... }, [])`
* Runs *only once* after the initial render (with StrictMode in development: twice, on purpose). Perfect for fetching data when the component first loads.


* **Array with Variables:** `useEffect(() => { ... }, [btnName])`
* Runs after the initial render, and then *only* when the `btnName` variable changes.



### 2. The Golden Rules of Hooks

React Hooks (like `useState` and `useEffect`) are just utility functions, but they come with strict rules because of how React tracks them under the hood:

1. **Always call Hooks at the top level of your component.** Do not put them at the bottom.
2. **Never call Hooks inside `if/else` conditions, `for` loops, or nested functions.** React relies on the exact *order* in which hooks are called to associate the state data with the correct variable. If an `if` statement skips a hook, the order breaks, and your app will crash.
3. **Only call Hooks from React Functional Components** (or custom hooks), not regular JavaScript functions.

### 3. React Router DOM Setup

To create multiple pages, we use the `react-router-dom` library.

* **`createBrowserRouter`:** The recommended way to set up routing. It takes an array of path objects mapping a URL to a specific component.
* **`RouterProvider`:** The component we pass to `root.render()` that provides the routing configuration to the entire app.

### 4. Layouts and `<Outlet/>`

Instead of copy-pasting the `<Header/>` and `<Footer/>` into every single page, we create a master `<AppLayout/>`.

* We make the `/about` and `/contact` paths **children** of the `/` path.
* **`<Outlet/>`:** A superpower component from React Router. It acts as a placeholder. When the URL changes to `/about`, React Router automatically swaps the `<Outlet/>` with the `<About/>` component, keeping the Header and Footer perfectly intact.

### 5. Single Page Applications (SPA) & The `<Link>` Tag

* **The Problem with `<a>`:** If you use `<a href="/about">`, the browser destroys the current page, makes a completely new request to the server, and downloads a brand new HTML file. This causes a full page refresh and makes the app slow.
* **The `<Link>` Component:** React Router provides `<Link to="/about">`. Behind the scenes, it prevents the default browser refresh. It simply updates the URL and tells React to render the new component instantly.
* This is why it's called a **Single Page Application (SPA)**. There is only one actual HTML file (`index.html`); React just swaps the components in and out to simulate different pages.

### 6. Dynamic Routing & `useParams`

When building a food app, you don't create a hardcoded route for all 10,000 restaurants. You create a **dynamic route**.

* **Route Setup:** `path: "/restaurant/:resId"`
* **`useParams()` Hook:** If the user goes to `/restaurant/123456`, calling `const { resId } = useParams()` inside the component will capture `123456`. You then use that ID in your `useEffect` to fetch that specific restaurant's menu from the API.

### 7. Optional Chaining (`?.`)

When fetching data, the initial state is often `null` or empty. If React tries to render `resMenu.cards[0]` before the data arrives, the app will throw a fatal error: *Cannot read properties of null*.

* **The Fix:** Use `?.` (Optional Chaining). `resMenu?.cards?.[0]`. This tells JavaScript, "If `resMenu` or `cards` is null/undefined, stop trying to read further and just return `undefined` instead of crashing."

---

## 🎯 Interview Questions (Episode 7)

**Q1: What is the exact difference between Client-Side Routing and Server-Side Routing?**

* **Answer:** In Server-Side Routing, every time the user clicks a link, the browser sends a request to the server, which generates and sends back a completely new HTML page (causing a full page reload). In Client-Side Routing (used in SPAs like React), the initial HTML is loaded once. When a user clicks a link, JavaScript intercepts the click, prevents the network request, and dynamically swaps out the UI components on the screen. This makes navigation nearly instantaneous.

**Q2: Why must React Hooks never be placed inside `if` statements or loops?**

* **Answer:** React does not assign unique IDs to hooks. Instead, it relies on the strict, exact order in which hooks are called on every render to map the state values to the correct `useState` variables. If a hook is placed inside a conditional statement that evaluates to `false`, that hook is skipped. The order is broken, and React will assign the wrong state data to the subsequent hooks, causing catastrophic UI bugs.

**Q3: How does the `<Outlet/>` component work in `react-router-dom`?**

* **Answer:** `<Outlet/>` serves as a dynamic placeholder within a parent route layout. When a child route is matched in the URL, React Router renders the corresponding child component exactly where the `<Outlet/>` is placed in the parent component's JSX.

**Q4: Why do we use `<Link>` instead of standard HTML `<a>` anchor tags in a React application?**

* **Answer:** Using an `<a>` tag triggers the browser's default behavior, which is to make a new HTTP request to the server and trigger a full page reload. This wipes out all current React state. The `<Link>` component intercepts the click event, updates the browser's URL using the HTML5 History API, and triggers a React re-render of the appropriate components without refreshing the page.

**Q5: Describe a scenario where `useParams` is essential.**

* **Answer:** It is essential for rendering dynamic detail pages. For example, in an e-commerce or food delivery app, instead of creating a route for every item, we create a dynamic route like `/item/:itemId`. We use the `useParams` hook to extract that `itemId` directly from the URL, and then use that ID to trigger an API fetch for that specific item's data.

---


# Episode 8: Class Components & The React Lifecycle

## Core Concepts

### 1. The Class Component Skeleton

Before Hooks existed, class components were the only way to manage state and lifecycle events.

* They are normal JavaScript classes that `extend React.Component`.
* They must contain a `render()` method that returns JSX.

### 2. State: One Giant Object

Unlike functional components where we use multiple `useState` hooks, class components manage all state in a single object initialized in the constructor.

* **Initialization:** `this.state = { count: 0, githubData: null }`
* **Updating:** You must use `this.setState({ count: 1 })`.
* **Batching:** React intelligently merges the object you pass into `setState` with the existing state. It updates what changed and leaves the rest alone. **Never mutate `this.state` directly.**

### 3. The React Lifecycle

A class component goes through a strict chronological lifecycle, split into two React engine phases: the **Render Phase** (pure, fast, batched) and the **Commit Phase** (DOM manipulation, side effects).

1. **Mounting (Loading the Component):**
* `constructor()` is called (Render Phase).
* `render()` is called. JSX is generated (Render Phase).
* React updates the actual DOM (Commit Phase).
* `componentDidMount()` is called (Commit Phase). *This is where we make API calls.*


2. **Updating (When State/Props Change):**
* `setState()` triggers the update.
* `render()` is called with new data.
* React updates the actual DOM.
* `componentDidUpdate(prevProps, prevState)` is called.


3. **Unmounting (Removing the Component):**
* `componentWillUnmount()` is called right before the component is destroyed. *This is where we clean up intervals and event listeners.*



### 4. Why multiple children `componentDidMount` fire together

If a Parent has Child A and Child B, the order is:

1. Parent Constructor
2. Parent Render
3. Child A Constructor
4. Child A Render
5. Child B Constructor
6. Child B Render
7. Child A `componentDidMount`
8. Child B `componentDidMount`
9. Parent `componentDidMount`

**Why?** DOM manipulation is the most expensive operation in the browser. React optimizes this by batching the Render Phase for all children first. Once all the Virtual DOMs are ready, it commits them to the actual DOM in a single, fast operation, and then fires all the `componentDidMount` methods.

---

## 🔬 Research / Homework Answers

### Homework 1: Why do we write `super(props)`?

In JavaScript, if a class extends a parent class (like `extends React.Component`), you are required to call `super()` before you can use the `this` keyword inside the constructor. `super()` calls the constructor of the parent class.

* **Why pass `props` into it?** If you just call `super()`, React will still render, but `this.props` will be `undefined` inside your constructor. Passing `props` to `super(props)` ensures that the parent `React.Component` initializes the properties correctly, allowing you to access `this.props.name` immediately inside the constructor.

### Homework 2: Why can't we write an `async` callback directly in `useEffect`?

You cannot write `useEffect(async () => { ... }, [])`.

* **The Reason:** The `useEffect` hook is designed to return exactly one thing (if it returns anything at all): a **cleanup function** (like your `clearInterval` logic).
* However, in JavaScript, marking a function as `async` automatically forces it to return a **Promise**.
* When the component unmounts, React tries to execute the cleanup function. Instead of finding a function, it finds a Promise, and stops with *"destroy is not a function"*. In development you get a warning before that.
* **The Fix:** Define the async function *inside* the normal `useEffect` callback, and then call it immediately.

```javascript
useEffect(() => {
  const fetchData = async () => {
    const data = await fetch(API_URL);
  };
  fetchData(); 
}, []);

```

---

## 🎯 Interview Questions (Episode 8)

**Q1: Explain the difference between the Render Phase and the Commit Phase in React.**

* **Answer:** The Render Phase is where React calls the `render` method (or the functional component body) and compares the new Virtual DOM with the old one. This phase is pure, has no side effects, and can be paused or batched by React Fiber. The Commit Phase is where React actually applies those calculated changes to the physical browser DOM and fires lifecycle methods like `componentDidMount`. This phase is synchronous and cannot be interrupted.

**Q2: How do you perform cleanup in a functional component compared to a class component?**

* **Answer:** In a class component, cleanup logic (like clearing timers or canceling network requests) is placed inside the `componentWillUnmount` lifecycle method. In a functional component, cleanup is handled by returning a callback function from within the `useEffect` hook.

**Q3: Why shouldn't you make an API call inside the `constructor` or the `render` method?**

* **Answer:** You cannot make an API call in the `render` method because updating the state with the API response will trigger another render, causing an infinite loop. While you technically *could* initiate a call in the `constructor`, it is an anti-pattern. The component hasn't mounted yet, meaning you can't guarantee the DOM is ready to receive the updated state. API calls belong in `componentDidMount` (or a `useEffect` with an empty dependency array) so the UI can paint a loading state instantly while fetching data in the background.

**Q4: If I update a state variable in a class component using `this.state.count = 1`, why doesn't the screen update?**

* **Answer:** React relies on the `setState` method to trigger the reconciliation process. Modifying `this.state` directly mutates the data but bypasses React's internal notification system. Because React doesn't know the data changed, it never queues a new render, leaving the UI completely out of sync with the data layer.

---



# Episode 9: Optimizing Our App (Custom Hooks & Lazy Loading)

## Core Concepts

### 1. The Single Responsibility Principle (SRP)

In software engineering, SRP states that a function or component should have only one reason to change.

* **The Problem:** If a `RestaurantMenu` component is responsible for fetching data from the API, parsing the JSON, managing the state, *and* rendering the UI, it is doing too much. It becomes hard to test, read, and maintain.
* **The Solution:** Abstraction. We extract the data-fetching logic out of the component and put it into a Custom Hook. The component should only care about *displaying* the data, not *fetching* it.

### 2. Custom Hooks

Custom hooks are not a magical React feature; they are just normal JavaScript utility functions.

* **Naming Convention:** Always start the file and function name with `use` (e.g., `useRestaurantMenu`, `useOnlineStatus`). This tells React to treat it as a hook, allowing you to use other core hooks (`useState`, `useEffect`) inside it.
* **The Mental Model for writing a hook:**
1. *What is the input?* (e.g., `resId`)
2. *What is the logic?* (e.g., fetch data from API, update state)
3. *What is the output?* (e.g., return `resMenu` data)



### 3. App Bundling and Its Limits

By default, bundlers like Parcel or Webpack take all your components, utilities, and libraries, and smash them into one massive JavaScript file (e.g., `index.js`).

* **The Issue:** In a large-scale app (like MakeMyTrip or Swiggy), if a user opens the "Food Delivery" section, the browser is forced to download the code for the "Grocery" section and "Flight Booking" section as well. This makes the initial load time extremely slow and hurts performance.

### 4. Code Splitting (Lazy Loading)

To fix the bundling issue, we use **Code Splitting** (also known as *Chunking*, *Dynamic Bundling*, *On-Demand Loading*, or *Lazy Loading*).

* Instead of one giant file, we split the app into smaller, logical chunks.
* If the user navigates to the `/grocery` route, the browser fetches the specific JavaScript chunk for the Grocery feature *only at that exact moment*.

### 5. `lazy()` and `<Suspense>`

React provides specific APIs to handle dynamic imports.

* **`lazy()`:** A function that lets you render a dynamic import as a regular component.
* *Syntax:* `const Grocery = lazy(() => import("./src/components/Grocery"));`


* **`<Suspense>`:** When React tries to render a lazy-loaded component, there is a delay (a few milliseconds to seconds) while the browser downloads that code chunk. If React tries to render something that isn't downloaded yet and there's no `<Suspense>`, the whole page stays empty until the file is there. After a click, React 18 even stops with an error. `<Suspense>` catches this delay and allows you to show a `fallback` UI (like a loading spinner or Shimmer UI) until the chunk is ready.

---

## 🎯 Interview Questions (Episode 9)

**Q1: Why do we create Custom Hooks in React?**

* **Answer:** We create custom hooks to extract component logic into reusable functions. This adheres to the Single Responsibility Principle, making components cleaner, easier to read, and strictly focused on rendering the UI. It also allows us to share stateful logic (like online status or data fetching) across multiple different components without duplicating code.

**Q2: What is Code Splitting and why is it crucial for large-scale applications?**

* **Answer:** Code Splitting is the practice of dividing a large JavaScript bundle into smaller, logical chunks that are loaded on demand. In large applications, sending one massive JS file blocks the main thread and causes slow initial load times. Code splitting ensures the user only downloads the code necessary for the current page they are viewing, vastly improving performance and Core Web Vitals.

**Q3: Explain how `React.lazy()` works.**

* **Answer:** `React.lazy()` takes a function that must call a dynamic `import()`. This must return a Promise which resolves to a module with a `default` export containing a React component. It allows that component to be loaded dynamically as a separate chunk only when it is first rendered in the application.

**Q4: What happens if you use `React.lazy()` without wrapping it in a `<Suspense>` component?**

* **Answer:** At the first visit the **whole page** stays empty until the file is there, the header too. After a click it depends on the version: React 18 stops with *"A component suspended while responding to synchronous input"*, and the whole app is gone. React 19 doesn't crash, it keeps the old page. But nobody sees that something is loading. So you always put a `<Suspense>` boundary with a `fallback` around it, as close to the lazy part as possible.

**Q5: Let's say you have an e-commerce app with an Admin Dashboard and a Customer Storefront. How would you apply lazy loading?**

* **Answer:** I would apply route-level code splitting using `lazy()`. The Admin Dashboard and the Customer Storefront serve entirely different users. A customer buying a product should never have to download the heavy charting libraries and data tables required for the Admin Dashboard. I would `lazy()` load the Admin routes so they are bundled into completely separate chunks.

### 📝 Quick Code Reference (Episode 9)

**1. Custom Hook: Data Fetching (`useRestaurantMenu`)**

* **What it is:** A utility function to abstract data fetching.
* **Input:** `resId` (the dynamic parameter).
* **Output:** `resMenu` (the fetched data).

```javascript
// Creates local state, fetches again for every new resId, and returns the data.
const useRestaurantMenu = (resId) => {
  const [resMenu, setResMenu] = useState(null);
  useEffect(() => { /* fetch logic using resId */ setResMenu(data); }, [resId]);
  return resMenu; 
};

```

**2. Custom Hook: Utility (`useOnlineStatus`)**

* **What it is:** A hook to check if the user's internet is working.
* **Input:** None.
* **Output:** `onlineStatus` (boolean: true/false).

```javascript
const useOnlineStatus = () => {
  const [onlineStatus, setOnlineStatus] = useState(true);
  // Attach event listeners to the browser's window object once on mount
  useEffect(() => {
    const goOffline = () => setOnlineStatus(false);
    const goOnline = () => setOnlineStatus(true);
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => { // clean up, or every visit adds two more listeners
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);
  return onlineStatus;
};

```

**3. Code Splitting (`lazy` & `<Suspense>`)**

* **What it is:** Loading a component only when the user navigates to it, saving bundle size.
* **Input:** `lazy` takes a callback function `() =>` that returns a dynamic `import()`. `<Suspense>` takes a `fallback` prop (JSX).

```javascript
// 1. Define the lazy component (DO THIS OUTSIDE YOUR MAIN COMPONENT)
const Grocery = lazy(() => import("./src/components/Grocery"));

// 2. Use it inside your router/component wrapped in Suspense
<Suspense fallback={<h1>Loading Grocery...</h1>}>
  <Grocery />
</Suspense>

```

---

# Episode 10: Time to Look Good (Tailwind CSS)

## Core Concepts

### 1. The Problem: Where Does the CSS Go?

**The problem:** you write `.card { … }` for the restaurant card. Three weeks later a colleague writes `.card { … }` for the payment page. CSS is global, so now both cards change. And nobody dares to delete old CSS, because nobody knows who still uses it.

Every way to style a React app is an answer to this:

| Way | In the code | Good | Not so good |
|---|---|---|---|
| Plain CSS or SCSS | `className="card"` and a `.css` file | Everybody knows it | Names are global, old rules stay forever |
| CSS Modules | `className={styles.card}` | Real CSS, the bundler makes every name unique | One more file for every component |
| CSS-in-JS (styled-components) | `const Card = styled.div` | Style and logic in one place | Most of these libraries work in the browser, at run time |
| Component library (MUI, Ant Design) | `<Button variant="contained">` | A whole design at once, works with the keyboard | Looks like everybody's app, hard to bend |
| **Utility classes (Tailwind)** | `className="rounded-lg p-4"` | No names to invent, no second file, small CSS | Long class lists. You still have to know CSS |
| Inline `style` | `style={{ width: percent + '%' }}` | For a value you only know at run time | No `:hover`, no media queries |

**Tailwind in one sentence:** a tool that reads your files, finds names like `p-4`, and writes only those rules into one CSS file. Nothing of Tailwind runs in the browser.

### 2. Setup

| You build with | Install | Switch it on |
|---|---|---|
| Vite | `npm install tailwindcss @tailwindcss/vite` | `plugins: [react(), tailwindcss()]` in `vite.config.js` |
| Parcel (as in the course) | `npm install tailwindcss @tailwindcss/postcss` | `.postcssrc` with the three lines below |

```json
{
  "plugins": { "@tailwindcss/postcss": {} }
}
```

In both cases your `index.css` starts with one line:

```css
@import "tailwindcss";
```

Older videos show version 3: a `tailwind.config.js` with a `content` list, and three `@tailwind` lines. Version 4 needs none of that. Your own settings go into the CSS file (number 6).

### 3. Reading the Names

One step is `0.25rem`, and that's 4 pixels with normal browser settings. So `p-4` is 16 pixels.

| Class | The CSS behind it |
|---|---|
| `p-4`, `px-4`, `mt-2` | `padding: 1rem`, the same only left and right, `margin-top: 0.5rem` |
| `w-64`, `w-full`, `size-10` | `width: 16rem`, `width: 100%`, width **and** height `2.5rem` |
| `flex items-center justify-between gap-4` | A row: centred in height, pushed apart, 1rem between |
| `grid grid-cols-3 gap-4` | Three equal columns |
| `text-sm`, `font-bold`, `text-gray-600` | Small, bold, grey text |
| `rounded-lg`, `border`, `shadow-md` | Round corners, a thin line, a shadow |
| `w-[37px]` | Exactly this value. For rare cases, not for every day |

```jsx
export function Card({ name, rating }) {
  return (
    <article className="flex flex-col gap-2 rounded-lg border border-gray-200 p-4 hover:shadow-md">
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="text-sm text-gray-600">{rating} ★</p>
    </article>
  );
}
```

### 4. Mobile First

**The problem:** the page is fine on your laptop. On a phone, four cards stand side by side, each as wide as a finger.

A class **without** a prefix is for every screen, so you start with the phone. `md:` means "from 768 pixels **up**":

| Prefix | From | Roughly |
|---|---|---|
| none | 0 | Every screen, so also the phone |
| `sm:` | 640 px | A phone held sideways |
| `md:` | 768 px | A tablet |
| `lg:` | 1024 px | A laptop |
| `xl:` and `2xl:` | 1280 px, 1536 px | A big screen |
| `max-md:` | Everything **below** 768 px | The exception |

```jsx
<ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
```

One column on the phone, two on a tablet, four on a laptop.

Sometimes the screen isn't what counts. The same card stands in a narrow sidebar and in the wide middle. Then the parent gets `@container`, and inside it `@md:flex-row` asks how wide the **parent** is.

### 5. Hover, Focus, Disabled, Dark

The state goes in front, too. Prefixes can be combined: `md:hover:underline`.

| Class | When |
|---|---|
| `hover:bg-red-600` | The mouse is on it. Only on devices that can hover, so nothing "sticks" after a tap |
| `focus-visible:outline-2` | Somebody comes here with the Tab key. Never remove this without a replacement |
| `disabled:opacity-50` | The button is switched off |
| `dark:bg-black` | The person's system is set to dark |

### 6. Your Own Colours

```css
@import "tailwindcss";

@theme {
  --color-brand: oklch(0.55 0.2 265);
}
```

Now `bg-brand`, `text-brand` and `border-brand` exist. Change the one line, and the whole app follows.

### 7. The Trap: Names Built at Run Time

```jsx
// ❌ Tailwind reads your file as text. It finds neither bg-green-600 nor bg-red-600 here
<p className={`bg-${ok ? 'green' : 'red'}-600`}>

// ✅ whole names
const COLOUR = { paid: 'bg-green-600', open: 'bg-amber-500', failed: 'bg-red-600' };
<p className={COLOUR[status]}>
```

It's a mean mistake, because it often works at first: as long as `bg-red-600` stands somewhere else in the project, the rule exists.

A colour that comes from the database can't be a class at all. That's what `style={{ backgroundColor: colour }}` is for.

### 8. The Other Trap: Two Classes for the Same Thing

What's the padding of `className="p-8 p-2"`? **2rem, the `p-8`.** The order in your text doesn't count. The last rule in the **CSS file** wins, and Tailwind sorts that file itself: `p-2`, `p-4`, `p-8`.

So a component that adds your `className` to its own can't be made smaller from outside. Give it a few allowed sizes instead:

```jsx
const SIZE = { small: 'px-2 py-1 text-sm', big: 'px-4 py-2' };

export function Button({ size = 'big', ...rest }) {
  return <button className={`rounded bg-brand text-white disabled:opacity-50 ${SIZE[size]}`} {...rest} />;
}
```

That's also the answer to "I copy the same twenty classes everywhere": don't copy classes, **make a component**.

### Common mistakes

- *"`sm:` is for small phones."* → It starts at 640 px. A phone held upright gets only the classes without a prefix
- "My headings are suddenly small and my lists have no dots" → on purpose. Tailwind removes the browser's own styles first (**preflight**), and you build from zero
- Learning Tailwind instead of CSS → `flex` and `grid` are still flexbox and grid. The names are only shorter
- `w-[37px] mt-[13px]` everywhere → then nothing lines up. Use the steps
- A new class on an element, and no change on the screen → look in the browser's tools if the rule is there. If not, the name is built at run time (number 7) or has a typo

## 🎯 Interview Questions (Episode 10)

<details>
<summary><b>Q1:</b> Why does a team choose Tailwind? And what speaks against it?</summary>

**For it:** no invented names, no global rules that hit something else, one scale for all distances and colours, and the CSS file stays small, because the same `p-4` is used a hundred times. When you delete a component, its style is gone, too.

**Against it:** the class lists are long, the team has to learn the names, and for a very special design you need many exceptions. If a company already has its own component library, I'd use that.

</details>

<details>
<summary><b>Q2:</b> How does Tailwind keep the CSS file small?</summary>

It reads the project's files as plain text when you build, and writes rules only for the class names it finds. There's no big file with everything that could exist. That's also why a name must stand there completely: `bg-${color}-600` is never found.

</details>

<details>
<summary><b>Q3:</b> What does "mobile first" mean in code?</summary>

The style without a condition is the one for the phone. Media queries with `min-width` add changes for bigger screens. In Tailwind: `grid-cols-1 md:grid-cols-2`. The other way round, a phone would first get the big layout and then have to undo it.

</details>

<details>
<summary><b>Q4:</b> Isn't it the same as inline styles?</summary>

No. With `style={{ }}` there's no `:hover`, no `:focus`, no media query, and you can write any number you like. Utility classes have all states and screen sizes, and a fixed scale.

</details>

---

# Episode 11: Data is the New Oil (HOCs, State Lifting, & Context API)

## Core Concepts

### 1. Higher-Order Components (HOC)

A Higher-Order Component is a pattern borrowed from functional programming.

* **What is it?** It is simply a JavaScript function that takes a component as an argument, enhances it with some new UI or logic, and returns a *new* component.
* **Pure Function:** A good HOC is a "pure function." It does *not* modify the original component's code. It simply wraps it, adds something (like a "Promoted" or "Pure Veg" label), and passes the props down.

### 2. Controlled vs. Uncontrolled Components

This is a massive concept for managing the Data Layer.

* **Uncontrolled Component:** A component that manages its own state internally. If a `RestaurantCategory` accordion has its own `const [showItem, setShowItem] = useState(false)`, it is uncontrolled because its parent has no idea if it is open or closed, and cannot force it to close.
* **Controlled Component:** A component that relies entirely on its parent for its state. By removing `useState` from the accordion and passing `showItem` as a boolean prop from `RestaurantMenu`, the parent component is now fully *controlling* the child.

### 3. Lifting the State Up

When multiple sibling components need to know about each other (e.g., "If Accordion A opens, Accordion B must close"), they cannot manage their own state.

* **The Solution:** You "lift" the state up to their closest common parent.
* The parent holds a state variable (like `activeIndex`) and passes a **setter function** down to the children via props. When a child is clicked, it calls that function, updating the parent's state, which then re-renders all children with the new data.

### 4. Prop Drilling

React has a strict one-way data flow (top-down).

* **The Problem:** If you need to pass user data from the root `<App/>` down to a deeply nested `<ProfileBadge/>`, you have to pass it as a prop through every single intermediate component, even if those middle components don't care about the data.
* This creates messy, tightly-coupled code known as **Prop Drilling**.

### 5. React Context API (The Global Store)

Context API solves Prop Drilling. It allows you to create a "Global Store" of data that any component in your app can access directly, completely bypassing the middleman components.

* **`createContext`:** Creates the context store with a default value.
* **`useContext`:** The hook used in functional components to read the data.
* **`<Context.Provider>`:** A wrapper component that allows you to override the default value and pass *new* data (and even state setter functions) to the entire app or a specific portion of the app.
* **Nested Providers:** You can nest multiple Providers. A component will always read the data from the *closest* Provider above it in the tree.

---

## 📝 Quick Code Reference (Episode 11)

**1. Higher-Order Component (HOC)**

* **Input:** A Component.
* **Output:** A new Component with enhanced UI/logic.

```javascript
export const withVegLabel = (RestaurantCard) => {
  // Returns a new component function
  return (props) => {
    return (
      <div className="relative">
        <label className="absolute bg-green-600 text-white">🟢 PURE VEG</label>
        {/* Pass all original props down to the original component */}
        <RestaurantCard {...props} /> 
      </div>
    );
  };
};

// Usage: const VegCard = withVegLabel(RestaurantCard);

```

**2. Lifting State Up (Controlled Accordion)**

* **Parent Logic:** Holds the index, passes the boolean condition and the setter function.

```javascript
// Inside Parent (RestaurantMenu)
const [showIndex, setShowIndex] = useState(0);

// Rendering the child
<RestaurantCategory 
  showItem={index === showIndex} 
  setShowIndexFn={() => setShowIndex((prev) => (prev === index ? null : index))} 
/>

```

**3. Context API (Create & Consume)**

* **Create:** `const UserContext = createContext({ name: "Default" });`
* **Consume (Functional):** `const { name } = useContext(UserContext);`
* **Consume (Class-Based):**

```javascript
<UserContext.Consumer>
  {(data) => <h1>{data.name}</h1>}
</UserContext.Consumer>

```

**4. Context API (Provide & Update)**

* **Logic:** Wrap the app in a Provider and pass down state variables and their setter functions so nested components can update the global store.

```javascript
const App = () => {
  const [userName, setUserName] = useState("Sumit");
  return (
    <UserContext.Provider value={{ loggedInUser: userName, setUserName }}>
      <Header />
    </UserContext.Provider>
  );
}

```

---

## 🎯 Interview Questions (Episode 11)

**Q1: What is a Higher-Order Component (HOC)? Give a real-world use case.**

* **Answer:** An HOC is a function that takes a component and returns a new, enhanced component. It is used to reuse component logic. A real-world use case is an authentication wrapper: `withAuth(Dashboard)`. The HOC checks if a user is logged in; if yes, it returns the Dashboard, if no, it redirects to the login page.

**Q2: Explain the difference between a Controlled and an Uncontrolled Component.**

* **Answer:** An uncontrolled component manages its own internal state using hooks like `useState` or a `ref` to the DOM. A controlled component does not have its own local state; instead, its behavior and displayed data are entirely controlled by props passed down from its parent component.

**Q3: What is "Prop Drilling" and how do you avoid it?**

* **Answer:** Prop drilling occurs when you need to pass data from a top-level component down to a deeply nested child component, forcing you to pass the props through multiple intermediate components that don't actually need the data. You can avoid it by using the React Context API or a state management library like Redux.

**Q4: In a class-based component, since you cannot use the `useContext` hook, how do you read data from a React Context?**

* **Answer:** You must use the `<Context.Consumer>` wrapper component. It requires a render prop—a function inside its children that receives the context data as an argument and returns JSX.

**Q5: What is the difference between React Context API and Redux? Which one should I use?**

* **Answer:** React Context API is built directly into React and is best for low-frequency updates like Theme (Light/Dark mode), User Authentication status, or Localization. However, Context is not optimized for high-frequency data changes; whenever a Context value changes, *every* component consuming that context re-renders.
Redux is a heavy-duty, third-party state management library. It is optimized for large-scale applications with complex, rapidly changing data (like a live trading dashboard or a complex shopping cart), as it selectively re-renders only the components that listen to the specific slice of data that changed.

---

# Episode 12 — Redux Store: Deep Dive

> **Series:** Namaste React — Akshay Saini  
> **Topic:** Global state management with Redux Toolkit + React-Redux  
> **Focus:** Cart functionality — read, write, and slice architecture

---

## 1. Why Redux?

Redux is a **separate JS library** — it is not part of React. It operates in the **data layer** of your application.

**It is NOT mandatory.** Use it only when:
- The application is large-scale
- The data layer is heavy with lots of state interactions
- Multiple unrelated components need to share and sync state

> Zustand is a modern alternative with a similar concept but simpler API.

---

## 2. The Two Redux Libraries

| Library | Purpose |
|---|---|
| `react-redux` | Bridge between React and Redux (provides `Provider`, `useSelector`, `useDispatch`) |
| `@reduxjs/toolkit` (RTK) | The modern, standard way to write Redux logic |

**Install both:**
```bash
npm install @reduxjs/toolkit react-redux
```

### Why RTK over Vanilla Redux?

Vanilla Redux had three well-known pain points that RTK solves:

1. Store configuration was too complicated
2. Required many extra packages to be useful
3. Required too much boilerplate code

---

## 3. Core Architecture

```
Component
   │
   │  dispatch(action)          useSelector(store => store.cart.items)
   ▼                                              ▲
Redux Store  ──────────────────────────────────────
   │
   ├── cart slice   { items: [] }
   ├── user slice   { name, token }
   └── ...
```

```mermaid
flowchart LR
    A["Click on Add"] --> B["dispatch(addItem(item))"]
    B --> C["Reducer in the cart slice"]
    C --> D["New state in the store"]
    D --> E["useSelector in the Header"]
    E --> F["The Header renders: Cart (1)"]
```

### Key Terminology

| Term | What it means |
|---|---|
| **Store** | One big global JS object — the single source of truth |
| **Slice** | Logical partition of the store (e.g., `cartSlice`, `userSlice`) |
| **Reducer** | A function inside a slice that updates state |
| **Action** | An event dispatched by a component to trigger a reducer |
| **Dispatch** | The mechanism to send an action to the store |
| **Selector** | A function to read (subscribe to) a specific piece of the store |

---

## 4. Implementation: Step by Step

### Step 1 — Create the Redux Store

```js
// src/utils/appStore.js
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const appStore = configureStore({
  reducer: {
    cart: cartReducer,
    // user: userReducer,  // add more slices here
  },
});

export default appStore;
```

> `configureStore` is from RTK. The `reducer` key here is the **root reducer** — it combines all slice reducers into one.

---

### Step 2 — Connect the Store to React (Bridge)

Wrap your entire app with `<Provider>` from `react-redux`:

```jsx
// src/App.js
import { Provider } from "react-redux";
import appStore from "./utils/appStore";

const App = () => {
  return (
    <Provider store={appStore}>
      <Header />
      <Outlet />
      <Footer />
    </Provider>
  );
};
```

---

### Step 3 — Create a Slice

```js
// src/utils/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
  },

  reducers: {
    addItem: (state, action) => {
      state.items.push(action.payload);  // direct mutation ✅ (Immer handles it)
    },

    removeItem: (state, action) => {
      // Remove a specific item by id
      state.items = state.items.filter(
        (item) => item.card.info.id !== action.payload
      );
    },

    clearCart: (state) => {
      state.items.length = 0;
      // OR: return { items: [] };  ← both are valid in RTK
    },
  },
});

// Export actions (used in components to dispatch)
export const { addItem, removeItem, clearCart } = cartSlice.actions;

// Export reducer (used in appStore)
export default cartSlice.reducer;
```

> When `createSlice` runs, it returns an object shaped like:
> ```js
> {
>   actions: { addItem, removeItem, clearCart },
>   reducer: <combined reducer function>
> }
> ```
> That's why we export these two separately.

---

### Step 4 — Read from the Store (Selector)

Use the `useSelector` hook from `react-redux`:

```jsx
// Header.jsx
import { useSelector } from "react-redux";

const Header = () => {
  // ✅ Subscribe to ONLY the specific slice you need
  const cartItems = useSelector((store) => store.cart.items);

  return (
    <Link to="/cart">Cart ({cartItems.length} items)</Link>
  );
};
```

---

### Step 5 — Write to the Store (Dispatch)

Use the `useDispatch` hook from `react-redux`:

```jsx
// FoodItem.jsx
import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";

const FoodItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleAddItem = () => {
    dispatch(addItem(item));
    // Internally Redux converts this to: { type: "cart/addItem", payload: item }
  };

  return (
    <button onClick={() => handleAddItem(item)}>Add to Cart</button>
  );
};
```

---

## 5. Very Important: Selector Performance

**Always subscribe to a specific slice, never the entire store.**

```js
// ❌ BAD — re-renders on ANY store change
const store = useSelector((store) => store);
const cartItems = store.cart.items;

// ✅ GOOD — re-renders ONLY when cart.items changes
const cartItems = useSelector((store) => store.cart.items);
```

This is a **common interview question** — know why over-subscribing causes performance issues.

---

## 6. Very Important: Mutation in RTK vs Vanilla Redux

### Vanilla Redux — NEVER mutate state directly
```js
// Old way — always return a new copy
case "ADD_ITEM":
  return { ...state, items: [...state.items, action.payload] };
```

### Redux Toolkit — ALWAYS mutate directly (or return a new value)
```js
// New way — mutate directly using Immer under the hood
addItem: (state, action) => {
  state.items.push(action.payload);  // ✅ looks like mutation, but is safe
},
```

**Why?** RTK uses **Immer.js** internally. Immer wraps the state in a Proxy object, intercepts your mutations, and produces a new immutable copy behind the scenes. You never see this — it's abstracted away.

```text
current state  →  draft (a Proxy, you change this one)  →  new state (only the changed parts are copied)
```

> Use `import { current } from "@reduxjs/toolkit"` and `console.log(current(state))` to inspect the real state value inside a reducer during debugging.

### The `clearCart` gotcha

```js
// ❌ This does NOT work — you're reassigning a local variable, not mutating the proxy
clearCart: (state) => {
  state = [];  // broken — just reassigns the local reference
},

// ✅ Option 1: Mutate the existing array
clearCart: (state) => {
  state.items.length = 0;
},

// ✅ Option 2: Return a brand-new state (RTK will use the return value)
clearCart: (state) => {
  return { items: [] };
},
```

**RTK rule:** Either **mutate** the state OR **return** a new value. Never both.

---

## 7. Clarifying `reducer` vs `reducers`

A frequent source of confusion:

| | Name | What it is |
|---|---|---|
| `appStore` (configureStore) | `reducer` (singular) | The **root reducer** — combines all slice reducers |
| `cartSlice` (createSlice) | `reducers` (plural) | Individual action-handler functions inside a slice |

The slice's `reducers` object gets compiled into one exported `reducer` function, which you register in `configureStore`.

---

## 8. onClick Variants — Homework Answer

```jsx
// Variant 1 — calls handleAddItem with no args on click
onClick={handleAddItem}

// Variant 2 — calls handleAddItem with `item` on click (correct for passing data)
onClick={() => handleAddItem(item)}

// Variant 3 — calls handleAddItem(item) IMMEDIATELY on render, not on click ❌
onClick={handleAddItem(item)}
```

Use **Variant 2** when you need to pass an argument. Variant 3 is a classic React bug — it invokes the function during render.

---

## 9. What to Read Next

- **RTK Query** — the modern replacement for `redux-thunk` and middleware for data fetching  
  Docs: https://redux-toolkit.js.org/rtk-query/overview
- Redux DevTools Extension — inspect dispatched actions and state diffs in the browser

---

## 10. Interview Questions (Episode 12)

**Q1. What is Redux and when should you use it?**  
Redux is a predictable global state management library. Use it in large-scale apps where multiple components need to share and synchronize complex state. It is not mandatory — for simpler apps, Context API or Zustand may be sufficient.

**Q2. What is the difference between Redux Toolkit and vanilla Redux?**  
Vanilla Redux required manual store setup, separate `combineReducers`, immutable spread operators, and lots of boilerplate. RTK provides `configureStore`, `createSlice`, and built-in Immer integration — dramatically reducing boilerplate while enforcing best practices.

**Q3. Why can you mutate state directly in RTK but not in vanilla Redux?**  
RTK uses Immer.js under the hood. Immer wraps the state in a JavaScript Proxy. When your reducer "mutates" state, Immer intercepts those operations and produces a new immutable copy. In vanilla Redux, there is no such abstraction — direct mutation would corrupt the state reference.

**Q4. What is the performance implication of over-subscribing to the Redux store?**  
`useSelector` triggers a re-render whenever the selected value changes. If you subscribe to the entire store (`store => store`), your component re-renders on every single state change across the whole app — even unrelated slices. Always select the minimum specific slice you need.

**Q5. Explain the data flow in Redux.**  
User interaction → component calls `dispatch(action)` → Redux matches the action to a reducer in the corresponding slice → reducer updates the state → any component subscribed via `useSelector` to that slice re-renders with the new value.

**Q6. What is a slice in Redux Toolkit?**  
A slice is a logical partition of the global store for a specific feature (e.g., cart, user, notifications). It is created with `createSlice` and encapsulates the initial state, reducer functions, and auto-generated action creators for that feature.

**Q7. What are the two valid ways to update state in an RTK reducer?**  
Either mutate the state object directly (Immer handles the copy), or return a completely new state object. You must never do both in the same reducer: Immer throws an error.

**Q8. What does `createSlice` return, and why do we export `slice.actions` and `slice.reducer` separately?**  
`createSlice` returns an object containing `actions` (the auto-generated action creators for each reducer key) and `reducer` (the combined reducer function for the slice). We export them separately because `actions` are used in components to dispatch, while `reducer` is registered in `configureStore` to build the global store.

---

# Episode 13: Time for the Test

## Core Concepts

### 1. The Problem: You Change the Header, and the Cart Breaks

**The problem:** you add a small thing to the header on Friday. On Saturday somebody writes: nobody can open the cart. You had tried the header, but who tries the cart after a change in the header?

A **test** is a small program that uses your app and complains. It tries everything again, every time, in seconds.

| Kind | What runs | One test takes | What it finds |
|---|---|---|---|
| **Unit test** | One function, or one small component | Milliseconds | A wrong calculation |
| **Integration test** | Several parts together: a page, the store, a pretend server | About 10 to 200 ms | Parts that don't fit together. In a React app most tests are of this kind |
| **End-to-end test** (Playwright, Cypress) | A real browser and a real server | Seconds | A broken login, a wrong setting. Only for the 5 to 10 most important ways |
| By hand | You, clicking | Minutes | What looks ugly. But nobody does it for the 50th time |

### 2. The Tools, and What Each One Does

| Tool | Its job |
|---|---|
| **Jest** or **Vitest** | Finds and runs the tests. Gives you `test`, `expect` and pretend functions |
| **jsdom** | A pretend browser inside Node.js. It has a DOM, but no layout: every width is 0 |
| **React Testing Library** | `render`, and functions that find things on the screen the way a person does |
| **user-event** | Types and clicks like a person |
| **jest-dom** | More checks: `toBeVisible`, `toBeDisabled`, `toHaveTextContent` |

**Jest or Vitest?** The tests look the same, only `jest.fn()` is called `vi.fn()`. If you build with Vite, take Vitest: it uses the settings you already have. The course builds with Parcel and takes Jest.

**Setup with Vite and Vitest:**

```bash
npm install -D vitest jsdom @testing-library/react @testing-library/dom \
  @testing-library/user-event @testing-library/jest-dom
```

```js
// vite.config.js
import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: { environment: 'jsdom', globals: true, setupFiles: './src/setup.js' },
});
```

```js
// src/setup.js
import '@testing-library/jest-dom/vitest';
```

<details>
<summary>Setup with Parcel and Jest, as in the course (from the official docs, not run here)</summary>

The packages: `jest`, `jest-environment-jsdom`, `@babel/preset-env`, `@babel/preset-react`, and the four `@testing-library` packages from above.

| File | What's in it | What happens without it |
|---|---|---|
| `babel.config.js` | Two presets: `env` for the running Node.js, `react` for JSX | Jest stops at the first `import` or `<` |
| `.parcelrc` | Parcel's own Babel step switched off | Parcel finds your Babel file and uses it for the app, too |
| `package.json` | `"jest": { "testEnvironment": "jsdom" }` | `document is not defined`, because the default is plain Node.js |

```js
// babel.config.js
module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { node: 'current' } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
  ],
};
```

```json
{
  "extends": "@parcel/config-default",
  "transformers": {
    "*.{js,mjs,jsx,cjs,ts,tsx}": ["@parcel/transformer-js", "@parcel/transformer-react-refresh-wrap"]
  }
}
```

</details>

### 3. The First Test

A component that loads a list and filters it:

```jsx
import { useEffect, useState } from 'react';

export function People() {
  const [people, setPeople] = useState(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/people', { signal: controller.signal })
      .then(res => (res.ok ? res.json() : Promise.reject(new Error(`Status ${res.status}`))))
      .then(setPeople)
      .catch(() => { if (!controller.signal.aborted) setError("The list didn't load"); });
    return () => controller.abort();                           // the page is gone: forget the answer
  }, []);

  if (error) return <p role="alert">{error}</p>;
  if (!people) return <p>Loading …</p>;
  const found = people.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <section>
      <label>Search <input value={search} onChange={e => setSearch(e.target.value)} /></label>
      <ul>{found.map(p => <li key={p.id}>{p.name}</li>)}</ul>
      {found.length === 0 && <p>Nobody found</p>}
    </section>
  );
}
```

And its test. It knows nothing about `useState`. It does what a person does:

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { People } from './People.jsx';

const serverSays = (body, status = 200) =>
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(body, { status }));
afterEach(() => vi.restoreAllMocks());

test('shows the list and filters it while I type', async () => {
  serverSays([{ id: 1, name: 'Asha' }, { id: 2, name: 'Ravi' }]);
  const user = userEvent.setup();
  render(<People />);

  expect(screen.getByText('Loading …')).toBeVisible();
  expect(await screen.findAllByRole('listitem')).toHaveLength(2);        // waits for the answer

  await user.type(screen.getByLabelText('Search'), 'ra');
  expect(screen.getByText('Ravi')).toBeVisible();
  expect(screen.queryByText('Asha')).not.toBeInTheDocument();            // query: it may be missing
});

test("says so when the server doesn't work", async () => {
  serverSays({}, 500);
  render(<People />);
  expect(await screen.findByRole('alert')).toHaveTextContent("didn't load");
});
```

Every test has the same three steps: **prepare** (render), **do** (type, click), **check** (expect). The English words are arrange, act, assert.

### 4. getBy, queryBy, findBy

The question in every interview about testing:

| | Nothing there | Found one | Found more | Use it when |
|---|---|---|---|---|
| `getBy…` | Error | The element | Error | It must be there **now** |
| `queryBy…` | `null` | The element | Error | You want to check that it's **not** there |
| `findBy…` | Waits up to 1 second, then an error | The element | Error | It comes **later**. Needs `await` |

With `All` (`getAllBy…`) you get a list, and more than one is fine.

**And by what?** Take the first one that works:

| Order | Function | Example |
|---|---|---|
| 1 | `getByRole` | `getByRole('button', { name: 'Log in' })` |
| 2 | `getByLabelText` | Form fields: `getByLabelText('Email')` |
| 3 | `getByText` | Text that isn't a button or a field |
| Last | `getByTestId` | Only when nothing else is possible |

Why the role first? A screen reader uses exactly this. If your test can't find the button by its role and name, a blind person can't either. Often the button is a `<div onClick>`.

### 5. userEvent or fireEvent?

`fireEvent.click` sends one event. A person who clicks also moves the mouse there, presses, gets the focus and lets go. `user-event` does all of it, and it refuses a button that can't be clicked because of `pointer-events: none`. (A hidden button isn't even found, if you search with `getByRole`.)

```jsx
const user = userEvent.setup();          // before render
await user.type(field, 'ra');            // every key on its own: keydown, input, keyup
await user.click(button);                // always with await
```

`fireEvent` is still right for things a person doesn't do directly, for example scrolling.

### 6. The Pretend Server

A test that asks the real server is slow, and it fails when the Wi-Fi fails. So you replace **only the border** of your app, here `fetch`. Everything behind it is real: your component, your hook, your store.

```js
vi.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json([{ id: 1, name: 'Asha' }]));
```

| Pretend only | Don't pretend |
|---|---|
| The network, the clock, chance (`Math.random`), payment | Your own components, hooks and store |

When there are many requests, the package **MSW** answers them in one place. And know the limit: a pretend server says what **you** believe the server says. If the real one changes a name, this test stays green. That's what the few end-to-end tests are for.

### 7. With the Store and the Router

**The problem:** the test stops with `could not find react-redux context value`. Your component needs the `Provider`, and the test has none.

```jsx
import { configureStore, createSlice } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

const cart = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: { addItem: (state, action) => { state.items.push(action.payload); } },
});
export const makeStore = () => configureStore({ reducer: { cart: cart.reducer } });

export const Header = () => <h1>Cart ({useSelector(s => s.cart.items.length)})</h1>;

export function Menu({ dishes }) {
  const dispatch = useDispatch();
  return dishes.map(d => (
    <button key={d.id} onClick={() => dispatch(cart.actions.addItem(d))}>Add {d.name}</button>
  ));
}
```

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { Header, Menu, makeStore } from './cart.jsx';

test('adding a dish changes the number in the header', async () => {
  const user = userEvent.setup();
  render(
    <Provider store={makeStore()}>
      <Header />
      <Menu dishes={[{ id: 1, name: 'Dosa' }, { id: 2, name: 'Idli' }]} />
    </Provider>,
  );
  await user.click(screen.getByRole('button', { name: 'Add Dosa' }));
  expect(screen.getByRole('heading')).toHaveTextContent('Cart (1)');
});
```

Two details that matter:

- `makeStore()` is a **function**. Every test gets its own store. With one store for all, the first test leaves a dosa in the cart of the second one.
- Header and Menu don't know each other. Only a test with both shows that they work **together**.

With routes it's the same: `<MemoryRouter initialEntries={['/cart']}>` around your app. You'll see that in the [project](#7-the-test-for-the-whole-way), where one test walks from the login to the page behind it.

### 8. What to Test, and What Not

| Test this | Not this |
|---|---|
| What a person sees and does | The name of a state variable, the number of renders |
| The unhappy ways: an error, an empty list, a slow answer | That React or Redux works. Others did that |
| Every bug you had: first a test that fails, then the fix | Every CSS class, or a big snapshot of the whole page |

A good question: *if I rewrite the component and the user notices nothing, does my test still pass?* If it fails, it tested the inside.

**Coverage** tells you which lines ran, not if anybody checked the result. 100 percent with no `expect` is worth nothing.

### 9. A Test Fails, and You Don't Know Why

| What you see | What it means |
|---|---|
| `Unable to find an element …` | Look at the printed HTML, or write `screen.debug()` before the line. Often it comes later: `findBy…` |
| `Found multiple elements …` | Say more: the `name`, or search inside one part with `within(card).getByRole(…)` |
| `not wrapped in act(…)` | Something on the page changed while nobody was waiting. Wait for the result with `findBy…` |
| Passes alone, fails with the others | The tests share something: a store, a mock, `localStorage`. Clean up in `afterEach` |

### Common mistakes

- `expect(screen.getByText('Asha')).not.toBeInTheDocument()` → `getBy` already throws. To check that something is missing: `queryBy`
- A forgotten `await` before `user.click` or `findBy` → the check runs too early, and the test is red or (worse) green by luck
- `await new Promise(r => setTimeout(r, 1000))` in a test → slow, and still not safe. `findBy` and `waitFor` wait only as long as needed
- Only the happy way is tested → the error message is what nobody ever looks at, so it's the one that's broken

## 🎯 Interview Questions (Episode 13)

<details>
<summary><b>Q1:</b> What's the difference between <code>getBy</code>, <code>queryBy</code> and <code>findBy</code>?</summary>

`getBy` wants the element now and throws if it isn't there. `queryBy` gives `null`, so I use it to check that something is **not** there. `findBy` returns a promise and waits up to a second, for everything that comes after a request. All three throw if they find more than one.

</details>

<details>
<summary><b>Q2:</b> Unit test, integration test, end-to-end test: how many of each?</summary>

In a React app I write mostly integration tests: a whole page with its store and a pretend server, because most bugs live between the parts. Unit tests for functions with real logic, like prices, dates and validation. End-to-end tests only for the few ways that earn money: sign up, log in, pay. They're slow, but they're the only ones that also test the real server.

</details>

<details>
<summary><b>Q3:</b> Why doesn't React Testing Library let you read the state of a component?</summary>

Because the user can't see it either. A test on the inside breaks when you rename a variable, although the app still works. A test on the screen breaks when the app breaks.

</details>

<details>
<summary><b>Q4:</b> How do you test a component that loads data?</summary>

I replace `fetch` with a function that returns a fixed `Response`, render the component, check the loading text, and then wait for the result with `findBy`. Then the same again with status 500 and with an empty list. The component and its hook stay real.

</details>

<details>
<summary><b>Q5:</b> Your tests are green, and the app is broken in production. How can that be?</summary>

The pretend server said what we believed, and the real one answers differently. Or the test never failed at all: I always look at a new test failing once, by breaking the code on purpose. Or jsdom can't see it: it has no layout, so a button hidden behind a banner is still "clickable".

</details>

<details>
<summary><b>Q6:</b> What's a snapshot test, and when is it useful?</summary>

It stores the HTML once and complains about every difference later. For a small, stable piece it's fine. For a whole page everybody presses "update" without reading, and then it protects nothing.

</details>

---

# Episodes 14 to 16: One Bigger Project

## Core Concepts

### 1. The Plan

**The problem:** you can build a list and a form. But what does it look like when login, pages, store, data and errors have to work **together**? That's what the last three episodes of the course are about, and what a live interview asks for.

The example here is **StudyMate**, where people find someone to study with. Its server is the project in the [Node.js notes](NODEJS.md#part-2-building-an-api). Both parts together really ran in Chrome: open a page without login, log in, land where you wanted to go, ask somebody, and that person sees the request.

| Number | Question |
|---|---|
| [2](#2-a-form-with-checks) | How do I build a form with checks? |
| [3](#3-who-is-logged-in) and [4](#4-pages-only-for-members) | Who is logged in, and who may see a page? |
| [5](#5-what-belongs-in-the-store) | What belongs in the store, and what doesn't? |
| [6](#6-loading-data-without-surprises) | How do I load data without strange bugs? |
| [7](#7-the-test-for-the-whole-way) | How do I test all of it at once? |
| [8](#8-every-vite_-variable-is-public) to [11](#11-going-online) | Keys, videos, languages, AI, and going online |

```text
src/
  main.jsx            Provider, BrowserRouter, App
  App.jsx             the routes
  api.js              the only file that calls fetch
  store.js            who is logged in, and the feed
  useGet.js           a hook that loads data
  Login.jsx  Feed.jsx  Requests.jsx  RequireLogin.jsx
```

One file that calls `fetch` has a big advantage: the address, the cookie and the error handling are written **once**.

```js
const BASE = import.meta.env.VITE_API_URL ?? '';

export async function api(path, { body, ...options } = {}) {
  const res = await fetch(BASE + path, {
    credentials: 'include',                                    // send the login cookie along
    ...(body && {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }),
    ...options,
  });
  const data = res.status === 204 ? null : await res.json();
  if (!res.ok) throw Object.assign(new Error(data.error), { status: res.status });
  return data;
}
```

Why the `if (!res.ok)`? `fetch` only fails when there's no answer at all. A 404 or a 500 is a successful `fetch` for it.

### 2. A Form with Checks

First decide who keeps the text of a field:

| | Controlled | Uncontrolled |
|---|---|---|
| Where the text is | In your state: `value` and `onChange` | In the field itself |
| How you read it | It's a variable | When sending: `new FormData(form)` |
| Renders | One for every key | None while typing |
| Good for | A search that reacts while you type, a field that depends on another | Login, sign up, contact: you only need the result |

The checks are a normal function without React. So they're easy to test, and you can use them in two forms:

```js
export function validate({ email, password }) {
  const errors = {};
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "That's not an email address";
  if (password.length < 10) errors.password = 'At least 10 characters';
  return errors;
}
```

```jsx
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { api } from './api.js';
import { loggedIn } from './store.js';
import { validate } from './validate.js';

export function Login() {
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();

  async function handleSubmit(e) {
    e.preventDefault();                                        // without this the page reloads
    const values = Object.fromEntries(new FormData(e.currentTarget));
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSending(true);
    try {
      dispatch(loggedIn(await api('/login', { body: values })));
      navigate(state?.from ?? '/', { replace: true });
    } catch (error) {
      setErrors({ form: error.message });
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>Email <input name="email" type="email" autoComplete="email" /></label>
      {errors.email && <p role="alert">{errors.email}</p>}
      <label>Password <input name="password" type="password" autoComplete="current-password" /></label>
      {errors.password && <p role="alert">{errors.password}</p>}
      {errors.form && <p role="alert">{errors.form}</p>}
      <button disabled={sending}>{sending ? 'One moment …' : 'Log in'}</button>
    </form>
  );
}
```

Four details an interviewer looks at:

- `preventDefault()`: without it the browser sends the form itself and loads a new page.
- `disabled={sending}`: people click twice. On a "Pay" button that's expensive.
- `role="alert"`: a screen reader reads the error aloud.
- "Wrong email **or** password": if you say which one, you tell a stranger who has an account here.

And the checks in the browser are only for a quick, friendly message. The server has to check everything again, because nobody is forced to use your page.

### 3. Who Is Logged In?

**The problem:** you reload the page. For half a second you see the login form, then your feed. Or worse, you're thrown out.

The reason is a boolean. `loggedIn: false` means two things: "no" and "I don't know yet". So there are **three** states: `unknown`, `in` and `out`. At the start the app asks the server once:

```jsx
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { Route, Routes } from 'react-router';
import { api } from './api.js';
import { Feed } from './Feed.jsx';
import { Login } from './Login.jsx';
import { Requests } from './Requests.jsx';
import { RequireLogin } from './RequireLogin.jsx';
import { loggedIn, loggedOut } from './store.js';

export function App() {
  const dispatch = useDispatch();
  useEffect(() => {                                            // once: is there a valid cookie?
    api('/me').then(me => dispatch(loggedIn(me)), () => dispatch(loggedOut()));
  }, [dispatch]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<RequireLogin />}>
        <Route path="/" element={<Feed />} />
        <Route path="/requests" element={<Requests />} />
      </Route>
    </Routes>
  );
}
```

**Where is the login itself?** Not in React. The server put it into an `httpOnly` cookie. JavaScript can't read that (in Chrome `document.cookie` was empty), the browser sends it along by itself, and after a reload it's still there.

| Keep the token in | After a reload | If a stranger's script runs in your page |
|---|---|---|
| State or store | Gone, log in again | It can steal the token |
| `localStorage` | Still there | It can steal the token, easily |
| `httpOnly` cookie | Still there | It can't read it |

### 4. Pages Only for Members

```jsx
import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router';

export function RequireLogin() {
  const status = useSelector(s => s.session.status);
  const { pathname } = useLocation();
  if (status === 'unknown') return <p>Loading …</p>;           // don't send anybody away too early
  if (status === 'out') return <Navigate to="/login" replace state={{ from: pathname }} />;
  return <Outlet />;
}
```

One component around all member pages, instead of an `if` in each of them. Two details: `state={{ from }}` remembers where the person wanted to go, and `replace` keeps the Back button working.

**This protects nothing.** It's only polite. Everybody can read your JavaScript and call the API directly. The real check is on the server, in every single route.

### 5. What Belongs in the Store?

**The problem:** after a course about Redux, everything goes into Redux. Then every open menu needs an action.

| What is it? | Where it belongs | Example |
|---|---|---|
| Only one component needs it | `useState` | Is the menu open? |
| It should survive a reload, or be sent as a link | The address: `?q=react&page=2` | Search word, filter, page number |
| Distant parts of the app need it | Redux or Context | Who is logged in, the cart |
| It belongs to the server, you only have a copy | A hook for loading, TanStack Query or RTK Query | The list of requests |
| You can calculate it from something else | Nowhere. Calculate it while rendering | Number of items, the filtered list |

```js
import { configureStore, createSlice } from '@reduxjs/toolkit';

const session = createSlice({
  name: 'session',
  initialState: { status: 'unknown', user: null },             // unknown, in, out
  reducers: {
    loggedIn: (state, { payload }) => ({ status: 'in', user: payload }),
    loggedOut: () => ({ status: 'out', user: null }),
  },
});

const feed = createSlice({
  name: 'feed',
  initialState: { people: [], next: undefined },               // undefined: not loaded yet, null: the end
  reducers: {
    pageLoaded: (state, { payload }) => {
      state.people.push(...payload.people);
      state.next = payload.next;
    },
    personDone: (state, { payload: id }) => {
      state.people = state.people.filter(p => p._id !== id);
    },
  },
  extraReducers: builder => {
    builder.addCase(session.actions.loggedOut, () => ({ people: [], next: undefined }));
  },
});

export const { loggedIn, loggedOut } = session.actions;
export const { pageLoaded, personDone } = feed.actions;
export const makeStore = () =>
  configureStore({ reducer: { session: session.reducer, feed: feed.reducer } });
```

Look at `extraReducers`: the feed listens to the action of **another** slice. At logout it empties itself. Without this, the next person at this computer sees the old feed.

And the page that uses it:

<details>
<summary>The code of the feed page</summary>

```jsx
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { api } from './api.js';
import { pageLoaded, personDone } from './store.js';

export function Feed() {
  const { people, next } = useSelector(s => s.feed);
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    if (next !== undefined) return;                            // it's in the store already
    const controller = new AbortController();
    api('/feed', { signal: controller.signal }).then(
      page => dispatch(pageLoaded(page)),
      err => { if (!controller.signal.aborted) setError(err.message); },
    );
    return () => controller.abort();
  }, [next, dispatch]);

  async function answer(id, status) {
    try {
      await api(`/requests/to/${id}`, { body: { status } });
      dispatch(personDone(id));
    } catch (err) { setError(err.message); }
  }

  return (
    <main>
      {error && <p role="alert">{error}</p>}
      {people.map(p => (
        <article key={p._id}>
          <h2>{p.name}</h2>
          <p>{p.topics.join(', ')}</p>
          <button onClick={() => answer(p._id, 'skipped')}>Skip</button>
          <button onClick={() => answer(p._id, 'interested')}>Ask {p.name}</button>
        </article>
      ))}
      {next === null && people.length === 0 && <p>That was everybody</p>}
      {next && <button onClick={() => api(`/feed?after=${next}`).then(page => dispatch(pageLoaded(page)))}>More</button>}
    </main>
  );
}
```

</details>

### 6. Loading Data Without Surprises

**The problem:** you click on Asha, then quickly on Ravi. The page says "Ravi", but shows Asha's data. The first answer was slower and came **last**. This is called a **race condition**.

```js
import { useEffect, useState } from 'react';
import { api } from './api.js';

export function useGet(path) {
  const [answer, setAnswer] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    const show = result => { if (!controller.signal.aborted) setAnswer({ path, ...result }); };
    api(path, { signal: controller.signal }).then(data => show({ data }), error => show({ error }));
    return () => controller.abort();                           // a new path, or the page is gone
  }, [path]);

  const { data, error } = answer.path === path ? answer : {};  // never the old answer for a new path
  return { data, error, loading: !data && !error };
}
```

Three things protect you here:

1. The cleanup calls `abort()`. The old request is cancelled.
2. `signal.aborted` is checked before `setAnswer`. An answer that came anyway is thrown away.
3. The answer remembers its `path`. So you never see the old data under the new name, not even for a moment.

The first version of this hook had only number 1 and 3. This test was red: a late answer could still wipe out the new one.

```jsx
import { renderHook, waitFor } from '@testing-library/react';
import { useGet } from './useGet.js';

test('a slow old answer never replaces the new one', async () => {
  const wait = { '/a': 60, '/b': 10 };
  vi.spyOn(globalThis, 'fetch').mockImplementation(async url => {        // ignores the abort on purpose
    await new Promise(done => setTimeout(done, wait[url]));
    return Response.json({ url });
  });
  const { result, rerender } = renderHook(({ path }) => useGet(path), { initialProps: { path: '/a' } });
  rerender({ path: '/b' });
  await waitFor(() => expect(result.current.data).toEqual({ url: '/b' }));
  await new Promise(done => setTimeout(done, 100));                      // now /a has answered, too
  expect(result.current.data).toEqual({ url: '/b' });
});
```

| What a simple `fetch` in an effect forgets | What happens |
|---|---|
| `res.ok` | A 500 is shown as an empty page |
| Error state | "Loading …" forever |
| Cleanup | The race from above |
| Remembering | Every visit loads again, two components load the same thing twice |

The last line is why most teams take **TanStack Query** or **RTK Query** for server data: they remember answers, share them, and load again when they're old. Build the hook once yourself, so you know what they do for you.

### 7. The Test for the Whole Way

One test, from the closed door to the page behind it. Only `fetch` is a pretend one:

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { App } from './App.jsx';
import { makeStore } from './store.js';

function open(path, server) {
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (url, options) => {
    const [status, body] = server[`${options.method ?? 'GET'} ${url}`] ?? [404, { error: 'Not found' }];
    return Response.json(body, { status });
  });
  render(<Provider store={makeStore()}><MemoryRouter initialEntries={[path]}><App /></MemoryRouter></Provider>);
  return userEvent.setup();
}
afterEach(() => vi.restoreAllMocks());

test('somebody without login lands on the login page, and then where they wanted to go', async () => {
  const user = open('/requests', {
    'GET /me': [401, { error: 'Please log in' }],
    'POST /login': [200, { id: '1', name: 'Asha' }],
    'GET /requests': [200, [{ _id: '7', from: { name: 'Ravi' } }]],
  });
  await user.type(await screen.findByLabelText('Email'), 'asha@example.com');
  await user.type(screen.getByLabelText('Password'), 'a long password');
  await user.click(screen.getByRole('button', { name: 'Log in' }));
  expect(await screen.findByText('Ravi')).toBeVisible();
});
```

### 8. Every `VITE_` Variable Is Public

**The problem:** "the key is safe, it's in the `.env` file".

Try it: build the app with `VITE_PAY_KEY=my-secret-key` and search the finished files. The key stands there in plain text. The build **copies** the value into the JavaScript that everybody downloads. A variable without `VITE_` isn't in there, but then your page can't use it either.

So there's no safe place for a secret in a frontend. The address of your API is fine. A key that costs money or opens something belongs on your server, and the page asks the server.

### 9. Small Things from the Course, Built Simply

**A video that doesn't slow down the page.** A YouTube player loads about 1 MB of script, even if nobody presses play. So show only its picture first. (The project pages of my portfolio do the same, without any JavaScript.)

```jsx
import { useState } from 'react';

export function Video({ id, title }) {
  const [play, setPlay] = useState(false);
  if (!play) {
    return (
      <button onClick={() => setPlay(true)} aria-label={`Play: ${title}`}>
        <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" width="480" height="360" />
      </button>
    );
  }
  return (
    <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title}
      allow="autoplay; fullscreen" width="480" height="360" />
  );
}
```

**Several languages.** All texts in one object, and one function that picks the language:

```js
const TEXT = {
  en: { hello: name => `Hello ${name}`, requests: n => (n === 1 ? '1 request' : `${n} requests`) },
  hi: { hello: name => `नमस्ते ${name}`, requests: n => `${n} अनुरोध` },
};

export function textFor(language) {
  return TEXT[language] ?? TEXT.en;                            // an unknown language: English
}
```

A text with a number or a name is a small function, because every language puts it somewhere else. Numbers and dates are already in the browser: `new Intl.NumberFormat('en-IN').format(1234567)` gives `12,34,567`. For a real product with many texts, take `react-i18next`.

### 10. A Search with AI

**The problem:** "a patient person who explains graphs well". No `filter` finds that. A language model can. But every question costs money, the key is secret, and everything in the page is public (number 8).

```mermaid
sequenceDiagram
    participant P as Page
    participant S as Your server
    participant A as AI service
    P->>S: POST /suggest with the wish
    S->>S: logged in? not too often? not too long?
    S->>A: the wish and the list of people, with the secret key
    A-->>S: a text
    S->>S: is it JSON? do these IDs exist?
    S-->>P: only the IDs
    P->>P: shows the people it knows
```

| Who does it | Why there |
|---|---|
| The server keeps the key | The page is public |
| The server counts | 20 wishes a day for each person, or one script empties your account |
| The server remembers the answer | The same wish twice shouldn't cost twice |
| The server checks the **answer** | A model sometimes invents people, or writes a poem instead of a list |

The last line is the one that's forgotten. The answer is text from outside, like the text from a form:

```js
export function idsFrom(answer, known) {                       // text from outside: trust nothing
  try {
    const list = JSON.parse(answer);
    return Array.isArray(list) ? list.filter(id => known.has(id)).slice(0, 10) : [];
  } catch {
    return [];                                                 // it wrote a poem instead of JSON
  }
}
```

(This function is tested. No real AI service was connected.)

### 11. Going Online

`npm run build` makes a folder with HTML, CSS and JavaScript. Any web server can hand it out. Three things surprise everybody:

| Surprise | Why | What to do |
|---|---|---|
| The start page works. Reload on `/requests`: **404** | The server looks for a file called `requests` | Always answer with `index.html`. nginx: `try_files $uri /index.html`, Netlify: `/* /index.html 200` |
| In development everything is blocked by CORS | Page and API have different addresses | A `proxy` in `vite.config.js`. Online: both under one name |
| After a release, an open tab breaks at the next page | It asks for a file of the old version, which is gone | An [error boundary](#what-else-they-ask) with a button "Load again" |

The server's side of all this (nginx, HTTPS, cookies) is in the [Node.js notes](NODEJS.md#part-3-into-production).

### Common mistakes

- `loggedIn: false` at the start → a logged-in person sees the login form for a moment. Use three states
- `localStorage.setItem('token', …)` → one bad script in one package, and all logins are gone
- The admin button is hidden, so it's safe → the route on the server is still open
- `catch (e) { console.log(e) }` → the user sees nothing at all. Every error needs a sentence on the page
- The whole answer of the server in Redux, and then changed by hand in three places → load it again instead

## 🎯 Interview Questions (Episodes 14 to 16)

<details>
<summary><b>Q1:</b> How do you protect a route in React?</summary>

A component around the private routes reads the login state: unknown → loading, out → `<Navigate to="/login" replace>` with the place they wanted, in → `<Outlet />`. And then I say the important sentence myself: this is only for a nice experience. The server checks every request, because the JavaScript is public.

</details>

<details>
<summary><b>Q2:</b> Where do you store a JWT in the browser, and why?</summary>

In an `httpOnly`, `secure`, `sameSite` cookie that the server sets. JavaScript can't read it, so a stranger's script can't steal it. `localStorage` is readable for every script in the page, also for the ones inside your packages. With a cookie I have to think about requests from other sites (CSRF). `sameSite=lax` stops most of them.

</details>

<details>
<summary><b>Q3:</b> The user types fast, and old results appear. What happened, and how do you fix it?</summary>

A race condition: the requests are answered in another order than they were sent. In the cleanup of the effect I abort the old request and ignore its answer. Waiting 300 ms after the last key (debounce) makes it rarer and saves requests, but alone it doesn't fix it.

</details>

<details>
<summary><b>Q4:</b> Redux, Context, or just state?</summary>

I start with `useState`, next to where it's needed. If two neighbours need it, it moves up to their parent. Context is for things that many parts read and that rarely change: theme, language, user. Redux, when many parts change the same data and I want to see every change in one place. Data from the server isn't really "state", a query library fits better.

</details>

<details>
<summary><b>Q5:</b> Your React app works, but after a reload on a subpage there's a 404. Why?</summary>

Inside the app, React Router changes the address without asking the server. With a reload the browser does ask the server for `/requests`, and there's no such file. The server has to answer every unknown address with `index.html`, then the router shows the right page.

</details>

<details>
<summary><b>Q6:</b> How would you build a search with an AI model?</summary>

Page → my server → AI service. The key stays on the server. There I check the login, limit how often and how long, remember answers, and set a time limit for the call. Then I treat the answer as untrusted input: parse it, keep only IDs that exist. And if the service is down, the normal search still works.

</details>

---

# Bonus 1: useRef, useMemo, useCallback and memo

## Core Concepts

### 1. First: When Does a Component Render?

Rendering means: React calls your function. It does **not** mean that the page changes. There are three reasons:

1. Its own state changed.
2. Its parent rendered.
3. A context that it reads changed.

"Its props changed" is **not** on the list. That surprises people in interviews. A child renders with its parent, no matter if its props are the same. Only `memo` makes React look at the props.

Measured, with three updates of the parent (the first render counts, too):

| The child | It rendered |
|---|---|
| `<Child />` | 4 times |
| `memo(Child)` with `n={1}` | **1 time** |
| `memo(Child)` with `onPick={() => …}` | 4 times: a new function every time |
| `memo(Child)` with `style={{ color: 'red' }}` | 4 times: a new object every time |
| `memo(Child)` with something between its tags | 4 times: a new element every time |
| `memo(Child)` with a function from `useCallback` | **1 time** |
| Plain `<Child />`, but handed in from outside as `children` | **1 time** |

And is rendering bad? Mostly not. A small component takes far less than a millisecond. Care about it when something **feels** slow.

### 2. useMemo: Remember a Result

**The problem:** the page sorts 20,000 rows. Then somebody switches to dark mode, the component renders, and it sorts them again for nothing.

```jsx
const sorted = useMemo(() => sortByPrice(rows), [rows]);
```

It calculates again only when something in the list at the end changed. React compares with `Object.is`, so for objects and arrays it asks "is it the same one?", not "does it look the same?".

| Use it for | Don't use it for |
|---|---|
| A calculation you can feel (measure it: more than about 1 ms) | `price * count` |
| An object or array that goes into a `memo` child, a context or an effect | Every variable, "to be safe" |

### 3. useCallback: Remember a Function

```jsx
const pick = useCallback(id => setPicked(id), []);
// is the same as
const pick = useMemo(() => id => setPicked(id), []);
```

It **doesn't** make the function faster, and it doesn't stop JavaScript from creating it. It only gives you the **old one** back. So it helps in exactly two cases: the function goes into a `memo` child, or into the list of an effect. Anywhere else it's only more code.

### 4. memo: Skip the Child

`memo(Child)` compares the props, one by one. All the same? Then React keeps the old result. One new object or arrow function among them, and it was for nothing (see the table). So `memo`, `useMemo` and `useCallback` belong together.

### 5. Cheaper Ways That Need No Hook

**Move the state down.** The whole page renders with every key, because the search text is kept at the top. Put the field **and** its state into an own small component.

**Hand in the slow part from outside.** A box that opens and closes doesn't render what it gets as `children`:

```jsx
function Box({ children }) {
  const [open, setOpen] = useState(true);
  return <div><button onClick={() => setOpen(!open)}>Toggle</button><div hidden={!open}>{children}</div></div>;
}

// in the page: <Box><SlowTable /></Box>
// the box opens and closes, and SlowTable renders only once
```

**Calculate while rendering, not in an effect.** An effect that filters a list and stores it with `setFiltered` renders **twice** for every key (measured). A plain `const filtered = all.filter(…)` renders once.

**Draw only what's visible.** 10,000 rows took about 200 ms and made 10,002 elements. With only the visible ones it was about 1 ms and 21 elements: [A very long list](#12-a-very-long-list).

### 6. The React Compiler

Version 1.0 came out in October 2025. It's a plugin for your build, and it writes the remembering for you. The same small parent and child, three updates:

| | Child rendered | Sum was calculated |
|---|---|---|
| Without the compiler | 4 times | 4 times |
| With the compiler | 1 time | 1 time |

There was no `memo`, no `useMemo` and no `useCallback` in that code, and even an inline function and an inline style.

So is this chapter old? Not yet. Many projects don't use the compiler, interviewers still ask, and it can only help code that follows the rules: don't change props or state, no side effects while rendering. In a new project, switch it on, and write the three by hand only where you still need them.

### 7. useRef: A Box That React Doesn't Watch

`useRef(0)` gives you an object `{ current: 0 }`. It's the same object in every render, and changing it renders nothing. It has two jobs:

| Job | Example |
|---|---|
| Keep something the screen doesn't show | The ID of a timer, the last value, "already sent" |
| Hold a real element of the page | `input.current.focus()`, scroll, measure, a `<dialog>` |

| | Normal variable | `useRef` | `useState` |
|---|---|---|---|
| Still there after the next render? | No, it starts again | Yes | Yes |
| Does a change render? | No | No | Yes |
| When do you see the new value? | At once | At once | In the next render |
| May you use it in the JSX? | Yes | **No**: the screen shows an old value | Yes |

**How to decide:** does the screen depend on it? Then `useState`. Otherwise `useRef`.

### Common mistakes

- `useMemo` and `useCallback` around everything → more code, more lists to keep right, and usually no difference anybody can measure
- `memo(Child)` and then `onClick={() => …}` → it compares and renders anyway
- A missing entry in the list → an old value is used forever. Let the ESLint rule `react-hooks/exhaustive-deps` check it
- `ref.current` in the JSX → the number in the ref is 2, the screen still says 0
- Optimising without measuring → first the **Profiler** in the React DevTools. It shows which component rendered, how long it took and why

## 🎯 Interview Questions (Bonus 1)

<details>
<summary><b>Q1:</b> What's the difference between <code>useMemo</code> and <code>useCallback</code>?</summary>

`useMemo` calls my function and remembers the **result**. `useCallback` remembers the **function itself** and doesn't call it. `useCallback(fn, list)` is the same as `useMemo(() => fn, list)`.

</details>

<details>
<summary><b>Q2:</b> When does <code>React.memo</code> not help?</summary>

When one prop is new in every render: an inline function, an object, an array or `children`. When the component reads a context that changes. And when it's so cheap that comparing is as much work as rendering.

</details>

<details>
<summary><b>Q3:</b> A page with a big table is slow while typing in the search field. What do you do?</summary>

First I measure with the Profiler. Then, from cheap to expensive: keep the text state in the search component, so the table isn't involved. Calculate the filtered list while rendering, not in an effect. `memo` for the table with stable props. `useDeferredValue` for the search text, so the field stays fast and the table follows. And for thousands of rows: draw only the visible ones.

</details>

<details>
<summary><b>Q4:</b> Why not use <code>useRef</code> for everything, if it's faster?</summary>

Because React doesn't notice the change. The value is new, the screen is old. A ref is for things the screen doesn't show.

</details>

<details>
<summary><b>Q5:</b> Is <code>useMemo</code> a promise that it won't calculate again?</summary>

No. React's documentation calls it an optimisation, not a guarantee: React may throw the remembered value away. So the code must also be right without it, only slower.

</details>

---

# Bonus 2: Machine Coding

"Build me an accordion. You have 45 minutes, share your screen." This round decides many frontend interviews. They don't only look at the result. They watch **how** you get there.

All twelve solutions below are tested, the last three also in Chrome. Try first, with a timer, then open the code.

## How to Work in the Room

| Minutes | What you do | What you say |
|---|---|---|
| 0 to 5 | Ask. Write the answers down | "Can several be open? Where does the data come from? Should it work with the keyboard?" |
| 5 to 8 | Write down the state, before any JSX | "I need the open IDs. The rest I can calculate" |
| 8 to 25 | The smallest version that works, ugly | "First it has to work, then I make it nice" |
| 25 to 35 | The edges: empty, loading, error, double click, last page | "What happens when the list is empty?" |
| 35 to 42 | Keyboard, `label`, real `<button>`s. Then a little CSS | "So a screen reader can use it, too" |
| 42 to 45 | Say what's missing | "With more time I'd add tests and remember the answers" |

**The question that saves you:** *what's the smallest state?* In tic-tac-toe it's only the list of moves. Who's next, who won and the board can be calculated. With less state there's less that can contradict itself.

| Task | Time | What they test |
|---|---|---|
| [1. Accordion](#1-accordion) | 20 min | Smallest state, updating a `Set` |
| [2. Star rating](#2-star-rating) | 15 min | Two states that overlap: hover and value |
| [3. OTP field](#3-otp-field) | 30 min | Refs, focus, Backspace, paste |
| [4. Search with suggestions](#4-search-with-suggestions) | 45 min | Debounce, race, cache, keyboard. The most popular one |
| [5. Pagination](#5-pagination) | 25 min | The dots: logic outside of the component |
| [6. Nested comments](#6-nested-comments) | 35 min | A tree, recursion, changing data without mutation |
| [7. Stopwatch](#7-stopwatch) | 20 min | Timer in a ref, cleanup, why counting up is wrong |
| [8. Tic-tac-toe](#8-tic-tac-toe) | 30 min | Calculated values instead of state, undo |
| [9. Toasts](#9-toasts) | 25 min | Context, timers, a component for the whole app |
| [10. Modal](#10-modal) | 25 min | Focus, Escape, click outside |
| [11. Endless list](#11-endless-list) | 35 min | `IntersectionObserver`, one page at a time |
| [12. A very long list](#12-a-very-long-list) | 35 min | Draw only what's visible |

## The Twelve Tasks

### 1. Accordion

**The task:** a list of titles. A click opens the text below. A prop says if several may be open.

**Think about:** where does "which one is open" live? In the parent, as IDs, not as a boolean in every item. Then "only one open" is easy.

<details>
<summary>The code</summary>

```jsx
export function Accordion({ items, many = false }) {
  const [open, setOpen] = useState(() => new Set());

  const toggle = id => setOpen(old => {
    const next = new Set(many ? old : []);
    if (old.has(id)) next.delete(id);
    else next.add(id);
    return next;                                               // a new Set, or React sees no change
  });

  return items.map(({ id, title, text }) => (
    <section key={id}>
      <h3><button aria-expanded={open.has(id)} onClick={() => toggle(id)}>{title}</button></h3>
      {open.has(id) && <p>{text}</p>}
    </section>
  ));
}
```

A `Set` that you change stays the same `Set`, so React sees no change. That's why a new one is made.

</details>

### 2. Star Rating

**The task:** five stars. Moving the mouse over them shows a preview, a click saves.

**Think about:** what's shown when the mouse leaves? The saved value, so hover needs its own state.

<details>
<summary>The code</summary>

```jsx
export function Stars({ value, onChange, max = 5 }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div onMouseLeave={() => setHover(0)}>
      {Array.from({ length: max }, (_, i) => i + 1).map(n => (
        <button key={n} aria-label={`${n} of ${max} stars`} aria-pressed={n === value}
          onMouseEnter={() => setHover(n)} onClick={() => onChange(n)}>
          {n <= shown ? '★' : '☆'}
        </button>
      ))}
    </div>
  );
}
```

</details>

### 3. OTP Field

**The task:** four boxes for a code from an SMS. After a digit the next box is active. Backspace goes back, and pasting the whole code works.

**Think about:** typing "1" and pasting "1234" is the same thing: some digits, from box number i on. One function for both.

<details>
<summary>The code</summary>

```jsx
export function Otp({ length = 4, onDone }) {
  const [digits, setDigits] = useState(() => Array(length).fill(''));
  const inputs = useRef([]);

  function fill(start, text) {                                 // one key, or a whole pasted code
    const typed = text.replace(/\D/g, '').slice(0, length - start);
    if (!typed) return;
    const next = digits.map((d, i) => typed[i - start] ?? d);
    setDigits(next);
    inputs.current[Math.min(start + typed.length, length - 1)].focus();
    if (next.every(Boolean)) onDone(next.join(''));
  }
  function handleKey(i, e) {
    if (e.key !== 'Backspace') return;
    e.preventDefault();
    const at = digits[i] ? i : Math.max(i - 1, 0);             // empty already? Then the one before
    setDigits(digits.map((d, j) => (j === at ? '' : d)));
    inputs.current[at].focus();
  }

  return digits.map((d, i) => (
    <input key={i} ref={el => { inputs.current[i] = el; }} value={d} size={1}
      inputMode="numeric" autoComplete="one-time-code" aria-label={`Digit ${i + 1}`}
      onChange={e => fill(i, e.target.value.replace(d, ''))}
      onKeyDown={e => handleKey(i, e)}
      onPaste={e => { e.preventDefault(); fill(i, e.clipboardData.getData('text')); }} />
  ));
}
```

`autoComplete="one-time-code"` makes a phone offer the code from the SMS.

</details>

### 4. Search with Suggestions

**The task:** typing shows suggestions from a server. Not with every key, never old ones, and the arrow keys work.

**Think about:** three different problems. Too many requests → **debounce**. Answers in the wrong order → **ignore the old ones**. The same word again → **cache**.

<details>
<summary>The code: the debounce hook</summary>

```jsx
export function useDebounced(value, ms = 300) {
  const [late, setLate] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setLate(value), ms);
    return () => clearTimeout(timer);                          // the next key came: forget this one
  }, [value, ms]);
  return late;
}
```

</details>

<details>
<summary>The code: the field with its list</summary>

```jsx
export function Autocomplete({ load, onPick }) {
  const [text, setText] = useState('');
  const [found, setFound] = useState({ query: '', list: [] });
  const [active, setActive] = useState(-1);
  const cache = useRef(new Map());
  const id = useId();
  const query = useDebounced(text.trim().toLowerCase());

  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();
    const known = cache.current.get(query);
    Promise.resolve(known ?? load(query, controller.signal)).then(list => {
      cache.current.set(query, list);
      if (!controller.signal.aborted) { setFound({ query, list }); setActive(-1); }
    }, () => {});
    return () => controller.abort();                           // an old answer can't come too late
  }, [query, load]);

  const list = query && found.query === query ? found.list : [];
  function pick(item) { setText(''); onPick(item); }
  function handleKey(e) {
    if (e.key === 'ArrowDown') setActive(a => Math.min(a + 1, list.length - 1));
    else if (e.key === 'ArrowUp') setActive(a => Math.max(a - 1, 0));
    else if (e.key === 'Enter' && list[active]) pick(list[active]);
    else if (e.key === 'Escape') setText('');
    else return;
    e.preventDefault();
  }

  return (
    <>
      <input role="combobox" aria-label="Search" aria-expanded={list.length > 0} aria-controls={id}
        aria-activedescendant={list[active] && `${id}-${active}`} autoComplete="off"
        value={text} onChange={e => setText(e.target.value)} onKeyDown={handleKey} />
      <ul id={id} role="listbox" aria-label="Suggestions">
        {list.map((item, i) => (
          <li key={item} id={`${id}-${i}`} role="option" aria-selected={i === active}
            onMouseDown={() => pick(item)}>{item}</li>
        ))}
      </ul>
    </>
  );
}
```

Why `onMouseDown` and not `onClick`? Many versions close the list when the field loses the focus. That happens **before** the click, so the click hits nothing. `load` comes from outside, and it has to be the same function in every render: define it outside of the component, or with `useCallback`.

</details>

### 5. Pagination

**The task:** `Back 1 … 4 5 6 … 10 Next`.

**Think about:** the hard part is which numbers to show. That's a normal function. Write it first, without React, and try it with page 1, the last page, and only one page.

<details>
<summary>The code</summary>

```jsx
export function pagesToShow(page, last) {
  const pages = [1, page - 1, page, page + 1, last].filter(p => p >= 1 && p <= last);
  const unique = [...new Set(pages)].sort((a, b) => a - b);
  return unique.flatMap((p, i) => (p - unique[i - 1] > 1 ? ['…', p] : [p]));      // a gap: three dots
}

export function Pagination({ page, last, onChange }) {
  return (
    <nav aria-label="Pages">
      <button disabled={page === 1} onClick={() => onChange(page - 1)}>Back</button>
      {pagesToShow(page, last).map((p, i) => (p === '…'
        ? <span key={`gap${i}`}>…</span>
        : <button key={p} aria-current={p === page ? 'page' : undefined} onClick={() => onChange(p)}>{p}</button>))}
      <button disabled={page === last} onClick={() => onChange(page + 1)}>Next</button>
    </nav>
  );
}
```

| Page, last page | `pagesToShow` gives |
|---|---|
| 1, 1 | `1` |
| 1, 5 | `1 2 … 5` |
| 3, 5 | `1 2 3 4 5` |
| 5, 10 | `1 … 4 5 6 … 10` |

</details>

### 6. Nested Comments

**The task:** comments with answers, and answers to the answers. Anybody can reply at every level.

**Think about:** how do you store it? Nested objects look natural, but to add an answer you have to copy the whole way down to it. A **flat list** where every comment knows its `parent` is much easier. A database table looks the same.

<details>
<summary>The code</summary>

```jsx
export function Comments({ start }) {
  const [all, setAll] = useState(start);                       // flat: { id, parent, text }
  const answersOf = Map.groupBy(all, c => c.parent);
  const add = (parent, text) => setAll(old => [...old, { id: crypto.randomUUID(), parent, text }]);

  const tree = parent => answersOf.has(parent) && (
    <ul>
      {answersOf.get(parent).map(c => (
        <li key={c.id}>
          {c.text} <Reply to={c.text} onSend={text => add(c.id, text)} />
          {tree(c.id)}
        </li>
      ))}
    </ul>
  );
  return tree(null);
}

function Reply({ to, onSend }) {
  const [open, setOpen] = useState(false);
  if (!open) return <button onClick={() => setOpen(true)}>Reply to {to}</button>;
  const send = data => { onSend(data.get('text')); setOpen(false); };
  return <form action={send}><input name="text" aria-label="Your answer" autoFocus required /></form>;
}
```

`Map.groupBy` is from 2024. In an older project, write the loop yourself. And `<form action={send}>` is new in React 19. Before, it's `onSubmit` with `preventDefault()`.

</details>

### 7. Stopwatch

**The task:** start, stop, go on, reset.

**Think about:** `setInterval(() => setMs(ms + 50), 50)` has two mistakes. `ms` is always the old value, and an interval isn't exact, after a while the watch is wrong. So remember **when** it started, and calculate.

<details>
<summary>The code</summary>

```jsx
export function Stopwatch() {
  const [ms, setMs] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef(null);                                  // I need it later, but nobody sees it

  function start() {
    const from = Date.now() - ms;                              // go on where it stopped
    timer.current = setInterval(() => setMs(Date.now() - from), 50);
    setRunning(true);
  }
  function stop() {
    clearInterval(timer.current);
    setRunning(false);
  }
  useEffect(() => () => clearInterval(timer.current), []);     // the page is gone: stop it

  return (
    <>
      <p role="timer">{(ms / 1000).toFixed(1)}</p>
      <button onClick={running ? stop : start}>{running ? 'Stop' : 'Start'}</button>
      <button onClick={() => { stop(); setMs(0); }}>Reset</button>
    </>
  );
}
```

</details>

### 8. Tic-Tac-Toe

**The task:** two players, show who won, and an undo button.

**Think about:** the smallest state. With the list of moves, undo is one line: remove the last one.

<details>
<summary>The code</summary>

```jsx
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

export function TicTacToe() {
  const [moves, setMoves] = useState([]);                      // only the places, in order
  const board = Array(9).fill('');
  moves.forEach((place, i) => { board[place] = i % 2 ? 'O' : 'X'; });
  const line = LINES.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
  const next = moves.length % 2 ? 'O' : 'X';
  const message = line ? `${board[line[0]]} wins` : moves.length === 9 ? 'Draw' : `${next} is next`;

  return (
    <>
      <p role="status">{message}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 60px)' }}>
        {board.map((mark, i) => (
          <button key={i} style={{ height: 60 }} aria-label={`Field ${i + 1} ${mark || 'empty'}`}
            disabled={Boolean(mark || line)} onClick={() => setMoves([...moves, i])}>{mark}</button>
        ))}
      </div>
      <button disabled={moves.length === 0} onClick={() => setMoves(moves.slice(0, -1))}>Undo</button>
    </>
  );
}
```

</details>

### 9. Toasts

**The task:** any component can say `show('Saved')`. The message goes away after three seconds.

**Think about:** who keeps the list? One component at the top. How do the others reach it? With a context.

<details>
<summary>The code</summary>

```jsx
const ToastContext = createContext(null);
export const useToast = () => use(ToastContext);

export function Toasts({ children, ms = 3000 }) {
  const [toasts, setToasts] = useState([]);
  const show = useCallback(text => {
    const id = crypto.randomUUID();
    setToasts(old => [...old, { id, text }]);
    setTimeout(() => setToasts(old => old.filter(t => t.id !== id)), ms);
  }, [ms]);
  return (
    <ToastContext value={show}>
      {children}
      <div role="status" style={{ position: 'fixed', bottom: 16, right: 16 }}>
        {toasts.map(t => <p key={t.id}>{t.text}</p>)}
      </div>
    </ToastContext>
  );
}
```

The context gives only the function, and it never changes. So a new toast doesn't render the components that can create one.

</details>

### 10. Modal

**The task:** a window over the page. Escape and a click outside close it, and the keyboard can't leave it.

**Think about:** the browser has this already: `<dialog>` with `showModal()`. It blocks the page behind, keeps the focus inside and knows Escape. Say that, then it's 15 lines.

<details>
<summary>The code</summary>

```jsx
export function Modal({ title, onClose, children }) {
  const dialog = useRef(null);
  useLayoutEffect(() => {                                      // Layout: its cleanup still finds the box
    const box = dialog.current;
    box.showModal();                                           // on top of everything, focus goes inside
    return () => box.close();                                  // and focus goes back to the button
  }, []);
  return (
    <dialog ref={dialog} aria-label={title} onCancel={e => { e.preventDefault(); onClose(); }}
      onClick={e => { if (e.target === dialog.current) onClose(); }} style={{ padding: 0 }}>
      <div style={{ padding: 24 }}>
        <h2>{title}</h2>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </dialog>
  );
}
```

Why `useLayoutEffect`? When the window goes away, `close()` gives the focus back to the button that opened it. With `useEffect` the window was gone already, and the focus was lost. Only Chrome showed that, no test in jsdom could.

</details>

### 11. Endless List

**The task:** at the end of the list, the next page loads by itself.

**Think about:** don't listen to every scroll event. Put an invisible line at the end and let the browser tell you when it comes into view. And never load two pages at once.

<details>
<summary>The code</summary>

```jsx
export function InfiniteList({ loadPage }) {
  const [items, setItems] = useState([]);
  const [next, setNext] = useState(1);                         // null: that was the last page
  const end = useRef(null);

  useEffect(() => {
    if (next === null) return;
    let gone = false;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();                                   // one page at a time
      const page = await loadPage(next);
      if (gone) return;
      setItems(old => [...old, ...page.items]);
      setNext(page.next);                                      // the effect runs again and watches anew
    }, { rootMargin: '300px' });                               // start a little before the end
    observer.observe(end.current);
    return () => { gone = true; observer.disconnect(); };
  }, [next, loadPage]);

  return (
    <>
      <ul>{items.map(item => <li key={item.id}>{item.name}</li>)}</ul>
      {next !== null && <p ref={end}>Loading …</p>}
    </>
  );
}
```

In Chrome: six pages, six requests, 180 lines, and "Loading …" was gone at the end.

</details>

### 12. A Very Long List

**The task:** 10,000 rows, and scrolling stays smooth.

**Think about:** nobody sees 10,000 rows. A tall empty box makes the scrollbar right, and inside it only the visible rows stand at their place.

<details>
<summary>The code</summary>

```jsx
export function BigList({ items, rowHeight = 32, height = 480 }) {
  const [top, setTop] = useState(0);
  const first = Math.max(0, Math.floor(top / rowHeight) - 3);             // three more, so it never flickers
  const last = Math.ceil((top + height) / rowHeight) + 3;

  return (
    <div style={{ height, overflow: 'auto' }} onScroll={e => setTop(e.currentTarget.scrollTop)}>
      <div style={{ height: items.length * rowHeight, position: 'relative' }}>
        {items.slice(first, last).map((item, i) => (
          <div key={item.id} style={{ position: 'absolute', top: (first + i) * rowHeight, height: rowHeight }}>
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}
```

| 10,000 rows, in Chrome | Time | Elements in the page |
|---|---|---|
| All of them | About 200 ms | 10,002 |
| Only the visible ones | About 1 ms | 21 |

This works because every row has the same height. In a real project take `@tanstack/react-virtual` or `react-window`.

</details>

### Common mistakes

- Starting to type at once → five minutes of questions save twenty minutes of work
- `<div onClick>` → no keyboard, no focus, no role. `<button>` can do all that for free
- One state for each thing that can be calculated → they contradict each other sooner or later
- Saying nothing for ten minutes → they can't give points for thoughts they don't hear
- Beautiful CSS, and a list that breaks when it's empty → first it works, then it's pretty

---

# Bonus 3: Sharper Answers

## Better Answers for Episodes 1 to 12

Short answers from videos are often **nearly** right. An interviewer asks one question more, and "nearly" is over. Most of these lines were tried out with React 19, the rest is from the official docs.

| Often said | More exact |
|---|---|
| "The virtual DOM makes React fast" | Writing exactly the right DOM change by hand is faster. React saves you from finding it, and from changing too much |
| "A component renders when its props change" | It renders when its state, its parent or a context changes. Props only count with `memo` |
| "`[]` means the effect runs exactly once" | Once per mount. In development, StrictMode runs it twice: setup, cleanup, setup. It wants to see if your cleanup works |
| "Without a `key`, React destroys the whole list" | It reuses the elements **by their position**. So the texts are changed in all of them, and what somebody typed stays in the wrong row |
| "`{Title()}` is the same as `<Title />`" | It looks the same. But the hooks then belong to the **parent**. Hide it once: *"Rendered fewer hooks than expected"* |
| "JSX becomes `React.createElement`" | Since React 17 it's `jsx()` from `react/jsx-runtime`. That's why you don't have to import React any more |
| "`setState` is asynchronous" | It returns nothing to wait for. React collects the changes and renders once. Until then your variable has the old value |
| "Fiber makes every update interruptible" | Only updates you marked as not urgent: `startTransition`, `useDeferredValue` |
| "`lazy` without `Suspense` crashes" | After a click: in React 18 yes, in React 19 no. At the first visit the **whole page** stays empty until the file is there |
| "Never use the index as a key" | It's fine if the list never changes its order, nothing is added in front, and the rows have no state |
| "You need two states, all and filtered" | One for the list and one for the search text. The filtered list is calculated while rendering |
| "Context replaces Redux" | Context only carries a value. Every reader renders when it changes, there's no way to read just a part |
| "React sanitizes HTML" | It **escapes** it: `<` is shown as text. Danger is left in `dangerouslySetInnerHTML`. `javascript:` links are blocked since React 19 |
| "`npm install` installs exactly the same versions" | `npm ci` does. It takes the lock file as it is, and stops if it doesn't fit to `package.json` |

**Three of them in code,** because they're asked again and again:

```jsx
setCount(count + 1); setCount(count + 1); setCount(count + 1);        // 1, not 3
setCount(c => c + 1); setCount(c => c + 1); setCount(c => c + 1);     // 3
```

```jsx
useEffect(() => {
  const timer = setInterval(() => setCount(count + 1), 1000);         // stays at 1 forever
  return () => clearInterval(timer);
}, []);                                                               // count is always the first one
// setCount(c => c + 1) counts: 1, 2, 3, 4, 5
```

```jsx
{list.length && <List />}             // an empty list shows a 0 on the page
{list.length > 0 && <List />}         // right
```

## What Else They Ask

### One Error, and the Whole Page Is White

Without protection, an error while rendering removes **the whole app**, the menu too. An **error boundary** catches it, and only this part is replaced:

```jsx
import { Component } from 'react';

export class SafetyNet extends Component {                     // still a class: there is no hook for it
  state = { broken: false };
  static getDerivedStateFromError() { return { broken: true }; }
  componentDidCatch(error, info) { console.error(error, info.componentStack); }

  render() {
    if (this.state.broken) return <p role="alert">This part doesn't work right now</p>;
    return this.props.children;
  }
}
```

`<SafetyNet><Chat /></SafetyNet>`: put one around every part that may break alone. It doesn't catch errors in click handlers, in `setTimeout` or on the server. For those you need `try/catch`.

### Fast Field, Slow List

**The problem:** every key renders a list with thousands of names, so the letters come late.

```jsx
import { memo, useDeferredValue, useState } from 'react';

const Rows = memo(function Rows({ all, search }) {             // slow, and memo is needed here
  return <ul>{all.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>;
});

export function Filter({ all }) {
  const [text, setText] = useState('');
  const search = useDeferredValue(text);                       // follows when React has time
  return (
    <>
      <input aria-label="Search" value={text} onChange={e => setText(e.target.value)} />
      <div style={{ opacity: text === search ? 1 : 0.5 }}><Rows all={all} search={search} /></div>
    </>
  );
}
```

With every key React renders twice. First quickly, with the new text in the field and the **old** list. Then the list, when there's time, and if the next key comes, it stops and starts again. `useTransition` is the same idea for something you do yourself: `startTransition(() => setTab('stats'))`.

| | Debounce | `useDeferredValue` |
|---|---|---|
| Waits | Always the same time, 300 ms for example | Only as long as the computer needs |
| Saves requests to a server | Yes | No |
| Good for | Calling an API | Heavy rendering |

### Listening to Something Outside of React

The browser's online state, the window's width, a store of your own: there's a hook for that. It also removes its listeners:

```jsx
import { useSyncExternalStore } from 'react';

function subscribe(tellReact) {
  window.addEventListener('online', tellReact);
  window.addEventListener('offline', tellReact);
  return () => {
    window.removeEventListener('online', tellReact);
    window.removeEventListener('offline', tellReact);
  };
}
export const useOnline = () => useSyncExternalStore(subscribe, () => navigator.onLine);
```

### Who Makes the HTML?

| | What the browser gets first | Good for |
|---|---|---|
| **CSR**, client side (Vite, Parcel) | An empty `<div>` and JavaScript | Apps behind a login |
| **SSR**, on the server for every request (Next.js) | Finished HTML, then JavaScript makes it alive | Shops, news: fast first picture, found by Google |
| **SSG**, once when building (Astro, Next.js) | Finished HTML from a CDN | Blogs, documentation, a portfolio |
| **Server Components** | HTML of components whose code never goes to the browser | Less JavaScript, data directly from the database |

**Hydration** is the "makes it alive" part: React takes the HTML that's there and adds the click handlers. Both sides have to render the same. `new Date()`, `Math.random()` or `window.innerWidth` while rendering give you *"Hydration failed"*. Effects don't run on the server at all.

### Short Questions

<details>
<summary><b>useEffect or useLayoutEffect?</b></summary>

`useLayoutEffect` runs after React has changed the page and **before** the browser paints it. For measuring an element and moving it, so nothing jumps. It blocks painting, so everything else goes into `useEffect`.

In which order? The parent renders, then the child. Then the effects go from the inside out: child first, then the parent.

</details>

<details>
<summary><b>When is useReducer better than useState?</b></summary>

When several values change together, or the next state depends on what happened: a form with many steps, a game, a cart. All rules stand in one function without React, so it's easy to test. `dispatch` is the same function in every render, so it can be passed down without `useCallback`.

</details>

<details>
<summary><b>How do you reset a form when another person is chosen?</b></summary>

With a key: `<ProfileForm key={person.id} person={person} />`. Another key means another component for React, so the state starts fresh. No effect needed.

</details>

<details>
<summary><b>What's a portal?</b></summary>

`createPortal(<Menu />, document.body)` puts the HTML somewhere else in the page, for example a tooltip that would be cut off. For React it's still the child of its parent: context works, and a click goes up to the **React** parent, not to the one in the HTML.

</details>

<details>
<summary><b>When do you not need an effect?</b></summary>

For a value you can calculate from props or state: calculate it while rendering. For something that happens because of a click: do it in the click handler. An effect is for keeping in step with something **outside** of React: a connection, a timer, the document title, a map library.

</details>

<details>
<summary><b>Why shouldn't you define a component inside another one?</b></summary>

In every render it's a new function, so for React it's a different component. It throws the old one away with everything in it. A text field inside loses its text with every update of the parent.

</details>

<details>
<summary><b>What are the rules of hooks, and why?</b></summary>

Only at the top of a component or another hook, never in an `if` or a loop. React doesn't know their names, it only counts: first hook, second hook. If one is missing, all others get the wrong value. The one exception is `use`, it may stand in an `if`.

</details>

<details>
<summary><b>How does a context make an app slow?</b></summary>

`<UserContext value={{ user, setUser }}>` makes a new object in every render of the provider, so every reader renders, even if nothing in it changed. Measured: 4 renders instead of 1 after three unrelated updates. `useMemo` around the object fixes it. Or two contexts, one for the value and one for the function.

</details>

<details>
<summary><b>My useSelector renders all the time. Why?</b></summary>

Probably it makes something new: `useSelector(s => s.cart.items.filter(…))` is a new array every time, so it looks like a change with **every** action in the app. Select `s.cart.items` and filter afterwards, or use `createSelector`. React-Redux warns about it in development.

</details>

## New in React 19

| Before | Now |
|---|---|
| `forwardRef((props, ref) => …)` | `ref` is a normal prop |
| `<UserContext.Provider value={…}>` | `<UserContext value={…}>` |
| Own states for "sending" and "error" of a form | `<form action={…}>` with `useActionState`. The form empties itself after a success |
| Show the new message only when the server has answered | `useOptimistic` shows it at once and takes it back if it fails |
| `useContext` only at the top | `use(UserContext)` also works in an `if` |
| `react-helmet` for the page title | `<title>` in any component. React moves it into the head |
| `ReactDOM.render`, `propTypes`, React with a `<script>` from unpkg | Gone. `createRoot`, TypeScript, a bundler (or an ESM CDN) |

```jsx
export function Like({ postId }) {
  const [message, action, pending] = useActionState(async () => {
    const res = await fetch(`/api/posts/${postId}/like`, { method: 'POST' });
    return res.ok ? 'Thank you' : "That didn't work";
  }, '');
  return <form action={action}><button disabled={pending}>Like</button> {message}</form>;
}
```

---

# Revision Sheet

Cover the right side with your hand.

## The Hooks on One Page

| Hook | One sentence | The trap |
|---|---|---|
| `useState` | A value the screen depends on | `set(x + 1)` three times adds 1 |
| `useEffect` | Keep something **outside** of React in step | No cleanup, missing entries in the list |
| `useRef` | A box React doesn't watch, or a real element | Shown in the JSX, it's old |
| `useContext`, `use` | Read a value from far above | Every reader renders |
| `useReducer` | Many changes, one function with the rules | Too much for a single boolean |
| `useMemo` | Remember a result | Useless for cheap things |
| `useCallback` | Remember a function | Useless without `memo` or a list |
| `useLayoutEffect` | Measure before the browser paints | Blocks painting |
| `useDeferredValue`, `useTransition` | This part may come later | Saves no requests |
| `useSyncExternalStore` | Listen to something outside | The snapshot must not be a new object every time |
| `useId` | An ID for `label` and `aria-…` | Not a `key` for a list |
| `useActionState` | Result and "sending" of a form | The form empties itself afterwards |

## Questions in One Line

| Question | Answer |
|---|---|
| What's an element, what's a component? | An object that describes the page. A function that returns such objects |
| When does a component render? | Own state, its parent, or a context it reads |
| Why keys? | So React knows which row is which after a change |
| Controlled or uncontrolled? | The text is in my state, or in the field itself |
| What does lifting state up mean? | Two neighbours need it, so their parent keeps it |
| What's prop drilling? | Passing props through components that don't need them |
| Redux in one line? | `dispatch(action)` → reducer → new state → the selectors' readers render |
| Why may I write `state.items.push()` in Redux Toolkit? | Immer makes a copy from it. But change **or** return, never both |
| SPA? | One HTML file. The router changes what's shown, without asking the server |
| Code splitting? | `lazy(() => import('./Admin'))`: the file is loaded when it's needed |
| How do you avoid a race? | Abort in the cleanup, and ignore what comes anyway |
| Where does the token go? | Into an `httpOnly` cookie |
| `getBy`, `queryBy`, `findBy`? | Now or error. `null` is fine. Wait for it |
| What's hydration? | Making the server's HTML alive |
| What does the compiler do? | It writes the `useMemo`s for you |

## One Week Before the Interview

| Day | Read | Build, with a timer |
|---|---|---|
| 1 | Episodes 1 to 4 and the [better answers](#better-answers-for-episodes-1-to-12) | [Accordion](#1-accordion), [star rating](#2-star-rating) |
| 2 | Episodes 5 to 8 | [Stopwatch](#7-stopwatch), [tic-tac-toe](#8-tic-tac-toe) |
| 3 | Episodes 9 and 11 | [Pagination](#5-pagination), [toasts](#9-toasts) |
| 4 | Episode 12 and [what belongs in the store](#5-what-belongs-in-the-store) | [Nested comments](#6-nested-comments) |
| 5 | [Bonus 1](#bonus-1-useref-usememo-usecallback-and-memo) | [Search with suggestions](#4-search-with-suggestions) |
| 6 | [Episode 13](#episode-13-time-for-the-test) and [Episodes 14 to 16](#episodes-14-to-16-one-bigger-project) | [OTP field](#3-otp-field), and one test for it |
| 7 | [What else they ask](#what-else-they-ask) and this page | Search with suggestions again, without looking |

**Next to this:** plain JavaScript is asked in every React interview. `this`, closures, promises and the event loop are in the [JavaScript notes](JAVASCRIPT.md), algorithms in the [DSA notes](DSA.md), the server in the [Node.js notes](NODEJS.md).
