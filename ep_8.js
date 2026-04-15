// Accessing variables before declaration

console.log(b);
// ✅ undefined
// Reason:
// 'var b' is hoisted and initialized with 'undefined' during memory creation phase.
// It is attached to the global object (window in browser).

console.log(a);
// ❌ ReferenceError: Cannot access 'a' before initialization
// Reason:
// 'let a' is hoisted but NOT initialized during memory creation.
// It stays in Temporal Dead Zone (TDZ) until execution reaches its declaration.

let a = 10;
// Now 'a' gets initialized with value 10 (TDZ ends here)

var b = 100;
// 'b' was already initialized as undefined, now value becomes 100
