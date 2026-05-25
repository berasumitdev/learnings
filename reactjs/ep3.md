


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
    `JSX` ➡️ transpiled to ➡️ `React.createElement()` ➡️ returns a ➡️ `JS Object` (React Element) ➡️ rendered to ➡️ `HTML DOM`.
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

* *Fun Fact:* Because functional components are just JS functions, `<Title/>` and `{Title()}` do the exact same thing behind the scenes!

### 7. Security: JSX Prevents XSS (Cross-Site Scripting)

If an API returns malicious user data (like `<script>stealCookies()</script>`), and you render it inside your JSX using `{}`, React automatically **sanitizes** the data before rendering it. It converts the malicious HTML tags into harmless strings, completely neutralizing XSS attacks.

---

## 🎯 Interview Questions (Episode 3)

These questions test if you understand the mechanics beneath the syntax—perfect for screening out developers who only know how to memorize code.

**Q1: What is the fundamental difference between a React Element and a React Component?**

* **Answer:** A React Element is a plain JavaScript object that describes a DOM node (created via JSX or `React.createElement`). It is static. A React Component is a function (or class) that *returns* a React Element. Components can hold logic, accept inputs (props), and be reused, whereas elements are just the building blocks returned by the components.

**Q2: What happens exactly when you write `const el = <h1>Hello</h1>`? How does it reach the browser?**

* **Answer:** Browsers don't understand JSX. When the build process runs, a transpiler like Babel converts that JSX into `React.createElement('h1', null, 'Hello')`. When executed in the browser, that function returns a JS object (Virtual DOM node). Finally, `ReactDOM.render()` takes that object and creates the actual physical HTML DOM element.

**Q3: Can we write functional components using standard `function` declarations instead of arrow functions?**

* **Answer:** Yes, absolutely. A functional component is literally just a JavaScript function. `function Title() { return <h1>Hi</h1>; }` is perfectly valid. Arrow functions are just used for brevity and cleaner syntax.

**Q4: How does React protect against Cross-Site Scripting (XSS) attacks out of the box?**

* **Answer:** When you embed data into JSX using curly braces `{}`, React DOM automatically escapes those values before rendering them. It sanitizes the input by converting special characters into HTML entities. Therefore, if a malicious user tries to inject a `<script>` tag, React will render it purely as text on the screen, preventing the browser from executing it as code.

**Q5: Why do custom React components need to start with a Capital letter?**

* **Answer:** It is a requirement for Babel. When Babel transpiles JSX, it looks at the first letter. If it's lowercase (like `<div>`), Babel assumes it's a native HTML element and compiles it to a string: `React.createElement('div')`. If it's uppercase (like `<Header>`), Babel knows it's a custom function/component and passes the reference: `React.createElement(Header)`. If you use lowercase for custom components, React will try to find a non-existent HTML tag and fail.

---