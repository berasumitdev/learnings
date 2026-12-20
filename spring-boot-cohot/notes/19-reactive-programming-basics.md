# Module 19: Reactive Programming Basics

> **Created:** December 2026 · **Tested on:** Java 21, Project Reactor 2026.0 (Spring Boot 4.2.0). All outputs are real.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 18: Threads, Async and Scheduling](18-threads-async-and-scheduling.md) · **Next:** [Module 20: WebFlux and Virtual Threads](20-webflux-and-virtual-threads.md)

**How to read this doc**

Normal code is a phone call: you ask and wait on the line. Reactive code is a message: you say **what should happen when the answer comes**, and go on with something else. So your code builds a **plan**, and nothing happens until somebody subscribes to it. If you know Promises in JavaScript, you know half of it. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 19.1 Introduction | [Why Reactive](#why-reactive), [The Four Parts](#the-four-parts) |
| 19.2 Reactor, Flux and Mono | [Mono and Flux](#mono-and-flux), [Nothing Happens Until You Subscribe](#nothing-happens-until-you-subscribe) |
| 19.3 Operators | [Changing Values](#changing-values), [flatMap and Its Family](#flatmap-and-its-family), [Putting Streams Together](#putting-streams-together), [Which Thread?](#which-thread), [Backpressure](#backpressure) |
| 19.4 Error handling | [Errors](#errors) |

## Contents

- **[Part 1: The Idea](#part-1-the-idea)**
  - [Why Reactive](#why-reactive)
  - [The Four Parts](#the-four-parts)
  - [Mono and Flux](#mono-and-flux)
  - [Nothing Happens Until You Subscribe](#nothing-happens-until-you-subscribe)
- **[Part 2: Operators](#part-2-operators)**
  - [Changing Values](#changing-values)
  - [flatMap and Its Family](#flatmap-and-its-family)
  - [Putting Streams Together](#putting-streams-together)
  - [Errors](#errors)
- **[Part 3: Below the Surface](#part-3-below-the-surface)**
  - [Which Thread?](#which-thread)
  - [Backpressure](#backpressure)
  - [Testing and Finding Errors](#testing-and-finding-errors)
- **[Part 4: Practice and Revision](#part-4-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: The Idea

## Why Reactive

**The problem:** 5,000 people have a chat window open. Each one needs a thread that does nothing but wait. 5,000 threads are about 5 GB for stacks.

| | One thread per request | Reactive (event loop) |
|---|---|---|
| Threads | One for each request | One per CPU core, for **all** requests |
| While waiting | The thread sleeps | The thread does something for others |
| Code | Line after line, easy to read | A chain of steps |
| Debugging | Normal stack trace | Harder |
| One blocking call | Costs one thread | **Stops hundreds of requests** |

Node.js works like the right side. If you know its event loop, you know the idea.

**The honest answer for 2026:** since Java 21 there are [virtual threads](20-webflux-and-virtual-threads.md#virtual-threads). They give you most of this with normal code. Reactive is still good for **streams** (live prices, chat, server-sent events), for backpressure, and where it's already used: Spring Cloud Gateway, WebClient, streaming answers from Spring AI. So it's worth knowing, and not the first choice for a CRUD app.

________________________________________________________________________________

## The Four Parts

**Reactive Streams** is a small standard with four interfaces. Reactor, RxJava and others follow it.

```mermaid
sequenceDiagram
    participant S as Subscriber
    participant P as Publisher
    S->>P: subscribe()
    P-->>S: onSubscribe(subscription)
    S->>P: request(2)
    P-->>S: onNext("Dune")
    P-->>S: onNext("Emma")
    S->>P: request(1)
    P-->>S: onNext("Ulysses")
    P-->>S: onComplete()   or   onError(e)
```

| Interface | Role |
|---|---|
| `Publisher` | Has data (`Mono`, `Flux`) |
| `Subscriber` | Wants data |
| `Subscription` | The connection: `request(n)` and `cancel()` |
| `Processor` | Both at once. In Reactor you use `Sinks` |

After `onComplete` or `onError` **nothing more comes**.

________________________________________________________________________________

## Mono and Flux

| Type | Values | Compare with |
|---|---|---|
| `Mono<Book>` | 0 or 1 | `Optional`, `CompletableFuture` |
| `Flux<Book>` | 0 to many, also endless | `List`, `Stream` |
| `Mono<Void>` | Only "done" | `void` |

```java
Mono.just("Dune");
Mono.empty();                                        // nothing. null is not allowed!
Mono.error(new IllegalStateException("no"));
Mono.fromCallable(() -> slowMethod());               // runs at subscribe
Mono.defer(() -> Mono.just(Instant.now()));          // decide at subscribe

Flux.just("Dune", "Emma");
Flux.fromIterable(list);
Flux.range(1, 5);
Flux.interval(Duration.ofSeconds(1));                // 0, 1, 2, … forever
```

**`Stream` or `Flux`?** A `Stream` pulls from data that's already there, and blocks. A `Flux` gets data when it arrives, perhaps in an hour.

### Common mistakes

- `Mono.just(repository.load())` → **`load()` runs immediately**, before anybody subscribes. Use `fromCallable`.

________________________________________________________________________________

## Nothing Happens Until You Subscribe

```java
Flux<String> f = Flux.just("Dune", "Emma")
        .map(t -> { System.out.println("map " + t); return t.toUpperCase(); });
System.out.println("nothing has run yet");
f.subscribe(v -> System.out.println("got " + v));
```

```
nothing has run yet
map Dune
got DUNE
map Emma
got EMMA
```

A `Flux` is a recipe, not a meal. Subscribe twice, and it's cooked twice (**cold**).

In a WebFlux app **you never call `subscribe()` yourself.** You return the `Mono`, and Spring subscribes.

| | Cold | Hot |
|---|---|---|
| Picture | Film on demand: from the beginning for everybody | Live TV: you see it from now on |
| Examples | Database query, HTTP call | Prices, chat, `Sinks` |

### Common mistakes

- `repository.save(book);` on its own line → **nothing is saved**, and no error comes. The result must be part of the chain you return.

________________________________________________________________________________

# Part 2: Operators

## Changing Values

| Operator | Does |
|---|---|
| `map(f)` | Change each value |
| `filter(p)` | Keep some |
| `take(n)`, `skip(n)` | The first n, without the first n |
| `collectList()` | `Flux<T>` → `Mono<List<T>>` |
| `reduce(f)` | One result at the end: `[1,2,3,4]` → `10` |
| `scan(f)` | Every step on the way: `1, 3, 6, 10` |
| `buffer(3)` | In groups: `[1,2,3] [4,5,6] [7]` |
| `switchIfEmpty(mono)`, `defaultIfEmpty(v)` | If nothing came |
| `doOnNext(f)`, `doOnError(f)`, `doFinally(f)` | Only look, for logging |
| `distinctUntilChanged()` | Only when it changes |

### Common mistakes

- `switchIfEmpty(loadFromBackup())` → **the method is called anyway**, even if it isn't needed. `switchIfEmpty(Mono.defer(() -> loadFromBackup()))`.
- Returning `null` in `map` → **`NullPointerException`.** Use `mapNotNull`, or `flatMap` with `Mono.empty()`.

________________________________________________________________________________

## flatMap and Its Family

**The problem:** for each order you need the customer, and that's a `Mono` again. With `map` you'd get `Flux<Mono<Customer>>`.

**`map`** for a normal value. **`flatMap`** when the function returns a `Mono` or `Flux`.

**What about the order?** I sent 30, 20, 10, and each takes that long:

| Operator | Result | Works at the same time? |
|---|---|---|
| `flatMap` | `[10, 20, 30]`, whoever is ready | Yes (up to 256) |
| `flatMapSequential` | `[30, 20, 10]` | Yes, and then puts them in order |
| `concatMap` | `[30, 20, 10]` | **No**, one after the other |
| `switchMap` | Only the newest, cancels the old one | For searches while typing |

### Common mistakes

- `flatMap` over 10,000 items with an HTTP call each → **256 calls at once.** Give it a limit: `flatMap(this::load, 10)`.
- *"`flatMap` keeps the order."* → **No.** You only see it when the times differ, for example in production.

________________________________________________________________________________

## Putting Streams Together

| Operator | Result | Use |
|---|---|---|
| `Mono.zip(a, b)` | Waits for both, starts both at once | Price + rating |
| `Flux.merge(a, b)` | `[A0, B0, A1, B1]`, as they come | Several live sources |
| `Flux.concat(a, b)` | `[A0, A1, B0]`, first a, then b | Order matters |
| `a.then(b)` | Waits for a, forgets its value, then b | Save, then read |

```java
Mono<String> page = Mono.zip(price, rating, (p, r) -> p + " / " + r);      // 200 ms + 200 ms = measured 213 ms
```

### Common mistakes

- One part of `zip` is empty → **the result is empty**, and the other value is lost. Give it a `defaultIfEmpty`.

________________________________________________________________________________

## Errors

**The problem:** `try/catch` around a chain catches nothing, because the work happens later.

An error is a signal. It goes down the chain and **ends the stream**. I tried `8 / i` for `4, 2, 0, 1`:

| Operator | Result | Meaning |
|---|---|---|
| (nothing) | `2, 4`, then the error | |
| `onErrorReturn(-1)` | `[2, 4, -1]` | A fixed value |
| `onErrorResume(e -> other)` | `[2, 4, 100, 200]` | Plan B |
| `onErrorMap(e -> new …)` | `2, 4`, then your own exception | A better error |
| `onErrorContinue(…)` | `[2, 4, 8]` | Skips the bad one. **Avoid it**, it has strange side effects |
| `retry(2)` | Starts again, at most 2 times | All values from the start |
| `timeout(Duration)` | `TimeoutException` | Never wait forever |

```java
client.rate("INR", "USD")
        .timeout(Duration.ofSeconds(2))
        .retryWhen(Retry.backoff(2, Duration.ofMillis(50)).filter(e -> e instanceof RatesDownException))
        .onErrorResume(e -> Mono.just(lastKnownRate));
```

**One bad item shouldn't stop all others?** Handle the error **inside** `flatMap`:

```java
orders.flatMap(order -> process(order).onErrorResume(e -> { log.warn("Order {} failed", order.id(), e); return Mono.empty(); }))
```

### Common mistakes

- `onErrorReturn` at the very end of a long chain → **hides every bug as "-1".** Put it next to the call that may fail, and name the exception type.

________________________________________________________________________________

# Part 3: Below the Surface

## Which Thread?

Reactor doesn't start threads by itself. It runs where you subscribe, unless you say something else.

| Scheduler | For |
|---|---|
| `Schedulers.parallel()` | Calculating. One thread per core |
| `Schedulers.boundedElastic()` | **Blocking calls** (JPA, files, old libraries) |
| `Schedulers.single()` | One thread for small jobs |

| Operator | Affects |
|---|---|
| `subscribeOn(x)` | The **source**, and all up to the next `publishOn`. The place in the chain doesn't matter |
| `publishOn(x)` | Everything **after** it |

```java
Flux.just(1)
        .doOnNext(i -> print("before"))                  // boundedElastic-1
        .publishOn(Schedulers.parallel())
        .doOnNext(i -> print("after"))                   // parallel-2
        .subscribeOn(Schedulers.boundedElastic())
```

**A blocking call you can't avoid:**

```java
Mono.fromCallable(() -> oldLibrary.load(id)).subscribeOn(Schedulers.boundedElastic());
```

### Common mistakes

- `.block()` in reactive code → **`block()/blockFirst()/blockLast() are blocking, which is not supported in thread parallel-1`.** Return the `Mono` instead.

________________________________________________________________________________

## Backpressure

**The problem:** the database sends 100,000 rows per second, the client reads 100.

The subscriber says how much it wants: `request(n)`. The publisher may not send more. In my test I asked for 2, got 2, and only after the next `request(1)` came the third.

You rarely call it yourself. WebFlux, R2DBC and WebClient do it.

**What if the source can't wait**, such as a price feed?

| Operator | Does |
|---|---|
| `onBackpressureBuffer(1000)` | Keep up to 1,000, then error |
| `onBackpressureDrop()` | Throw new ones away |
| `onBackpressureLatest()` | Keep only the newest. Good for prices |
| `limitRate(100)` | Ask in portions of 100 |

**Sending your own events** into a stream:

```java
Sinks.Many<String> sink = Sinks.many().multicast().onBackpressureBuffer();
sink.asFlux().subscribe(…);
sink.tryEmitNext("price changed");          // all subscribers get it
```

________________________________________________________________________________

## Testing and Finding Errors

```java
StepVerifier.create(flux)
        .expectNext(10, 30, 50)
        .verifyComplete();                                    // without verify…() the test checks nothing!

StepVerifier.withVirtualTime(() -> Flux.interval(Duration.ofHours(1)).take(2))
        .expectSubscription()
        .thenAwait(Duration.ofHours(2))                       // two hours in a few milliseconds
        .expectNext(0L, 1L)
        .verifyComplete();
```

| To find errors | |
|---|---|
| `.log()` | Prints each signal: subscribe, request, next |
| `.checkpoint("load order")` | Puts this text into the stack trace |
| `ReactorDebugAgent` | Better stack traces for all |

________________________________________________________________________________

# Part 4: Practice and Revision

## Build It Yourself

1. **Warm-up.** From 10 book titles: only those longer than 4 letters, in capitals, as one list.
2. **Order.** Load 5 books with different waiting times, with `flatMap`, `concatMap` and `flatMapSequential`. Print order and total time.
3. **Page.** Price, rating and stock at the same time with `zip`. The rating fails: the page still comes.
4. **Retry.** A source that fails twice. Try again with growing waits, then plan B.
5. **Live.** A `Sinks.Many` with price changes and two subscribers. The second one comes later. What does it see?
6. **Test time.** Test a stream that gives one value per day, in less than a second.

## Revision Tables

**Pairs people mix up**

| Pair | The difference |
|---|---|
| `Mono` / `Flux` | 0 or 1 / many |
| `map` / `flatMap` | Returns a value / returns a `Mono` or `Flux` |
| `flatMap` / `concatMap` | At the same time, no order / one by one |
| `merge` / `concat` | As they come / one after the other |
| `zip` / `merge` | Combines values / mixes streams |
| `publishOn` / `subscribeOn` | From here on / from the source |
| `just` / `fromCallable` | Calculated now / at subscribe |
| Cold / hot | From the start for everybody / live |
| `onErrorReturn` / `onErrorResume` | A value / another stream |

**From JavaScript**

| JavaScript | Reactor |
|---|---|
| `Promise` | `Mono` (but a Promise starts at once, a `Mono` only at subscribe) |
| `.then(x => value)` | `.map(…)` |
| `.then(x => promise)` | `.flatMap(…)` |
| `Promise.all([a, b])` | `Mono.zip(a, b)` |
| `.catch(…)` | `.onErrorResume(…)` |
| `.finally(…)` | `.doFinally(…)` |

## Interview Questions

**1. What's reactive programming good for?**

<details>
<summary>Show answer</summary>

Many requests at the same time with few threads, when they mostly wait: network calls, streams, chat. Threads never block. It doesn't make a single request faster, and for pure calculating it brings nothing.

Review: [Why Reactive](#why-reactive)

</details>

**2. `map` or `flatMap`?**

<details>
<summary>Show answer</summary>

`map` when the function returns a normal value. `flatMap` when it returns a `Mono` or `Flux`. `flatMap` works on several at once, so the order isn't kept.

Review: [flatMap and Its Family](#flatmap-and-its-family)

</details>

**3. You call `repository.save(x)` and nothing is saved. Why?**

<details>
<summary>Show answer</summary>

It only returned a plan. Nobody subscribed to it. It must be part of the chain that the controller returns.

Review: [Nothing Happens Until You Subscribe](#nothing-happens-until-you-subscribe)

</details>

**4. What's backpressure?**

<details>
<summary>Show answer</summary>

The receiver tells the sender how many values it can take, with `request(n)`. So a fast source can't flood a slow reader. If the source can't wait, you buffer, drop, or keep only the newest value.

Review: [Backpressure](#backpressure)

</details>

**5. How do you use a blocking library in reactive code?**

<details>
<summary>Show answer</summary>

`Mono.fromCallable(…).subscribeOn(Schedulers.boundedElastic())`. Then the blocking happens on threads made for it, not on the event loop.

Review: [Which Thread?](#which-thread)

</details>

**6. What's the difference between `publishOn` and `subscribeOn`?**

<details>
<summary>Show answer</summary>

`publishOn` changes the thread for everything after it. `subscribeOn` changes where the source runs, no matter where it's written in the chain.

Review: [Which Thread?](#which-thread)

</details>

________________________________________________________________________________

**Next:** [Module 20: WebFlux and Virtual Threads](20-webflux-and-virtual-threads.md) · [Back to the main page](../README.md)
