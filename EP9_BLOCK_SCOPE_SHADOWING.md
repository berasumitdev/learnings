## Mastery of Scope & Shadowing: 2-Year Dev Guide

As a developer with 2+ years of experience, you aren't just expected to know *what* happens, but *why* it happens at the engine level. In interviews, they’ll look for terms like **Lexical Environment**, **Variable Environment**, and **Temporal Dead Zone (TDZ)**.

---

### 1. Understanding the Core Mechanics
The reason `var` behaves differently than `let` and `const` inside a block `{}` is due to how JavaScript manages memory during the execution context creation.

* **`var`**: Is **function-scoped** or **globally-scoped**. It ignores block boundaries.
* **`let` & `const`**: Are **block-scoped**. They create a new lexical environment for every `{}`.

### 2. Legal Shadowing (The "Green" Zone)
Legal shadowing occurs when you declare a variable in an inner scope with the same name as a variable in an outer scope. The inner variable "shadows" the outer one without breaking any engine rules.

#### Case A: Block-scoping `let` over `let`
```javascript
let count = 10;
{
    let count = 20; // Legal: This 'count' exists only in this block's Lexical Environment
    console.log(count); // 20
}
console.log(count); // 10
```

#### Case B: Block-scoping `let` over `var`
```javascript
var salary = 50000;
{
    let salary = 90000; // Legal: 'let' stays inside the block, 'var' stays in Global/Function scope
    console.log(salary); // 90000
}
console.log(salary); // 50000
```

---

### 3. The "Illegal Shadowing" Deep Dive
You correctly noted that `var` cannot shadow `let`. Here is the technical explanation for your interview:

> **The Technical Why:** When you use `var` inside a block, it attempts to "hoist" itself to the nearest function or global scope. However, if that same scope already contains a `let` or `const` declaration with the same name, the engine detects a collision. Since `let` and `const` do not allow re-declaration in the same scope, the engine throws a `SyntaxError`.

**Example of the Error:**
```javascript
let user = "Alice";
{
    var user = "Bob"; // SyntaxError: Identifier 'user' has already been declared
}
```

---

### 4. Interview Questions & "Pro" Answers

| Question | Senior-Level Answer |
| :--- | :--- |
| **Can you shadow `let` using `var`?** | No, that is **Illegal Shadowing**. `var` is function-scoped and tries to claim the variable in the outer scope, where `let` has already reserved the identifier. |
| **What is the result of shadowing a `var` with another `var`?** | It’s technically **Re-declaration**, not shadowing. The second `var` simply overwrites the value of the first one in the same memory space. |
| **Does shadowing affect the Temporal Dead Zone?** | Yes. If you shadow an outer variable with `let` in an inner block, the inner variable enters its own TDZ until the line of declaration is reached, making the outer variable inaccessible within that specific window. |

---

### 5. Cheat Sheet for the Interview
* **Var inside Block:** Hoists to the top of the function/global scope.
* **Let/Const inside Block:** Stays inside the `{}`.
* **Shadowing Rule of Thumb:** You can shadow a "loose" scope (var) with a "strict" scope (let), but you cannot shadow a "strict" scope (let) with a "loose" scope (var) if they share the same functional boundary.

