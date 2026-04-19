// setTimeout() has trust issue

// setTimeout is not precise timing — it guarantees minimum delay, not exact execution time, because it relies on the event loop and call stack availability.

console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 1000);

// Blocking code
for (let i = 0; i < 1e9; i++) {}

console.log("End");

/*
Start
End
Timeout   // delayed!
*/

/*
JavaScript concurrent?

JavaScript (in environments like browsers or Node.js) is:

Single-threaded (one main call stack)
But handles multiple tasks at once using concurrency

👉 It does this using:

Event Loop
Callbacks / Promises / Async-Await
Web APIs (browser) / libuv (Node.js)
*/

console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

console.log("End");

// Start;
// End;
// Timeout;

// Is single-threaded
// Executes synchronous code first
// Then processes async callbacks