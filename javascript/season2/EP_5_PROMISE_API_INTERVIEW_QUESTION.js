/*
====================================================
Promise Utilities Explained with Examples
====================================================

Covered:
1. Promise.all()
2. Promise.allSettled()
3. Promise.race()
4. Promise.any()

----------------------------------------------------
Test Promises
----------------------------------------------------
*/

const p1 = new Promise((resolve, reject) => {
  // setTimeout(() => resolve("p1 resolved success"), 3000);
  setTimeout(() => reject("p1 rejected failure!"), 3000)
});

const p2 = new Promise((resolve, reject) =>
  setTimeout(() => reject("p2 rejected failure!"), 1000),
);

const p3 = new Promise((resolve, reject) => {
  // setTimeout(() => resolve("p3 resolved success"), 2000);
  setTimeout(() => reject("p3 rejected failure!"), 2000)
});

/*
====================================================
1. Promise.all()
====================================================

Behavior:
- Waits for all promises to resolve
- If any promise rejects, it immediately rejects

Return Type:
- On success: array of resolved values
- On failure: first rejection reason

Expected in this case:
- p2 rejects after 1 second
- So Promise.all will fail immediately
*/

Promise.all([p1, p2, p3])
  .then((res) => {
    console.log("Promise.all success:", res);
  })
  .catch((err) => {
    console.log("Promise.all error:", err);
  });

/*
====================================================
2. Promise.allSettled()
====================================================

Behavior:
- Waits for all promises (success or failure)
- Never rejects

Return Type:
- Always returns array of objects:
  { status: "fulfilled", value: ... }
  { status: "rejected", reason: ... }

Expected Output:
- p1 -> fulfilled
- p2 -> rejected
- p3 -> fulfilled
*/

Promise.allSettled([p1, p2, p3])
  .then((res) => {
    console.log("Promise.allSettled result:", res);
  })
  .catch((err) => {
    console.error("This will not run normally:", err);
  });

/*
====================================================
3. Promise.race()
====================================================

Behavior:
- Returns the first settled promise (resolve or reject)

Expected in this case:
- p2 settles first (after 1 second)
- It rejects

So race will return rejection from p2
*/

Promise.race([p1, p2, p3])
  .then((res) => {
    console.log("Promise.race success:", res);
  })
  .catch((err) => {
    console.error("Promise.race error:", err);
  });

/*
====================================================
4. Promise.any() 
====================================================

Behavior:
- Returns the first resolved promise
- Ignores rejected promises
- Rejects only if ALL promises fail (give error: EP_5_PROMISE_API_INT…IEW_QUESTION.js:135 Promise.any error: AggregateError: All promises were rejected)

Expected in this case:
- p2 fails (ignored)
- p3 resolves after 2 seconds
- So Promise.any returns p3 result
*/

Promise.any([p1, p2, p3])
  .then((res) => {
    console.log("Promise.any success:", res);
  })
  .catch((err) => {
    console.error("Promise.any error:", err); // AggregateError: All promises
    // console.error(err.errors)
    // (3)[
    //   ("p1 rejected failure!", "p2 rejected failure!", "p3 rejected failure!")
    // ];
  });

/*
====================================================
Summary Table
====================================================

Promise.all
- Waits: All
- Fails: On first rejection
- Returns: Array of values

Promise.allSettled
- Waits: All
- Fails: Never
- Returns: Array of status objects

Promise.race
- Waits: First settled (resolve or reject)
- Returns: First result or error

Promise.any
- Waits: First resolved
- Fails: Only if all reject
- Returns: First successful value

====================================================
Best Practice
====================================================
- Always handle errors using .catch()
- Avoid unhandled promise rejections
- Use allSettled when partial success is acceptable
- Use any when you only care about first success
*/
