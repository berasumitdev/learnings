# Node.js and TypeScript: Complete Study Notes

> **Created:** 2026-12-20  
> **Order:** Parts 1 to 3 follow the three seasons of the course "Namaste Node.js", in my own words and with my own example project. Parts 4 to 8 go further: TypeScript, what interviewers ask, and practice.  
> **Tested:** all JavaScript and TypeScript here ran with Node.js 24, Express 5, Mongoose 9, MongoDB 8, Socket.IO 4 and TypeScript 6. The times come from one laptop. Yours will be different, but what's slow here is slow there too.  
> **Checked, not run:** nginx, pm2, HTTPS, Amazon EC2 and SES, the real Razorpay service, Node.js 26 and TypeScript 7 (facts from the official docs, December 2026).  
> **Related notes:** [JavaScript](https://github.com/berasumitdev/learnings/blob/main/JAVASCRIPT.md) · [Databases](DATABASES.md) · [Redis and its design patterns](https://github.com/berasumitdev/redis-design-patterns) · [React](https://github.com/berasumitdev/learnings/blob/main/REACTJS.md) · [Docker](https://github.com/berasumitdev/learnings/blob/main/DOCKER.md)

**How to read this doc**

An AI can write an Express route in five seconds. It doesn't tell you that one broken request can stop the whole server, or that a stranger can sign up as admin. This document is about knowing that yourself. Every topic answers:

1. **What problem does it solve?** What breaks without it.
2. **How does it work?** Just enough of the inside to explain the rest.
3. **What does it look like?** Short code that really ran.
4. **What goes wrong?** The **Common mistakes** at the end of a topic.

You should know closures, promises and `async`/`await` already. If not, start with the [JavaScript notes](https://github.com/berasumitdev/learnings/blob/main/JAVASCRIPT.md). One word for big numbers: **1 lakh = 100,000**.

## What They Ask First

| The question | Short answer | Read |
|---|---|---|
| What is Node.js? | A program that runs JavaScript outside the browser: V8 plus libuv plus its own modules | [What Node.js Is](#what-nodejs-is) |
| One thread, so how does it serve 1,000 people? | Waiting costs nothing. Only calculating blocks | [libuv](#libuv-waiting-without-blocking) |
| Explain the event loop | Sync code, then `nextTick`, then promises, then the phases: timers, I/O, `setImmediate` | [The Event Loop](#the-event-loop) |
| What runs in the thread pool? | Files, `dns.lookup`, hashing, zlib. Not the network | [The Thread Pool](#the-thread-pool) |
| `require` or `import`? | `import` for new code. Both cache a module after the first time | [Modules](#modules) |
| What is middleware? | A function between the request and the answer | [Middleware](#middleware) |
| How do you handle errors? | One error handler at the end, the right status, the details only in the log | [Errors](#errors) |
| How do you store a password? | Never. Only a slow hash with a salt | [Passwords](#passwords) |
| JWT or session? Where do you keep it? | In an `httpOnly` cookie. A JWT can't be taken back, unless you check a version | [Staying Logged In](#staying-logged-in) |
| What is a stream? | Data in small pieces. 75 MB of memory instead of 610 | [Streams](#streams) |
| How do you use all CPU cores? | One process per core, and no state in memory | [All CPU Cores](#all-cpu-cores) |
| How do you find a memory leak? | Two heap snapshots, compare what grew | [Memory and Leaks](#memory-and-leaks) |
| `any` or `unknown`? | `unknown`. It makes you check first | [Basic Types](#basic-types) |
| Does TypeScript check data at runtime? | No. The types are gone by then | [Types at the Border](#types-at-the-border) |

## Study Plan

Five weeks, five days a week, about 45 minutes a day. Read one or two topics, type the code yourself, then close the doc and explain it aloud.

| Week | Read | Do with your own hands |
|---|---|---|
| 1 | Part 1 | Solve the eight [puzzles](#what-does-this-print) on paper first. Block your own server, then fix it |
| 2 | Part 2, to [Staying Logged In](#staying-logged-in) | Build signup, login and profile for an app of your own |
| 3 | Rest of Part 2, and Part 3 | Add requests and a feed. Put one small app on a real server |
| 4 | Part 4 | Turn one JavaScript file of your own into TypeScript, with `strict` on |
| 5 | Part 5 to Part 8 | Two [live-coding tasks](#part-6-write-it-yourself) a day, with a timer. Review one real file with the [twelve questions](#twelve-questions) |

## Where Your Course Is in Here

| Course | Topic here |
|---|---|
| **Season 1** · 1, 2, 3 | [What Node.js Is](#what-nodejs-is) · [Your First Programs](#your-first-programs) |
| 4, 5 | [Modules](#modules) · [Inside Node's Source Code](#inside-nodes-source-code) |
| 6, 7 | [libuv](#libuv-waiting-without-blocking) · [Sync, Async and setTimeout 0](#sync-async-and-settimeout-0) |
| 8, 9, 10 | [V8](#v8-from-text-to-machine-code) · [The Event Loop](#the-event-loop) · [The Thread Pool](#the-thread-pool) |
| 11, 12, 13 | [A Server Without Express](#a-server-without-express) · [SQL or MongoDB?](#sql-or-mongodb) · [First Steps with MongoDB](#first-steps-with-mongodb) |
| **Season 2** · 1, 2 | [One App or Many Services?](#one-app-or-many-services) · [Planning Before Coding](#planning-before-coding) |
| 3, 4, 5 | [The Express Server](#the-express-server) · [Routes](#routes) · [Middleware](#middleware) · [Errors](#errors) |
| 6, 7, 8 | [Schemas and Models](#schemas-and-models) · [Reading and Changing Data](#reading-and-changing-data) · [Never Trust the Input](#never-trust-the-input) |
| 9, 10, 11 | [Passwords](#passwords) · [Staying Logged In](#staying-logged-in) · [Folders and Routers](#folders-and-routers) |
| 12, 13, 14 | [Indexes](#indexes-for-your-queries) · [References and populate](#references-and-populate) · [Think First](#think-first-then-write-the-api) · [The Feed](#the-feed-and-its-pages) |
| 15 to 19 | [Connecting the Frontend](#connecting-the-frontend) |
| **Season 3** · 1, 2, 3 | [From Laptop to Server](#from-laptop-to-server) · [nginx and pm2](#nginx-and-pm2) · [Domain and HTTPS](#domain-and-https) |
| 4, 5, 6 | [Sending Emails](#sending-emails) · [Secrets and Settings](#secrets-and-settings) · [Jobs at Fixed Times](#jobs-at-fixed-times) |
| 7, 8, 9 | [Taking Payments](#taking-payments) · [WebSockets](#live-updates-with-websockets) · [A Live Chat](#a-live-chat) |

## Contents

- **[Part 1: How Node.js Works](#part-1-how-nodejs-works)**
  - [What Node.js Is](#what-nodejs-is)
  - [Your First Programs](#your-first-programs)
  - [Modules](#modules)
  - [Inside Node's Source Code](#inside-nodes-source-code)
  - [libuv: Waiting Without Blocking](#libuv-waiting-without-blocking)
  - [Sync, Async and setTimeout 0](#sync-async-and-settimeout-0)
  - [V8: From Text to Machine Code](#v8-from-text-to-machine-code)
  - [The Event Loop](#the-event-loop)
  - [The Thread Pool](#the-thread-pool)
  - [What Does This Print?](#what-does-this-print)
  - [A Server Without Express](#a-server-without-express)
  - [SQL or MongoDB?](#sql-or-mongodb)
  - [First Steps with MongoDB](#first-steps-with-mongodb)
- **[Part 2: Building an API](#part-2-building-an-api)**
  - [One App or Many Services?](#one-app-or-many-services)
  - [Planning Before Coding](#planning-before-coding)
  - [The Express Server](#the-express-server)
  - [Routes](#routes)
  - [Middleware](#middleware)
  - [Errors](#errors)
  - [Schemas and Models](#schemas-and-models)
  - [Reading and Changing Data](#reading-and-changing-data)
  - [Never Trust the Input](#never-trust-the-input)
  - [Passwords](#passwords)
  - [Staying Logged In](#staying-logged-in)
  - [Folders and Routers](#folders-and-routers)
  - [Indexes for Your Queries](#indexes-for-your-queries)
  - [References and populate](#references-and-populate)
  - [Think First, Then Write the API](#think-first-then-write-the-api)
  - [The Feed and Its Pages](#the-feed-and-its-pages)
  - [Connecting the Frontend](#connecting-the-frontend)
- **[Part 3: Into Production](#part-3-into-production)**
  - [From Laptop to Server](#from-laptop-to-server)
  - [nginx and pm2](#nginx-and-pm2)
  - [Domain and HTTPS](#domain-and-https)
  - [Sending Emails](#sending-emails)
  - [Secrets and Settings](#secrets-and-settings)
  - [Jobs at Fixed Times](#jobs-at-fixed-times)
  - [Taking Payments](#taking-payments)
  - [Live Updates with WebSockets](#live-updates-with-websockets)
  - [A Live Chat](#a-live-chat)
- **[Part 4: TypeScript](#part-4-typescript)**
  - [What TypeScript Does, and What It Doesn't](#what-typescript-does-and-what-it-doesnt)
  - [Basic Types](#basic-types)
  - [Unions and Narrowing](#unions-and-narrowing)
  - [Generics](#generics)
  - [Utility Types](#utility-types)
  - [Types at the Border](#types-at-the-border)
  - [TypeScript with Express and React](#typescript-with-express-and-react)
  - [Error Messages You Will Meet](#error-messages-you-will-meet)
  - [Is This an Error?](#is-this-an-error)
- **[Part 5: What Interviewers Ask Beyond the Course](#part-5-what-interviewers-ask-beyond-the-course)**
  - [Several Things at Once](#several-things-at-once)
  - [When Another Service Is Slow or Down](#when-another-service-is-slow-or-down)
  - [Streams](#streams)
  - [Heavy Calculations](#heavy-calculations)
  - [All CPU Cores](#all-cpu-cores)
  - [Memory and Leaks](#memory-and-leaks)
  - [Crashes: What to Catch](#crashes-what-to-catch)
  - [Stopping Cleanly](#stopping-cleanly)
  - [Logs You Can Search](#logs-you-can-search)
  - [Testing](#testing)
  - [Security Checklist](#security-checklist)
  - [npm Without Surprises](#npm-without-surprises)
- **[Part 6: Write It Yourself](#part-6-write-it-yourself)**
  - [Debounce and Throttle](#debounce-and-throttle)
  - [Your Own Promise.all](#your-own-promiseall)
  - [Promisify](#promisify)
  - [Remember the Result](#remember-the-result)
  - [An Event Emitter](#an-event-emitter)
  - [A Tiny Express](#a-tiny-express)
  - [A Router](#a-router)
  - [A Rate Limiter](#a-rate-limiter)
  - [A Job Queue](#a-job-queue)
  - [Compare and Copy Deeply](#compare-and-copy-deeply)
  - [Read a Path Safely](#read-a-path-safely)
- **[Part 7: Real Problems](#part-7-real-problems)**
  - [Eight Cases](#eight-cases)
  - [Twelve Questions](#twelve-questions)
  - [Review This File](#review-this-file)
- **[Part 8: Revision Sheet](#part-8-revision-sheet)**
  - [What Do I Use?](#what-do-i-use)
  - [Numbers to Remember](#numbers-to-remember)
  - [Commonly Confused Pairs](#commonly-confused-pairs)
  - [Interview Questions](#interview-questions)
  - [Where to Go Deeper](#where-to-go-deeper)

________________________________________________________________________________

# Part 1: How Node.js Works

Season 1 of the course: what Node.js is made of, and why one thread is enough for thousands of people.

## What Node.js Is

**The problem:** JavaScript was made for web pages. It could click and animate, but not open a file, talk to a database or wait for requests. For the server you needed a second language.

In 2009 Ryan Dahl took **V8**, the JavaScript engine of Chrome, out of the browser and put a small system around it:

```mermaid
flowchart TD
    A["Your code"] --> B["Node's own modules, written in JavaScript<br/>fs, http, crypto, stream"]
    B --> C["Bindings, written in C++"]
    C --> D["V8<br/>runs JavaScript"]
    C --> E["libuv<br/>waits for files, network, timers"]
    C --> F["OpenSSL, zlib, llhttp ..."]
    E --> G["Operating system"]
```

| | Browser | Node.js |
|---|---|---|
| Runs JavaScript with | V8, SpiderMonkey, JavaScriptCore | V8 |
| Has | `window`, `document`, `localStorage` | `process`, `Buffer`, `fs`, `http` |
| In both | `fetch`, `URL`, `setTimeout`, `console`, `crypto`, `globalThis` | the same |
| Version | Whatever the user has. You must support old ones | You choose it |
| Security | Every page in its own box | Your program may do everything your user may do |

**When is it a good choice?** When the server mostly **waits**: JSON APIs, chats, live dashboards, a backend between an app and five other services. And when one team writes the frontend and the backend in one language.

**When not?** When it mostly **calculates**: video, big image work, machine learning. One long calculation stops everybody else. You can move it to a [worker](#heavy-calculations), but then another language is often the better tool.

**Which version?** In December 2026, version 26 is the newest one with long-term support (LTS), and 24 and 22 are still supported. New project: 26. Until now only even numbers became LTS. From version 27 on there's one big version a year.

### Common mistakes

- *"Node.js is a language."* → The language is JavaScript. Node.js is the **runtime**, the program that runs it
- *"Node.js is a framework."* → Express is a framework. Node.js is what Express runs on
- *"Node.js has one thread."* → **Your JavaScript** runs in one thread. Around it Node has more: the [thread pool](#the-thread-pool), the garbage collector, the compiler

________________________________________________________________________________

## Your First Programs

**The problem:** in the browser the page starts your code. Here you do it yourself, and nobody shows you the result.

| I want to | Command |
|---|---|
| Run a file | `node app.js` |
| Run it again after every change | `node --watch app.js` |
| Try one line | `node`, then type. `.exit` to leave |
| Print the result of one line | `node -p "2 ** 10"` |
| Give it settings from a file | `node --env-file=.env app.js` |
| Run a TypeScript file | `node app.ts` ([what that means](#what-typescript-does-and-what-it-doesnt)) |
| See inside, with Chrome's tools | `node --inspect app.js`, then open `chrome://inspect` |

```js
console.log(process.version);        // v24.22.3
console.log(process.argv.slice(2));  // what you typed after the file name
console.log(process.env.HOME);       // a setting of the system
console.log(process.cwd());          // the folder you started it from
console.log(globalThis === global);  // true. `window` doesn't exist here
process.exitCode = 1;                // 0 = all good, anything else = failed
```

**When does a program end?** When there's nothing left to wait for: no open server, no timer, no file. That's why a script with an open database connection never stops. Close the connection.

### Common mistakes

- `process.cwd()` to find a file next to your code → that's the folder of the **terminal**. Use `import.meta.dirname` (or `__dirname` with `require`)
- `process.exit()` in the middle → open writes are lost. Set `process.exitCode` and let the program end
- Still installing `nodemon` and `dotenv` → `--watch` and `--env-file` are built in now

________________________________________________________________________________

## Modules

**The problem:** 5,000 lines in one file, and every variable is visible everywhere. Two people use the name `data`, and one of them loses.

Each file is a **module**: what's inside stays inside, and you decide what goes out. There are two systems, because Node.js is older than the official one:

| | CommonJS (CJS) | ES modules (ESM) |
|---|---|---|
| Looks like | `const fs = require('node:fs')` · `module.exports = …` | `import fs from 'node:fs'` · `export const …` |
| Turned on by | `.cjs`, or no `"type"` in `package.json` | `.mjs`, or `"type": "module"` |
| Loads | One after the other, while the code runs | First all files are read and connected, then they run |
| `await` at the top | No | Yes |
| This file's folder | `__dirname` | `import.meta.dirname` |
| What you get | The object, as it is at that moment | A live view: if the module changes its value, you see it |
| File ending in a local import | Optional | Needed: `./user.js` |

Without `"type"`, today's Node.js looks into the file: an `import` or `export` makes it an ES module. Better say it yourself.

**New project: ES modules.** It's the standard, the browser has the same, and TypeScript and the bundlers work best with it.

**What `require` really does**, a favourite question:

1. **Find** the file: a built-in module, a path, or a folder in `node_modules`, here and then in every folder above.
2. **Look in the cache.** Already loaded? Give back the same object, done.
3. **Wrap** the code in a function. That's where your "private" variables and the five magic names come from:

```js
(function (exports, require, module, __filename, __dirname) {
  // your file
});
```

4. **Run** it once.
5. **Give back** `module.exports`.

The cache means that a module is a **singleton**. Two files share one database connection just by importing the same module:

```js
// counter.cjs
let count = 0;
module.exports = { add: () => ++count };

// app.cjs
const a = require('./counter.cjs');
const b = require('./counter.cjs');
a.add();
console.log(b.add(), a === b);           // 2 true: the file ran only once
```

**Can they work together?** Yes. `import` can load a CommonJS package. And since Node.js 22.12 `require()` can load an ES module, unless that module uses `await` at the top (`ERR_REQUIRE_ASYNC_MODULE`).

### Common mistakes

- `exports = { add }` → nothing is exported. `exports` is only a second name for `module.exports`, and you gave the name a new object. Write `exports.add = …` or `module.exports = { add }`
- Two files need each other → one of them gets a half-finished module. Move the shared part into a third file
- `require('fs')` → works, but `node:fs` is clearer, and no package from the internet can pretend to be it
- *"`import` is faster."* → Not really. The gain is checking before running, and smaller bundles in the browser

________________________________________________________________________________

## Inside Node's Source Code

**The problem:** "Node.js calls the operating system" sounds like magic. It isn't. Everything is in [one public repository](https://github.com/nodejs/node), and you can read it.

| Folder | What's in it |
|---|---|
| `lib/` | The modules you use, in **JavaScript**: `fs.js`, `http.js`, `events.js` |
| `src/` | The C++ part that connects JavaScript with the system |
| `deps/` | What Node.js takes from others: `v8`, `uv` (libuv), `openssl`, `llhttp`, `undici` (that's `fetch`), `sqlite` |
| `test/` | Thousands of small programs. Good examples, too |

You don't even need the repository. Node.js shows you its own code:

```bash
node -p "require('node:fs').readFile.toString()"     # the JavaScript behind readFile
node -p "process.versions"                           # which V8, libuv, OpenSSL are inside
```

**Follow one call**, `fs.readFile('a.txt', done)`:

1. `lib/fs.js` checks your arguments.
2. `internalBinding('fs')` is the door to C++. Only Node's own code may use it.
3. `src/node_file.cc` gives the job to libuv.
4. libuv lets a thread of its pool read the file. **Your code goes on.**
5. The file is there: libuv puts your callback in a queue, and the event loop calls it.

If you can say these five steps, "explain Node's architecture" is a friendly question.

________________________________________________________________________________

## libuv: Waiting Without Blocking

**The problem:** a request needs the database, and that takes 50 ms. For the computer that's forever. If the one thread just stood there, it could serve 20 people per second.

Think of one waiter. They bring your order to the kitchen and **don't stand there** until the food is ready. They go to the next table. One waiter is enough for thirty tables, as long as they only carry and never cook.

**libuv** is the C library that does the waiting:

| What you wait for | Who waits |
|---|---|
| Network: requests, databases, other APIs | The operating system (`epoll` on Linux). It tells libuv: "these five have news". No thread per connection |
| Files, `dns.lookup`, hashing, zlib | A small [thread pool](#the-thread-pool) |
| Timers | libuv looks at the clock |

Two tiny servers show the difference. This one **waits** three seconds for every request:

```js
import http from 'node:http';
import { setTimeout as sleep } from 'node:timers/promises';

http.createServer(async (req, res) => {
  await sleep(3000);                     // 3 seconds of waiting, like a slow database
  res.end('done');
}).listen(3002);
```

1,000 requests at the same moment: **all done after 3.3 seconds.** They wait together.

This one **calculates** for three seconds, but only for `/report`:

```js
import http from 'node:http';

http.createServer((req, res) => {
  if (req.url === '/report') {
    const end = Date.now() + 3000;
    while (Date.now() < end) {}          // 3 seconds of pure calculating
  }
  res.end('done');
}).listen(3001);
```

| | `/hello` takes |
|---|---|
| Alone | 1 ms |
| While somebody else opens `/report` | **2,900 ms** |

One person with a heavy report stops everybody. That's the most important thing to know about Node.js.

### Common mistakes

- *"It's async, so it doesn't block."* → `async` in front of a function changes nothing about the calculating inside it
- *"Non-blocking means parallel."* → Your JavaScript never runs twice at the same moment. Only the waiting is parallel
- `JSON.parse` of 50 MB, a loop over 10 lakh rows, a `*Sync` function → all of them are cooking, not carrying. See [Heavy Calculations](#heavy-calculations)

________________________________________________________________________________

## Sync, Async and setTimeout 0

**The problem:** the code doesn't run from top to bottom any more, and that's hard to see.

```js
import fs from 'node:fs';

fs.readFileSync('a.txt');                       // everybody waits until the file is here
fs.readFile('a.txt', (error, text) => {});      // goes on at once, calls you later
await fs.promises.readFile('a.txt');            // the same, only nicer to read
```

| Style | Use it |
|---|---|
| `…Sync` | Only while the program starts (reading a certificate), or in small scripts. Never in a request |
| Callback, `(error, result) => {}` | In old code. The error always comes first |
| Promise with `await` | Everywhere else |

**What does `setTimeout(work, 0)` do?** Not "now". It means: "when the current code is finished and the loop comes to the timers". The zero is even changed to 1 ms. And it's only a **minimum**: if the thread is busy for two seconds, the timer waits two seconds.

```js
console.log('first');
setTimeout(() => console.log('third'), 0);
console.log('second');
```

### Common mistakes

- `try { setTimeout(() => { throw … }) } catch` → catches nothing, and the program stops. The `try` is long over when the callback runs
- `list.forEach(async item => { await save(item) })` → `forEach` doesn't wait. The next line runs before anything is saved. Use `for … of`, or [`Promise.all`](#several-things-at-once)
- `await` forgotten → your `catch` never sees the error, and [the server can stop](#crashes-what-to-catch)

________________________________________________________________________________

## V8: From Text to Machine Code

**The problem:** the processor understands numbers, not JavaScript. Translating everything well before starting takes too long. Translating line by line runs too slowly.

V8 does both. It starts fast, and gets better where it's worth it (**JIT**, just in time):

| Step | Name | What it does |
|---|---|---|
| 1 | Parser | Reads the text, builds a tree (AST). Functions you never call are only skimmed |
| 2 | **Ignition** | Turns the tree into simple bytecode and runs it. Meanwhile it takes notes: "`a` and `b` were always numbers" |
| 3 | **Sparkplug**, **Maglev** | Quick machine code for functions that are called often |
| 4 | **TurboFan** | The best machine code for the hottest functions, built on those notes |
| Back | Deoptimization | Suddenly a text comes instead of a number: throw the fast code away, back to step 2 |

I measured it with one small loop: 2.7 ms the first time, 1.1 ms after a few calls. With the optimizing compilers switched off: 14 ms, forever.

**Hidden classes.** Objects in JavaScript can have any keys at any time. To be fast, V8 gives objects with the **same keys in the same order** a common plan, and remembers where `x` is. If one line sees many different plans, it has to search each time:

| The loop reads `p.x` from 1,000 objects with | Time for 20,000 rounds |
|---|---|
| 1 shape | 17 ms |
| 4 shapes | 30 ms |
| 50 shapes | 62 ms |

**Garbage collection.** Memory is cleaned in two places:

| Place | What lives there | Cleaning |
|---|---|---|
| **New space** (small) | Everything new. Most of it dies at once | Very often, about a millisecond |
| **Old space** (big) | What survived two cleanings | Rarely, slower, mostly in the background |

An object can go when **nobody can reach it** any more. That's why a forgotten entry in a global `Map` lives forever: [Memory and Leaks](#memory-and-leaks).

**Is JavaScript interpreted or compiled?** Both. First interpreted as bytecode, then the hot parts are compiled while the program runs.

### Common mistakes

- Writing strange code "for V8" → measure first. One missing database index costs a thousand times more
- What does help in a hot loop: create objects with all keys at once and in the same order, and set a value to `undefined` instead of `delete`

________________________________________________________________________________

## The Event Loop

**The problem:** a timer is due, a file is read, two requests came in and a promise is done. All at the same moment, and there's one thread. Who's first?

The event loop is the answer: an endless round, always in the same order.

```mermaid
flowchart TD
    S["Run the file from top to bottom"] --> M["Empty the two small queues:<br/>1. process.nextTick<br/>2. promises"]
    M --> T["Timers<br/>setTimeout, setInterval"]
    T --> P["Poll<br/>files and network: new data, finished reads"]
    P --> C["Check<br/>setImmediate"]
    C --> X["Close<br/>closed connections"]
    X --> T
```

| Phase | What runs here |
|---|---|
| **Timers** | `setTimeout` and `setInterval` whose time has come |
| **Pending callbacks** | A few left-over system errors. Hardly ever asked |
| **Poll** | Callbacks of files and network. If nothing else is planned, the loop **waits here** and needs no CPU |
| **Check** | `setImmediate` |
| **Close** | `socket.on('close')` |

**Between any two callbacks**, Node.js empties two small queues completely: first `process.nextTick`, then the promises (everything after an `await`). That's why they always overtake timers.

```js
const fs = require('node:fs');

console.log('1 start');
setTimeout(() => console.log('2 timeout'), 0);
setImmediate(() => console.log('3 immediate'));
fs.readFile(__filename, () => console.log('4 file is read'));
Promise.resolve().then(() => console.log('5 promise'));
process.nextTick(() => console.log('6 nextTick'));
console.log('7 end');
```

```text
1 start
7 end
6 nextTick
5 promise
2 timeout          these three can change places
3 immediate
4 file is read
```

**Two details that impress:**

- **Timeout or immediate first?** In the main file it's a matter of luck: has one millisecond passed or not? In 20 tries I saw both. **Inside a file or network callback `setImmediate` is always first**, because the check phase comes right after poll.
- **In an ES module** the same code prints `5 promise` **before** `6 nextTick`. The module itself already runs inside the promise queue, so that queue is emptied first. Inside callbacks the usual order is back.

**Which one do I use?**

| | Runs | Use it for |
|---|---|---|
| `await` / promise | Right after the current code | Nearly everything |
| `setImmediate` | After this round of I/O | Cutting a long job into pieces |
| `setTimeout(…, 0)` | When the timers come around | Rarely. `setImmediate` is clearer |
| `process.nextTick` | Before everything else | Library code. Too many of them and the loop never goes on: after 50 lakh ticks, a 0 ms timer had waited 268 ms |

### Common mistakes

- *"The event loop is part of V8."* → V8 only runs JavaScript. The loop belongs to libuv (in the browser, to the browser)
- *"`setTimeout(…, 100)` runs after 100 ms."* → After **at least** 100 ms
- *"Promises run in the thread pool."* → The callback of a promise runs in your one thread, like everything else

________________________________________________________________________________

## The Thread Pool

**The problem:** for some work the operating system has no "tell me when it's ready". Reading a file is the classic one. Somebody has to stand there and wait.

libuv keeps **4 threads** for that:

| Uses the pool | Doesn't |
|---|---|
| `fs.*` without `Sync` | Network: `http`, `fetch`, database drivers |
| `dns.lookup` (most connections by name) | Timers |
| `crypto`: `scrypt`, `argon2`, `pbkdf2`, `randomBytes` | `crypto.createHash` (runs in your thread) |
| `zlib`: gzip, brotli | `JSON.parse`, your loops |

Eight password hashes at once show it:

```js
import { scrypt } from 'node:crypto';

const start = performance.now();
for (let i = 1; i <= 8; i++) {
  scrypt('secret', 'salt', 64, { N: 2 ** 17, maxmem: 256 * 1024 * 1024 }, () => {
    console.log(i, Math.round(performance.now() - start), 'ms');
  });
}
```

| Pool | First ready after | Last ready after |
|---|---|---|
| 4 threads (default) | 300 ms | 790 ms, in **two groups of four** |
| 8 threads | 340 ms | 525 ms |
| 1 thread | 290 ms | 2,190 ms, one after the other |

**When is it a problem?** Many logins at the same moment fill the pool with hashing, and now **reading a file waits behind it**. I tried it with one thread: the file needed 548 ms instead of one. A network request to an IP address took 7 ms, it doesn't need the pool.

```bash
UV_THREADPOOL_SIZE=8 node app.js       # set it outside, before Node starts. The maximum is 1024
```

Start with the number of CPU cores. 100 threads on 4 cores don't calculate faster.

### Common mistakes

- *"Every request gets a thread from the pool."* → That's Java with Tomcat. Here all requests share one thread
- *"Database queries use the pool."* → They're network. That pool is a different one: the [connection pool](DATABASES.md#the-connection-pool) of the driver

________________________________________________________________________________

## What Does This Print?

Cover the answers, write yours on paper, then run the code. All of them are `.cjs` files.

**1.**

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
```

<details>
<summary>Show answer</summary>

`A D C B`. First all normal code, then promises, then timers.

</details>

**2.**

```js
async function main() {
  console.log('1');
  await null;
  console.log('2');
}
console.log('3');
main();
console.log('4');
```

<details>
<summary>Show answer</summary>

`3 1 4 2`. An `async` function runs like a normal one **until its first `await`**. The rest goes into the promise queue, even if it waits for nothing.

</details>

**3.**

```js
console.log(1);
new Promise(resolve => {
  console.log(2);
  resolve();
  console.log(3);
}).then(() => console.log(4));
console.log(5);
```

<details>
<summary>Show answer</summary>

`1 2 3 5 4`. The function you give to `new Promise` runs at once. `resolve()` doesn't stop it, so 3 comes too. Only `then` waits.

</details>

**4.**

```js
setTimeout(() => {
  console.log('timer 1');
  Promise.resolve().then(() => console.log('promise'));
}, 0);
setTimeout(() => console.log('timer 2'), 0);
```

<details>
<summary>Show answer</summary>

`timer 1`, `promise`, `timer 2`. The small queues are emptied after **every** callback, not after the phase.

</details>

**5.**

```js
Promise.resolve()
  .then(() => {
    console.log('p1');
    process.nextTick(() => console.log('tick 2'));
  })
  .then(() => console.log('p2'));
process.nextTick(() => console.log('tick 1'));
```

<details>
<summary>Show answer</summary>

`tick 1`, `p1`, `p2`, `tick 2`. `nextTick` is first. But once Node.js is working on the promises, it finishes that whole queue before it looks at `nextTick` again.

</details>

**6.**

```js
require('node:fs').readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
  Promise.resolve().then(() => console.log('promise'));
  process.nextTick(() => console.log('tick'));
});
```

<details>
<summary>Show answer</summary>

`tick`, `promise`, `immediate`, `timeout`. We're inside a file callback, so `setImmediate` beats the timer, always.

</details>

**7.**

```js
const { EventEmitter } = require('node:events');
const bell = new EventEmitter();
bell.on('ring', () => console.log('ding'));
console.log('before');
bell.emit('ring');
console.log('after');
```

<details>
<summary>Show answer</summary>

`before`, `ding`, `after`. Events are **not** async. `emit` calls the listeners directly, one after the other.

</details>

**8.**

```js
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function run() {
  const saved = [];
  [30, 10, 20].forEach(async ms => {
    await wait(ms);
    saved.push(ms);
  });
  console.log('saved', saved.length);
}
run();
```

<details>
<summary>Show answer</summary>

`saved 0`. `forEach` starts three async functions and waits for none of them. Better: `for (const ms of [30, 10, 20]) { … }` one after another, or `await Promise.all(list.map(async ms => …))` together.

</details>

________________________________________________________________________________

## A Server Without Express

**The problem:** frameworks hide what a server does. Write one without them once, and Express holds no secrets any more.

A server is a program that listens on a **port** and answers text with text:

```js
import http from 'node:http';

const books = [{ id: 1, title: 'Clean Code' }];

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'GET' && pathname === '/books') {
    return res.end(JSON.stringify(books));
  }
  if (req.method === 'POST' && pathname === '/books') {
    let body = '';
    for await (const chunk of req) body += chunk;       // the body arrives in pieces
    const book = { id: books.length + 1, title: JSON.parse(body).title };
    books.push(book);
    res.statusCode = 201;
    return res.end(JSON.stringify(book));
  }
  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(3000, () => console.log('http://localhost:3000'));
```

```bash
curl -i localhost:3000/books
curl -i -X POST localhost:3000/books -d '{"title":"Refactoring"}'
curl -i -X POST localhost:3000/books -d '{oops'          # and the server is dead
```

The last line is the lesson. `JSON.parse` throws, nobody catches it, and **the whole program ends, for everybody**. What else is missing? Paths like `/books/7`, a limit for the size of the body, errors with a proper answer, logs. That list is Express.

| Word | Meaning |
|---|---|
| **IP address** | Which computer |
| **Port** | Which program on it. 3000 is a habit, 80 is HTTP, 443 is HTTPS |
| **localhost** | This computer itself |
| **Socket** | One open connection. Closed at the end, or kept for the next request (keep-alive) |
| `EADDRINUSE` | The port is taken, probably by your own old process |

### Common mistakes

- The body isn't there all at once. It comes in pieces, so you have to collect it
- `res.end()` forgotten → the browser waits until it gives up

________________________________________________________________________________

## SQL or MongoDB?

**The problem:** every project starts with this question, and "we always use MongoDB with Node" isn't an answer.

| | MySQL, PostgreSQL | MongoDB |
|---|---|---|
| Stores | Rows in tables. The columns are fixed | Documents (JSON) in collections. Each can look different |
| Relations | Made for it: `JOIN`, foreign keys | Put it inside the document, or ask twice |
| Rules | The database checks them | Mostly your code checks them |
| Good for | Money, orders, reports, anything connected | One thing read as a whole: a profile, a product, an article |
| Grows by | A bigger server, then replicas | Replicas and sharding are built in |

The course uses MongoDB, so this part does too. For an app with money and reports I'd start with PostgreSQL or MySQL. The long answer, with numbers: [Which Database Do I Need?](DATABASES.md#which-database-do-i-need) and [MongoDB and Documents](DATABASES.md#mongodb-and-documents).

### Common mistakes

- *"MongoDB has no schema, so I don't need to plan."* → The plan is still there, only hidden in your code
- *"Node.js needs MongoDB."* → It works just as well with every SQL database

________________________________________________________________________________

## First Steps with MongoDB

**The problem:** you want to save an object, and not think about tables yet.

Get a database in one of two ways: a free one at MongoDB Atlas, or on your laptop with Docker:

```bash
docker run -d --name mongo -p 127.0.0.1:27017:27017 mongo:8
```

| SQL | MongoDB |
|---|---|
| Database | Database |
| Table | **Collection** |
| Row | **Document**, up to 16 MB |
| Column | Field |
| `id` | `_id`, an ObjectId. MongoDB makes it, and the time of creation is inside |

```js
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGO_URL);
const books = client.db('library').collection('books');

await books.insertMany([
  { title: 'Clean Code', year: 2008, tags: ['code'] },
  { title: 'Refactoring', year: 1999, tags: ['code', 'design'], author: { name: 'Martin Fowler' } },
]);

await books.find({ year: { $gt: 2000 } }).toArray();          // newer than 2000
await books.find({ tags: 'design' }).toArray();               // looks inside the list
await books.find({ 'author.name': 'Martin Fowler' }).toArray();   // looks inside the object

await books.updateOne({ title: 'Clean Code' }, { $set: { year: 2009 }, $push: { tags: 'style' } });
await books.deleteOne({ title: 'Refactoring' });

await client.close();
```

Filters are objects. `{ year: { $gt: 2000 } }` means "greater than 2000". The words with a dollar sign are **operators**: `$gt`, `$lt`, `$in`, `$ne`, `$or`, and for changes `$set`, `$inc`, `$push`, `$pull`. Remember them, they come back as an attack in [Never Trust the Input](#never-trust-the-input).

### Common mistakes

- `updateOne(filter, { year: 2009 })` without `$set` → the driver refuses it. Good, because it would replace the whole document
- A new `MongoClient` for every request → one for the whole program. It has a pool of connections inside
- The connection string with the password in the code → it belongs in [the settings](#secrets-and-settings)

________________________________________________________________________________

# Part 2: Building an API

Season 2 of the course. The course builds its own project. I use another one, so you have to think and not only compare: **StudyMate**, an app where people find somebody to learn with. Every piece of code here comes from one small project that I ran with tests.

## One App or Many Services?

**The problem:** you read that big companies have 1,000 microservices, and your team of three wants to start with ten.

| | One app (monolith) | Microservices |
|---|---|---|
| Start | One project, one deployment | Ten projects, ten deployments, ten places for logs |
| A call to another part | A function call. It can't get lost | A network call: slow, can fail, can arrive twice |
| Saving in two parts | One transaction | [Hard](DATABASES.md#data-in-several-services) |
| Growing | Copies of the whole app | Only the part that needs it |
| Good for | Nearly every start, small teams | Many teams that stand in each other's way |

**How to decide:** start with one app, but with clean folders inside: users, requests, chat. If one part later really needs its own team or its own servers, cut it out there. Splitting too early is much more expensive than splitting late.

More about the many-services side, with code: [Microservices Basics](spring-boot-cohot/notes/12-microservices-basics.md).

### Common mistakes

- *"A monolith doesn't scale."* → Ten copies of it behind a load balancer serve a lot of people. Mostly the database is the limit first
- Services that share one database → the problems of both worlds

________________________________________________________________________________

## Planning Before Coding

**The problem:** you start with the login page, and in week three you notice that the most important table is wrong.

One page of paper is enough. Two levels, and interviewers use these names:

**1. HLD, high-level design: which boxes are there, and who talks to whom?**

```mermaid
flowchart LR
    B["Browser or app"] -->|HTTPS| N["nginx"]
    N -->|"page: HTML, JS"| F["Built frontend"]
    N -->|"/api"| A["Node.js API"]
    A --> M[("MongoDB")]
    A --> E["Email service"]
    A <-->|WebSocket| B
```

**2. LLD, low-level design: which data, and which API?** Write down the sentences first, then the data:

*People sign up. They see others in a feed. They're **interested** in somebody or **skip** them. The other one **accepts** or **declines**. Accepted means: they're mates and can chat.*

| Collection | Fields |
|---|---|
| `users` | name, email (unique), passwordHash, topics, bio |
| `requests` | from, to, status: interested, skipped, accepted, declined |
| `messages` | pair of two people, from, text, time |

| API | Who may | What |
|---|---|---|
| `POST /signup`, `POST /login`, `POST /logout` | Everybody | Start and end a session |
| `GET /me`, `PATCH /me` | Logged in | See and change my profile |
| `GET /feed?after=…&limit=20` | Logged in | People I haven't decided about |
| `POST /requests/to/:userId` | Logged in | interested or skipped |
| `GET /requests` | Logged in | Who asked me? |
| `PATCH /requests/:id` | Only the receiver | accepted or declined |
| `GET /requests/mates` | Logged in | My mates |

**3. Ask "what if?"** before you write a line: twice? at the same moment? to myself? the person is gone? Those questions are worth more than the code. They come back in [Think First](#think-first-then-write-the-api).

### Common mistakes

- Verbs in paths: `/getUser`, `/createRequest` → the method is the verb. `GET /users/5`
- Planning everything for two weeks → one page, then build the smallest thing that works

________________________________________________________________________________

## The Express Server

**The problem:** [our server without a framework](#a-server-without-express) had no routes, no limits, and died from one wrong letter.

```bash
npm init -y
npm install express cookie-parser cors helmet zod mongoose jsonwebtoken
```

```js
import express from 'express';

const app = express();

app.get('/hello/:name', (req, res) => {
  res.json({ text: `Hello ${req.params.name}` });
});

app.listen(3000, () => console.log('http://localhost:3000'));
```

Split the program in two files from the first day. `app.js` says **what** the server can do, `server.js` **starts** it. Then a test can use the app without a fixed port:

```js
// src/app.js
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config.js';
import { authRoutes } from './users/auth.routes.js';
import { userRoutes } from './users/user.routes.js';
import { requestRoutes } from './requests/request.routes.js';

export const app = express();

app.use(helmet());                                              // safe headers
app.use(cors({ origin: config.WEB_URL, credentials: true }));   // only our own page
app.use(express.json({ limit: '50kb' }));                       // fills req.body
app.use(cookieParser());                                        // fills req.cookies

app.get('/health', (req, res) => res.json({ ok: true }));
app.use(authRoutes);
app.use('/requests', requestRoutes);
app.use(userRoutes);

app.use((req, res) => res.status(404).json({ error: 'Not found' }));   // nobody answered

app.use((error, req, res, next) => {                            // four parameters = error handler
  if (res.headersSent) return next(error);
  if (error.code === 11000) return res.status(409).json({ error: 'Already exists' });
  const status = error.status ?? 500;
  if (status >= 500) console.error(error);                      // the full story goes to the log
  res.status(status).json({ error: status >= 500 ? 'Something went wrong' : error.message });
});
```

Read it from top to bottom, because a request goes through it in exactly that order.

`package.json` holds your commands and your packages:

```json
{
  "name": "studymate",
  "type": "module",
  "scripts": {
    "dev": "node --watch --env-file=.env src/server.js",
    "start": "node src/server.js",
    "test": "node --env-file=.env.test --test"
  }
}
```

What `^5.3.0` and the lock file mean: [npm Without Surprises](#npm-without-surprises).

### Common mistakes

- Forgetting `express.json()` → `req.body` is `undefined`
- No `limit` → somebody sends 200 MB, and your memory is full. The default is 100 KB, change it on purpose
- The error handler isn't the last one → errors from routes below it never reach it

________________________________________________________________________________

## Routes

**The problem:** the server gets a method and a path. Something has to decide which function answers.

```js
app.get('/books', listBooks);            // GET /books?page=2     → req.query.page  is '2'
app.get('/books/new', newBookForm);      // must stand before /books/:id
app.get('/books/:id', showBook);         // GET /books/7          → req.params.id   is '7'
app.post('/books', addBook);             // the JSON              → req.body
app.get('/files/*path', sendFile);       // GET /files/a/b.txt    → req.params.path is ['a', 'b.txt']
```

**The first route that fits wins.** With `/books/:id` on top, `/books/new` would look for a book with the ID "new".

| Method | Means | Sent twice? |
|---|---|---|
| `GET` | Read. Changes nothing | Harmless |
| `POST` | Create something | **Creates two**, unless you [prevent it](DATABASES.md#doing-it-only-once) |
| `PUT` | Replace the whole thing | Same result |
| `PATCH` | Change some fields | Mostly the same result |
| `DELETE` | Remove | Same result |

| Status | Say it when |
|---|---|
| `200`, `201`, `204` | Good · created · good, and there's nothing to show |
| `400` | The data is wrong |
| `401` | I don't know who you are. Log in |
| `403` | I know you, but you may not |
| `404` | Doesn't exist (or: you shouldn't even know that it exists) |
| `409` | Conflict: this email is taken |
| `429` | Too many requests |
| `500` | My fault. The user can't do anything about it |

### Common mistakes

- Everything comes as **text**: `req.query.page + 1` is `'21'`. And `?tag=a&tag=b` gives a list, not a text. So [check the input](#never-trust-the-input)
- `200` with `{ "error": … }` inside → every tool and every teammate believes it worked
- Old tutorials: since Express 5 a star needs a name (`/*path`), and optional parts use braces (`/photo{.:ext}`)

________________________________________________________________________________

## Middleware

**The problem:** 30 routes need a login check, a log line and the parsed body. Nobody wants to write that 30 times.

**Middleware** is a function between the request and the answer. It can look, change something, stop, or pass on:

```mermaid
flowchart LR
    R["Request"] --> H["helmet"] --> J["express.json"] --> L["requireLogin"] --> X["Your route"] --> S["Answer"]
    L -->|"no cookie"| E["Error handler"]
    X -->|"throws"| E
    E --> S
```

```js
function logRequests(req, res, next) {
  const start = performance.now();
  res.on('finish', () => {                         // when the answer is out
    const ms = Math.round(performance.now() - start);
    console.log(req.method, req.originalUrl, res.statusCode, ms, 'ms');
  });
  next();                                          // go on. Without it the browser waits forever
}
```

| You write | It runs |
|---|---|
| `app.use(fn)` | For every request |
| `app.use('/requests', fn)` | For every path that starts like this |
| `app.get('/me', requireLogin, showMe)` | Only for this route, from left to right |

| You call | Then |
|---|---|
| `next()` | The next function runs |
| `res.json(…)` | The request is answered. Don't call `next()` any more |
| `next(error)` or `throw` | Everything is skipped until the [error handler](#errors) |

**The order is the design.** `helmet` before the routes, so that every answer has the headers. `express.json` before everything that reads `req.body`. The login check before the route. Error handler last.

### Common mistakes

- Neither `next()` nor an answer → the request hangs
- Both of them → `Cannot set headers after they are sent`. Write `return res.status(404).json(…)`, so the function stops there
- `app.use(requireLogin)` above `/login` → nobody can log in any more

________________________________________________________________________________

## Errors

**The problem:** something fails in route 17. The user sees a white page, or your whole stack trace, or the server is gone.

One handler at the very end does it for all routes. Express knows it by its **four** parameters (it's at the bottom of [app.js](#the-express-server)). Your code only throws the right error:

```js
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
```

```js
if (!book) throw new HttpError(404, 'No such book');     // works in async functions, too
```

**New in Express 5:** when an `async` route throws, Express passes the error to the handler itself. In version 4 the request just hung, and you needed `try`/`catch` or a wrapper around every route.

I sent nonsense to the running API. It survived all of it:

| I sent | Answer |
|---|---|
| Broken JSON | `400`, with the position of the mistake |
| A password that's too short | `400 password: Too small: expected string to have >=10 characters` |
| An email that exists | `409 Already exists` |
| 60 KB of text | `413 request entity too large` |
| An error in my own code | `500 Something went wrong`. The details are only in the log |

**Two kinds of errors:**

| | Expected | A bug |
|---|---|---|
| For example | Wrong input, not found, the other service is down | `undefined.name`, a typo |
| Do | Answer with the right status | Log everything, answer `500`, fix it |

### Common mistakes

- Sending `error.message` for a 500 → "connect ECONNREFUSED 10.0.3.7:27017" tells an attacker a lot
- An empty `catch {}` → the error is gone, and you search for a week
- The handler has three parameters → Express thinks it's normal middleware

________________________________________________________________________________

## Schemas and Models

**The problem:** MongoDB takes everything. One user has `email`, the next one `Email`, the third one has the number 5 in it.

**Mongoose** puts rules in front of it. A **schema** is the plan, a **model** is the class made from it, a **document** is one object:

```js
// src/users/user.model.js
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name:         { type: String, required: true, trim: true, maxlength: 60 },
  email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },   // never sent by accident
  topics:       { type: [String], default: [], index: true },
  bio:          { type: String, default: '', maxlength: 300 },
  tokenVersion: { type: Number, default: 0, select: false },
}, { timestamps: true });                                          // createdAt, updatedAt

export const User = mongoose.model('User', userSchema);
```

| Option | What it does |
|---|---|
| `required`, `enum`, `min`, `maxlength` | Checked before saving |
| `trim`, `lowercase` | Cleans the text. `Asha@Example.com` becomes `asha@example.com` |
| `default` | Filled in if it's missing |
| `unique` | Makes an **index** in the database. It isn't a check in Mongoose. The database answers with error 11000 |
| `select: false` | Queries leave the field out, unless you ask: `.select('+passwordHash')` |
| `timestamps` | `createdAt` and `updatedAt` by themselves |

**A trap I found while testing:** `select: false` only works for **queries**. Right after `User.create(…)` the object still has the hash inside. `res.json(user)` in the signup route would send it to the browser. So always list the fields you send.

The second model holds the relation between two people:

```js
// src/requests/request.model.js
import mongoose from 'mongoose';

const { ObjectId } = mongoose.Schema.Types;

const requestSchema = new mongoose.Schema({
  from:   { type: ObjectId, ref: 'User', required: true },
  to:     { type: ObjectId, ref: 'User', required: true },
  pair:   { type: String, required: true, unique: true },     // one request per two people
  status: { type: String, required: true, enum: ['interested', 'skipped', 'accepted', 'declined'] },
}, { timestamps: true });

requestSchema.index({ to: 1, status: 1 });                    // "who asked me?"
requestSchema.index({ from: 1, status: 1 });                  // "whom did I ask?"

export const pairOf = (a, b) => [String(a), String(b)].sort().join('-');
export const Request = mongoose.model('Request', requestSchema);
```

Why `pair`? That's the topic of [Think First](#think-first-then-write-the-api).

### Common mistakes

- *"`unique: true` checks before saving."* → The index does it. If the index is missing (it couldn't be built, because doubles were already there), nothing is checked
- `type: Object` or `Mixed` for everything → then you don't need Mongoose
- No limit on a text or a list → a document may have 16 MB, and somebody will try

________________________________________________________________________________

## Reading and Changing Data

**The problem:** Mongoose has twenty methods that sound the same.

| I want to | Use |
|---|---|
| One by ID, one by a filter, many | `findById` · `findOne` · `find` |
| Only: does it exist? | `exists`. Faster, it doesn't load the document |
| Read for an answer, without changing it | `.lean()`: plain objects. 5,000 users in 22 ms instead of 44 |
| Create | `create`, for many `insertMany` |
| Change with all rules of the schema | Load, change, `save()` |
| Change in one step | `updateOne`, or `findOneAndUpdate` if you need the result |
| Delete | `deleteOne` |

```js
const before = await User.findByIdAndUpdate(id, { bio: 'New' });                                  // the OLD one!
const after  = await User.findByIdAndUpdate(id, { bio: 'New' }, { returnDocument: 'after' });     // the new one
await User.updateOne({ _id: id }, { name: '' }, { runValidators: true });                         // rules: on
```

**Updates skip the rules.** `updateOne({ … }, { name: '' })` saved an empty name in my test, although `name` is required. Only `save()` checks by itself. For updates you have to say `runValidators: true`.

**Never read, calculate, save** when two people can do it at the same moment:

```js
// wrong: two people read 5, both save 6
post.likes = post.likes + 1;
await post.save();

// right: the database counts
await Post.updateOne({ _id: id }, { $inc: { likes: 1 } });
```

### Common mistakes

- `{ new: true }` from old tutorials → still works, but prints a warning since Mongoose 9. Now it's `returnDocument: 'after'`
- `find()` without a limit → works with 50 users, kills the server with 5 lakh
- Comparing IDs with `===` → they're objects. Use `a.equals(b)`, or compare `String(a)`

________________________________________________________________________________

## Never Trust the Input

**The problem:** your page sends nice data. But anybody can write to your API with `curl`, and they send what they like.

Three attacks I tried on a version without checks. All three worked:

| I sent | What happened |
|---|---|
| `{ "email": {"$gt": ""}, "password": {"$gt": ""} }` to the login | **Logged in without a password.** "Greater than an empty text" fits every user. That's NoSQL injection |
| `{ …, "role": "admin" }` to the signup, with `User.create(req.body)` | **I was admin.** That's mass assignment |
| `{ "total": -500 }` to the order | An order of minus 500 |

The rule: **say what you want, and refuse everything else.** A schema library does it in a few lines:

```js
// src/lib/validate.js
import { HttpError } from './errors.js';

// returns only the fields the schema knows, or stops with 400
export function check(schema, data) {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  const problems = result.error.issues.map(i => [...i.path, i.message].join(': '));
  throw new HttpError(400, problems.join(', '));
}
```

```js
// in the routes
const signupBody = z.object({
  name: z.string().trim().min(2).max(60),
  email: z.email(),
  password: z.string().min(10).max(100),
});
```

`z.object` drops fields it doesn't know, so `role: "admin"` never arrives. `z.strictObject` even answers with an error. I use that one for changing the profile:

```js
// src/users/user.routes.js
const profileBody = z.strictObject({                 // an unknown field is an error
  name: z.string().trim().min(2).max(60),
  topics: z.array(z.string().trim().min(1).max(30)).max(10),
  bio: z.string().max(300),
}).partial();

userRoutes.patch('/me', async (req, res) => {
  Object.assign(req.user, check(profileBody, req.body));
  await req.user.save();                             // save() runs the schema rules
  res.json({ name: req.user.name, topics: req.user.topics, bio: req.user.bio });
});
```

**Check at the door** (is it the right type and size?) with zod, and **in the database** (is it unique, does it belong together?) with the schema and indexes. They do different jobs.

### Common mistakes

- Checking only in the frontend → that's for nice messages. The server has to check again
- `User.findOne(req.body)` or `User.create(req.body)` → never hand over the whole body
- "Cleaning" dangerous text by deleting characters → refuse it instead. And HTML is escaped when you **show** it (React does that by itself)

________________________________________________________________________________

## Passwords

**The problem:** databases get stolen. If the passwords are in there, the thief also has the email accounts and the bank accounts of your users, because people use the same password everywhere.

So never store it. Store something you can **compare** but not turn back:

| | Encryption | Hash |
|---|---|---|
| Back to the original | Yes, with the key | **Impossible** |
| For | Data you need to read again | Passwords |

A normal hash like SHA-256 isn't enough. It's made to be **fast**, and a graphics card tries billions per second. Password hashes are **slow on purpose**, and need a lot of memory:

| | Say in an interview |
|---|---|
| **Argon2id** | First choice today. Built into Node.js since 24.7 |
| **scrypt** | Good too, in Node.js for years |
| **bcrypt** | Older, still fine with a cost of 10 or more (the course uses it). Only the first 72 bytes count |
| SHA-256, MD5 | Never for passwords |

```js
// src/lib/password.js
import { argon2, randomBytes, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const argon2Async = promisify(argon2);
const settings = { memory: 19456, passes: 2, parallelism: 1, tagLength: 32 };   // OWASP, 19 MiB

export async function hashPassword(password) {
  const nonce = randomBytes(16);                              // the salt, new for every user
  const hash = await argon2Async('argon2id', { ...settings, message: password, nonce });
  return `${nonce.toString('hex')}:${hash.toString('hex')}`;
}

export async function isPassword(password, stored) {
  const [nonce, hash] = stored.split(':').map(part => Buffer.from(part, 'hex'));
  const again = await argon2Async('argon2id', { ...settings, message: password, nonce });
  return timingSafeEqual(hash, again);
}
```

**The salt** (here `nonce`) is a random value for every user. Two people with the same password get different hashes, and a ready-made list of hashes is useless. It isn't secret, it's stored next to the hash.

The login compares, and says as little as possible:

```js
// src/users/auth.routes.js
const nobody = await hashPassword('a password that nobody has');

authRoutes.post('/login', async (req, res) => {
  const { email, password } = check(loginBody, req.body);
  const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash +tokenVersion');
  const ok = await isPassword(password, user?.passwordHash ?? nobody);   // the same work either way
  if (!user || !ok) throw new HttpError(401, 'Wrong email or password');
  startSession(res, user);
  res.json({ id: user.id, name: user.name });
});
```

Why hash when the user doesn't exist? Otherwise an unknown email gets its answer at once and a known one after 25 ms, and everybody can find out who has an account here. With this trick both take the same time: 27 ms and 25 ms.

### Common mistakes

- *"We encrypt passwords."* → In an interview say **hash**. It's a test word
- `hash(input) === stored` → with a salt you need the compare function. And `timingSafeEqual`, so that the time tells nothing
- "This email doesn't exist" at login → say "Wrong email or password", always the same

________________________________________________________________________________

## Staying Logged In

**The problem:** HTTP forgets. Every request is a stranger. But nobody wants to send the password 200 times a day.

After the login the server gives out a **token**, and the browser sends it with every request:

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server
    B->>S: POST /login (email, password)
    S->>S: compare the hash
    S-->>B: Set-Cookie with the token, HttpOnly
    B->>S: GET /feed (the cookie goes along by itself)
    S->>S: is the signature right? still valid?
    S-->>B: the feed
```

**A JWT** has three parts with dots between them: `header.payload.signature`. Everybody can **read** the first two, it's only base64. But nobody can **change** them without the secret, because then the signature doesn't fit.

```js
// src/lib/login.js
export function startSession(res, user) {
  const token = jwt.sign({ v: user.tokenVersion }, config.JWT_SECRET, {
    subject: String(user._id), expiresIn: DAY, algorithm: 'HS256',
  });
  res.cookie('token', token, {
    httpOnly: true,                                  // JavaScript in the page can't read it
    secure: config.NODE_ENV === 'production',        // only over HTTPS
    sameSite: 'lax',                                 // not sent with a POST from another site
    maxAge: DAY * 1000,
  });
}

export async function userFromToken(token = '') {
  try {
    const payload = jwt.verify(token, config.JWT_SECRET, { algorithms: ['HS256'] });
    const user = await User.findById(payload.sub).select('+tokenVersion');
    return user?.tokenVersion === payload.v ? user : null;
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) return null;   // wrong, changed or expired
    throw error;                                               // the database is down: a real error
  }
}

export async function requireLogin(req, res, next) {
  const user = await userFromToken(req.cookies.token);
  if (!user) throw new HttpError(401, 'Please log in');
  req.user = user;
  next();
}
```

| Cookie setting | Protects from |
|---|---|
| `httpOnly` | A stolen token. Foreign JavaScript in your page (XSS) can't read it |
| `secure` | Reading along in the café's Wi-Fi. Only over HTTPS |
| `sameSite: 'lax'` | CSRF: another site sends a form to your API, with your user's cookie |

**JWT or session?** The question behind it: where does the server remember who you are?

| | Session | JWT |
|---|---|---|
| The browser holds | A random ID | The data itself, signed |
| The server holds | The data, often in [Redis](https://github.com/berasumitdev/redis-design-patterns/blob/main/Pattern_05_Session_Store.md) | Nothing |
| Each request costs | One look-up | Only calculating |
| Log out, block somebody | Delete it. Works at once | **Not possible** before it ends |

The last line is the important one. My solution above is in between: a `tokenVersion` in the user. Logging out raises it, and all old tokens are worthless:

```js
authRoutes.post('/logout', requireLogin, async (req, res) => {
  await User.updateOne({ _id: req.user._id }, { $inc: { tokenVersion: 1 } });  // old tokens die now
  res.clearCookie('token').sendStatus(204);
});
```

That costs one query per request. I need the user anyway.

**Access and refresh token:** the other common way. A JWT that lives 15 minutes, and a second, long one that lies in the database and can be deleted. The short one is checked without the database. Worth it when many services check tokens.

### Common mistakes

- The token in `localStorage` → every script in the page can read it. One bad package is enough
- `jwt.decode()` instead of `jwt.verify()` → `decode` only reads. I logged in with a token I had signed myself
- A secret like `secret123` in the code → can be guessed, and it's in Git forever. At least 32 random characters, from [the settings](#secrets-and-settings)
- Passwords or private data in the payload → everybody can read it

________________________________________________________________________________

## Folders and Routers

**The problem:** `app.js` has 900 lines, and to change one thing you open five places.

```text
src/
  server.js                  starts everything
  app.js                     middleware and routers
  config.js                  settings, checked once
  lib/                       errors, validate, password, login
  users/                     user.model · auth.routes · user.routes
  requests/                  request.model · request.service · request.routes
  chat/                      message.model · chat
```

**By topic, not by type.** Everything about requests lies in one folder. The other style (`controllers/`, `models/`, `routes/`) is common too. It just makes you jump more.

| Layer | Its job | Knows `req` and `res`? |
|---|---|---|
| **Route** | Check the input, call the service, choose the status | Yes |
| **Service** | The rules: who may do what, what if it happens twice | No. So you can use it in a [cron job](#jobs-at-fixed-times) or a [chat](#a-live-chat) |
| **Model** | The data | No |

An `express.Router` is a small app that you can hang anywhere:

```js
// src/requests/request.routes.js
import { Router } from 'express';
import { z } from 'zod';
import * as service from './request.service.js';
import { check } from '../lib/validate.js';
import { requireLogin } from '../lib/login.js';

export const requestRoutes = Router();
requestRoutes.use(requireLogin);

const id = z.string().regex(/^[0-9a-f]{24}$/, 'not an ID');
const askBody = z.object({ status: z.enum(['interested', 'skipped']) });
const answerBody = z.object({ status: z.enum(['accepted', 'declined']) });

requestRoutes.get('/', async (req, res) => {
  res.json(await service.openRequests(req.user._id));
});
requestRoutes.post('/to/:userId', async (req, res) => {
  const { status } = check(askBody, req.body);
  const request = await service.sendRequest(req.user._id, check(id, req.params.userId), status);
  res.status(201).json({ id: request.id, status: request.status });
});
requestRoutes.patch('/:id', async (req, res) => {
  const { status } = check(answerBody, req.body);
  const request = await service.answerRequest(req.user._id, check(id, req.params.id), status);
  res.json({ id: request.id, status: request.status });
});
requestRoutes.get('/mates', async (req, res) => {
  res.json(await service.matesOf(req.user._id));
});
```

In `app.js` one line is enough: `app.use('/requests', requestRoutes)`.

### Common mistakes

- Rules inside the route → you need them a second time, and copy them
- Seven layers for a small app → route, service, model. More only when it hurts

________________________________________________________________________________

## Indexes for Your Queries

**The problem:** "Who asked me?" is fast with 100 requests. With one lakh, MongoDB reads all of them to find 125.

An **index** is a sorted list of one or more fields, like the index of a book. Ask MongoDB what it really did:

```js
const result = await Request.find({ to: me, status: 'interested' }).explain('executionStats');
result.executionStats.totalDocsExamined;        // how many did it have to read?
```

| Index | Documents read for 125 results | Time |
|---|---|---|
| None | 100,500 | 32 ms |
| `{ to: 1 }` | 251 | 1 ms |
| `{ to: 1, status: 1 }` | **125** | under 1 ms |

The last one is a **compound index**, with two fields. The rule for the order: first the fields with "is exactly", then the one you sort by, then ranges (`$gt`).

It works from left to right, like a phone book. `{ to: 1, status: 1 }` helps for `to`, and for `to` with `status`. **Not for `status` alone.** So `{ to: 1 }` as an extra index is a waste.

For a question with two sides, *"requests that I sent or received"*, each side needs its own index. That's why the model has both `{ to, status }` and `{ from, status }`:

```js
Request.find({ status: 'accepted', $or: [{ from: me }, { to: me }] });
```

### Common mistakes

- An index on every field → each one makes every write slower and takes memory
- Mongoose builds missing indexes at every start. In production switch that off (`autoIndex: false`) and create them yourself, at a quiet time

How an index works inside: [Databases, Part 3](DATABASES.md#how-an-index-works).

________________________________________________________________________________

## References and populate

**The problem:** a request has only the IDs of two people. The page wants names.

First decide where the data lives:

| | Inside the document (embed) | Only the ID (reference) |
|---|---|---|
| Choose it when | It belongs to one parent, and you always read both | Many use it, it changes, or the list has no end |
| For example | The address of a user, the lines of an invoice | The author of a post, the members of a group |
| Reading | One query | Two queries |

`populate` fills a reference. It looks like a join, but it's simply **a second query**:

```js
Request.find({ to: me, status: 'interested' }).populate('from', 'name topics').lean();
//  1. requests.find({ to: … })
//  2. users.find({ _id: { $in: [all the IDs] } })
```

The second argument is important: only `name` and `topics`. Without it you also load the email address, and sooner or later you send it.

The wrong way is a query inside a loop, the **N+1 problem**:

| 125 requests with names | Queries | Time |
|---|---|---|
| A loop with `findById` | 126 | 48 ms |
| `populate` | 2 | 6 ms |

On my laptop the database is next door. With 1 ms of network between them, the loop costs 125 ms more.

### Common mistakes

- *"MongoDB checks the reference."* → It doesn't. If the user is deleted, `from` is `null` after `populate`, and `request.from.name` fails
- `populate` inside `populate` inside `populate` → your data wants a relational database, or another shape

________________________________________________________________________________

## Think First, Then Write the API

**The problem:** the AI writes "send a request" in ten seconds, and it works. With one user, who's nice, and clicks once.

Here's the list I make before I write such an API:

| What if … | Then |
|---|---|
| … the status is `accepted` right away? | Only `interested` and `skipped` are allowed here → `400` |
| … I ask myself? | `400` |
| … the person doesn't exist? | `404` |
| … I ask twice, or click twice? | `409`, and only one is saved |
| … **both of us ask at the same moment?** | Still only one for the two of us |
| … somebody answers a request that isn't theirs? | `404`. They shouldn't even know that it exists |
| … it's already answered? | `404`, nothing changes |

Most people solve "only once" like this, and it's wrong:

```js
if (!(await Request.exists({ from, to }))) await Request.create({ from, to });
```

Between the question and the saving there's time. I called it ten times at once and had **8 documents**. Only the database can decide it, with a **unique index**.

And the direction? `from: A, to: B` and `from: B, to: A` are different for an index. So I save a field `pair`: both IDs, sorted, as one text. Now it's the same for both:

```js
// src/requests/request.service.js
export async function sendRequest(me, to, status) {
  if (me.equals(to)) throw new HttpError(400, "You can't ask yourself");
  if (!(await User.exists({ _id: to }))) throw new HttpError(404, 'No such person');
  try {
    return await Request.create({ from: me, to, status, pair: pairOf(me, to) });
  } catch (error) {
    if (error.code === 11000) throw new HttpError(409, 'There is already a request between you two');
    throw error;
  }
}
```

For the answer, the whole check is **part of the update**: the right ID, sent to me, still open. One step, so nothing can come in between:

```js
export async function answerRequest(me, id, status) {
  const request = await Request.findOneAndUpdate(
    { _id: id, to: me, status: 'interested' },       // the check is part of the update
    { status },
    { returnDocument: 'after' },
  );
  if (!request) throw new HttpError(404, 'No open request with this ID');
  return request;
}
```

The proof is a test in which both ask at the same moment. One gets `201`, the other one `409`: [Testing](#testing).

### Common mistakes

- `if (request.to !== me) return 403` after loading it → works, but in two steps. And it tells a stranger that the ID exists
- Trusting an ID from the body: `{ "from": "…" }` → who you are comes from the login, never from the request

________________________________________________________________________________

## The Feed and Its Pages

**The problem:** the feed shows everybody except me and the people I already decided about. There are a lakh of them, and a phone shows ten.

```js
// src/users/user.routes.js
const feedQuery = z.object({
  after: z.string().regex(/^[0-9a-f]{24}$/).optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

userRoutes.get('/feed', async (req, res) => {
  const { after, limit } = check(feedQuery, req.query);
  const me = req.user._id;
  const mine = await Request.find({ $or: [{ from: me }, { to: me }] }).select('from to').lean();
  const seen = mine.map(r => (r.from.equals(me) ? r.to : r.from));
  const people = await User
    .find({ _id: { $nin: [...seen, me], ...(after && { $lt: after }) } })
    .select(PUBLIC).sort({ _id: -1 }).limit(limit).lean();
  res.json({ people, next: people.length === limit ? people.at(-1)._id : null });
});
```

**Two ways to turn the page:**

| | `skip(90000).limit(20)` | `_id < last one I saw`, `limit(20)` |
|---|---|---|
| Called | Offset | **Cursor** |
| What the database does | Reads 90,000 and throws them away | Jumps there with the index |
| Page 1 | 1.5 ms | 1.5 ms |
| Far down | 28 ms, and more with every page | 1.3 ms |
| New people come in meanwhile | You see somebody twice, or never | Stays right |
| "Jump to page 57" | Possible | Not possible |

Endless scrolling: cursor. A table in an admin page with a few thousand rows: offset is fine.

**The limit of this solution:** `$nin` gets the list of everybody you decided about. With 500 that's nothing. With 50,000 it hurts. Then you need another idea, for example a ready-made list for each user, filled at night.

### Common mistakes

- `limit` straight from the URL → `?limit=1000000`. Set a maximum
- Sorting by a field that isn't unique (like the date) with a cursor → people with the same date get lost. Add `_id` as a second sort field

________________________________________________________________________________

## Connecting the Frontend

**The problem:** the API works in Postman. In the browser you see "blocked by CORS policy".

**The browser** protects its user: a page from `localhost:5173` may not simply read answers from `localhost:3000`. That's another **origin** (protocol, name and port together). Only the server can allow it:

```js
app.use(cors({ origin: config.WEB_URL, credentials: true }));
```

```js
// in the page
await fetch('http://localhost:3000/feed', { credentials: 'include' });    // send the cookie along
```

| | What it means |
|---|---|
| `origin: 'https://studymate.example'` | Exactly this page may read the answers |
| `credentials: true` | … and cookies may come along. Then `origin: '*'` isn't allowed |
| An `OPTIONS` request you didn't write | The **preflight**. Before a `PATCH`, or a `POST` with JSON, the browser asks: may I? |

**In production there's an easier way:** the page and the API under one name, `studymate.example` and `studymate.example/api`. Then there's no CORS at all, and cookies just work: [nginx and pm2](#nginx-and-pm2).

The page for this API, with login, protected routes and tests: [One Bigger Project](https://github.com/berasumitdev/learnings/blob/main/REACTJS.md#episodes-14-to-16-one-bigger-project) in the React notes.

### Common mistakes

- *"CORS protects my API."* → It protects people in browsers. `curl` and Postman don't care. Your protection is the login
- `origin: true` or `*` "so that it works" → now every website may use your user's login
- Fixing it with a browser plugin → works only on your computer

________________________________________________________________________________

# Part 3: Into Production

Season 3 of the course: from your laptop to a real address, with emails, jobs, payments and a live chat. The server setup is checked against the official docs. The code ran.

## From Laptop to Server

**The problem:** the app runs on your laptop. Close the lid, and it's offline for everybody.

You rent a computer that never sleeps. At Amazon it's called **EC2**:

1. **Start an instance:** Ubuntu, a small size, and download the key file (`.pem`). You get it only once.
2. **Security group** (the firewall): open 22 (SSH) **only for your own IP address**, 80 and 443 for everybody. Not 3000, and never 27017.
3. **Connect:** `chmod 400 key.pem`, then `ssh -i key.pem ubuntu@the-address`.
4. **Install** Node.js (the same big version as on your laptop), nginx, git.
5. **Get the code:** `git clone`, then `npm ci`, and build the frontend with `npm run build`.

The built frontend is only files: HTML, CSS, JavaScript. It needs no Node.js, a web server like nginx hands it out. Even simpler is a CDN (Netlify, CloudFront), then your server only has the API.

| Command | When |
|---|---|
| `npm install` | While developing. May change the lock file |
| `npm ci` | On the server and in tests. Installs **exactly** what the lock file says, and fails if something doesn't fit |
| `npm ci --omit=dev` | For the running API. No test tools on the server |

A server like this is a good teacher, but you have to look after updates, backups and full disks yourself. What else AWS offers for running an app: [AWS notes](AWS%20Certified%20Solutions%20Architect%20Associate%20%28SAA-C03%29/study-guide.md). The same thing in a box that runs everywhere: [Docker](https://github.com/berasumitdev/learnings/blob/main/DOCKER.md).

### Common mistakes

- `node app.js` in the terminal, then you close it → the app is gone. You need a [process manager](#nginx-and-pm2)
- The key file or `.env` in Git → treat it as stolen, and make a new one
- The database open to the whole internet → bots find it within hours

________________________________________________________________________________

## nginx and pm2

**The problem:** your app listens on port 3000, people type only a name. It should have HTTPS, hand out the page quickly, and start again after a crash.

```mermaid
flowchart LR
    U["Browser"] -->|"443, HTTPS"| N["nginx"]
    N -->|"/"| F["/var/www/studymate<br/>the built page"]
    N -->|"/api/, /socket.io/"| P["pm2"]
    P --> A["Node.js, port 3000"]
```

**nginx** stands in front (a **reverse proxy**):

```nginx
server {
  server_name studymate.example;
  root /var/www/studymate;
  client_max_body_size 5m;                  # more than that: 413. The default is 1m

  location / {
    try_files $uri /index.html;             # React Router decides what /feed shows
  }
  location /api/ {
    proxy_pass http://127.0.0.1:3000/;      # with the / at the end, /api/feed arrives as /feed
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
  location /socket.io/ {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
  }
}
```

```bash
sudo nginx -t && sudo systemctl reload nginx     # first check the file, then use it
```

Now every request comes from nginx, so `req.ip` is `127.0.0.1` for everybody, and a limit per IP address blocks all people at once. Tell Express that there's one proxy it may trust:

```js
app.set('trust proxy', 1);
```

**pm2** keeps the app running:

| Command | What it does |
|---|---|
| `pm2 start src/server.js --name api -i max` | Start, one process per CPU core |
| `pm2 logs api` · `pm2 monit` | See what's going on |
| `pm2 reload api` | A new version without a gap: one process after the other |
| `pm2 startup`, then `pm2 save` | Start again after a reboot of the server |

pm2 says goodbye with the signal `SIGINT` and waits only **1.6 seconds** before it kills the process. Finish open requests in that time, or raise `--kill-timeout`: [Stopping Cleanly](#stopping-cleanly).

### Common mistakes

- `502 Bad Gateway` → nginx is fine, your app isn't. `pm2 logs`
- The `/` at the end of `proxy_pass` forgotten → your app gets `/api/feed` and answers 404
- `-i max` with data in memory (sessions, counters, rooms) → [every process has its own](#all-cpu-cores)

________________________________________________________________________________

## Domain and HTTPS

**The problem:** nobody types `http://13.234.10.7`. And without HTTPS everybody in the same Wi-Fi can read the cookies.

1. Buy a name.
2. **DNS:** an `A` record says "studymate.example is 13.234.10.7". Give the server a fixed address first (Elastic IP), otherwise it changes when you stop it.
3. **HTTPS:** a certificate proves that the name is yours. It's free from Let's Encrypt:

```bash
sudo certbot --nginx -d studymate.example        # gets it, installs it, renews it by itself
```

| Word | Meaning |
|---|---|
| **DNS** | The phone book: name to address |
| **TTL** | How long others remember the entry. Set it to 5 minutes **before** you move |
| **TLS / SSL** | The encryption in HTTPS |
| **Certificate** | The proof, signed by somebody whom browsers trust. From Let's Encrypt it's valid for 90 days |
| **CDN** (Cloudflare) | Stands in front of your server, keeps copies of files near the user, and takes the first hit of an attack |

Turn on `secure: true` for the cookie now. In my code that happens with `NODE_ENV=production`.

### Common mistakes

- *"I changed DNS, and it doesn't work."* → Others still remember the old entry until its TTL is over
- Cloudflare set to "Flexible" → HTTPS only up to Cloudflare, and plain text from there to your server. Use "Full (strict)"

________________________________________________________________________________

## Sending Emails

**The problem:** your own server can't simply send mails. Gmail and Outlook don't know it and put everything into spam.

So use a service: **Amazon SES** (as in the course), Resend, Postmark. All of them want the same from you:

| Step | Why |
|---|---|
| Prove that the domain is yours | Otherwise anybody could write in your name |
| **SPF, DKIM, DMARC** in the DNS | "These servers may send for me", "this mail is signed by me", "if not, throw it away" |
| Leave the sandbox | New SES accounts may only write to addresses you've proved, 200 mails a day. Ask for more, the answer takes up to four days |
| Listen to bounces and complaints | Writing to dead addresses ruins your reputation |

```js
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2';

const ses = new SESv2Client({ region: 'ap-south-1' });       // no keys in the code

export function sendEmail(to, subject, text) {
  return ses.send(new SendEmailCommand({
    FromEmailAddress: 'StudyMate <hello@studymate.example>',
    Destination: { ToAddresses: [to] },
    Content: { Simple: { Subject: { Data: subject }, Body: { Text: { Data: text } } } },
  }));
}
```

On EC2 give the **instance a role** that may send mails. Then there are no keys that can be stolen.

**Don't let the user wait for it.** The signup is done when the user is saved. The mail can take three seconds, or fail. Put it into a [queue](#jobs-at-fixed-times), or at least catch its error. In my test, one forgotten `await` on a failing mail ended the whole server.

### Common mistakes

- Mail first, then save → the save fails, and somebody gets a welcome mail for an account that doesn't exist
- The test system sends to real people → only send to a list of allowed addresses there

________________________________________________________________________________

## Secrets and Settings

**The problem:** the database address is different on your laptop and on the server. And the password may not be in Git.

Everything that changes between places, and everything secret, comes from **environment variables**:

```text
# .env, only on this computer, and in .gitignore
MONGO_URL=mongodb://127.0.0.1:27017/studymate
JWT_SECRET=use-at-least-32-random-characters
```

```bash
node --env-file=.env src/server.js        # built in. The package dotenv does the same
```

Check them **once, at the start.** Otherwise you notice at night, with the first payment, that a name was missing:

```js
// src/config.js
import { z } from 'zod';

const schema = z.object({
  PORT: z.coerce.number().default(3000),
  MONGO_URL: z.string().startsWith('mongodb'),
  JWT_SECRET: z.string().min(32),
  WEB_URL: z.url().default('http://localhost:5173'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
});

export const config = schema.parse(process.env);   // a missing value stops the start
```

Nobody else reads `process.env`. The rest of the code imports `config`. If something is missing, the program doesn't even start, and it tells you what:

```text
"path": [ "JWT_SECRET" ], "message": "Too small: expected string to have >=32 characters"
```

| File | In Git? |
|---|---|
| `.env` | **No** |
| `.env.example` with names, but without values | Yes. So the next person knows what's needed |

Make a good secret: `node -p "require('node:crypto').randomBytes(32).toString('hex')"`

### Common mistakes

- Pushed a secret by accident → deleting it in the next commit doesn't help, the history keeps it. **Make a new one**
- Secrets in the frontend (`VITE_…`, `NEXT_PUBLIC_…`) → they end up in the JavaScript that everybody downloads
- `if (process.env.DEBUG)` with `DEBUG=false` → everything in there is text, and `'false'` is true

________________________________________________________________________________

## Jobs at Fixed Times

**The problem:** every morning at nine, people should get a mail: "3 people want to learn with you". Nobody sends a request for that.

A **cron job** runs by the clock. Five places, from left to right: minute, hour, day, month, weekday.

| Pattern | When |
|---|---|
| `0 9 * * *` | Every day at 09:00 |
| `*/15 * * * *` | Every 15 minutes |
| `0 9 * * 1` | Mondays at 09:00 |
| `30 2 1 * *` | On the first of the month at 02:30 |

```js
// src/jobs/reminders.js
import cron from 'node-cron';
import { Request } from '../requests/request.model.js';
import { once } from './once.js';

export async function sendReminders(sendEmail) {
  const waiting = await Request.aggregate([
    { $match: { status: 'interested' } },
    { $group: { _id: '$to', count: { $sum: 1 } } },
    { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } },
  ]);
  for (const { user: [user], count } of waiting) {
    await sendEmail(user.email, `${count} people want to learn with you`);
  }
}

export function startReminders(sendEmail) {
  return cron.schedule('0 9 * * *', async ({ date }) => {   // every day at 09:00
    await once(`reminders-${date.toISOString().slice(0, 10)}`, () => sendReminders(sendEmail));
  }, { timezone: 'Asia/Kolkata', noOverlap: true });
}
```

**Say the time zone.** Servers run on UTC, so without it "09:00" comes at 14:30 in India.

**With three servers it runs three times**, and everybody gets three mails. So the first one that writes today's key into the database does the work:

```js
// src/jobs/once.js
import mongoose from 'mongoose';

const Run = mongoose.model('Run', new mongoose.Schema({
  _id: String,                                              // for example "reminders-2026-12-20"
  at: { type: Date, default: Date.now, expires: '90d' },    // MongoDB deletes old ones itself
}));

// runs the work on the first server that asks, and on no other
export async function once(key, work) {
  try {
    await Run.create({ _id: key });
  } catch (error) {
    if (error.code === 11000) return false;                 // another server was faster
    throw error;
  }
  await work();
  return true;
}
```

I let five servers ask at the same moment: one did the work. But if that one crashes in the middle, the rest is lost for today. When that's not good enough, use a queue.

**Cron or queue?**

| | Cron | Queue ([BullMQ](https://github.com/berasumitdev/redis-design-patterns/blob/main/study-guide.md#job-queues), RabbitMQ) |
|---|---|---|
| Starts because | The clock says so | Something happened |
| For | Reports, cleaning up, reminders | A mail after signup, making a PDF, resizing a picture |
| If it fails | You notice tomorrow | It tries again by itself |

They work well together: cron only finds **who** gets a mail, and puts one job per person into the queue.

### Common mistakes

- A job that takes 70 minutes, every hour → two at once. `noOverlap: true`
- The job loads all users into memory → [read them in pieces](#streams)
- No log "started, finished, 412 mails" → it stops in March, and you notice in June

________________________________________________________________________________

## Taking Payments

**The problem:** it's real money. A wrong `if`, and people get the plan for one rupee, or pay twice.

With Razorpay (Stripe works the same way) you never see a card number. Your part is an **order** before and a **proof** after:

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Your server
    participant R as Razorpay
    B->>S: 1. I want the yearly plan
    S->>R: 2. create an order, 299900 paise
    R-->>S: order_1
    S-->>B: order_1
    B->>R: 3. pays in the Razorpay window
    R-->>B: done, with a signature
    R->>S: 4. webhook: payment.captured
    S->>S: 5. is the signature right? then: paid
```

**The price comes from the server.** The browser only says which plan:

```js
// src/payments/order.routes.js
import { Router } from 'express';
import { z } from 'zod';
import { requireLogin } from '../lib/login.js';
import { check } from '../lib/validate.js';
import { Payment } from './webhook.routes.js';

export const orderRoutes = Router();
orderRoutes.use(requireLogin);

const PRICES = { month: 29900, year: 299900 };                  // in paise, and only here
const orderBody = z.object({ plan: z.enum(['month', 'year']) });

orderRoutes.post('/orders', async (req, res) => {
  const amount = PRICES[check(orderBody, req.body).plan];

  const { RAZORPAY_KEY_ID: key, RAZORPAY_KEY_SECRET: secret } = process.env;
  const answer = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString('base64')}`,
    },
    body: JSON.stringify({ amount, currency: 'INR' }),
    signal: AbortSignal.timeout(5000),
  });
  if (!answer.ok) throw new Error(`Razorpay answered ${answer.status}`);

  const { id } = await answer.json();
  await Payment.create({ orderId: id, amount });                // first saved, then shown
  res.status(201).json({ orderId: id, amount, key });           // the key ID is public, the secret isn't
});
```

**Who says that it's paid?** Not the browser: people close it too early, or they lie. The **webhook** does. It's a request from Razorpay's server to yours. Anybody can send you such a request, so check the signature first:

```js
// src/payments/signature.js
import { createHmac, timingSafeEqual } from 'node:crypto';

export function isSignedBy(secret, text, signature = '') {
  const expected = createHmac('sha256', secret).update(text).digest();
  const given = Buffer.from(signature, 'hex');
  return given.length === expected.length && timingSafeEqual(given, expected);
}
```

```js
// src/payments/webhook.routes.js, must come before express.json()
// raw, not json: the signature belongs to the exact bytes that were sent
webhookRoutes.post('/webhooks/razorpay', express.raw({ type: 'application/json' }), async (req, res) => {
  const signature = req.get('X-Razorpay-Signature');
  if (!isSignedBy(process.env.RAZORPAY_WEBHOOK_SECRET, req.body, signature)) return res.sendStatus(400);

  const { event, payload } = JSON.parse(req.body);
  if (event === 'payment.captured') {
    const { order_id, amount } = payload.payment.entity;
    await Payment.updateOne({ orderId: order_id, amount }, { status: 'paid' });   // twice is fine
  }
  res.sendStatus(200);
});
```

| I sent | Result |
|---|---|
| A webhook with a forged signature | `400`, still unpaid |
| The right signature, but only 100 paise | Still unpaid, because the amount is part of the filter |
| The right one | Paid |
| The right one again | `200`, nothing changes |

**After the window closes**, the browser gets `razorpay_payment_id` and `razorpay_signature`. You can check them with the same function, `isSignedBy(keySecret, orderId + '|' + paymentId, signature)`, and show "Thank you" at once. Use the order ID from **your** database.

### Common mistakes

- The amount comes from the browser → somebody changes it to 1
- `PRICES[req.body.plan]` without a check → my first version had this. The plan `"constructor"` passed, because every object has that property
- Money as `299.00` → [never as a decimal number in JavaScript](DATABASES.md#tables-and-types). Count in paise
- Webhooks come twice, late, and in the wrong order. That's normal. So each step must be harmless when it's repeated
- `express.json()` before the webhook → the signature belongs to the exact bytes, not to your parsed object

________________________________________________________________________________

## Live Updates with WebSockets

**The problem:** HTTP only answers questions. The server can't say "you have a new message". So the page would have to ask every second, mostly for nothing.

| | How | Good for |
|---|---|---|
| **Polling** | Ask every 10 seconds | Simple, and often enough: "is my report ready?" |
| **Server-Sent Events** | One answer that never ends. Only from server to browser | Notifications, progress, the text of an AI |
| **WebSocket** | One open line, both can talk | Chat, games, working together in one document |

A WebSocket starts as a normal HTTP request with the header `Upgrade: websocket`. The server says `101`, and from then on the line stays open.

**Socket.IO** is a library on top of it:

| It adds | So that |
|---|---|
| Connecting again by itself | A tunnel or a weak network isn't your problem |
| **Rooms** | You talk to a group: `io.to('room-5').emit('message', …)` |
| Answers to a message (acknowledgements) | The sender knows: it has arrived |
| Falling back to normal requests | It works behind strict company networks, too |

| | Who gets it |
|---|---|
| `socket.emit(…)` | Only this one |
| `io.emit(…)` | Everybody |
| `io.to(room).emit(…)` | Everybody in the room |
| `socket.to(room).emit(…)` | Everybody in the room, except me |

**Several servers:** Asha is connected to server 1, Ravi to server 2. They don't hear each other. You need an **adapter** that passes messages on (usually [Redis Pub/Sub](https://github.com/berasumitdev/redis-design-patterns/blob/main/study-guide.md#pubsub-and-key-events)), and the load balancer has to send each person to the same server every time (**sticky sessions**).

### Common mistakes

- *"Socket.IO is WebSocket."* → It speaks its own language on top. A plain WebSocket client can't talk to it
- WebSockets for everything → a normal request is easier to cache, to test and to secure. Use the open line only for news
- nginx closes a silent line after 60 seconds (`proxy_read_timeout`). Socket.IO sends a small ping more often than that, your own WebSocket code has to do it itself

________________________________________________________________________________

## A Live Chat

**The problem:** "two people write to each other" sounds easy. But: who may join? What if the network is gone for a moment? And who saves it?

The order that works: **check, save, then send.**

```js
// src/chat/message.model.js
import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  _id:  { type: String },                                   // a UUID, made by the sender's app
  pair: { type: String, required: true },
  from: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text: { type: String, required: true, maxlength: 2000 },
}, { timestamps: { createdAt: true, updatedAt: false } });

messageSchema.index({ pair: 1, createdAt: -1 });            // "the last 50 of this chat"

export const Message = mongoose.model('Message', messageSchema);
```

```js
// src/chat/chat.js
export function startChat(httpServer) {
  const io = new Server(httpServer, { cors: { origin: config.WEB_URL, credentials: true } });
  io.engine.use(cookieParser());

  io.use(async (socket, next) => {                          // runs once, when somebody connects
    const user = await userFromToken(socket.request.cookies.token).catch(() => null);
    if (!user) return next(new Error('Please log in'));
    socket.data.me = user._id;
    next();
  });

  io.on('connection', socket => {
    const { me } = socket.data;

    socket.on('open', safe(async ({ mateId }) => {
      const pair = pairOf(me, mateId);
      if (!(await Request.exists({ pair, status: 'accepted' }))) return { error: 'Not your mate' };
      socket.join(pair);                                    // a room: both people, all their devices
      const last = await Message.find({ pair }).sort({ createdAt: -1 }).limit(50).lean();
      return { messages: last.reverse() };
    }));

    socket.on('send', safe(async ({ id, mateId, text }) => {
      const pair = pairOf(me, mateId);
      if (!socket.rooms.has(pair)) return { error: 'Open the chat first' };
      try {
        const message = await Message.create({ _id: id, pair, from: me, text });
        io.to(pair).emit('message', message);               // saved first, then sent
      } catch (error) {
        if (error.code !== 11000) throw error;              // 11000: this message is already saved
      }
      return { ok: true };
    }));
  });
  return io;
}
```

In `server.js`: `startChat(server)`, with the server that `app.listen` gave you.

**What's behind each piece:**

| Question | Answer in the code |
|---|---|
| Who are you? | The same cookie as in the API, checked once when you connect |
| May you talk to this person? | Only with an accepted request, checked when you open the chat |
| Sent twice, because the answer got lost? | The **sender** makes the ID. The second time the database says "I have it" |
| Offline for a minute? | When you're back, the page opens the chat again and gets the last 50 |

**A crash I caused:** I sent a message without data. `({ mateId })` can't be read from nothing, the error was in an `async` function, and **Socket.IO doesn't catch those**. The whole server stopped, for everybody. Express 5 does it for you, here you need your own net:

```js
// Socket.IO doesn't catch errors in async handlers. Without this, one bad message stops the server
const safe = work => async (data, reply) => {
  const answer = typeof reply === 'function' ? reply : () => {};
  try {
    answer(await work(data ?? {}));
  } catch (error) {
    console.error(error);
    answer({ error: 'Something went wrong' });
  }
};
```

The browser's side:

```js
import { io } from 'socket.io-client';

export function openChat(url, mateId, show) {
  const socket = io(url, { withCredentials: true });
  const open = () => socket.emit('open', { mateId }, ({ messages, error }) => show(messages ?? [], error));

  socket.on('connect', open);                               // also after every reconnect
  socket.on('message', message => show([message]));

  return {
    send(text) {
      const id = crypto.randomUUID();                       // the same ID if we have to try again
      return socket.timeout(5000).emitWithAck('send', { id, mateId, text });
    },
    close: () => socket.close(),
  };
}
```

After a reconnect the last 50 messages come again. Keep them in a `Map` by `_id`, then nothing shows twice.

### Common mistakes

- Send first, then save → the save fails, and only one of them ever saw the message
- Trusting `{ from: … }` in the message → who's writing comes from the login
- The check only when connecting → if they're not mates any more, throw them out of the room (`socket.leave`)

________________________________________________________________________________

# Part 4: TypeScript

Not in the course, but in nearly every job ad for Node.js or React. It's JavaScript with one more idea, and this part is the useful 20 percent of it.

## What TypeScript Does, and What It Doesn't

**The problem:** `user.nmae`. JavaScript says nothing, shows `undefined`, and a customer finds it. In a big project you also don't dare to rename anything.

TypeScript is JavaScript **plus types**. A checker reads your code and tells you about the mistake while you type. After that the types are thrown away:

```mermaid
flowchart LR
    A["user.ts"] --> B["tsc checks the types"]
    A --> C["The types are removed"]
    C --> D["JavaScript runs"]
    B -->|"error"| E["Your editor, or the build"]
```

| It finds | It doesn't find |
|---|---|
| Typos, forgotten arguments | Wrong logic: `+` instead of `-` |
| "This can be `null`" | **Wrong data from outside**: a request, a file, another API |
| Every place to change after renaming | Anything behind `any` |

The right column is the important one. At runtime there are **no types**:

```ts
const n: number = JSON.parse('"text"');      // no error anywhere. n is a text
```

**Node.js runs `.ts` files directly** (by default since 22.18, stable since 24.12): `node app.ts`. It only **removes** the types, it doesn't check them. So:

| You want | You do |
|---|---|
| Run it | `node src/server.ts`. No build step |
| Know if the types are right | `npx tsc --noEmit`, in your editor and before every merge |

Because nothing is rewritten, the few TypeScript words that **make code** don't work there: `enum`, `namespace` with code in it, `constructor(private x)`. Use the [short replacements](#unions-and-narrowing). Imports need the full file name: `./user.ts`.

A good `tsconfig.json` for Node.js today:

```json
{
  "compilerOptions": {
    "module": "nodenext",
    "target": "es2024",
    "types": ["node"],
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "allowImportingTsExtensions": true,
    "noEmit": true,
    "skipLibCheck": true
  },
  "include": ["*.ts"]
}
```

| Setting | Why |
|---|---|
| `strict` | All important checks. On by default since TypeScript 6 |
| `noUncheckedIndexedAccess` | `list[7]` may be `undefined`. That's simply true |
| `erasableSyntaxOnly` | Complains about the words that Node.js can't remove |
| `noEmit` | Only check, make no files |

**Versions:** TypeScript 6 is the last one built on JavaScript. Version 7 (July 2026) is a copy of it in Go, and checks big projects 8 to 12 times faster. The language is the same.

### Common mistakes

- *"We use TypeScript, so the input is safe."* → See [Types at the Border](#types-at-the-border)
- *"`node app.ts` would have shown the error."* → It never looks at the types
- `strict: false` "for now" → you get the work, but not the help

________________________________________________________________________________

## Basic Types

**The problem:** beginners write a type on everything. Good code has few of them, at the right places.

```ts
let title: string = 'Clean Code';          // TypeScript sees that by itself. Leave the type out
let pages = 464;                           // number
const tags: string[] = [];                 // an empty list: here you have to say it
let shelf: string | null = null;           // one of the two
let size: 'small' | 'big' = 'small';       // only these two texts
const point: [number, number] = [3, 4];    // a tuple: exactly two numbers

interface Book {
  readonly id: number;                     // can't be changed later
  title: string;
  subtitle?: string;                       // may be missing
  isOld(year: number): boolean;            // a function inside
}

function shorten(text: string, length = 20): string {      // say what goes in. Out: at least for exported functions
  return text.length > length ? text.slice(0, length) + '…' : text;
}

type Compare = (a: Book, b: Book) => number;               // the type of a function
const byTitle: Compare = (a, b) => a.title.localeCompare(b.title);
```

**Where do I write types?** Parameters of functions, objects that many files use, empty lists, and what exported functions return. Nowhere else, TypeScript sees the rest.

| Special type | Means | Use it |
|---|---|---|
| `any` | "Don't check here." It spreads to everything it touches | Never by choice |
| **`unknown`** | "I don't know yet." You have to check before you use it | JSON, `catch`, foreign data |
| `never` | Can't happen | For the [forgotten case](#unions-and-narrowing) |
| `void` | The function gives nothing back | Callbacks |

`any` against `unknown` is the most common question about TypeScript:

```ts
export async function loadName(url: string): Promise<string> {
  const res = await fetch(url);
  const data: unknown = await res.json();                // we don't know what arrives
  if (typeof data === 'object' && data !== null && 'name' in data && typeof data.name === 'string') {
    return data.name;
  }
  throw new Error('The answer has no name');
}

export function messageOf(error: unknown): string {      // in catch, anything can arrive
  return error instanceof Error ? error.message : String(error);
}
```

**`interface` or `type`?** Both describe objects. `interface` can be extended, and a second one with the same name **adds** to it. `type` can do more: unions, tuples, names for functions. Take one rule and keep it. Mine: `interface` for objects, `type` for everything else.

### Common mistakes

- `as User` to silence an error → that isn't a check. You only say "trust me". `JSON.parse('{}') as User` is a lie, and it crashes three functions later
- `user!.name` → the same lie about `null`. Write `if (!user) …`
- `Function`, `Object`, `{}` as a type → allow nearly everything. Write what you need: `(id: string) => void`

________________________________________________________________________________

## Unions and Narrowing

**The problem:** an object with `loading`, `error` and `data` has eight combinations, and five of them are nonsense. What does "loading and error and data" mean?

A **union** says "one of these". Give each one a field with a fixed text, and TypeScript knows which one you have (a **discriminated union**):

```ts
type Ask =
  | { status: 'interested'; from: string }
  | { status: 'accepted'; from: string; since: Date }
  | { status: 'declined'; from: string; reason?: string };

export function describe(ask: Ask): string {
  switch (ask.status) {
    case 'interested': return `${ask.from} wants to learn with you`;
    case 'accepted':   return `Mates since ${ask.since.getFullYear()}`;   // `since` exists only here
    case 'declined':   return ask.reason ?? 'Declined';
    default: {
      const forgotten: never = ask;          // a new status without a case: an error here
      return forgotten;
    }
  }
}
```

Two things happen here. Inside each `case` only the right fields exist. And when somebody adds `status: 'blocked'` next month, the line with `never` becomes an error. **TypeScript shows you every place that you forgot.**

**Narrowing** means: after a check, TypeScript knows more.

```ts
interface Car { wheels: number }
interface Boat { sails: number }

export function show(value: string | number | string[] | Date | null): string {
  if (value === null) return 'nothing';                  // now: string | number | string[] | Date
  if (typeof value === 'number') return value.toFixed(2);
  if (Array.isArray(value)) return value.join(', ');
  if (value instanceof Date) return value.toISOString();
  return value.toUpperCase();                            // only string is left
}

export const parts = (x: Car | Boat): number => ('wheels' in x ? x.wheels : x.sails);

// your own check. `x is Car` tells TypeScript what `true` means
export const isCar = (x: Car | Boat): x is Car => 'wheels' in x;
```

**A list of fixed values, without `enum`.** You need it at runtime (for the check, for the database) and as a type. Write it once:

```ts
export const STATUSES = ['interested', 'skipped', 'accepted', 'declined'] as const;
export type Status = (typeof STATUSES)[number];          // 'interested' | 'skipped' | ...

export const isStatus = (value: string): value is Status =>
  (STATUSES as readonly string[]).includes(value);

// satisfies: checks the shape, and keeps the exact types
export const LABELS = {
  interested: 'Waiting',
  skipped: 'Not now',
  accepted: 'Mates',
  declined: 'Declined',
} satisfies Record<Status, string>;                      // a missing status is an error
```

| Word | What it does |
|---|---|
| `as const` | Keeps the exact values instead of "some text", and makes everything readonly |
| `satisfies` | Checks the shape, but keeps what it knows. `LABELS.blue` is an error, with `: Record<string, string>` it wouldn't be |
| `typeof x` (in a type) | The type of a variable |

### Common mistakes

- `status: string` → then `'acepted'` is fine, too. Write the allowed words
- All fields optional instead of a union → you check `?.` everywhere and never know which case it is

________________________________________________________________________________

## Generics

**The problem:** a function returns the first item of a list. For numbers it's a number, for users a user. With `any` you lose that, and writing it ten times is silly.

A **generic** is a parameter for types. Read `<T>` as "for any type, let's call it T":

```ts
export function first<T>(list: T[]): T | undefined {
  return list[0];
}

export function pick<T extends object, K extends keyof T>(object: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;
  for (const key of keys) result[key] = object[key];
  return result;
}

const user = { id: 7, name: 'Asha', email: 'asha@example.com' };
export const card = pick(user, ['id', 'name']);          // { id: number; name: string }
// pick(user, ['phone'])  → error: "phone" isn't a key of user
```

| You read | It says |
|---|---|
| `<T>` | Some type. TypeScript finds out which one from what you pass |
| `T extends object` | Some type, but it must be an object |
| `keyof T` | One of the keys of T: `'id' \| 'name' \| 'email'` |
| `K extends keyof T` | Some of those keys |
| `T[K]` | The type of that field |

The same in React, a list for every kind of item:

```tsx
import type { ReactNode } from 'react';

interface ListProps<T> { items: T[]; keyOf: (item: T) => string; show: (item: T) => ReactNode }

export function List<T>({ items, keyOf, show }: ListProps<T>) {        // works for every kind of item
  return <ul>{items.map(item => <li key={keyOf(item)}>{show(item)}</li>)}</ul>;
}
```

### Common mistakes

- A generic that's used only once: `function log<T>(x: T): void` → it connects nothing. `unknown` is enough
- `T` promised, anything returned: `function load<T>(url): Promise<T>` → looks safe, but it's only a hidden `as`

________________________________________________________________________________

## Utility Types

**The problem:** a user, a user without ID for creating, a user with only some fields for changing. Three copies, and one gets forgotten.

Keep **one** and make the others from it:

```ts
interface User { id: number; name: string; email: string; bio?: string }

export type Changes = Partial<User>;                     // everything optional
export type Complete = Required<User>;                   // nothing optional
export type Card = Pick<User, 'id' | 'name'>;            // only these
export type NewUser = Omit<User, 'id'>;                  // without these
export type ById = Record<number, User>;                 // { [id]: User }
export type Field = keyof User;                          // 'id' | 'name' | 'email' | 'bio'
export type Frozen = Readonly<User>;                     // can't be changed

async function loadUser() { return { id: 1, name: 'Asha' }; }
export type Loaded = Awaited<ReturnType<typeof loadUser>>;         // { id: number; name: string }
export type Arguments = Parameters<typeof fetch>;                  // what fetch wants
export type Text = NonNullable<User['bio']>;                       // string, without undefined
export type Paid = Extract<'open' | 'paid' | 'closed', 'paid' | 'closed'>;     // 'paid' | 'closed'
```

**Build them yourself**, interviewers like that. You need two ideas. A **mapped type** goes through all keys. A **conditional type** is an `if` for types:

```ts
type MyPick<T, K extends keyof T> = { [Key in K]: T[Key] };
type MyPartial<T> = { [Key in keyof T]?: T[Key] };
type MyReadonly<T> = { readonly [Key in keyof T]: T[Key] };
type MyExclude<T, U> = T extends U ? never : T;
type MyOmit<T, K extends keyof T> = { [Key in MyExclude<keyof T, K>]: T[Key] };
type MyReturnType<F> = F extends (...args: never[]) => infer R ? R : never;
type MyAwaited<T> = T extends Promise<infer Inner> ? MyAwaited<Inner> : T;
type DeepPartial<T> = T extends object ? { [Key in keyof T]?: DeepPartial<T[Key]> } : T;

// a small test for types: Expect only accepts `true`
type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

interface User { id: number; name: string; address: { city: string; pin: number } }

export type Tests = [
  Expect<Same<MyPick<User, 'id'>, Pick<User, 'id'>>>,
  Expect<Same<MyPartial<User>, Partial<User>>>,
  Expect<Same<MyReadonly<User>, Readonly<User>>>,
  Expect<Same<MyOmit<User, 'address'>, { id: number; name: string }>>,
  Expect<Same<MyReturnType<() => Promise<User>>, Promise<User>>>,
  Expect<Same<MyAwaited<Promise<Promise<number>>>, number>>,
];
export const change: DeepPartial<User> = { address: { city: 'Pune' } };
```

Read `MyReturnType` aloud: "Is F a function that returns something? Then call that something R and give me R."

### Common mistakes

- A type that takes ten minutes to understand → your teammates will write `any`. In an app, simple is better. The clever ones belong in libraries

________________________________________________________________________________

## Types at the Border

**The problem:** inside your program the types are right. But data comes in from outside, and nobody checks it: requests, the database, other APIs, `localStorage`.

Check it once, at the border. After that you can trust it everywhere. And write the shape only once, with zod the type **comes from the check**:

```ts
import { z } from 'zod';

export const SignupBody = z.object({
  name: z.string().min(2),
  email: z.email(),
  topics: z.array(z.string()).default([]),
});
export type SignupBody = z.infer<typeof SignupBody>;     // the type comes from the check

export function welcome({ name, topics }: SignupBody): string {
  return `${name} learns ${topics.length} topics`;
}
console.log(welcome(SignupBody.parse(JSON.parse('{"name":"Asha","email":"a@b.in"}'))));
```

```mermaid
flowchart LR
    A["Request, file,<br/>foreign API"] -->|unknown| B["zod checks"]
    B -->|"fits"| C["Your code,<br/>all types are true"]
    B -->|"doesn't fit"| D["400, or an error in the log"]
```

That's the same [validation](#never-trust-the-input) as before. TypeScript just makes it obvious that it was needed.

### Common mistakes

- An `interface` **and** a zod schema for the same thing → after three months they're different. Use `z.infer`
- Checking in every function again → only at the border

________________________________________________________________________________

## TypeScript with Express and React

**The problem:** the language is clear, but what's the type of `req`?

```ts
// Express: teach it about req.user
import express, { type NextFunction, type Request, type Response } from 'express';

interface LoggedIn { id: string; name: string }

declare global {
  namespace Express {
    interface Request { user?: LoggedIn }                // now every handler knows req.user
  }
}

export function requireLogin(req: Request, res: Response, next: NextFunction): void {
  req.user = { id: 'u1', name: 'Asha' };                 // really: from the cookie
  next();
}

export const app = express();

app.get('/books/:id', requireLogin, (req, res) => {
  const { id } = req.params;                             // string, read from the path
  res.json({ id, reader: req.user?.name });
});
```

`req.body` is `any`. That's a hole in the wall, so never use it without [a check](#types-at-the-border).

```tsx
// React
import { useRef, useState, type ChangeEvent, type ReactNode } from 'react';

interface Person { id: string; name: string }

interface SearchProps {
  people: Person[];
  onPick: (person: Person) => void;        // a function from the parent
  children?: ReactNode;                    // anything that can be shown
}

export function Search({ people, onPick, children }: SearchProps) {
  const [text, setText] = useState('');                          // string, seen by itself
  const [picked, setPicked] = useState<Person | null>(null);     // null now, a person later
  const input = useRef<HTMLInputElement>(null);

  const change = (event: ChangeEvent<HTMLInputElement>) => setText(event.target.value);
  const found = people.filter(p => p.name.includes(text));

  return (
    <section>
      <input ref={input} value={text} onChange={change} />
      {found.map(p => (
        <button key={p.id} onClick={() => { setPicked(p); onPick(p); input.current?.focus(); }}>
          {p.name}
        </button>
      ))}
      {picked && <p>You chose {picked.name}</p>}
      {children}
    </section>
  );
}
```

| React | Type |
|---|---|
| Props | An `interface`. `React.FC` isn't needed |
| `children` | `ReactNode` |
| A state that's empty at first | `useState<User \| null>(null)` |
| A ref to an input | `useRef<HTMLInputElement>(null)`, then `input.current?.focus()` |
| An event | `ChangeEvent<HTMLInputElement>`, `SubmitEvent<HTMLFormElement>`, or write the function inline and it's known |

**Moving an old project:** allow both (`allowJs`), rename the files one by one, start with those that import no other file (`utils`), and put `unknown` or a `// TODO` where you don't know. Never everything in one week.

________________________________________________________________________________

## Error Messages You Will Meet

| Message | What it wants to say | What you do |
|---|---|---|
| `'user' is possibly 'null'` (18047) | Think of the empty case | `if (!user) …` |
| `Object is possibly 'undefined'` (2532) | The list may be shorter than you think | Check, or `.at(0)?.` |
| `Type 'string' is not assignable to type 'number'` (2322) | Wrong type | Read it from right to left: wanted is `number` |
| `Property 'name' is missing in type …` (2741) | You forgot a field | Add it, or make it optional |
| `Property 'x' does not exist on type …` (2339) | A typo, or you have to narrow first | Check the name, then the union |
| `Parameter 'x' implicitly has an 'any' type` (7006) | Say what goes in | Give it a type |
| `'error' is of type 'unknown'` (18046) | In `catch` anything can arrive | `error instanceof Error` |
| `… is not assignable to type '"open" \| "done"'` (2345) | `let s = 'open'` is any text | `const`, or `as const` |
| `Type 'Promise<number>' is not assignable to type 'number'` | `await` forgotten | `await` |
| `… is not assignable to type 'never'` | A case is missing in your `switch` | Write that case |

Long messages: **read the last line first.** There's the real reason.

________________________________________________________________________________

## Is This an Error?

With `strict` and `noUncheckedIndexedAccess`. Think first, then open.

**1.**

```ts
interface Point { x: number; y: number }
const big = { x: 1, y: 2, z: 3 };
const a: Point = big;
const b: Point = { x: 1, y: 2, z: 3 };
```

<details>
<summary>Show answer</summary>

`a` is fine, `b` is an error. TypeScript only asks "does it have x and y?" (**structural typing**: the shape counts, not the name). But when you write an object directly, an extra field is probably a typo, so it complains.

</details>

**2.**

```ts
const numbers = [1, 2, 3];
numbers[7].toFixed();
```

<details>
<summary>Show answer</summary>

An error: `Object is possibly 'undefined'`. Without `noUncheckedIndexedAccess` there's none, and the program crashes.

</details>

**3.**

```ts
let status = 'open';
const set = (value: 'open' | 'done') => value;
set(status);
```

<details>
<summary>Show answer</summary>

An error. With `let` it's just `string`, because you could change it. With `const status = 'open'` it works.

</details>

**4.**

```ts
const user = JSON.parse('{}') as { name: string };
user.name.toUpperCase();
```

<details>
<summary>Show answer</summary>

No error from TypeScript, and a crash at runtime. `as` checks nothing.

</details>

**5.**

```ts
const list: readonly number[] = [3, 1, 2];
list.sort();
```

<details>
<summary>Show answer</summary>

An error, because `sort` changes the list. Use `list.toSorted()`. But `readonly` exists only for TypeScript. At runtime nobody stops you, for that you need `Object.freeze`.

</details>

**6.**

```ts
type ToList<T> = T extends unknown ? T[] : never;
const a: ToList<string | number> = ['a', 1];
```

<details>
<summary>Show answer</summary>

An error. A conditional type is done **for each part of the union**: the result is `string[] | number[]`, not a mixed list.

</details>

________________________________________________________________________________

# Part 5: What Interviewers Ask Beyond the Course

A working API is the start. These topics decide if it survives real users. They're also what people with three or more years of experience are asked.

## Several Things at Once

**The problem:** a page needs the user, the orders and the offers. Each takes 300 ms. Written below each other, it takes almost a second.

```js
const user = await load('user');          // 300 ms
const orders = await load('orders');      // 600 ms
const offers = await load('offers');      // 900 ms

const [user, orders, offers] = await Promise.all([load('user'), load('orders'), load('offers')]);   // 300 ms
```

| | If one fails |
|---|---|
| `Promise.all` | You get the error at once. The others go on, but nobody looks at them |
| `Promise.allSettled` | You get all results, each with `status`. For "show what you have" |
| `Promise.any` | The first **good** one wins |
| `Promise.race` | The first one wins, good or bad |

**But not 10,000 at once.** `Promise.all(users.map(sendEmail))` with one lakh users starts one lakh requests in one moment. The other service blocks you, or your memory ends. Set a limit:

```js
// runs `work` for every item, but never more than `limit` at the same time
export async function mapLimit(items, limit, work) {
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await work(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}
```

Every worker takes the next item as soon as it's free. `await mapLimit(users, 10, sendEmail)`. Interviewers love this task, so be able to write it without looking.

### Common mistakes

- `await` in a loop, although the steps don't need each other → slow
- `Promise.all`, although step 2 needs the result of step 1 → wrong
- *"`Promise.all` starts them."* → They start when you **call** the functions. `Promise.all` only waits

________________________________________________________________________________

## When Another Service Is Slow or Down

**The problem:** your API asks a weather service. It usually needs 100 ms. Today it doesn't answer at all, and your requests wait. After a minute thousands are waiting, and **your** app is down, because of them.

**1. Never wait forever.**

```js
export async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(3000) });   // never wait forever
  if (!res.ok) {                                                         // fetch doesn't throw on 500
    const error = new Error(`${url} answered ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}
```

Remember the second line too: `fetch` only throws when there's no connection. A `500` is a normal answer for it.

**2. Try again, but politely.** Wait longer each time, and add some chance. Otherwise 1,000 clients come back in the same second and knock it over again:

```js
import { setTimeout as sleep } from 'node:timers/promises';

export async function retry(work, { tries = 4, firstWait = 200, isWorthIt = () => true } = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await work();
    } catch (error) {
      if (attempt === tries || !isWorthIt(error)) throw error;
      const wait = firstWait * 2 ** (attempt - 1);               // 200, 400, 800 ...
      await sleep(wait / 2 + Math.random() * wait / 2);          // not all at the same moment
    }
  }
}
```

| Try again | Don't |
|---|---|
| Timeout, no connection, `429`, `502`, `503`, `504` | `400`, `401`, `403`, `404`: it will fail again |
| Reading | Creating or paying, unless the other side [recognises doubles](DATABASES.md#doing-it-only-once) |

**3. Stop asking for a while** (a **circuit breaker**). After five failures in a row, answer at once "not available" for 30 seconds. Your app stays fast, and the other one can recover:

```js
// stops calling a service that keeps failing, and tries again after a pause
export function breaker(work, { failures = 5, pause = 30_000 } = {}) {
  let failed = 0, closedUntil = 0;
  return async (...args) => {
    if (Date.now() < closedUntil) throw new Error('Service is resting, try later');
    try {
      const result = await work(...args);
      failed = 0;
      return result;
    } catch (error) {
      if (++failed >= failures) closedUntil = Date.now() + pause;
      throw error;
    }
  };
}
```

**4. Have a plan B.** Yesterday's weather from the [cache](https://github.com/berasumitdev/redis-design-patterns/blob/main/Pattern_01_Cache_Aside.md) is better than an error page.

### Common mistakes

- Every layer tries three times: 3 × 3 × 3 = 27 requests for one click. Only one layer should do it
- A timeout of 30 seconds → nobody waits that long. Take twice the time it normally needs, or a little more

________________________________________________________________________________

## Streams

**The problem:** a file has 552 MB, and the server has 512 MB of memory.

`readFile` takes it all in. A **stream** takes it piece by piece, 64 KB at a time, and forgets each piece after use:

| Counting the lines of a 552 MB file | Memory | Time |
|---|---|---|
| `readFile` | 610 MB | 4.8 s |
| `createReadStream` | **75 MB** | 2.1 s |

```js
import { createReadStream } from 'node:fs';

let lines = 0;
for await (const chunk of createReadStream('big.csv')) {
  for (const byte of chunk) if (byte === 10) lines++;
}
console.log(lines, 'lines,', Math.round(process.memoryUsage().rss / 1e6), 'MB');
```

| Kind | For example |
|---|---|
| **Readable** | A file you read, `req`, the answer of `fetch` |
| **Writable** | A file you write, `res` |
| **Duplex** | Both: a socket |
| **Transform** | In on one side, changed out on the other: gzip |

Put them together like water pipes. `pipeline` also cleans up if one of them breaks:

```js
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { createGzip } from 'node:zlib';

await pipeline(
  createReadStream('big.csv'),
  createGzip(),
  createWriteStream('big.csv.gz'),
);
console.log('done', Math.round(process.memoryUsage().rss / 1e6), 'MB');
```

**Backpressure** is the word they want to hear. Reading is fast, writing to a slow disk isn't. Where does the rest go? Into memory. `write()` returns `false` when it's "full", and then you have to wait for `drain`. I ignored it once: **553 MB** of memory. With waiting: 69 MB. `pipeline` and `for await` do it for you.

**A real job:** import one lakh rows from a CSV file. Read by line, save in portions, remember the bad ones:

```js
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

// reads a big CSV line by line and saves it in portions
export async function importCsv(path, saveMany, size = 1000) {
  const lines = createInterface({ input: createReadStream(path), crlfDelay: Infinity });
  const bad = [];
  let batch = [], saved = 0, lineNo = 0;

  for await (const line of lines) {
    lineNo++;
    if (lineNo === 1 || line.trim() === '') continue;      // the header, or an empty line
    const [name, email] = line.split(',').map(cell => cell.trim());
    if (!name || !email?.includes('@')) { bad.push(lineNo); continue; }
    batch.push({ name, email });
    if (batch.length === size) {
      await saveMany(batch);                               // reading waits while we save
      saved += batch.length;
      batch = [];
    }
  }
  if (batch.length) { await saveMany(batch); saved += batch.length; }
  return { saved, bad };
}
```

| One lakh rows into MongoDB | Time |
|---|---|
| One by one | 130 s |
| In portions of 1,000 (`insertMany`) | **1.4 s** |
| In portions, and it may run twice (`bulkWrite` with upsert) | 5.8 s |

For real CSV files use a library (`csv-parse`): `"Pune, India"` has a comma inside.

### Common mistakes

- `a.pipe(b).pipe(c)` → if `b` fails, `a` and `c` stay open. Use `pipeline`
- An upload through your server into S3 → let the browser send it directly, with a presigned URL
- A list of one lakh objects as one JSON answer → [pages](#the-feed-and-its-pages)

________________________________________________________________________________

## Heavy Calculations

**The problem:** the Excel export calculates for three seconds, and for three seconds [nobody gets an answer](#libuv-waiting-without-blocking).

| Way | When |
|---|---|
| **Do less** | Nearly always the first idea. The database can add up, and you only load what you need |
| **In pieces** | One long loop |
| **Worker thread** | Real calculating, and somebody waits for the result |
| **A job queue and another process** | It takes longer than a few seconds. Answer `202`, "we'll tell you when it's ready" |

**In pieces:** after every 100,000 numbers, let the others run. The longest pause fell from 150 ms to 3 ms:

```js
import { setImmediate as nextRound } from 'node:timers/promises';

export async function sumAll(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += Math.sqrt(numbers[i]);
    if (i % 100_000 === 0) await nextRound();   // let the others run
  }
  return sum;
}
```

**A worker thread** has its own V8 and its own event loop. You send a message in and get a message back:

```js
// use-worker.js
import { Worker } from 'node:worker_threads';

export const countPrimes = limit => new Promise((resolve, reject) => {
  const worker = new Worker(new URL('./worker.js', import.meta.url), { workerData: limit });
  worker.once('message', resolve);
  worker.once('error', reject);
});
```

```js
// worker.js
const result = calculate(workerData);
parentPort.postMessage(result);
```

Counting prime numbers took 1.1 seconds in the worker, and the main thread never paused longer than 5 ms. Starting an empty worker costs about 20 ms, so for many jobs keep a few of them ready (the package `piscina` does that).

**Is it blocked right now?** Measure the delay of the loop. Healthy is a few milliseconds:

```js
import { monitorEventLoopDelay } from 'node:perf_hooks';

const lag = monitorEventLoopDelay({ resolution: 10 });
lag.enable();
setInterval(() => {
  console.log('p50', Math.round(lag.percentile(50) / 1e6), 'ms  max', Math.round(lag.max / 1e6), 'ms');
  lag.reset();
}, 1000).unref();
```

| | Own memory | For |
|---|---|---|
| **Worker thread** | Mostly. Can share a `SharedArrayBuffer` | Calculating |
| **Child process** (`spawn`) | Yes | Other programs: `ffmpeg`, Python |
| **Cluster** | Yes | The [same server](#all-cpu-cores) several times |

### Common mistakes

- A worker for a database query → waiting doesn't need a worker
- A big object back and forth → it's copied each time. Send an ID or a file name

________________________________________________________________________________

## All CPU Cores

**The problem:** the server has eight cores, and your JavaScript uses one.

Start the program several times. Built in, that's the module `cluster`. Today pm2 (`-i max`), Docker or Kubernetes usually do it:

```js
import cluster from 'node:cluster';
import http from 'node:http';
import { availableParallelism } from 'node:os';

if (cluster.isPrimary) {
  const size = Number(process.env.SIZE ?? availableParallelism());
  for (let i = 0; i < size; i++) cluster.fork();
  cluster.on('exit', worker => {
    console.log('worker', worker.id, 'died, starting a new one');
    cluster.fork();
  });
} else {
  let visits = 0;                                          // every process has its own
  http.createServer((req, res) => {
    for (let i = 0; i < 5e6; i++) visits += 0;             // some work for the CPU
    res.end(`worker ${cluster.worker.id}, visit ${++visits}\n`);
  }).listen(3004);
}
```

| | Requests per second |
|---|---|
| 1 process | 217 |
| 4 processes | **697** |

**And now `visits` is wrong.** After 800 requests the highest counter said 203, because every process counts for itself. Everything in memory has this problem:

| In memory | Move it to |
|---|---|
| Sessions | Redis, or a JWT in the cookie |
| Limits per user | [Redis](https://github.com/berasumitdev/redis-design-patterns/blob/main/Pattern_04_Rate_Limiter.md) |
| A cache | Redis, or accept that each has its own |
| Chat rooms | The Socket.IO adapter |
| Cron jobs | [Only one does it](#jobs-at-fixed-times) |
| Uploaded files | S3 |

A server that keeps nothing to itself is called **stateless**. Then you can add a tenth one, or stop one, and nobody notices. That's the whole secret of horizontal scaling.

### Common mistakes

- Four processes with a pool of 100 database connections each → 400 connections. [The database doesn't like that](DATABASES.md#the-connection-pool)
- More processes than cores → no gain for calculating

________________________________________________________________________________

## Memory and Leaks

**The problem:** after three days the app is slow, then it restarts by itself. Nobody changed anything.

A **leak** is memory you don't need any more, but something still points to it. The usual suspects:

| Suspect | Cure |
|---|---|
| A `Map` or an object as a cache, without a limit | A maximum, and a time to live |
| `on(…)` for every request, never `off(…)` | Remove it, or `once` |
| `setInterval` without `clearInterval` | Clear it |
| A closure that holds on to a big object | Take only the part you need |
| A list that "only for debugging" collects requests | Delete it |

This one looks harmless. With 200 MB it was dead after about 9,000 different addresses, `Reached heap limit`:

```js
import http from 'node:http';

const lastResults = new Map();                             // grows forever

http.createServer((req, res) => {
  const result = Array.from({ length: 2000 }, (_, i) => i * Math.random());
  lastResults.set(req.url, result);                        // "a small cache, so it's fast next time"
  res.end(String(result.length));
}).listen(3003);

setInterval(() => {
  const { heapUsed } = process.memoryUsage();
  console.log('heap', Math.round(heapUsed / 1e6), 'MB, entries', lastResults.size);
}, 1000).unref();
```

A cache with a limit, the famous **LRU** (the one that wasn't used for the longest time goes first):

```js
export class SmallCache {
  #map = new Map();                                        // a Map remembers the order of insertion
  constructor(max) { this.max = max; }

  get(key) {
    if (!this.#map.has(key)) return undefined;
    const value = this.#map.get(key);
    this.#map.delete(key);                                 // take it out and put it back:
    this.#map.set(key, value);                             // now it's the newest
    return value;
  }
  set(key, value) {
    this.#map.delete(key);
    this.#map.set(key, value);
    if (this.#map.size > this.max) this.#map.delete(this.#map.keys().next().value);   // the oldest
  }
  get size() { return this.#map.size; }
}
```

**How to find a leak:**

1. Is it one? Watch `heapUsed` over hours. Up and down like teeth is normal. If the **lowest points** rise, it's a leak.
2. `node --inspect src/server.js`, open `chrome://inspect`, tab "Memory", take a heap snapshot.
3. Send 1,000 requests (`npx autocannon localhost:3000/feed`). Take the second snapshot.
4. Choose "Comparison" and sort by what grew. Open it: "Retainers" shows **who holds it**.

On a server: start with `--heapsnapshot-signal=SIGUSR2`, and `kill -USR2` writes a snapshot. The app stands still meanwhile, and the file contains everything, including passwords. Handle it with care.

| `process.memoryUsage()` | |
|---|---|
| `rss` | All memory of the process |
| `heapUsed` | Your objects |
| `external` | Buffers: files, images |

### Common mistakes

- Raising `--max-old-space-size` against a leak → it dies later. Use it only if the program really needs that much
- *"The garbage collector prevents leaks."* → It can't know that you don't need it any more

________________________________________________________________________________

## Crashes: What to Catch

**The problem:** one forgotten `await`, and the whole server stops.

```js
app.post('/orders', async (req, res) => {
  const order = await Order.create({ … });
  sendEmail(order);                              // no await, no catch
  res.status(201).json(order);
});
```

The mail server is down. The order is saved, the user got `201`, and **a moment later the process ends** with code 1. I tried it. Since Node.js 15 that's the rule for every rejected promise that nobody catches.

| Where | Who catches it |
|---|---|
| `throw` or a rejected `await` in an Express 5 route | Express, the error handler |
| A promise without `await` | **Nobody** |
| An error in a `setTimeout` or event callback | **Nobody** |
| An `'error'` event without a listener (streams, sockets) | **Nobody** |
| Socket.IO handlers, cron jobs, queue workers | Depends. Write your own `try`/`catch` |

If it really may run in the background: `sendEmail(order).catch(error => log('mail failed', { error: error.message }))`.

**The last net** is only for the log. After an unknown error nobody knows what's half done, so **stop and let pm2 or Docker start a fresh one:**

```js
process.on('uncaughtException', error => {       // also gets rejected promises nobody caught
  console.error('crash', error);
  process.exit(1);
});
```

### Common mistakes

- `process.on('uncaughtException', () => {})` "so that it never crashes" → now it runs on, with broken data
- `return save()` inside `try` → the `catch` doesn't see the error, you've already left. **`return await save()`** does

________________________________________________________________________________

## Stopping Cleanly

**The problem:** you deploy a new version at noon. The old process is killed, and 40 people get an error in the middle of paying.

Before they kill a process, pm2, Docker and Kubernetes send a signal: "please finish". Listen to it:

```js
// src/server.js
import mongoose from 'mongoose';
import { config } from './config.js';
import { app } from './app.js';

mongoose.set('autoIndex', config.NODE_ENV !== 'production');
await mongoose.connect(config.MONGO_URL, { serverSelectionTimeoutMS: 5000 });

const server = app.listen(config.PORT, error => {
  if (error) throw error;                                       // the port is taken
  console.log(`Listening on port ${config.PORT}`);
});

async function stop(signal) {
  console.log(signal, 'received, finishing open requests');
  setTimeout(() => process.exit(1), 10_000).unref();            // the last way out
  setInterval(() => server.closeIdleConnections(), 100).unref();   // lines kept open for reuse
  await new Promise(done => server.close(done));                // no new requests, finish the open ones
  await mongoose.disconnect();
}
process.once('SIGTERM', stop);
process.once('SIGINT', stop);
```

1. **No new requests**, finish the open ones.
2. **Close the idle lines.** Browsers and nginx keep connections open to use them again. Without this, my server waited 3.5 seconds for nothing. With it: 0.6.
3. **Close the database.** Then there's nothing left to wait for, and the program ends by itself.
4. **A last way out** after ten seconds, if something hangs.

| Who | Signal | Waits before it kills |
|---|---|---|
| pm2 | `SIGINT` | 1.6 seconds (`--kill-timeout`) |
| `docker stop` | `SIGTERM` | 10 seconds |
| Kubernetes | `SIGTERM` | 30 seconds |
| Ctrl + C | `SIGINT` | Doesn't |

**A health check** belongs to it: a route like `/health` that answers 200. The load balancer asks it every few seconds, and only sends people to servers that answer.

### Common mistakes

- `CMD npm start` in Docker → the signal goes to npm, and your app may never hear it. Write `CMD ["node", "src/server.js"]`
- `/health` asks the database, too → the database is slow for a moment, and all servers are thrown out at once

________________________________________________________________________________

## Logs You Can Search

**The problem:** "It didn't work yesterday at about four." You have 2 million lines like `error!!` and `here 2`.

Three rules: **one line is one JSON object**, every line has a **level and time**, and all lines of one request have the **same ID**. But you don't want to pass that ID through 20 functions. `AsyncLocalStorage` remembers it for you, across every `await`:

```js
import { AsyncLocalStorage } from 'node:async_hooks';
import { randomUUID } from 'node:crypto';

const request = new AsyncLocalStorage();

export function withRequestId(req, res, next) {
  request.run({ id: req.get('X-Request-Id') ?? randomUUID() }, next);
}
export function log(message, data = {}) {
  const line = { time: new Date().toISOString(), requestId: request.getStore()?.id, message, ...data };
  console.log(JSON.stringify(line));
}
```

```json
{"time":"2026-12-20T09:12:44.120Z","requestId":"5f0c…","message":"order saved","orderId":"812"}
```

Send the ID along in the answer (`X-Request-Id`). The user tells it to support, and you find all lines in seconds. In real projects take **pino**: it's fast and can do levels.

| Level | For |
|---|---|
| `error` | Somebody has to do something |
| `warn` | Strange, but it goes on |
| `info` | What happened: started, order paid, job done |
| `debug` | Only while searching |

**Three kinds of watching**, they like to ask that: **logs** (what happened?), **metrics** (how many, how fast?), **traces** (where did the time go, across all services?).

### Common mistakes

- Passwords, tokens, whole bodies in the log → logs are copied to many places
- An `error` for every wrong password → soon nobody looks at errors any more

________________________________________________________________________________

## Testing

**The problem:** you change the feed and break the login. You notice it when somebody writes to you.

| Kind | Tests | How many |
|---|---|---|
| **Unit** | One function, nothing around it | Many, for tricky rules |
| **Integration** | The real API with a real (test) database | The most useful ones for a backend |
| **End to end** | The browser clicks through the app | Few: login, pay |

Node.js has its own test runner. `node --test` finds and runs them. This test is the proof for [two requests at the same moment](#think-first-then-write-the-api):

```js
// api.test.js, shortened
before(async () => {
  await mongoose.connect(process.env.MONGO_URL);               // a database only for tests
  await mongoose.connection.dropDatabase();
  await Promise.all([User.init(), Request.init()]);            // wait for the indexes
  server = app.listen(0);                                      // any free port
});

test('two requests at the same moment: only one is saved', async () => {
  const a = await signup('Anil'), b = await signup('Bela');
  const both = await Promise.all([
    a.call('POST', `/requests/to/${b.id}`, { status: 'interested' }),
    b.call('POST', `/requests/to/${a.id}`, { status: 'interested' }),
  ]);
  assert.deepEqual(both.map(r => r.status).sort(), [201, 409]);
});
```

**Mocks** replace what you don't want to touch in a test: the clock, the network, the mail service.

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { retry } from './retry.js';
import { getJson } from './call-api.js';

test('tries three times, then gives up', async t => {
  const work = t.mock.fn(async () => { throw new Error('down'); });
  await assert.rejects(retry(work, { tries: 3, firstWait: 1 }), /down/);
  assert.equal(work.mock.callCount(), 3);
});

test('a 503 is an error with the status in it', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response('', { status: 503 }));   // no real request
  await assert.rejects(getJson('https://example.com/prices'), { status: 503 });
});

test('a whole day passes in a moment', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const work = t.mock.fn();
  setTimeout(work, 24 * 60 * 60 * 1000);
  t.mock.timers.tick(24 * 60 * 60 * 1000);
  assert.equal(work.mock.callCount(), 1);
});
```

**What do I test first?** Money, logins, rights ("can Ravi see Asha's data?"), and every bug you fix: first a test that fails, then the fix.

### Common mistakes

- Mocking the database → then you test your idea of the database. A real one in Docker finds the missing index
- Tests that need each other's data → alone they fail. Each test makes its own
- 100 % coverage as a goal → says which lines ran, not whether the result was right

________________________________________________________________________________

## Security Checklist

| Attack | Looks like | Protection |
|---|---|---|
| **Broken access control**, the most common one | `GET /orders/124`, and it's somebody else's | Put the owner into every query: `{ _id: id, userId: me }` |
| **Injection** | `{"$gt": ""}`, `' OR 1=1` | [Check the input](#never-trust-the-input), parameters in SQL |
| **Guessing passwords** | 10,000 logins per minute | A limit per address **and** per account |
| **XSS** | `<script>` in a name | React escapes it. No `dangerouslySetInnerHTML`. `helmet` sets the headers |
| **CSRF** | Another page sends a form with your cookie | `sameSite: 'lax'`, only JSON, right CORS settings |
| **Path traversal** | `/files/..%2F.env` | `res.sendFile(name, { root })`, never `path.join` with input |
| **SSRF** | "Load the picture from http://169.254.169.254/…" | Only addresses on your own list. Not the internal network |
| **ReDoS** | 28 letters, and a regular expression calculates for 1.5 seconds | No `(a+)+`. Limit the length first |
| **Prototype pollution** | `{"__proto__": {"isAdmin": true}}` into a self-made deep merge | No self-made merge of input. zod, `structuredClone`, `Map` |
| **Poisoned package** | An update of a small package steals your keys | The [next topic](#npm-without-surprises) |

Two of them, shown for real. I asked a small server for `/files/..%2Fsecret.env`:

| The route | Answer |
|---|---|
| `fs.readFile(path.join('uploads', req.params.name))` | `200`, with the secret inside |
| `res.sendFile(req.params.name, { root: 'uploads' })` | `403` |

And the limit for the login:

```js
import { rateLimit } from 'express-rate-limit';

export const limitLogin = rateLimit({
  windowMs: 15 * 60_000,             // 15 minutes
  limit: 10,                         // ten tries per IP address
  skipSuccessfulRequests: true,      // only wrong ones count
});
```

After ten wrong passwords: `429`. With several servers it needs Redis behind it, otherwise each one counts alone.

### Common mistakes

- *"My IDs can't be guessed, so I don't check the owner."* → IDs are in links, logs and screenshots
- The check only in the frontend (the button is hidden) → the route is still open

________________________________________________________________________________

## npm Without Surprises

**The problem:** your app has 12 packages. `node_modules` has 400, written by people you've never heard of. Each of them may do what your app may do.

| In `package.json` | Allows |
|---|---|
| `"5.3.0"` | Exactly this one |
| `"~5.3.0"` | 5.3.x: only fixes |
| `"^5.3.0"` (the default) | 5.x.x: fixes and new features. For `^0.3.1` only 0.3.x |

Version numbers mean **big.small.fix**: a new big number may break your code, the others shouldn't.

**`package-lock.json`** remembers the exact version of all 400. It belongs in Git. `npm ci` installs exactly that.

| Protection | |
|---|---|
| Do I need it at all? | `fetch`, `node --test`, `--watch`, `--env-file`, `crypto.randomUUID()` are built in |
| Who uses it, who looks after it? | Look at the repository, the last update, the open problems |
| Don't take the newest at once | `npm config set min-release-age 7`: only versions that are at least a week old. A poisoned one is usually found by then |
| No surprise programs | `npm ci --ignore-scripts`. Packages may run a program while installing, and that's the favourite way in |
| Known holes | `npm audit`. Think before you run `audit fix --force`, it installs new big versions |

### Common mistakes

- Deleting the lock file "because of a conflict" → you get 400 new versions at once. Run `npm install` to repair it
- `dependencies` or `devDependencies`? → Does the running server need it? Then the first one

________________________________________________________________________________

# Part 6: Write It Yourself

In many interviews you write 20 lines while somebody watches. These tasks come up again and again. Reading the solution teaches you almost nothing here, so set a timer, write it in an empty file, and only then open the answer.

| Task | Minutes | What they look at |
|---|---|---|
| [Debounce and Throttle](#debounce-and-throttle) | 10 | Closures, timers, passing the arguments on |
| [Your Own Promise.all](#your-own-promiseall) | 15 | Order of the results, first error, empty list |
| [Promisify](#promisify) | 5 | Callback with the error first |
| [Remember the Result](#remember-the-result) | 15 | Two calls at the same moment, errors |
| [An Event Emitter](#an-event-emitter) | 15 | Leaving while it's running |
| [A Tiny Express](#a-tiny-express) | 25 | Do you understand `next`? |
| [A Router](#a-router) | 15 | Paths with parameters |
| [A Rate Limiter](#a-rate-limiter) | 20 | Time without a timer |
| [A Job Queue](#a-job-queue) | 20 | Never more than n at once |
| [Compare and Copy Deeply](#compare-and-copy-deeply) | 20 | Recursion, `null`, dates, circles |
| [Read a Path Safely](#read-a-path-safely) | 10 | `'a[0].b.c'` |

Four more are already in the text: [`mapLimit`](#several-things-at-once), [`retry` and the circuit breaker](#when-another-service-is-slow-or-down), and the [LRU cache](#memory-and-leaks). Write those without looking, too.

**While you write, talk:** say what you understood, ask about the edge cases ("what if the list is empty?"), write the simple version first, then try it with two examples.

## Debounce and Throttle

Somebody types in a search field. **Debounce:** call the function only when nobody has typed for 300 ms. **Throttle:** while scrolling, call it at most once every 300 ms.

<details>
<summary>Show answer</summary>

```js
export function debounce(work, wait) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => work(...args), wait);
  };
}

export function throttle(work, wait) {
  let last = -Infinity;
  return (...args) => {
    const now = Date.now();
    if (now - last < wait) return;
    last = now;
    work(...args);
  };
}
```

Both remember something between calls, that's the closure. `debounce` starts the clock again with every call. `throttle` looks at when it last ran.

**They ask next:** "And the last call of a throttle gets lost?" Yes, here it does. If it matters (the final scroll position), start a timer for the rest of the time.

</details>

## Your Own Promise.all

Takes a list of promises or values. Gives back all results in the right order, or the first error.

<details>
<summary>Show answer</summary>

```js
export function promiseAll(items) {
  return new Promise((resolve, reject) => {
    const results = [];
    let open = 0;
    for (const [i, item] of [...items].entries()) {
      open++;
      Promise.resolve(item).then(value => {
        results[i] = value;                      // keep the order, not the arrival
        if (--open === 0) resolve(results);
      }, reject);                                // the first error wins
    }
    if (open === 0) resolve(results);            // an empty list
  });
}
```

Three traps: `results.push` gives the order of arrival, not of the list. An empty list must end at once. And normal values are allowed, that's why `Promise.resolve(item)`.

</details>

## Promisify

Old functions want a callback `(error, result)`. Make a function that returns a promise.

<details>
<summary>Show answer</summary>

```js
export const promisify = fn => (...args) =>
  new Promise((resolve, reject) => {
    fn(...args, (error, result) => (error ? reject(error) : resolve(result)));
  });
```

Node.js has it built in: `util.promisify`.

</details>

## Remember the Result

`memoize(loadUser)`: for the same ID, load only once. Also if ten people ask at the same moment.

<details>
<summary>Show answer</summary>

```js
export function memoize(work) {
  const known = new Map();
  return key => {
    if (!known.has(key)) {
      const result = Promise.resolve(work(key)).catch(error => {
        known.delete(key);                       // don't remember a failure
        throw error;
      });
      known.set(key, result);                    // the promise, not the value
    }
    return known.get(key);
  };
}
```

The trick: remember the **promise**, not the value. Then the second one waits for the same work. With the value, all ten would start, because nothing is there yet (that's the [cache stampede](https://github.com/berasumitdev/redis-design-patterns/blob/main/Pattern_08_Cache_Stampede.md)). And an error must not stay.

**They ask next:** "It grows forever?" Right. Add a limit and a time to live.

</details>

## An Event Emitter

`on`, `once`, `off`, `emit`.

<details>
<summary>Show answer</summary>

```js
export class Emitter {
  #handlers = new Map();

  on(name, handler) {
    if (!this.#handlers.has(name)) this.#handlers.set(name, new Set());
    this.#handlers.get(name).add(handler);
    return () => this.off(name, handler);        // call it to stop listening
  }
  once(name, handler) {
    const stop = this.on(name, (...args) => { stop(); handler(...args); });
    return stop;
  }
  off(name, handler) {
    this.#handlers.get(name)?.delete(handler);
  }
  emit(name, ...args) {
    for (const handler of [...(this.#handlers.get(name) ?? [])]) handler(...args);   // a copy: handlers may leave
  }
}
```

`once` removes itself while `emit` is still going through the list. That's why `emit` goes through a copy.

</details>

## A Tiny Express

`app.use(fn)`, `next()`, and error handlers with four parameters. This one shows whether you understood middleware.

<details>
<summary>Show answer</summary>

```js
export function createApp() {
  const steps = [];
  return {
    use: step => steps.push(step),
    async handle(req, res) {
      let i = 0;
      async function next(error) {
        const step = steps[i++];
        if (!step) { if (error) throw error; return; }
        const isErrorHandler = step.length === 4;
        if (Boolean(error) !== isErrorHandler) return next(error);      // not for us: skip it
        try {
          await (error ? step(error, req, res, next) : step(req, res, next));
        } catch (thrown) {
          await next(thrown);
        }
      }
      await next();
    },
  };
}
```

`next` is just: "call the next function in the list". With an error it skips everything that doesn't have four parameters, and without one it skips the error handlers. `await next()` lets a function do something **after** the others, for example measure the time.

</details>

## A Router

`add('GET', '/books/:id', handler)`, then `find('GET', '/books/5')` gives the handler and `{ id: '5' }`.

<details>
<summary>Show answer</summary>

```js
export class Router {
  #routes = [];

  add(method, path, handler) {
    this.#routes.push({ method, parts: path.split('/').filter(Boolean), handler });
  }
  find(method, path) {
    const parts = path.split('/').filter(Boolean);
    for (const route of this.#routes) {
      if (route.method !== method || route.parts.length !== parts.length) continue;
      const params = {};
      const fits = route.parts.every((part, i) => {
        if (!part.startsWith(':')) return part === parts[i];
        params[part.slice(1)] = decodeURIComponent(parts[i]);
        return true;
      });
      if (fits) return { handler: route.handler, params };
    }
    return null;
  }
}
```

**They ask next:** "And with 10,000 routes?" Then a tree instead of a list: one level per part of the path (a trie).

</details>

## A Rate Limiter

At most 10 requests at once, then one new one every second. Per user.

<details>
<summary>Show answer</summary>

```js
// `size` requests at once, then `perSecond` new ones every second
export function rateLimiter({ size, perSecond, now = Date.now }) {
  const buckets = new Map();
  return key => {
    const time = now();
    const bucket = buckets.get(key) ?? { tokens: size, time };
    const refill = ((time - bucket.time) / 1000) * perSecond;
    bucket.tokens = Math.min(size, bucket.tokens + refill);
    bucket.time = time;
    const allowed = bucket.tokens >= 1;
    if (allowed) bucket.tokens -= 1;
    buckets.set(key, bucket);
    return allowed;
  };
}
```

That's a **token bucket**: a bucket with tokens, every request takes one, and they come back with time. No timer is needed. You calculate how many came back since the last request. `now` as a parameter makes it testable without waiting.

**They ask next:** "And with three servers?" Then the buckets belong in [Redis](https://github.com/berasumitdev/redis-design-patterns/blob/main/Pattern_04_Rate_Limiter.md).

</details>

## A Job Queue

`new JobQueue(2)`: `add(work)` returns a promise, but never more than two run at once.

<details>
<summary>Show answer</summary>

```js
export class JobQueue {
  #waiting = [];
  #running = 0;
  constructor(limit) { this.limit = limit; }

  add(work) {
    return new Promise((resolve, reject) => {
      this.#waiting.push({ work, resolve, reject });
      this.#start();
    });
  }
  #start() {
    if (this.#running >= this.limit || this.#waiting.length === 0) return;
    const { work, resolve, reject } = this.#waiting.shift();
    this.#running++;
    Promise.try(work).then(resolve, reject).finally(() => {
      this.#running--;
      this.#start();                             // one is free, take the next
    });
  }
}
```

Different from `mapLimit`: new work can come at any time. `Promise.try` also catches a `throw` from a function that isn't async.

</details>

## Compare and Copy Deeply

`deepEqual(a, b)` and `deepClone(value)`.

<details>
<summary>Show answer</summary>

```js
export function deepEqual(a, b) {
  if (Object.is(a, b)) return true;                                     // also NaN
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length
    && keys.every(key => Object.hasOwn(b, key) && deepEqual(a[key], b[key]));
}

export function deepClone(value, seen = new Map()) {
  if (typeof value !== 'object' || value === null) return value;
  if (value instanceof Date) return new Date(value);
  if (seen.has(value)) return seen.get(value);                          // a circle
  const copy = Array.isArray(value) ? [] : {};
  seen.set(value, copy);
  for (const key of Object.keys(value)) copy[key] = deepClone(value[key], seen);
  return copy;
}
```

Say that you know the easy way, too: `structuredClone(value)` is built in, and understands `Map`, `Set`, dates and circles. `JSON.parse(JSON.stringify(x))` makes texts out of dates and loses `undefined`.

</details>

## Read a Path Safely

`getIn(user, 'address[0].city', 'unknown')`.

<details>
<summary>Show answer</summary>

```js
export function getIn(object, path, otherwise) {
  const keys = path.replace(/\[(\w+)\]/g, '.$1').split('.').filter(Boolean);   // "a[0].b" → a, 0, b
  let value = object;
  for (const key of keys) value = value?.[key];
  return value ?? otherwise;
}
```

</details>

________________________________________________________________________________

# Part 7: Real Problems

Stories like these are the best part of an interview. Read the problem, close your eyes, and decide what **you** would do first. Then open the answer.

## Eight Cases

**1. Every day at eleven the whole API is slow for a minute. The CPU is at 100 percent on one core. The database is bored.**

<details>
<summary>Show answer</summary>

One core at 100 percent means: your JavaScript is calculating and blocks the loop. Look in the log for what starts at eleven. Here it was an export: 5 lakh rows loaded, turned into one huge text.

Fix: read the rows in pieces and [stream](#streams) them into the file. Better still, do it in a [separate process](#heavy-calculations) through a queue and send a link when it's ready. Measure the [delay of the loop](#heavy-calculations), so you see it next time before the users do.

</details>

**2. The memory grows by 50 MB per hour. Every second night the app restarts.**

<details>
<summary>Show answer</summary>

A leak. Don't raise the limit. Take two [heap snapshots](#memory-and-leaks) with load in between and compare them. Usually it's a `Map` without a limit, a listener added per request, or a timer nobody clears. Until you find it, a planned restart at night is all right, but write down that it's a bandage.

</details>

**3. Since you have three servers, every customer gets the reminder three times.**

<details>
<summary>Show answer</summary>

The cron job runs on each server. Either [the first one wins](#jobs-at-fixed-times) with a unique key in the database, or the job runs outside of the app (one container just for jobs). Also make the sending itself safe: save "reminder for user 5 on the 20th" with a unique key before you send.

</details>

**4. Your API needs a price from another company. Since this morning they answer after 40 seconds, and your whole API is dead.**

<details>
<summary>Show answer</summary>

No timeout. All requests wait for them, with open connections and memory. Now: a [timeout](#when-another-service-is-slow-or-down) of two seconds and the last known price from a cache. Then a circuit breaker, so you don't even ask while they're down. And only this one feature may fail, not the login.

</details>

**5. With every deployment a few people get an error.**

<details>
<summary>Show answer</summary>

The old process is killed in the middle of their requests. [Listen to the signal](#stopping-cleanly), take no new requests, finish the open ones. And the new version must be ready **before** the old one goes: `pm2 reload` instead of `restart`, with several processes.

</details>

**6. The log is full of `Cannot set headers after they are sent to the client`.**

<details>
<summary>Show answer</summary>

Two answers for one request. Look for a missing `return`:

```js
if (!user) res.status(404).json({ error: 'Not found' });
res.json(user);                          // runs, too
```

Or `next()` was called after the answer. Or a timeout already answered. In newer code `throw new HttpError(404, …)` avoids the whole thing.

</details>

**7. An Excel sheet with 1 lakh customers has to go into the database. With 500 rows it worked, now the request breaks off after a minute.**

<details>
<summary>Show answer</summary>

Three problems: the request takes too long (nginx gives up after 60 seconds), each row is saved alone (130 seconds), and if it breaks off in the middle, nobody knows what's in.

Save the file, answer `202` with the ID of a job, and work through it in the background: read [by line](#streams), save 1,000 at a time as upserts with a unique key (so it may run again), collect the bad rows with their line numbers. The page asks for the progress. The same case with SQL: [1 Lakh Rows](DATABASES.md#case-1-an-excel-file-with-1-lakh-rows).

</details>

**8. "It works on my computer." On the server: `Cannot find module './User.model.js'`.**

<details>
<summary>Show answer</summary>

Your Mac or Windows doesn't care about capital letters in file names, Linux does. The file is called `user.model.js`.

The same family: another Node.js version (write it into `.nvmrc` and `engines`), `npm install` instead of `npm ci`, a package that's only in `devDependencies`, a missing setting (that's why [config.js](#secrets-and-settings) checks at the start), and `localhost` inside Docker, which means the container itself.

</details>

________________________________________________________________________________

## Twelve Questions

For every piece of Node.js code that an AI (or a tired colleague) gives you:

| Ask | Otherwise |
|---|---|
| 1. Who may call this? Is the owner in the query? | Ravi reads Asha's orders |
| 2. Is every input checked, with a maximum? | Login without a password, 200 MB of text |
| 3. Which fields go out? | The password hash is in the answer |
| 4. What if it's called twice? At the same moment? | Two orders, eight requests |
| 5. Does every promise have an `await` or a `catch`? | The server stops |
| 6. Does every call to the outside have a timeout? | Their problem becomes yours |
| 7. Does something grow without end? | A crash after three days |
| 8. Does something calculate for long, or end in `Sync`? | Everybody waits |
| 9. Is there a query inside a loop? | 126 queries instead of 2 |
| 10. Is there a limit for lists? Does the filter have an index? | Fine with 50 rows, dead with 5 lakh |
| 11. Does it still work with four processes? | Wrong counters, three mails |
| 12. What does the user see when it fails, and what do I see? | "Something went wrong", for both |

________________________________________________________________________________

## Review This File

An AI wrote it, and it "works". Find at least ten problems before you open the answer. I ran it, and the attacks below really succeeded.

```js
import express from 'express';
import fs from 'node:fs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

const app = express();
app.use(express.json());
const User = mongoose.model('BadUser', new mongoose.Schema({ email: String, password: String, role: String }));
const Order = mongoose.model('BadOrder', new mongoose.Schema({ userId: String, total: Number }));
const sendMail = async to => { throw new Error('mail server is down'); };
const visits = {};

app.post('/signup', async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

app.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email, password: req.body.password });
  if (!user) res.status(401).json({ error: 'Wrong email or password' });
  const token = jwt.sign({ id: user._id }, 'secret123');
  res.json({ token });
});

app.get('/orders/:id', async (req, res) => {
  const { id: userId } = jwt.decode(req.headers.authorization);
  visits[userId] = [...(visits[userId] ?? []), new Date()];
  res.json(await Order.findById(req.params.id));
});

app.post('/orders', async (req, res) => {
  const { id: userId } = jwt.decode(req.headers.authorization);
  const order = await Order.create({ userId, total: req.body.total });
  sendMail(userId);
  res.status(201).json(order);
});

app.get('/terms', (req, res) => {
  res.send(fs.readFileSync('./terms.html', 'utf8'));
});

app.listen(3000);
```

<details>
<summary>Show answer</summary>

| Line | Problem | What I could do |
|---|---|---|
| `User.create(req.body)` | Takes every field | Sign up with `"role": "admin"` |
| `password: String` | Saved as plain text | Whoever sees the database has all passwords |
| `res.json(user)` | Sends everything back | The password was in the answer |
| `findOne({ email, password })` | No check that they're texts | Logged in with `{"$gt": ""}` for both |
| No `return` before `res.status(401)` | Runs on: `user._id` of `null` | Two answers, an error in the log every time |
| `'secret123'` | In the code, and easy to guess | Make my own tokens |
| `jwt.sign` without `expiresIn` | Valid forever | A stolen token never ends |
| **`jwt.decode`** | Doesn't check the signature | A token I signed myself was accepted |
| `visits[userId]` | Grows without end, for every request | [Memory full](#memory-and-leaks) |
| `Order.findById(id)` | Not asked: whose order? | Read every order |
| `total: req.body.total` | The price from the browser | An order of minus 500 |
| `sendMail(userId)` without `await` or `catch` | The mail server is down | **The whole server stopped** |
| `readFileSync` in a route | Blocks everybody | Read it once, at the start |
| No index on `userId` and `email` | Reads everything, allows the same email twice | Two accounts, slow login |
| No error handler, no `limit`, no log | | You learn about it from your users |

</details>

________________________________________________________________________________

# Part 8: Revision Sheet

For the evening before an interview. If a line surprises you, click back to its topic.

## What Do I Use?

| I want to | Use | Topic |
|---|---|---|
| Do three things at the same time | `Promise.all` | [Several Things at Once](#several-things-at-once) |
| Do 10,000 things | `mapLimit(list, 10, work)` | [Several Things at Once](#several-things-at-once) |
| Calculate for long | A worker, or a queue | [Heavy Calculations](#heavy-calculations) |
| Read a huge file | A stream, `pipeline` | [Streams](#streams) |
| Do something later, that must not get lost | A job queue | [Jobs at Fixed Times](#jobs-at-fixed-times) |
| Do something every night | Cron, and only on one server | [Jobs at Fixed Times](#jobs-at-fixed-times) |
| Make sure that it happens only once | A unique index | [Think First](#think-first-then-write-the-api) |
| Count likes | `$inc`, never read and save | [Reading and Changing Data](#reading-and-changing-data) |
| Check input | zod, at the door | [Never Trust the Input](#never-trust-the-input) |
| Store a password | Argon2id or scrypt | [Passwords](#passwords) |
| Stay logged in | A token in an `httpOnly` cookie | [Staying Logged In](#staying-logged-in) |
| Page through a long list | A cursor | [The Feed](#the-feed-and-its-pages) |
| Tell the browser something | SSE. If both talk: WebSocket | [WebSockets](#live-updates-with-websockets) |
| Use all cores | Several processes, nothing in memory | [All CPU Cores](#all-cpu-cores) |
| Find a leak | Two heap snapshots | [Memory and Leaks](#memory-and-leaks) |
| Know the type of foreign data | `unknown`, then zod | [Types at the Border](#types-at-the-border) |

________________________________________________________________________________

## Numbers to Remember

| | |
|---|---|
| Threads in the pool | 4, at most 1,024 |
| One piece of a file stream | 64 KB |
| Delay of the event loop: healthy, bad | A few ms, more than 100 ms |
| A password hash should take | Tens of milliseconds, with a lot of memory |
| bcrypt | Cost 10 or more, and only 72 bytes count |
| A token | 15 minutes with a refresh token, or days with a version you can raise |
| Secret for a JWT | At least 32 random characters |
| Body limit in Express / nginx | 100 KB / 1 MB |
| Timeout for another service | 1 to 3 seconds |
| nginx waits for an answer | 60 seconds |
| pm2, Docker, Kubernetes wait at a stop | 1.6, 10, 30 seconds |
| Unique index broken in MongoDB | Error 11000 |
| Biggest document in MongoDB | 16 MB |
| Status: not logged in, not allowed, conflict, too many | 401, 403, 409, 429 |

________________________________________________________________________________

## Commonly Confused Pairs

| This | and this | The difference |
|---|---|---|
| Concurrent | Parallel | Many things are under way · many things are calculated at the same moment |
| `setImmediate` | `process.nextTick` | After this round of I/O · before everything else. The names are the wrong way round |
| Thread pool | Connection pool | 4 threads of libuv · open lines to the database |
| Worker thread | Cluster | Helps with calculating · several copies of the server |
| `module.exports` | `exports` | What goes out · only a second name for it |
| `spawn` | `exec` | Gives the output as a stream · collects it, with a limit |
| Authentication, 401 | Authorization, 403 | Who are you? · May you do that? |
| Hash | Encryption | One way · back with the key |
| `jwt.verify` | `jwt.decode` | Checks the signature · only reads |
| `httpOnly` | `secure` | JavaScript can't read it · only over HTTPS |
| XSS | CSRF | Foreign code in your page · a foreign page uses your cookie |
| PUT | PATCH | Everything new · only some fields |
| Debounce | Throttle | After it's quiet · at most every 300 ms |
| Offset | Cursor | Skip 90,000 · go on after this one |
| `populate` | Embedding | A second query · all in one document |
| Monolith | Microservices | One deployment · many |
| `interface` | `type` | Objects, can be added to · anything, also unions |
| `unknown` | `any` | Check first · don't check |
| `as` | `satisfies` | "Trust me" · "check me" |
| `readonly` | `Object.freeze` | Only for the checker · for real, at runtime |

________________________________________________________________________________

## Interview Questions

Say your answer aloud **before** you open it. Two or three sentences are enough, and one number or one story of your own makes it good.

### How Node.js works

<details>
<summary>1. What happens when a request comes in?</summary>

The operating system tells libuv that there's data on a connection. In the poll phase the event loop calls Node's HTTP code, which builds `req` and `res` and calls my handler. The handler starts a database query and goes back to the loop at its first `await`. While we wait, other requests run. When the answer is there, the rest of my function runs and sends the response.

</details>

<details>
<summary>2. Why is one thread enough for thousands of users?</summary>

Because a web server mostly waits, for the database or other services. Waiting is done by the operating system and needs no thread. 1,000 requests that each waited three seconds were all done after 3.3 seconds in my test. It stops working as soon as one request calculates for long.

</details>

<details>
<summary>3. What blocks the event loop, and how do you find it?</summary>

Long loops, `JSON.parse` of huge texts, `Sync` functions, bad regular expressions. I measure the delay with `monitorEventLoopDelay`, and record a CPU profile with `node --inspect` or `--cpu-prof` to see which function it is.

</details>

<details>
<summary>4. <code>setTimeout 0</code>, <code>setImmediate</code>, <code>nextTick</code>, promises: in which order?</summary>

First the normal code. Then `nextTick`, then promises. Then the loop: timers, I/O, `setImmediate`. In the main file timeout and immediate can change places. Inside an I/O callback immediate is always first.

</details>

<details>
<summary>5. What's the thread pool for?</summary>

For work that has no "tell me when it's ready" in the operating system: files, `dns.lookup`, and for calculating in C++: `scrypt`, `argon2`, zlib. It has four threads by default. The network doesn't use it.

</details>

<details>
<summary>6. <code>require</code> or <code>import</code>?</summary>

`require` loads while the code runs and gives back `module.exports`. `import` is the standard: all files are connected before anything runs, it allows `await` at the top, and bundlers can remove what nobody uses. Both load a file only once and keep it. New projects: `import`.

</details>

<details>
<summary>7. What is a stream, and what is backpressure?</summary>

Data in pieces instead of all at once. Counting lines in a 552 MB file took 75 MB of memory instead of 610. Backpressure means: the writer says "wait, I'm full". If you ignore that, everything piles up in memory. `pipeline` takes care of it.

</details>

<details>
<summary>8. Worker threads, child processes, cluster?</summary>

A worker is for calculating inside the same process. A child process starts another program. Cluster starts the same server several times, so that all cores are used. For normal waiting you need none of them.

</details>

<details>
<summary>9. How does garbage collection work?</summary>

What nobody can reach any more is removed. New objects live in a small space that's cleaned often and quickly. What survives twice moves to the old space, which is cleaned rarely. So a leak is always something that's still reachable, like an entry in a global `Map`.

</details>

<details>
<summary>10. How would you use Node.js for something heavy, like making a PDF?</summary>

Not in the request. The API saves a job and answers 202. A separate worker process takes it from the queue, makes the PDF, puts it into S3 and marks it as done. The page asks for the state or gets a message. If it fails, the queue tries again.

</details>

### Express and APIs

<details>
<summary>11. What is middleware?</summary>

A function with `req`, `res` and `next` between the request and the answer. It can look, change, stop, or go on with `next()`. The order matters: body parser, then login, then the route, and the error handler last.

</details>

<details>
<summary>12. How do you handle errors in Express?</summary>

I throw errors with a status, like `new HttpError(404)`. One handler with four parameters at the end makes the answer out of it. Unknown errors give a 500 with a neutral text, and the details go to the log. Express 5 passes on rejected promises by itself, in version 4 you needed a wrapper.

</details>

<details>
<summary>13. How do you log people in?</summary>

Compare the password with its Argon2 hash, always with the same error and the same time. Then a signed token in a cookie with `httpOnly`, `secure` and `sameSite`. The server checks the signature with every request. In the token there's a version number. Logging out raises it in the database, and all old tokens are worthless.

</details>

<details>
<summary>14. JWT or sessions?</summary>

A session is one look-up per request and can be ended at once. A JWT needs no look-up, but it's valid until it ends. For one web app I'd take sessions, or a JWT with a version check. For many services that all have to check who you are, short JWTs plus a refresh token.

</details>

<details>
<summary>15. Why not <code>localStorage</code> for the token?</summary>

Every script in the page can read it, also one from a poisoned package. An `httpOnly` cookie can't be read by JavaScript. Then I have to think about CSRF, and `sameSite=lax` solves most of that.

</details>

<details>
<summary>16. What is CORS?</summary>

A rule in the browser. A page may only read answers from another origin if that server allows it with a header. It protects the user, not my API. With `curl` it doesn't exist. I allow exactly my page, with credentials. Under one domain I don't need it.

</details>

<details>
<summary>17. Somebody clicks "pay" twice. What do you do?</summary>

Switching off the button is nice, but not safe. The browser sends a unique key with the order. In the database that key has a unique index. The second request breaks on it and gets the first result back.

</details>

<details>
<summary>18. How do you build pages for one million rows?</summary>

With a cursor: `_id` smaller than the last one I've seen, sorted, limit 20. It uses the index and is as fast on page 5,000 as on page 1. With `skip` the database reads everything before it: 28 ms instead of 1.3 in my test. Skip is only better if people have to jump to a page number.

</details>

<details>
<summary>19. How do you limit requests?</summary>

A limit per user or address, for logins a strict one, with 429 as the answer. With several servers the counters have to be in Redis, otherwise each server allows the full number.

</details>

<details>
<summary>20. How do you version an API?</summary>

Adding fields breaks nobody, so I try that first. If I have to remove or change something, I make `/v2` and keep `/v1` until the old apps are gone. That's important with mobile apps, because people don't update.

</details>

### Data

<details>
<summary>21. When MongoDB, when SQL?</summary>

SQL as soon as things are connected, money is involved, or people want reports. MongoDB if I read and write one thing as a whole, and its shape differs: a catalogue, articles, settings. "We use Node.js" is no reason for either.

</details>

<details>
<summary>22. Embed or reference?</summary>

Embed if it belongs to one parent, is read with it, and stays small. Reference if many use it, if it changes on its own, or if the list never ends. Chat messages don't belong inside a user document.

</details>

<details>
<summary>23. What's a compound index, and does the order matter?</summary>

An index over several fields, sorted by the first, then the second. It helps from left to right: `{to, status}` is good for `to`, and for `to` with `status`, not for `status` alone. First equal, then sort, then range.

</details>

<details>
<summary>24. What's the N+1 problem?</summary>

One query for a list, then one for every row. With 125 rows I had 126 queries and 48 ms. With `populate`, a join or `$in` it was two queries and 6 ms. You find it by counting the queries per request.

</details>

<details>
<summary>25. Two people send each other a request at the same moment. How do you get only one?</summary>

Looking first and then saving doesn't work, in my test eight got through. I save both IDs sorted in one field with a unique index. The second one gets error 11000, and I make a 409 out of it.

</details>

### Production

<details>
<summary>26. How do you deploy without an interruption?</summary>

Several processes. The new one starts and says that it's healthy, then the old one gets a signal, takes no new requests, finishes the open ones, closes the database and ends. Changes to the database must work with the old and the new code at the same time.

</details>

<details>
<summary>27. The API got slow. Where do you look?</summary>

First: everything, or one route? Since when, and what was deployed then? Then CPU: if one core is at 100 percent, it's my JavaScript. If the CPU is bored, we're waiting: slow queries, the connection pool, another service. I look at the slowest requests in the log before I change anything.

</details>

<details>
<summary>28. What do you do with an uncaught exception?</summary>

Log it and stop. Nobody knows what's half done. pm2 or Docker starts a fresh process. Because there are several, the users hardly notice. Then I fix the cause, it's always a bug.

</details>

<details>
<summary>29. Where do secrets go?</summary>

Into environment variables, from a secret store or a role on AWS. Never into Git, never into the frontend. At the start the program checks that everything is there. If one gets out, it's replaced, not just deleted.

</details>

<details>
<summary>30. How do you make sure that a payment is real?</summary>

The browser can't tell me. The payment service sends a webhook, and I check its signature over the raw bytes with my secret. I compare the amount with my own order, and setting it to "paid" twice does no harm.

</details>

<details>
<summary>31. How does a chat work with two servers?</summary>

Each server only knows its own connections. So each message goes through Redis to all servers (the Socket.IO adapter), and each one passes it to its own people. The message is saved first, with an ID from the sender, so sending it again makes no double.

</details>

<details>
<summary>32. How do you test an API?</summary>

Mostly with integration tests: the real app, a real test database, real requests. I check the normal way, the rights, and what happens at the same moment. Only foreign services are replaced. Unit tests for tricky rules.

</details>

### TypeScript

<details>
<summary>33. What does TypeScript give you, and what not?</summary>

It finds typos, forgotten cases and `null` before running, and makes renaming safe. It doesn't check anything at runtime. Data from outside needs a real check, for example with zod, and the type can come from that check.

</details>

<details>
<summary>34. <code>any</code>, <code>unknown</code>, <code>never</code>?</summary>

`any` switches the checking off, and it spreads. `unknown` can be anything, but I have to check before I use it. `never` can't happen. I use it at the end of a `switch`, so a forgotten case becomes an error.

</details>

<details>
<summary>35. What's a discriminated union?</summary>

Several object types with one common field, like `status`, with a different fixed text in each. After checking the field, TypeScript knows which one it is and which other fields exist. I use it for states: loading, error, ready.

</details>

<details>
<summary>36. What are generics for?</summary>

When the type that goes in decides the type that comes out. `first<T>(list: T[]): T | undefined` works for every list and keeps the type. With `extends` I can demand something: `K extends keyof T` allows only real keys.

</details>

<details>
<summary>37. How would you move a JavaScript project to TypeScript?</summary>

Step by step. `allowJs` on, rename file by file, beginning with small ones that import nothing else. `strict` from the first day for new files. The checker runs before every merge, so it can't get worse. The borders, API and database, first, because there it helps most.

</details>

<details>
<summary>38. <code>interface</code> or <code>type</code>?</summary>

For objects both work. An interface can be extended and added to, libraries need that. A type can do unions and everything else. It's more important that the team does it the same way.

</details>

### Your own stories

Nobody can write these for you. Prepare four, each in about a minute: **what was the problem, what did you do, what came out, what would you do differently today.**

<details>
<summary>39. Tell me about something slow that you made fast.</summary>

With numbers, before and after. And how you **found** the cause. That's more interesting than the fix.

</details>

<details>
<summary>40. Tell me about a bug in production.</summary>

How did you notice it, what did you do in the first ten minutes, and what did you change so that it can't come back? Don't blame anybody.

</details>

<details>
<summary>41. Tell me about a decision that you'd make differently now.</summary>

Everybody has one. Explain why it was right with what you knew then.

</details>

<details>
<summary>42. Do you use AI for coding? How do you check the result?</summary>

An honest yes is fine. Then show that you're in charge: the [twelve questions](#twelve-questions), tests for the edge cases, and one example where the AI was wrong and you noticed.

</details>

________________________________________________________________________________

## Where to Go Deeper

| | |
|---|---|
| The event loop, from the people who make Node.js | [nodejs.org: The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) |
| What blocks, and what to do | [nodejs.org: Don't Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop) |
| Express | [expressjs.com: Best practices for production](https://expressjs.com/en/advanced/best-practice-performance.html) |
| Mongoose | [mongoosejs.com: Guide](https://mongoosejs.com/docs/guide.html) |
| Security, one page per topic | [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/) |
| TypeScript | [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) |
| Types as puzzles | [Type Challenges](https://github.com/type-challenges/type-challenges) |
| The next step: design whole systems | [Databases: The Scaling Ladder](DATABASES.md#the-scaling-ladder) · [Redis patterns](https://github.com/berasumitdev/redis-design-patterns) |
