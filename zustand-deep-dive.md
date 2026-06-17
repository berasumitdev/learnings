# Zustand — Deep Dive (Interview Revision)

> **Topic:** Global state management in React / React Native with Zustand
> **Version covered:** Zustand **v5** (latest `5.0.x`) — note the v4 → v5 differences in §16, they get asked
> **Focus:** Cart functionality — same example as the Redux Toolkit notes, so you can compare side by side

---

## 1. What is Zustand?

Zustand (German for "state") is a **small, fast state-management library** for React. The tagline from the maintainers: *"a small, fast and scalable bear-bones state-management solution."*

The whole philosophy: **global state with almost no boilerplate.** No reducers, no action types, no dispatch, no `<Provider>` wrapping your tree.

**Mental model:** a Zustand store is just **a React hook that holds state and functions.** You call the hook to read; you call a function inside it to write.

### When to use it

- You need shared state across components but Redux feels like too much ceremony
- App is medium-to-large but you don't want the reducer/action/dispatch overhead
- You want something that works the same inside React *and* outside it (Node, tests, vanilla JS)

### When you might not need it

- A few components sharing one value → `useState` + props or Context is fine
- Very large app with strict audit/middleware needs and a big team that wants enforced structure → Redux Toolkit's rigidity can actually be a feature

---

## 2. Zustand vs Redux Toolkit vs Context API

This comparison is the **#1 interview question.** Know it cold.

| | Context API | Redux Toolkit | Zustand |
|---|---|---|---|
| **Boilerplate** | Low | Medium-High (slices, store, provider) | Very low |
| **Provider needed?** | Yes | Yes (`<Provider>`) | **No** |
| **Re-render control** | ❌ Re-renders ALL consumers on any change | ✅ Selectors | ✅ Selectors (built in) |
| **Async** | Manual (`useEffect`) | RTK Query / thunks | Just write an `async` function |
| **DevTools** | ❌ | ✅ Built in | ✅ Via `devtools` middleware |
| **Works outside React?** | ❌ | Partially | ✅ Fully (`zustand/vanilla`) |
| **Bundle size** | 0 (native) | ~12–14 kB | **~1 kB** |
| **Best for** | Theme, locale, auth flags | Large apps, strict structure | Most apps wanting simplicity |

**The Context API gotcha to mention:** Context re-renders *every* consumer whenever the context value changes, even if a component only cares about one field. Zustand re-renders are **selector-scoped** — only components subscribed to the changed slice re-render. That's the core reason Zustand outperforms naive Context at scale, without memoization gymnastics.

---

## 3. Installation

```bash
npm install zustand
```

That's it. One package. (Compare: Redux needs both `@reduxjs/toolkit` and `react-redux`.)

---

## 4. Core Architecture

```
        ┌──────────────────────────────────────────────┐
        │                Zustand Store                    │
        │           (ONE hook: useCartStore)              │
        │                                                 │
        │   state:    { items: [] }                       │
        │   actions:  addItem(), removeItem(), clearCart()│
        │             ↑ state + actions live TOGETHER     │
        └──────────────────────────────────────────────┘
            ▲                                  │
            │ READ                              │ WRITE
            │ useCartStore(state => state.items)│ action calls set(...)
            │ (subscribe to a slice)            │
            │                                   ▼
        ┌──────────────┐                 store updates → ONLY
        │  Component    │ ── call ──►     components subscribed
        │ (Header,      │   action        to that slice re-render
        │  FoodItem)    │
        └──────────────┘
```

![alt text](image.png)
### How it differs from Redux's flow

```
REDUX:    Component → dispatch(action) → reducer → store → selector → re-render
ZUSTAND:  Component → call action()    → set()   → store → selector → re-render
```

Zustand collapses "dispatch → action → reducer" into **just calling a function that calls `set`**. There is no separate action object, no `type` string, no reducer file.

### Key terminology

| Term | What it means |
|---|---|
| **Store** | The hook created by `create()`. Holds state + actions. |
| **`set`** | Function to update state (merges by default). |
| **`get`** | Function to read current state *inside* an action. |
| **Selector** | The function you pass to the hook to read a specific slice: `useCartStore(s => s.items)` |
| **Action** | A normal function inside the store that calls `set`. No "reducer" concept. |
| **Middleware** | Wrappers that add powers: `persist`, `devtools`, `immer`. |

---

## 5. Step 1 — Create a Store

The whole store — state **and** actions — lives in one place. `create` gives you `set` and `get`.

```js
// src/store/useCartStore.js
import { create } from "zustand"; // named import (v5 dropped the default export)

const useCartStore = create((set, get) => ({
  // ---- state ----
  items: [],

  // ---- actions (sit right next to the state) ----
  addItem: (item) =>
    set((state) => ({ items: [...state.items, item] })),

  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    })),

  clearCart: () => set({ items: [] }),

  // ---- a derived/"computed" read using get() ----
  getTotal: () => get().items.reduce((sum, i) => sum + i.price, 0),
}));

export default useCartStore;
```

> Notice: **no `<Provider>`, no store config file, no reducer registration.** This single file IS the store, and you import the hook directly wherever you need it.

---

## 6. Step 2 — Read from the Store (Selector)

You call the hook with a **selector function**. The component subscribes only to what the selector returns.

```jsx
// Header.jsx
import useCartStore from "../store/useCartStore";

const Header = () => {
  // ✅ subscribe to ONLY this slice — re-renders only when items.length changes
  const count = useCartStore((state) => state.items.length);

  return <Link to="/cart">Cart ({count})</Link>;
};
```

```jsx
// Cart.jsx — reading the full list
import useCartStore from "../store/useCartStore";

const Cart = () => {
  const items = useCartStore((state) => state.items);
  return <div>{items.map((i) => <Row key={i.id} item={i} />)}</div>;
};
```

> **No provider means** you can call `useCartStore` from any component, any file — there's nothing to wrap.

---

## 7. Step 3 — Write to the Store (Call an Action)

You read the action off the store the same way you read state, then call it.

```jsx
// FoodItem.jsx
import useCartStore from "../store/useCartStore";

const FoodItem = ({ item }) => {
  // pull just the action — this won't cause re-renders (function reference is stable)
  const addItem = useCartStore((state) => state.addItem);

  return <button onClick={() => addItem(item)}>Add to Cart</button>;
};
```

There is **no `dispatch`.** `addItem(item)` directly runs the function defined in the store, which calls `set`.

---

## 8. Very Important: The `set` Function

`set` is how every write happens. Three things to know.

### (a) `set` MERGES at the top level by default

You only return the keys you want to change. Zustand shallow-merges the rest.

```js
// store has { items: [], user: null }
clearCart: () => set({ items: [] }),
// → user is NOT wiped. Result: { items: [], user: <unchanged> }
```

This is the **opposite of `useState`**, where `setState({ items: [] })` would replace the whole object.

### (b) Functional form — when new state depends on old state

```js
// ✅ use the function form when you read the previous value
addItem: (item) => set((state) => ({ items: [...state.items, item] })),
```

### (c) Replace mode (rare) — pass `true` as the second arg

```js
set({ items: [] }, true); // wipes EVERYTHING else, replaces whole state object
```

> **Mutation note:** unlike Redux Toolkit, plain Zustand does **not** use Immer. So you write **immutable updates yourself** (`[...state.items, item]`), exactly like vanilla Redux. If you *want* to mutate directly, add the `immer` middleware (see §12).

---

## 9. Very Important: The `get` Function

`get()` reads the **current** state from inside an action. Use it for derived values or when one action needs to call another.

```js
const useCartStore = create((set, get) => ({
  items: [],

  addItem: (item) => set((s) => ({ items: [...s.items, item] })),

  // derived value computed on demand
  getTotal: () => get().items.reduce((sum, i) => sum + i.price, 0),

  // one action using current state to decide what to do
  checkout: () => {
    const total = get().getTotal();
    if (total === 0) return;
    // ...submit order, then:
    set({ items: [] });
  },
}));
```

> Rule of thumb: **`set` to write, `get` to read inside an action.** In components you read with the selector hook, not `get`.

---

## 10. Very Important: Selectors & Performance

This is the highest-value section for interviews. Same principle as the Redux notes — **subscribe to the smallest slice you need** — but Zustand v5 has a sharp gotcha.

### Selecting a single value — easy and safe

```js
// ✅ re-renders ONLY when items changes
const items = useCartStore((state) => state.items);

// ❌ subscribes to the whole store — re-renders on ANY change
const store = useCartStore();
const items = store.items;
```

### Selecting MULTIPLE values — must use `useShallow` (v5)

If a selector returns a **new object/array** each render, the default equality check (`Object.is`) sees a new reference every time and the component re-renders constantly. In **v5 this can throw an infinite-loop error**, not just hurt performance:

```
Uncaught Error: Maximum update depth exceeded
```

```jsx
import { useShallow } from "zustand/react/shallow";

// ❌ BAD in v5 — new object every render → infinite re-render loop
const { items, addItem } = useCartStore((state) => ({
  items: state.items,
  addItem: state.addItem,
}));

// ✅ GOOD — useShallow does a shallow compare, re-renders only if a value actually changed
const { items, addItem } = useCartStore(
  useShallow((state) => ({
    items: state.items,
    addItem: state.addItem,
  }))
);
```

**Alternative (no wrapper object):** just use one selector per value — nothing new is created, so no `useShallow` needed:

```jsx
const items   = useCartStore((state) => state.items);
const addItem = useCartStore((state) => state.addItem);
```

> **Why this matters in React Native specifically** (relevant to your project): a render error like this surfaces as a **blank white screen**, not a console warning. So in RN, using `useShallow` for every object/array selector is basically mandatory.

---

## 11. Async Actions

There is **no thunk, no middleware** for this. An action is just a function — make it `async`.

```js
const useCartStore = create((set, get) => ({
  items: [],
  loading: false,
  error: null,

  fetchCart: async () => {
    set({ loading: true, error: null });
    try {
      const res = await fetch("/api/cart");
      const items = await res.json();
      set({ items, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },
}));
```

```jsx
// Component
const fetchCart = useCartStore((s) => s.fetchCart);
useEffect(() => { fetchCart(); }, []);
```

> This is one of Zustand's biggest selling points over Redux: async is just `async/await` inside a normal function.

---

## 12. Middleware

Middleware are wrappers around your store initializer that add features.

### `persist` — save state to storage across reloads

```js
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => set((s) => ({ items: [...s.items, item] })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "cart-storage",                          // key in storage
      storage: createJSONStorage(() => localStorage), // WEB
      // React Native: createJSONStorage(() => AsyncStorage)
      partialize: (state) => ({ items: state.items }), // persist ONLY items, not actions
      version: 1,                                      // bump when shape changes
      // migrate: (persisted, version) => { ... }      // transform old saved data
    }
  )
);
```

- `partialize` → choose *which* fields get saved (don't save loading flags, etc.)
- `version` + `migrate` → handle saved-data schema changes gracefully
- **v5 change:** persist no longer writes the initial state to storage at creation — it only writes after the first state change (see §16).

### `devtools` — Redux DevTools support

```js
import { devtools } from "zustand/middleware";

const useCartStore = create(
  devtools(
    (set) => ({
      items: [],
      addItem: (item) => set((s) => ({ items: [...s.items, item] }), false, "addItem"),
      //                                                  ^ action name shown in DevTools
    }),
    { name: "CartStore" }
  )
);
```

### `immer` — write "mutating" code (like Redux Toolkit)

This is how you get RTK-style direct mutation in Zustand:

```js
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

const useCartStore = create(
  immer((set) => ({
    items: [],
    addItem: (item) =>
      set((state) => {
        state.items.push(item); // ✅ direct mutation — Immer makes the immutable copy
      }),
  }))
);
```

### Combining middleware (order matters)

Wrap from inside-out. A common stack:

```js
create(
  devtools(
    persist(
      immer((set) => ({ /* ...store... */ })),
      { name: "cart" }
    )
  )
);
```

> Rule: `devtools` outermost, `persist` next, `immer` innermost (closest to your store logic).

---

## 13. The Slices Pattern (organizing a large store)

For big apps, split one store into logical slices — same *idea* as Redux slices, but it's just function composition. No `combineReducers`.

```js
// store/userSlice.js
export const createUserSlice = (set, get) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
});

// store/cartSlice.js
export const createCartSlice = (set, get) => ({
  items: [],
  addItem: (item) => set((s) => ({ items: [...s.items, item] })),
  clearCart: () => set({ items: [] }),
});

// store/useAppStore.js
import { create } from "zustand";
import { createUserSlice } from "./userSlice";
import { createCartSlice } from "./cartSlice";

const useAppStore = create((...a) => ({
  ...createUserSlice(...a),
  ...createCartSlice(...a),
}));

export default useAppStore;
```

Usage stays the same:

```js
const user  = useAppStore((s) => s.user);
const items = useAppStore((s) => s.items);
```

> `(...a)` is just forwarding `(set, get, store)` to each slice. A slice can call another slice's actions via `get()` since they all share the same store.

---

## 14. Using Zustand Outside React (Vanilla Store)

A real differentiator. You can create a store with no React at all — useful for tests, Node scripts, or non-React logic.

```js
import { createStore } from "zustand/vanilla";

const cartStore = createStore((set) => ({
  items: [],
  addItem: (item) => set((s) => ({ items: [...s.items, item] })),
}));

// read / write outside React:
cartStore.getState().items;            // read
cartStore.getState().addItem(item);    // write
const unsub = cartStore.subscribe(     // listen
  (state) => console.log(state.items)
);
```

Then bridge it into React when needed:

```js
import { useStore } from "zustand";
const useCartStore = (selector) => useStore(cartStore, selector);
```

> A normal `create(...)` store *also* exposes `.getState()`, `.setState()`, and `.subscribe()` outside React — handy for accessing state in non-component code (e.g. an Axios interceptor reading the auth token).

---

## 15. Transient Updates / `subscribe`

For high-frequency updates (scroll position, mouse coords) where you want to react **without re-rendering**, subscribe directly instead of using the hook.

```js
// plain subscribe — fires on every change, gives (state, prevState)
const unsub = useCartStore.subscribe((state, prev) => {
  if (state.items.length !== prev.items.length) {
    console.log("cart size changed");
  }
});
```

For selector-based subscriptions, add the `subscribeWithSelector` middleware:

```js
import { subscribeWithSelector } from "zustand/middleware";

const useCartStore = create(
  subscribeWithSelector((set) => ({ items: [] }))
);

// now subscribe takes a selector + listener
useCartStore.subscribe(
  (state) => state.items,                // what to watch
  (items, prevItems) => { /* react */ }, // fires only when it changes
);
```

---

## 16. v4 → v5 Differences (interview-relevant)

v5 (Oct 2024) was **"no new features, drop old things."** The ones that matter:

| Change | v4 | v5 |
|---|---|---|
| **Default export** | `import create from "zustand"` worked | ❌ removed — must use `import { create }` |
| **Equality fn in selector** | `useStore(selector, shallow)` (2nd arg) | ❌ removed — use `useShallow(...)` instead |
| **React version** | 16.8+ | **React 18+ required** (uses native `useSyncExternalStore`) |
| **New-reference selector** | re-rendered (perf cost) | **throws infinite-loop error** — see §10 |
| **persist on creation** | wrote initial value to storage at creation | no longer writes until first state change |

**If you need the old `shallow`-as-second-arg behavior** (e.g. during a migration), import the legacy `create`:

```js
import { createWithEqualityFn as create } from "zustand/traditional";
```

---

## 17. Common Gotchas

1. **Selector returns a new object without `useShallow`** → infinite re-render / "Maximum update depth exceeded" in v5. (§10)
2. **Calling the hook with no selector** (`useCartStore()`) → subscribes to the whole store, re-renders on every change. Always pass a selector.
3. **Expecting `set` to replace state** → it *merges* at the top level by default, unlike `useState`. (§8)
4. **Trying to mutate state without `immer`** → plain Zustand needs immutable updates (`[...arr]`). Mutation only works with the `immer` middleware. (§12)
5. **Persisting actions** → use `partialize` to save only data fields, not functions. (§12)
6. **Reading state in a non-component file** → use `store.getState()`, not the hook. (§14)

---

## 18. Zustand vs Redux Toolkit — head to head

Since you just revised RTK, here's the same cart, both ways:

| Concept | Redux Toolkit | Zustand |
|---|---|---|
| Create store | `configureStore({ reducer })` + provider | `create((set) => ({...}))` |
| Define logic | `createSlice` → reducers | functions calling `set`, inline |
| Read state | `useSelector(s => s.cart.items)` | `useCartStore(s => s.items)` |
| Write state | `dispatch(addItem(item))` | `addItem(item)` |
| Action object | auto-generated `{ type, payload }` | none — just a function call |
| Immutability | Immer built in (mutate freely) | manual, or add `immer` middleware |
| Provider | required | not needed |
| Async | RTK Query / thunks | plain `async` function |

**One-line summary for the interview:** *"Redux Toolkit gives you structure and tooling at the cost of boilerplate and a provider; Zustand gives you the same selector-based performance with almost no boilerplate, no provider, and async that's just an async function — at the cost of less enforced structure."*

---

## 19. Interview Questions

**Q1. What is Zustand and when would you use it?**
A small (~1 kB), fast state-management library for React. State and the functions that update it live together in a single hook created with `create`. Use it for shared/global state when you want selector-based performance without Redux's boilerplate or a provider. For a couple of components, `useState`/Context is enough.

**Q2. How is Zustand different from Redux?**
Redux separates dispatch → action → reducer and needs a `<Provider>`, `react-redux`, and store config. Zustand collapses all that into "call a function that calls `set`." No action types, no dispatch, no provider, one package. Both use selectors for re-render control; Zustand has that built in.

**Q3. Why is Zustand better than the Context API for shared state?**
Context re-renders **every** consumer when the context value changes, regardless of which field they use. Zustand re-renders are **selector-scoped** — only components subscribed to the changed slice re-render. So Zustand scales without splitting contexts or heavy memoization.

**Q4. Does Zustand need a Provider? Why/why not?**
No. The store is created at module level and the hook reads from it directly via React's `useSyncExternalStore`. There's no React context involved, so there's nothing to wrap. (Provider-based scoping is only needed for per-instance stores, e.g. SSR/multiple isolated stores.)

**Q5. How does Zustand prevent unnecessary re-renders?**
Through selectors. `useCartStore(s => s.items)` subscribes the component to just `items`; it re-renders only when `items` changes (compared with `Object.is`). Selecting the whole store, or returning a fresh object each render, breaks this.

**Q6. What is `useShallow` and why is it needed?**
When a selector returns a **new object/array** every render, `Object.is` always sees a new reference, causing constant re-renders — and in **v5, an infinite-loop error**. `useShallow` (from `zustand/react/shallow`) memoizes the selector with a shallow comparison so the component re-renders only when a contained value actually changes. Alternatively, use one selector per value.

**Q7. What's the difference between `set` and `get`?**
`set` updates state (top-level **merge** by default; pass `true` as the 2nd arg to replace). `get` reads the **current** state inside an action — used for derived values or when one action calls another. In components you read via the selector hook, not `get`.

**Q8. Can you mutate state directly in Zustand like in Redux Toolkit?**
Not by default — plain Zustand needs **immutable** updates (`[...state.items, item]`), like vanilla Redux. To mutate directly you add the **`immer` middleware** (`zustand/middleware/immer`), which wraps state in a proxy and produces the immutable copy for you — same mechanism RTK uses internally.

**Q9. How do you handle async in Zustand?**
Just write an `async` function as an action and call `set` before/after the await. No thunks or middleware required. This is a key advantage over Redux.

**Q10. How do you persist Zustand state?**
Wrap the store with the `persist` middleware, give it a `name` and a `storage` (`createJSONStorage(() => localStorage)` for web, `AsyncStorage` for React Native). Use `partialize` to persist only data fields, and `version` + `migrate` to handle schema changes.

**Q11. What is the slices pattern?**
A way to split a large store into feature functions (`createUserSlice`, `createCartSlice`) and compose them inside one `create` call by spreading them. It's plain function composition — no `combineReducers`. Slices share one store and can call each other via `get()`.

**Q12. Can Zustand be used outside React?**
Yes. `createStore` from `zustand/vanilla` makes a framework-agnostic store with `.getState()`, `.setState()`, `.subscribe()`. Useful for tests, Node, or non-component code (e.g. reading the auth token in an Axios interceptor). Bridge into React with `useStore`.

**Q13. How does Zustand work under the hood?**
It keeps state in a closure and exposes `subscribe`. Components subscribe through React's native **`useSyncExternalStore`** (since v5). Calling `set` updates the state and notifies subscribers; each subscribed component recomputes its selector and re-renders only if the selected value changed.

**Q14. What changed in Zustand v5?**
No new features — it dropped old things: removed the default export (use named `create`), removed the equality-function second arg (use `useShallow`), requires React 18+, made new-reference selectors throw instead of silently re-rendering, and changed `persist` to not write to storage until the first state change.

**Q15. What's a real bug you hit using Zustand?** *(have a personal answer ready)*
Example: in React Native, a selector returning `{ items, addItem }` without `useShallow` caused a blank white screen (the "Maximum update depth exceeded" error renders as a blank screen in RN, not a console warning). Fixed it by wrapping the selector in `useShallow` / splitting into single-value selectors.

---

## 20. What to Read Next

- **Zustand docs:** https://zustand.docs.pmnd.rs
- **v5 migration guide** (the selector/`useShallow` behavior change): https://zustand.docs.pmnd.rs/migrations/migrating-to-v5
- **`useShallow` reference:** https://zustand.docs.pmnd.rs/reference/hooks/use-shallow
- **Middleware** (persist, devtools, immer) reference in the docs above
