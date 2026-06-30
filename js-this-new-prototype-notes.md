# JS Notes: `this`, `new`, and `prototype`

Quick reference for constructor functions. Built around the `Node` example.

---

## 1. `this` keyword

`this` is a **placeholder** that means "whichever object is currently running this code." It has **no fixed value** — it gets filled in at the moment the function is *called*, based on **how** it was called.

```js
function Node(val) {
    this.val = val;   // "this" = blank label, filled in at call time
    this.next = null;
}
```

**Key point:** the same function can have different `this` depending on the call. Inside a constructor used with `new`, `this` = the fresh object being built.

---

## 2. `new` keyword

`new` is what creates the object and decides what `this` points to. When you write:

```js
const myNode = new Node(10);
```

JS does **4 steps**, in order:

1. Create a brand new empty object → `{}`
2. Set `this` (inside `Node`) to point to that new object
3. Run the function body line by line:
   - `this.val = val` → `{ val: 10 }`
   - `this.next = null` → `{ val: 10, next: null }`
4. Return that object automatically → stored in `myNode`

So `myNode` ends up as `{ val: 10, next: null }`.

**One recipe, many objects:**

```js
const node1 = new Node(5);   // { val: 5, next: null }
const node2 = new Node(99);  // { val: 99, next: null }
// Same function, two separate objects, each with its own val
```

**⚠️ Forgetting `new`:** calling `Node(10)` without `new` means no fresh object is created, and `this` points elsewhere (global object, or `undefined` in strict mode/modules). `this.val = val` then fails to attach `val` to a node — classic bug.

---

## 3. `prototype`

**The problem it solves:** if you put methods *inside* the constructor, every object gets its **own copy** of that function — wasteful.

```js
// ❌ Each node gets a separate copy of printVal in memory
function Node(val) {
    this.val = val;
    this.next = null;
    this.printVal = function() { console.log(this.val); };
}
```

**The fix:** every function automatically has a `prototype` object. Attach shared methods there — **one copy, shared by all instances.**

```js
// ✅ printVal lives in ONE place, shared by every node
function Node(val) {
    this.val = val;
    this.next = null;
}

Node.prototype.printVal = function() {
    console.log(this.val);
};

const node1 = new Node(5);
const node2 = new Node(10);
node1.printVal(); // 5
node2.printVal(); // 10
```

**How `node1.printVal()` works if it's not *on* `node1`?** → The **prototype chain**:

1. Does `node1` have `printVal`? → No.
2. Check `node1`'s prototype (= `Node.prototype`) → Found it.
3. Run it, with `this` = `node1` (because called as `node1.printVal()`).

### The core rule

| What | Goes where | Each instance gets |
|------|-----------|--------------------|
| Data unique per object (`val`, `next`) | inside constructor via `this` | its own separate copy |
| Behavior shared by all (methods) | on `Node.prototype` | one shared copy, found via the chain |

---

## Interview Questions

1. **Explain step by step what `new` does.** (Expect the 4 steps above.)
2. **What happens if you call a constructor without `new`?** Why is it a bug?
3. **Why put methods on the prototype instead of inside the constructor?** (Memory / shared copy.)
4. **What is the prototype chain?** How does JS resolve `obj.someMethod()`?
5. **How does `this` get its value?** (Determined by the call site, not where the function is defined.)
6. **Predict the output:**
   ```js
   function Animal(name) { this.name = name; }
   Animal.prototype.speak = function() { return this.name + " makes a sound"; };
   const a = new Animal("Dog");
   console.log(a.speak());        // ?
   console.log(a.hasOwnProperty("name"));   // ?
   console.log(a.hasOwnProperty("speak"));  // ?
   ```
   <details><summary>Answer</summary>

   `"Dog makes a sound"`, then `true` (name is on the instance), then `false` (speak is on the prototype, not the instance).
   </details>
7. **What's the difference between `__proto__` and `prototype`?** (`prototype` is a property of the *function*; `__proto__` is the link on the *instance* pointing to its constructor's prototype.)

---

## Homework

Try these in order. Don't peek at solutions until you've attempted each.

### Exercise 1 — Warm-up
Define `Node` with `new`, create 3 nodes with different values, and `console.log` each one. Confirm they are separate objects.

### Exercise 2 — Prototype method
Add a method `describe()` on `Node.prototype` that returns a string like `"Node holding value: 5"`. Test it on two nodes.

### Exercise 3 — `this` trap
```js
function Counter() { this.count = 0; }
Counter.prototype.increment = function() { this.count++; };
```
Create a counter, call `increment()` three times, log `count`. Then research: what breaks if you do `const inc = c.increment; inc();`? Why? (Hint: call site decides `this`.)

### Exercise 4 — Build a Singly Linked List (the real one)
Create a `LinkedList` constructor with a `head` (starts `null`), and add these methods **on the prototype**:
- `insertAtEnd(val)` — add a node at the tail
- `printList()` — print all values like `5 -> 10 -> 99 -> null`
- `size()` — return the number of nodes

Test: insert 5, 10, 99, then print and log the size (should be 3).

### Exercise 5 — Stretch
Add `insertAtBeginning(val)` and `deleteValue(val)` to your `LinkedList` prototype. Handle the edge case where the value is in the head node.

---

*Tip: once `prototype` feels natural here, the modern `class` syntax will make instant sense — it's the same prototype mechanism under the hood, just with cleaner syntax.*
