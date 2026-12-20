# Module 12: Microservices Basics

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, Spring Cloud 2026.0.1, with five services running at the same time on one computer  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 11: Caching and Transactions](11-caching-and-transactions.md) · **Next:** [Module 13: Advanced Microservices](13-microservices-advanced.md)

**How to read this doc**

A method call can't fail because of the network. A call to another service can: it can be slow, refused, answered twice or lost. **Everything in this module exists because of that one difference.** Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 12.1 Introduction | [Monolith or Microservices](#monolith-or-microservices), [Where to Cut](#where-to-cut) |
| 12.2 An inventory system | [The Example System](#the-example-system) |
| 12.3 Eureka | [Service Discovery with Eureka](#service-discovery-with-eureka) |
| 12.4 API Gateway | [API Gateway](#api-gateway) |
| 12.5 OpenFeign | [OpenFeign](#openfeign), [The Newer Way: HTTP Service Clients](#the-newer-way-http-service-clients) |
| 12.6 Resilience4j | [Resilience4j](#resilience4j), [One Copy Dies](#one-copy-dies) |

## Contents

- **[Part 1: The Decision](#part-1-the-decision)**
  - [Monolith or Microservices](#monolith-or-microservices)
  - [Where to Cut](#where-to-cut)
  - [The Example System](#the-example-system)
- **[Part 2: Finding and Calling Each Other](#part-2-finding-and-calling-each-other)**
  - [Service Discovery with Eureka](#service-discovery-with-eureka)
  - [API Gateway](#api-gateway)
  - [OpenFeign](#openfeign)
  - [The Newer Way: HTTP Service Clients](#the-newer-way-http-service-clients)
- **[Part 3: When Others Fail](#part-3-when-others-fail)**
  - [Resilience4j](#resilience4j)
  - [One Copy Dies](#one-copy-dies)
  - [Data in Many Services](#data-in-many-services)
- **[Part 4: Practice and Revision](#part-4-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: The Decision

## Monolith or Microservices

**The problem:** one app, 40 developers. A small change in "reviews" needs a release of everything, and a bug in "reports" takes the checkout down.

| | Monolith | Microservices |
|---|---|---|
| What it is | One app, one database | Many small apps, each with its own database |
| Change and release | All together | Each one alone |
| Scaling | All of it | Only the busy part |
| One part breaks | Often everything | Only that part, **if you build it well** |
| A change over two areas | One commit | Two teams, two releases, old and new at once |
| Transactions | `@Transactional` | Hard, see [Data in Many Services](#data-in-many-services) |
| Finding a bug | One log | Logs of eight services |
| Running it | One server | Gateway, discovery, configuration, tracing, containers |

**Microservices solve a problem of people and teams, more than a technical one.** With one to five developers, a monolith is nearly always faster and safer.

**The good middle way is a modular monolith:** one app, but clear modules with clear borders (`orders`, `inventory`, `payment`), which talk only through small public interfaces. If one of them really needs its own life later, you can cut it out.

### Common mistakes

- *"Microservices are faster."* → **A method call takes nanoseconds, a network call milliseconds.** One request over five services is slower. They scale better, which is something else.
- Services that must be released together → **a distributed monolith.** You get the disadvantages of both.

________________________________________________________________________________

## Where to Cut

**The problem:** somebody makes a "database service", a "validation service" and an "email service". Now each feature touches all three.

Cut by **business area**, not by technical layer:

| Good | Bad |
|---|---|
| Orders, Inventory, Payments, Customers | Controllers, Validation, Database |

**Three questions for a good border:**

1. Can this team finish most features without asking another one?
2. Does this service own its data? **Nobody else reads its tables.**
3. Does it still do something useful when the others are down?

The same word may mean different things. For "Orders", a book is a title and a price at the time of buying. For "Inventory", it's a shelf and a number. So each has its own `Book`. That's fine.

________________________________________________________________________________

## The Example System

```mermaid
flowchart LR
    B["Browser / app"] --> G["API gateway<br/>:8080"]
    G --> O["order-service<br/>:8083"]
    G --> I["inventory-service<br/>:8081, :8082"]
    O -->|"HTTP"| I
    O --> OD[("orders DB")]
    I --> ID[("inventory DB")]
    E["discovery (Eureka)<br/>:8761"] -.- G
    E -.- O
    E -.- I
    C["config server<br/>:8888"] -.- O
    C -.- I
```

Each service is a normal Spring Boot app with its own folder, database and release. One BOM keeps all Spring Cloud parts in step:

```xml
<dependency>
  <groupId>org.springframework.cloud</groupId>
  <artifactId>spring-cloud-dependencies</artifactId>
  <version>2026.0.1</version>
  <type>pom</type>
  <scope>import</scope>
</dependency>
```

**The release train must fit your Boot version**, or the app stops at the start:

| Spring Cloud | Spring Boot |
|---|---|
| 2023.0 | 3.2, 3.3 (most courses) |
| 2024.0 | 3.4 |
| 2025.0 | 3.5 |
| 2025.1 | 4.0, 4.1 |
| **2026.0** | **4.2** |

________________________________________________________________________________

# Part 2: Finding and Calling Each Other

## Service Discovery with Eureka

**The problem:** inventory runs three times, on addresses that change with every restart. Which one do I call?

**Eureka** is a phone book. Each service registers itself with a name and sends a sign of life ("heartbeat"). The others ask for the name.

```java
@SpringBootApplication
@EnableEurekaServer                              // spring-cloud-starter-netflix-eureka-server
public class DiscoveryApplication { … }
```

```yaml
# the server: it shouldn't register with itself
eureka:
  client:
    register-with-eureka: false
    fetch-registry: false
```

```yaml
# each client: spring-cloud-starter-netflix-eureka-client, no annotation needed
spring:
  application:
    name: inventory-service                      # this is the name in the phone book
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka
```

```mermaid
sequenceDiagram
    participant I as inventory-service
    participant E as Eureka
    participant O as order-service
    I->>E: I'm inventory-service at 10.0.0.7:8081
    loop every 30 s
        I->>E: still alive
    end
    O->>E: give me the list (every 30 s)
    O->>O: choose one copy (load balancer)
    O->>I: GET /inventory/978…
```

**The caller keeps its own copy of the list.** So everything goes on for a while when Eureka is down. The price: news travels slowly. In my test a new service needed **about 30 seconds** until others could call it.

> **In Kubernetes you don't need Eureka.** A Kubernetes Service has a fixed name and shares out the calls: [Module 16](16-kubernetes-basics.md#services).

### Common mistakes

- `No servers available for service: inventory-service` right after the start → **wait 30 seconds**, or look for a typing mistake in `spring.application.name`.
- The service registers with a computer name that others can't find → **`eureka.instance.prefer-ip-address=true`**.
- The red warning "EMERGENCY! EUREKA MAY BE INCORRECTLY CLAIMING…" → **self-preservation.** Too many heartbeats are missing at once, so Eureka thinks it's the network and deletes nobody. Normal on a laptop.

________________________________________________________________________________

## API Gateway

**The problem:** the mobile app would need to know eight addresses, and each service would need login checks, limits and CORS.

A **gateway** is the one door. It looks at the path and passes the request on.

```yaml
# spring-cloud-starter-gateway-server-webflux
spring:
  cloud:
    gateway:
      server:
        webflux:
          routes:
            - id: orders
              uri: lb://order-service              # lb = find it in Eureka and balance the load
              predicates:
                - Path=/api/v1/orders/**
              filters:
                - StripPrefix=2                    # /api/v1/orders/5 -> /orders/5
            - id: inventory
              uri: lb://inventory-service
              predicates:
                - Path=/api/v1/inventory/**
              filters:
                - StripPrefix=2
```

| Word | Meaning |
|---|---|
| **Route** | One rule: where to, when, with which changes |
| **Predicate** | The condition: path, method, header, host, time, weight |
| **Filter** | Changes the request or the answer |

| Put into the gateway | Don't put there |
|---|---|
| Checking the token, limits, CORS, logging, routing | Business rules, database access |

> **2026 note:** nearly every tutorial has the old names: the starter `spring-cloud-starter-gateway` and the property `spring.cloud.gateway.routes`. The old starter is gone since Spring Cloud 2025.1. Now there are two kinds, `…-gateway-server-webflux` and `…-gateway-server-webmvc`, and the property has `server.webflux` in it. **With the old property name the gateway starts without any error or warning, and every path gives 404.** I tried it.

### Common mistakes

- Adding `spring-boot-starter-webmvc` to the reactive gateway → **two different servers in one app.** Choose one kind.
- Services that can be called directly, around the gateway → **the check is worthless.** Only the gateway may be reachable from outside.

________________________________________________________________________________

## OpenFeign

**The problem:** building the URL, calling, reading JSON, for each method of another service.

You write an interface, Feign writes the code:

```java
@FeignClient(name = "inventory-service")                 // the name in Eureka, not a URL
public interface InventoryClient {

    record Stock(String isbn, int quantity) { }

    @GetMapping("/inventory/{isbn}")
    Stock stock(@PathVariable String isbn);
}
```

```java
@SpringBootApplication
@EnableFeignClients                                      // spring-cloud-starter-openfeign
public class OrdersApplication { … }
```

```java
int left = inventory.stock(isbn).quantity();             // looks like a method, is a network call
```

**Always set timeouts:**

```yaml
spring:
  cloud:
    openfeign:
      client:
        config:
          default:
            connect-timeout: 1000
            read-timeout: 1000
```

**Errors:** an answer of 4xx or 5xx becomes a `FeignException`. An `ErrorDecoder` bean turns it into your own exceptions, for example 404 into `BookNotFoundException`.

### Common mistakes

- No timeout set → **the default read timeout is 60 seconds.** One slow service fills all threads of the others, and the whole system stands still.
- Two copies of a service are running and only one gets calls → **is `url = "http://localhost:8081"` still in the annotation?** With a URL there's no Eureka and no load balancing.

________________________________________________________________________________

## The Newer Way: HTTP Service Clients

**The problem:** OpenFeign's own documentation says that it's **feature-complete**: errors are repaired, nothing new comes. It suggests moving to Spring's own HTTP service clients.

It's the interface from [Module 4](04-production-ready-features.md). With Spring Cloud it also finds services by name:

```java
public interface InventoryHttp {

    @GetExchange("/inventory/{isbn}")
    Stock stock(@PathVariable String isbn);
}
```

```java
@Configuration
@ImportHttpServices(group = "inventory-service", types = InventoryHttp.class)    // group = the name in Eureka
class HttpClients { }
```

That's all. No URL is needed: without `spring.http.serviceclient.inventory-service.base-url`, the group name is used for the load balancer. I tested it with two copies, and the calls were shared, 4 and 3.

| | OpenFeign | HTTP service client |
|---|---|---|
| Comes from | Spring Cloud | Spring itself |
| Annotations | `@GetMapping`, like a controller | `@GetExchange` |
| Future | Only repairs | New features |
| You'll meet it in | Nearly all existing projects | New projects |

**Learn both.** Job interviews ask about Feign, new code should use the second one.

### Common mistakes

- With `spring-cloud-starter-circuitbreaker-resilience4j` in the project, **each HTTP service group gets a circuit breaker by itself**, with a time limit of one second (measured: a slow call ended after 1.0 s). I only noticed when calls were refused. Read [One Copy Dies](#one-copy-dies).

________________________________________________________________________________

# Part 3: When Others Fail

## Resilience4j

**The problem:** inventory is slow. Each order request waits, all 200 threads are busy, and now orders is down too. Then the gateway. This is a **cascading failure**.

| Pattern | Idea | Good against |
|---|---|---|
| **Timeout** | Don't wait longer than 1 second | Slow services. **The most important one** |
| **Retry** | Try again after a short pause | A short hiccup |
| **Circuit breaker** | After many failures, don't even ask for a while | A service that's really down |
| **Rate limiter** | At most N calls per period | Too many calls |
| **Bulkhead** | At most N calls at the same time | One slow service taking all threads |
| **Fallback** | A plan B | "Stock unknown" instead of an error page |

```java
@Retry(name = "inventory", fallbackMethod = "unknownStock")
@CircuitBreaker(name = "inventory")
public int available(String isbn) {
    return inventory.stock(isbn).quantity();
}

/** Same parameters as the real method, plus the error. Same return type. */
private int unknownStock(String isbn, Throwable error) {
    log.warn("No stock answer for {}: {}", isbn, error.getClass().getSimpleName());
    return -1;
}
```

```yaml
# spring-cloud-starter-circuitbreaker-resilience4j + spring-boot-starter-aspectj
resilience4j:
  retry:
    instances:
      inventory:
        max-attempts: 3                              # 3 tries in total
        wait-duration: 100ms
        enable-exponential-backoff: true
        exponential-backoff-multiplier: 2            # 100 ms, then 200 ms
  circuitbreaker:
    instances:
      inventory:
        sliding-window-size: 10                      # look at the last 10 calls
        minimum-number-of-calls: 5                   # but don't decide before 5
        failure-rate-threshold: 50                   # 50% failed: open
        wait-duration-in-open-state: 3s
        permitted-number-of-calls-in-half-open-state: 2
```

**The circuit breaker is like the fuse at home:**

```mermaid
stateDiagram-v2
    [*] --> CLOSED
    CLOSED --> OPEN: too many failures
    OPEN --> HALF_OPEN: after the waiting time
    HALF_OPEN --> CLOSED: the test calls work
    HALF_OPEN --> OPEN: they fail
```

| State | Calls |
|---|---|
| `CLOSED` | Normal, results are counted |
| `OPEN` | Refused at once with `CallNotPermittedException`. The other service can recover |
| `HALF_OPEN` | A few test calls |

**Measured:**

| Situation | Result |
|---|---|
| 2 of 3 calls fail | The retry gets the answer with the third try |
| Inventory completely down | After 5 calls the breaker opened, and then **not one more call arrived there** |
| Inventory back | `HALF_OPEN`, then `CLOSED`, without my help |
| Inventory takes 3 s, timeout 1 s, 3 tries | One request takes **3.3 s**. Retries multiply the waiting time |

**The order of the two:** retry is outside, breaker inside. So each try is counted, and an open breaker stops the retries quickly. It's the default order.

**Rate limiter:** `@RateLimiter(name = "reports")` with `limit-for-period: 2`, `limit-refresh-period: 10s`. The refused call ends as a 500, unless you turn `RequestNotPermitted` into 429 in your exception handler.

### Common mistakes

- Retrying a `POST` → **two orders, two payments.** Retry only what's safe to repeat, or send an idempotency key.
- Retrying at 400 or 404 → **it will never work.** Set `ignore-exceptions`.
- A fallback that says "0 in stock" → **you stop selling because of a hiccup.** Say "unknown" honestly, and let the business decide.
- The fallback is never called → **other parameters or another return type**, or a self-call.

________________________________________________________________________________

## One Copy Dies

**The problem:** inventory runs twice, and one copy goes away. What do the callers notice?

I measured it with one call per second. "Crash" means killed at once, "normal stop" means it could say goodbye.

| The caller has | Crash: of the first 60 calls | Normal stop: of the first 60 calls |
|---|---|---|
| Nothing | 30 fail | 17 fail |
| Only the breaker that Spring Cloud adds by itself | 30 fail | 17 fail |
| Retry + breaker that opens at **50%** | **41 get the fallback** | 24 get the fallback |
| A load balancer with its own health check | 2 fail | 3 fail |
| **Retry + breaker that opens at 80%** | **0 fail** | **0 fail** |

**What's behind the numbers:**

1. **The dead copy stays in the phone book.** After a crash nobody signs off. Eureka waited for heartbeats, and it took **3 to 4½ minutes** until the copy was deleted.
2. After a normal stop, the service signs off at once. But each caller keeps its own list for up to 35 seconds (`spring.cloud.loadbalancer.cache.ttl`). That's why there were still errors for half a minute.
3. **The retry asks the next copy**, so nobody notices anything.
4. **One dead copy of two is exactly 50% failed calls.** A breaker with a limit of 50% opens, and then it also refuses the healthy copy. With two copies, this setup was **worse than no protection at all**.

**What to do:**

- Retry outside, breaker inside, and the breaker's limit clearly above the share of one copy.
- Stop gracefully ([Module 8](08-deployment-and-cicd.md)), never with `kill -9`.
- Or let the load balancer look for itself: `spring.cloud.loadbalancer.configurations: health-check`. It needs a `RestClient` bean. Without one it says "No servers available" and doesn't tell you why.

### Common mistakes

- You change the Wi-Fi while developing, and all calls hang → **the services are registered with the old IP address.** It happened to me in the middle of this test. Restart them, or set `eureka.instance.hostname: localhost`.

________________________________________________________________________________

## Data in Many Services

**The problem:** order and stock are in two databases. `@Transactional` ends at the border of its own database. What if the second step fails?

**A saga:** a chain of local transactions. For each step there's an opposite one.

| Step | Service | If a later step fails |
|---|---|---|
| 1. Order "pending" | Orders | Set to "cancelled" |
| 2. Reserve stock | Inventory | Give the stock back |
| 3. Take the money | Payments | Refund |
| 4. Order "confirmed" | Orders | |

| Kind | How | Good when |
|---|---|---|
| **Choreography** | Each service reacts to events | 2 to 4 steps |
| **Orchestration** | One service leads and tells the others | Many steps, you want to see the state |

So for a moment the data doesn't fit together. That's called **eventual consistency**. The user sees "We're checking your order", not "Error".

**Questions over several services** ("orders with book titles"): copy the few fields you need into your own table and keep them fresh with events, or let one service ask the others and join the answers.

### Common mistakes

- Sharing one database "to make it easy" → **now nobody can change a table.** It's the fastest way to a distributed monolith.
- Long chains of HTTP calls, A → B → C → D → **four services at 99.9% give 99.6% together**, and the times add up. Use events for everything that doesn't need an answer now: [Module 14](14-apache-kafka.md).

________________________________________________________________________________

# Part 4: Practice and Revision

## Build It Yourself

Split the bookshop into `order-service` and `inventory-service`.

1. **Two apps, two databases.** Orders asks inventory with a fixed URL. Write down what's annoying.
2. **Eureka.** Start inventory twice. Show in the log that both copies get calls.
3. **Gateway.** One address for everything, with `StripPrefix`. Close the ports of the services for the outside.
4. **Place an order.** `POST /orders` reduces the stock in the other service. Then think: what if the answer is lost, but the stock was reduced? Repair it with an idempotency key.
5. **Cancel an order.** The stock must come back, exactly once, even if the call is repeated.
6. **Break it.** Give inventory a "slow" and a "broken" switch. Add timeout, retry, breaker and fallback one by one. Measure after each step how long a request takes.

## Revision Tables

| Part | One line |
|---|---|
| `@EnableEurekaServer` | The phone book |
| `lb://name` | Find by name, balance the load |
| Route, predicate, filter | Where to, when, with which change |
| `@FeignClient`, `@EnableFeignClients` | Interface → HTTP call |
| `@ImportHttpServices` | Spring's own version of that |
| `@Retry`, `@CircuitBreaker`, `@RateLimiter`, `@Bulkhead` | Resilience4j |

**Numbers**

| What | Value |
|---|---|
| Heartbeat | Every 30 s |
| No heartbeat for | 90 s, then it may be deleted. In practice longer |
| The client reads the list | Every 30 s |
| Feign read timeout | 60 s by default, set 1 to 3 s |
| Time limit of the breaker from Spring Cloud | 1 s |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| Load balancer in the client / in front | The caller chooses a copy / one machine in the middle does |
| Retry / circuit breaker | Try again / stop trying |
| Rate limiter / bulkhead | Calls per time / calls at the same time |
| Gateway / Eureka | The door / the phone book |
| Saga / transaction | Undo with an opposite step / rollback |

## Interview Questions

**1. When would you choose microservices, and when not?**

<details>
<summary>Show answer</summary>

When several teams block each other, or parts need very different scaling. Not for a small team or a new product, because the cost for network, data and operation is high. I'd start with a modular monolith with clean borders.

Review: [Monolith or Microservices](#monolith-or-microservices)

</details>

**2. How do services find each other?**

<details>
<summary>Show answer</summary>

With a registry such as Eureka: each service registers with its name and sends heartbeats, the caller takes the list and chooses a copy. In Kubernetes, DNS and the Service object do it.

Review: [Service Discovery with Eureka](#service-discovery-with-eureka)

</details>

**3. What belongs in an API gateway?**

<details>
<summary>Show answer</summary>

Routing, checking tokens, limits, CORS, logging and tracing. No business rules. And nobody may get past it.

Review: [API Gateway](#api-gateway)

</details>

**4. Explain the circuit breaker.**

<details>
<summary>Show answer</summary>

It counts failures of the last calls. Too many: it opens, and calls fail at once without reaching the other service. After a waiting time it lets a few test calls through. If they work, it closes again. This protects your threads and gives the other service time to recover.

Review: [Resilience4j](#resilience4j)

</details>

**5. Is it always good to retry?**

<details>
<summary>Show answer</summary>

No. Only for short technical failures and only if repeating is safe. With waiting time that grows, plus some randomness, and few tries, because they multiply the load and the waiting time exactly when the other service is weak.

Review: [Resilience4j](#resilience4j)

</details>

**6. How do you handle a transaction over three services?**

<details>
<summary>Show answer</summary>

With a saga: each service has its own local transaction, and there's an opposite step for each in case a later one fails. Steps must be safe to repeat. The data is only consistent after a moment.

Review: [Data in Many Services](#data-in-many-services)

</details>

**7. One of two copies of a service dies. What do callers notice?**

<details>
<summary>Show answer</summary>

The registry still lists it for some minutes, so about half of the calls go to the dead copy. With a retry on the next copy, users notice nothing. A normal shutdown signs off at once, so always stop gracefully.

Review: [One Copy Dies](#one-copy-dies)

</details>

**8. Why does each service have its own database?**

<details>
<summary>Show answer</summary>

So that it can change its tables, and be released and scaled alone. With a shared database, every change of a table needs all teams. Others get the data through an API or events.

Review: [Where to Cut](#where-to-cut)

</details>

________________________________________________________________________________

**Next:** [Module 13: Advanced Microservices](13-microservices-advanced.md) · [Back to the main page](../README.md)
