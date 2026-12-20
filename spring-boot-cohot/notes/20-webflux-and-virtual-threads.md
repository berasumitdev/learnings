# Module 20: WebFlux and Virtual Threads

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, PostgreSQL 17 with R2DBC, 12 CPU cores. All numbers are measured.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 19: Reactive Programming Basics](19-reactive-programming-basics.md) · **Next:** [Project 1: Airbnb Clone](project-1-airbnb-clone.md)

**How to read this doc**

Two answers to the same question: *how do I serve thousands of waiting requests?* **Virtual threads** make waiting cheap and leave your code as it is. **WebFlux** never waits at all and changes your code from top to bottom. Read virtual threads first, because they're what you'll use more often. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 20.1 Virtual threads | [Virtual Threads](#virtual-threads), [When They Don't Help](#when-they-dont-help) |
| 20.2 Introduction to WebFlux | [How WebFlux Works](#how-webflux-works), [One Blocking Call](#one-blocking-call) |
| 20.3 REST, annotations | [Controllers](#controllers) |
| 20.4 REST, functional | [Functional Routes](#functional-routes) |
| 20.5 R2DBC | [R2DBC](#r2dbc) |
| 20.6 WebClient | [WebClient](#webclient) |
| 20.7 Virtual threads or WebFlux | [Which One?](#which-one) |

## Contents

- **[Part 1: Virtual Threads](#part-1-virtual-threads)**
  - [Virtual Threads](#virtual-threads)
  - [When They Don't Help](#when-they-dont-help)
- **[Part 2: WebFlux](#part-2-webflux)**
  - [How WebFlux Works](#how-webflux-works)
  - [One Blocking Call](#one-blocking-call)
  - [Controllers](#controllers)
  - [Functional Routes](#functional-routes)
  - [R2DBC](#r2dbc)
  - [WebClient](#webclient)
- **[Part 3: The Decision](#part-3-the-decision)**
  - [Which One?](#which-one)
- **[Part 4: Practice and Revision](#part-4-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: Virtual Threads

## Virtual Threads

**The problem:** a normal thread belongs to the operating system and costs about 1 MB. So you have 200 of them, and they mostly wait.

A **virtual thread** (Java 21) is managed by Java. It costs a few kilobytes. When it waits, it's taken off the real thread (**carrier**), and another one gets on.

```mermaid
flowchart LR
    V1["Virtual 1<br/>calculates"] --> C1["Carrier thread<br/>(one per core)"]
    V2["Virtual 2<br/>waits for the database"] -.- P["parked in memory"]
    V3["Virtual 3<br/>waits for HTTP"] -.- P
    V4["… 100,000 more"] -.- P
```

```java
Thread.ofVirtual().start(() -> …);

try (var ex = Executors.newVirtualThreadPerTaskExecutor()) {        // one new thread per task, no pool
    for (int i = 0; i < 10_000; i++) ex.submit(() -> callService());
}
```

**In Spring Boot one line is enough:**

```yaml
spring:
  threads:
    virtual:
      enabled: true
```

Then Tomcat, `@Async`, `@Scheduled` and Kafka listeners use virtual threads. Your controllers, JPA and `RestClient` stay as they are.

**Measured:**

| Work | Platform threads | Virtual threads |
|---|---|---|
| 10,000 tasks that wait 100 ms | 5.0 s (pool of 200) | **0.24 s** |
| 100 requests of 300 ms, Tomcat with 10 threads | 3.4 s | **0.39 s** |
| 200 heavy calculations | 1.6 s (12 threads) | 1.8 s |

________________________________________________________________________________

## When They Don't Help

| Situation | Why |
|---|---|
| **Calculating** | The cores are the limit, see the last line of the table above |
| **The database pool has 10 connections** | 10,000 threads, and 9,990 wait for a connection. They put **more** pressure on the pool |
| **`synchronized` on Java 21 to 23** | The virtual thread can't get off while it waits inside (**pinning**) |

**Pinning, measured on Java 21:** 1,000 virtual threads, each waits 100 ms, each with its own lock:

| Inside | Time |
|---|---|
| Nothing | 132 ms |
| `ReentrantLock` | 114 ms |
| **`synchronized`** | **8,423 ms** |

12 carriers were blocked, so only 12 ran at a time. **Since Java 24 this is repaired.** On 21, use `ReentrantLock` around code that waits, and update your libraries.

### Common mistakes

- Putting virtual threads into a pool → **pools are for expensive things.** Make a new one for each task.
- Using the pool size as a limit for another service ("at most 20 calls") → **without a pool the limit is gone.** Use a `Semaphore`, or `@ConcurrencyLimit(20)`.
- Big objects in a `ThreadLocal` → **now you have 100,000 of them.**

________________________________________________________________________________

# Part 2: WebFlux

## How WebFlux Works

| | Spring MVC | Spring WebFlux |
|---|---|---|
| Starter | `spring-boot-starter-webmvc` | `spring-boot-starter-webflux` |
| Server | Tomcat | Netty |
| Threads | One per request | One per core, for all |
| You return | `Book`, `List<Book>` | `Mono<Book>`, `Flux<Book>` |
| Database | JPA, JDBC | R2DBC, reactive MongoDB or Redis |
| HTTP client | `RestClient` | `WebClient` |
| Security, tests | `SecurityFilterChain`, MockMvc | `SecurityWebFilterChain`, `WebTestClient` |

**All or nothing:** the whole way must be reactive, from the controller to the database. One blocking part destroys it.

### Common mistakes

- Both starters in one project → **MVC wins, and you run on Tomcat.** `spring-boot-starter-webmvc` + `WebClient` is fine, that's a normal combination.

________________________________________________________________________________

## One Blocking Call

**The problem:** "it's only one old library".

**Measured:** 200 requests at once, each waits 300 ms. In the middle, I sent a request to a completely different endpoint `/quick`, which only says "hi":

| How the 300 ms are waited | 200 requests | `/quick` in the middle |
|---|---|---|
| Reactive (`delayElement`) | 0.45 s | 13 ms |
| **`Thread.sleep` in the chain** | **5.2 s** | **4.8 s** |
| `Thread.sleep` on `boundedElastic` | 1.0 s | 6 ms |

One bad endpoint stopped **all** others, because they share 12 threads.

```java
@GetMapping("/bad")
Mono<String> bad() { return Mono.fromCallable(() -> oldLibrary.load()); }                        // blocks the event loop

@GetMapping("/repaired")
Mono<String> repaired() {
    return Mono.fromCallable(() -> oldLibrary.load()).subscribeOn(Schedulers.boundedElastic());  // other threads
}
```

**BlockHound** is a tool for tests that throws an error when something blocks in the wrong place.

________________________________________________________________________________

## Controllers

The annotations are the same. Only the types are different:

```java
@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookRepository books;

    @GetMapping
    public Flux<Book> all() { return books.findAll(); }

    @GetMapping("/{id}")
    public Mono<Book> one(@PathVariable Long id) {
        return books.findById(id)
                .switchIfEmpty(Mono.error(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Book " + id + " not found")));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Mono<Book> create(@Valid @RequestBody Mono<BookRequest> request) {
        return request.map(r -> new Book(null, r.title(), r.price(), r.stock())).flatMap(books::save);
    }

    @GetMapping(value = "/{id}/price-feed", produces = MediaType.TEXT_EVENT_STREAM_VALUE)      // server-sent events
    public Flux<BigDecimal> priceFeed(@PathVariable Long id) {
        return Flux.interval(Duration.ofSeconds(1)).concatMap(tick -> books.findById(id).map(Book::price));
    }
}
```

`@ControllerAdvice` and `@ExceptionHandler` work too.

**Server-sent events** are the most useful part: the connection stays open, and the server sends when there's news. In the browser: `new EventSource('/api/books/1/price-feed')`.

| | Server-sent events | WebSocket |
|---|---|---|
| Direction | Server → browser | Both |
| Protocol | Normal HTTP | Its own |
| Connects again by itself | Yes | No |
| Use | Prices, progress, AI answers | Chat, games |

### Common mistakes

- An empty `Mono` from the controller → **200 with an empty body, not 404.** Always use `switchIfEmpty`.

________________________________________________________________________________

## Functional Routes

The same without annotations: one place for the paths, one class for the work.

```java
@Configuration
class BookRoutes {

    @Bean
    RouterFunction<ServerResponse> routes(BookHandler handler) {
        return route()
                .path("/fn/books", books -> books
                        .GET("/{id}", accept(MediaType.APPLICATION_JSON), handler::one)
                        .GET("", handler::all)
                        .POST("", handler::create))
                .build();
    }
}
```

```java
@Component
class BookHandler {

    Mono<ServerResponse> one(ServerRequest request) {
        return books.findById(Long.valueOf(request.pathVariable("id")))
                .flatMap(book -> ServerResponse.ok().bodyValue(book))
                .switchIfEmpty(ServerResponse.notFound().build());
    }

    Mono<ServerResponse> create(ServerRequest request) {
        return request.bodyToMono(Book.class)
                .flatMap(books::save)
                .flatMap(saved -> ServerResponse.created(request.uriBuilder().path("/{id}").build(saved.id())).bodyValue(saved));
    }
}
```

| | Annotations | Functional |
|---|---|---|
| Known by everybody | Yes | Less |
| All routes in one place | No | Yes |
| `@Valid` | Yes | **No**, call the `Validator` yourself |

If you come from Express, the second one looks familiar. Most Spring projects use annotations.

________________________________________________________________________________

## R2DBC

**The problem:** JDBC blocks. A reactive app needs a driver that doesn't.

```xml
<dependency><groupId>org.springframework.boot</groupId><artifactId>spring-boot-starter-data-r2dbc</artifactId></dependency>
<dependency><groupId>org.postgresql</groupId><artifactId>r2dbc-postgresql</artifactId><scope>runtime</scope></dependency>
```

```yaml
spring:
  r2dbc:
    url: r2dbc:postgresql://localhost:5432/bookshop        # r2dbc, not jdbc
```

```java
@Table("books")
public record Book(@Id Long id, String title, BigDecimal price, int stock) { }

public interface BookRepository extends ReactiveCrudRepository<Book, Long> {

    Flux<Book> findByTitleContainingIgnoreCase(String part);

    @Modifying
    @Query("update books set stock = stock - 1 where id = :id and stock > 0")      // real SQL, not JPQL
    Mono<Integer> takeOne(Long id);
}
```

```java
@Transactional                                                                  // works with Mono and Flux
public Mono<String> buy(Long id) {
    return books.takeOne(id)
            .filter(changed -> changed == 1)
            .switchIfEmpty(Mono.error(() -> new IllegalStateException("Sold out")))
            .then(books.findById(id))
            .map(book -> "Sold " + book.title() + ", " + book.stock() + " left");
}
```

| JPA has it, R2DBC doesn't |
|---|
| `@OneToMany`, `@ManyToOne` and other relations: write the join yourself |
| Lazy loading |
| Changed objects saved by themselves: call `save()` |
| Tables made from entities: use Flyway (it needs JDBC for that) |

### Common mistakes

- `save()` of a new object with your own ID → **it makes an `UPDATE`** and fails. With an ID, Spring thinks the row exists. Implement `Persistable`, or let the database make the ID.
- Spring Data **JPA** in a WebFlux app → **it blocks the event loop.** See above.

________________________________________________________________________________

## WebClient

The HTTP client of WebFlux. It also works in a normal MVC app.

```java
@Component
public class RatesClient {

    private final WebClient http;

    public RatesClient(WebClient.Builder builder) { this.http = builder.baseUrl("https://api.example.com").build(); }

    public Mono<BigDecimal> rate(String from, String to) {
        return http.get().uri("/latest?base={from}", from)
                .retrieve()
                .onStatus(HttpStatusCode::is5xxServerError, response -> Mono.error(new RatesDownException()))
                .bodyToMono(Rates.class)
                .timeout(Duration.ofSeconds(2))
                .retryWhen(Retry.backoff(2, Duration.ofMillis(50)).filter(e -> e instanceof RatesDownException))
                .map(r -> r.rates().get(to))
                .onErrorResume(e -> Mono.just(lastKnownRate));
    }
}
```

Tested: two errors, and the third try brought the rate. When it stayed down, the last known rate came. The error then is a `RetryExhaustedException`, with yours as the cause.

| | `RestClient` | `WebClient` |
|---|---|---|
| Returns | The value | `Mono` / `Flux` |
| In MVC | **First choice** | Only for streams, or many calls at once |
| In WebFlux | Blocks, don't use it | **Yes** |

> **2026 note:** `WebClient` has its own starter since Boot 4: `spring-boot-starter-webclient`. And `RestTemplate` is deprecated since Boot 4.2. Use `RestClient`.

### Common mistakes

- `WebClient.create()` → **no tracing and no settings of Boot.** Use the injected builder.
- `DataBufferLimitException: Exceeded limit on max bytes to buffer : 262144` → **an answer of more than 256 KB.** Read it as a stream, or raise `maxInMemorySize`.

________________________________________________________________________________

# Part 3: The Decision

## Which One?

```mermaid
flowchart TD
    A{"Endless streams, live data,<br/>backpressure?"} -- yes --> W["WebFlux"]
    A -- no --> B{"Java 21 or newer?"}
    B -- yes --> V["MVC + virtual threads"]
    B -- no --> C{"Thousands of waiting<br/>requests at once?"}
    C -- yes --> W
    C -- no --> M["MVC as it is"]
```

| | MVC + virtual threads | WebFlux |
|---|---|---|
| Code | Normal | Chains |
| Existing app | One line in the settings | Write it again |
| JPA | Yes | No |
| Stack traces, debugger | Normal | Hard to read |
| Many waiting requests | Very good | Very good |
| Streams, backpressure | Possible, by hand | **Built in** |
| A blocking library | No problem | Dangerous |
| Learning | An hour | Weeks |

**My advice for a new project in 2026:** Spring MVC, virtual threads on, and `RestClient`. WebFlux for a gateway or a service that mostly streams. Don't change a running WebFlux app without a reason: it works well.

### Common mistakes

- *"WebFlux is faster."* → **A single request isn't.** It serves more requests at once with less memory, if they wait.

________________________________________________________________________________

# Part 4: Practice and Revision

## Build It Yourself

1. **One line.** Your bookshop with 10 Tomcat threads and a slow endpoint. Measure with and without virtual threads.
2. **Find the next limit.** Now with a database query of 200 ms and 100 requests at once. What happens with 10 connections?
3. **Pinning.** Build the test with `synchronized` on Java 21. If you have Java 25, run it there too.
4. **Reactive bookshop.** CRUD with WebFlux and R2DBC. Include 404 and validation.
5. **Live prices.** Server-sent events: when a price changes, all open browsers see it.
6. **The mistake.** Put a `Thread.sleep` into one endpoint and watch the others. Then repair it.

## Revision Tables

| Part | One line |
|---|---|
| `spring.threads.virtual.enabled` | Virtual threads for Tomcat, async, jobs |
| `Executors.newVirtualThreadPerTaskExecutor()` | One new one per task |
| `RouterFunction`, `ServerRequest`, `ServerResponse` | Routes without annotations |
| `ReactiveCrudRepository` | Repository with `Mono` and `Flux` |
| `WebClient` | Reactive HTTP client |
| `WebTestClient` | Test client |
| `text/event-stream` | Server-sent events |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| Virtual / platform thread | Java's, cheap / the operating system's, expensive |
| Carrier / virtual thread | Does the work / is the work |
| MVC / WebFlux | One thread per request / event loop |
| JDBC / R2DBC | Blocks / doesn't |
| `RestClient` / `WebClient` | Waits / returns a `Mono` |
| SSE / WebSocket | One direction / both |

## Interview Questions

**1. What's a virtual thread?**

<details>
<summary>Show answer</summary>

A cheap thread that Java manages itself. Many of them share a few real threads. When one waits for the network or the database, it's taken off, and another one runs. So blocking code scales to very many waiting requests.

Review: [Virtual Threads](#virtual-threads)

</details>

**2. When don't virtual threads help?**

<details>
<summary>Show answer</summary>

For calculating, because the cores are the limit. When something else is the limit, like the connection pool. And on Java 21 to 23 inside `synchronized`, because of pinning.

Review: [When They Don't Help](#when-they-dont-help)

</details>

**3. What happens if you block in WebFlux?**

<details>
<summary>Show answer</summary>

There are only as many event loop threads as cores, and all requests share them. A blocked one stops hundreds of others, also on different endpoints. Move the blocking call to `boundedElastic`, or don't use WebFlux.

Review: [One Blocking Call](#one-blocking-call)

</details>

**4. WebFlux or virtual threads for a new project?**

<details>
<summary>Show answer</summary>

Normally MVC with virtual threads: simple code, JPA, good stack traces, and nearly the same capacity for waiting requests. WebFlux when the main thing is streaming or backpressure.

Review: [Which One?](#which-one)

</details>

**5. What do you lose when you go from JPA to R2DBC?**

<details>
<summary>Show answer</summary>

Relations, lazy loading, and saving changes automatically. You write joins and `save()` yourself. You get a driver that doesn't block.

Review: [R2DBC](#r2dbc)

</details>

**6. Server-sent events or WebSocket?**

<details>
<summary>Show answer</summary>

Server-sent events if only the server sends: prices, progress, AI answers. It's normal HTTP and connects again by itself. WebSocket if both sides send all the time, like a chat.

Review: [Controllers](#controllers)

</details>

________________________________________________________________________________

**Next:** [Project 1: Airbnb Clone](project-1-airbnb-clone.md) · [Back to the main page](../README.md)
