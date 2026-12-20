# Module 4: Production Ready Features

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, PostgreSQL 17, springdoc 3.3.0  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 3: JPA](03-hibernate-and-spring-data-jpa.md) · **Next:** [Module 5: Spring Security Fundamentals](05-spring-security-fundamentals.md)

**How to read this doc**

"It works on my laptop" is half the job. The other half is the set of questions somebody asks at 2 a.m.: *Who changed this price? Why is it slow? Is it running at all? What does this endpoint expect?* This module gives each question a tool:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 4.1 Project setup | [Dependencies of This Module](#dependencies-of-this-module) |
| 4.2 DevTools | [DevTools](#devtools) |
| 4.3 Auditing and Envers | [Who Created It and When](#who-created-it-and-when), [The Full History with Envers](#the-full-history-with-envers) |
| 4.4 RestClient | [Calling Another API](#calling-another-api), [Interface Clients](#interface-clients), [Timeouts and Failures](#timeouts-and-failures) |
| 4.5 Logging | [Logging](#logging), [Logs for Machines](#logs-for-machines) |
| 4.6 Actuator | [Actuator](#actuator) |
| 4.7 OpenAPI and Swagger | [API Documentation](#api-documentation) |

## Contents

- **[Part 1: Working Faster](#part-1-working-faster)**
  - [Dependencies of This Module](#dependencies-of-this-module)
  - [DevTools](#devtools)
- **[Part 2: Who Changed What](#part-2-who-changed-what)**
  - [Who Created It and When](#who-created-it-and-when)
  - [The Full History with Envers](#the-full-history-with-envers)
- **[Part 3: Talking to Other Services](#part-3-talking-to-other-services)**
  - [Calling Another API](#calling-another-api)
  - [Interface Clients](#interface-clients)
  - [Timeouts and Failures](#timeouts-and-failures)
- **[Part 4: Seeing What Happens](#part-4-seeing-what-happens)**
  - [Logging](#logging)
  - [Logs for Machines](#logs-for-machines)
  - [Actuator](#actuator)
- **[Part 5: Telling Others](#part-5-telling-others)**
  - [API Documentation](#api-documentation)
- **[Part 6: Practice and Revision](#part-6-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: Working Faster

## Dependencies of This Module

**The problem:** each feature is a separate library. Which one brings what?

| Feature | Dependency |
|---|---|
| DevTools | `spring-boot-devtools` (`<optional>true</optional>`) |
| Created and changed by | Part of `spring-boot-starter-data-jpa` |
| Full history | `org.springframework.data:spring-data-envers` |
| Calling other APIs | `spring-boot-starter-restclient` |
| Actuator | `spring-boot-starter-actuator` |
| OpenAPI and Swagger UI | `org.springdoc:springdoc-openapi-starter-webmvc-ui:3.3.0` (3.x is for Boot 4, 2.x for Boot 3) |
| Testing the client | `spring-boot-starter-restclient-test` |

________________________________________________________________________________

## DevTools

**The problem:** you change one line, stop the app, start it and wait. Forty times a day.

DevTools restarts the app by itself when compiled classes change. It's faster than a real restart, because it uses **two class loaders**: libraries stay loaded, only your classes are loaded again.

| It also… | Why |
|---|---|
| Turns off template caches | You see HTML changes at once |
| Samples 100% of traces | Normally it's 10% |
| Is left out of the packaged jar | It never runs in production |

**In IntelliJ** a save isn't a compile. Press **Ctrl+F9** (Build), or switch on *Build project automatically* and *Allow auto-make to start even if developed application is currently running*.

> **2026 note:** LiveReload, which refreshed the browser, is deprecated since Boot 4.1 and off by default.

### Common mistakes

- `ClassCastException: X cannot be cast to X` → **two class loaders, two versions of one class**, often with a cache or a library from your own company. Turn off restart to check: `spring.devtools.restart.enabled=false`.

________________________________________________________________________________

# Part 2: Who Changed What

## Who Created It and When

**The problem:** a price is wrong. Nobody knows who entered it or when.

Put four columns in one base class and let Spring Data fill them:

```java
@MappedSuperclass                                    // no table of its own, its columns go into the children
@EntityListeners(AuditingEntityListener.class)
@Getter
public abstract class AuditableEntity {

    @CreatedDate      @Column(nullable = false, updatable = false) private Instant createdAt;
    @LastModifiedDate @Column(nullable = false)                    private Instant updatedAt;
    @CreatedBy        @Column(updatable = false)                   private String createdBy;
    @LastModifiedBy                                                private String updatedBy;
}

@Entity
public class Book extends AuditableEntity { … }
```

```java
@Configuration
@EnableJpaAuditing(auditorAwareRef = "currentUser")
class AuditingConfig {

    @Bean
    AuditorAware<String> currentUser() {             // who is it? Spring Security knows
        return () -> Optional.ofNullable(SecurityContextHolder.getContext().getAuthentication())
                .filter(Authentication::isAuthenticated)
                .map(Authentication::getName);
    }
}
```

| Other entity events | When |
|---|---|
| `@PrePersist`, `@PostPersist` | Before and after an insert |
| `@PreUpdate`, `@PostUpdate` | Before and after an update |
| `@PreRemove`, `@PostLoad` | Before a delete, after loading |

### Common mistakes

- The columns stay empty → **`@EnableJpaAuditing` or the `@EntityListeners` line is missing.**
- `@EnableJpaAuditing` on the main class → **`@WebMvcTest` fails**: "JPA metamodel must not be empty". Put it in its own `@Configuration` class.
- Bulk updates (`@Modifying`) and native SQL → **listeners don't run**, so `updatedAt` keeps its old value. Set it in the query.

________________________________________________________________________________

## The Full History with Envers

**The problem:** `updatedBy` tells you who changed it last. What was the price before?

Hibernate **Envers** copies every version of a row into a second table.

```java
@Entity @Audited
public class Book extends AuditableEntity { … }

public interface BookRepository extends JpaRepository<Book, Long>, RevisionRepository<Book, Long, Integer> { }

@Configuration
@EnableEnversRepositories(basePackages = "com.example.bookshop")
class EnversConfig { }
```

```java
books.findRevisions(id).forEach(r ->
        log.info("revision {} {} price {}", r.getRevisionNumber().orElseThrow(),
                r.getMetadata().getRevisionType(), r.getEntity().getPrice()));
```

Real output:

```
revision 1 INSERT price 499.00
revision 2 UPDATE price 450.00
```

| Table | Content |
|---|---|
| `books` | The current row |
| `books_aud` | One row per version, with `rev` and `revtype` (0 insert, 1 update, 2 delete) |
| `revinfo` | Number and time of each revision. You can add the user's name with your own `@RevisionEntity` |

### Common mistakes

- `@Audited` on an entity whose relation isn't audited → **start-up error.** Add `@Audited(targetAuditMode = NOT_AUDITED)` to the relation.
- Auditing everything → **the `_aud` tables become bigger than the real ones.** Only audit what people ask about: prices, permissions, orders.

| | `@CreatedBy`… | Envers | Database triggers |
|---|---|---|---|
| Knows the last change | Yes | Yes | Yes |
| Knows all versions | No | Yes | Yes |
| Sees bulk updates and manual SQL | No | No | **Yes** |

________________________________________________________________________________

# Part 3: Talking to Other Services

## Calling Another API

**The problem:** the shop shows prices in dollars, and another company knows the exchange rate.

| Client | Use |
|---|---|
| `RestClient` | **The default** in a normal (blocking) app |
| `WebClient` | Reactive apps, streaming ([Module 20](20-webflux-and-virtual-threads.md#webclient)) |
| Interface client (`@HttpExchange`) | Many endpoints of one service |
| `RestTemplate` | Old code only. Deprecated since Boot 4.2 |

```java
@Component
public class RatesClient {

    private static final Logger log = LoggerFactory.getLogger(RatesClient.class);

    private final RestClient http;

    public RatesClient(RestClient.Builder builder) {      // the builder Spring Boot prepared
        this.http = builder
                .baseUrl("https://rates.example.com")
                .defaultHeader("Accept", "application/json")
                .build();
    }

    public record Rates(String base, Map<String, BigDecimal> rates) { }

    public BigDecimal rate(String from, String to) {
        Rates body = http.get()
                .uri("/latest?base={from}", from)          // encoded for you: never join strings
                .retrieve()
                .onStatus(HttpStatusCode::is4xxClientError, (request, response) -> {
                    throw new UnknownCurrencyException(from);
                })
                .onStatus(HttpStatusCode::is5xxServerError, (request, response) -> {
                    log.warn("Rates service answered {}", response.getStatusCode());
                    throw new RatesUnavailableException();
                })
                .body(Rates.class);
        return body.rates().get(to);
    }
}
```

| Need | Code |
|---|---|
| Send JSON | `http.post().uri("/orders").contentType(APPLICATION_JSON).body(order).retrieve()…` |
| A list as answer | `.body(new ParameterizedTypeReference<List<Rate>>() { })` |
| Status and headers too | `.toEntity(Rates.class)` |
| No body | `.toBodilessEntity()` |
| Something before every call (a token, a log line) | `builder.requestInterceptor((request, body, execution) -> { … })` |

**Testing without the real service:**

```java
@RestClientTest(RatesClient.class)
class RatesClientTest {
    @Autowired RatesClient client;
    @Autowired MockRestServiceServer server;

    @Test void readsTheRate() {
        server.expect(requestTo("https://rates.example.com/latest?base=INR"))
              .andRespond(withSuccess("{\"base\":\"INR\",\"rates\":{\"USD\":0.011}}", MediaType.APPLICATION_JSON));

        assertThat(client.rate("INR", "USD")).isEqualByComparingTo("0.011");
    }
}
```

### Common mistakes

- `RestClient.create()` instead of the injected builder → **you lose Boot's timeouts, metrics and tracing.**
- No `onStatus` → a 4xx or 5xx throws `HttpClientErrorException` or `HttpServerErrorException`. Without a handler your client gets a **500 for somebody else's 404**.
- `"/latest?base=" + from` → **special characters break the URL**, and a user can add parameters. Use `{from}`.

________________________________________________________________________________

## Interface Clients

**The problem:** ten endpoints of one service are ten almost equal methods.

Describe the API as an interface, and Spring writes the class:

```java
@HttpExchange(url = "/latest", accept = "application/json")
public interface RatesApi {
    @GetExchange
    Rates latest(@RequestParam String base);
}

@Configuration
@ImportHttpServices(group = "rates", types = RatesApi.class)
class RatesApiConfig { }
```

```yaml
spring:
  http:
    serviceclient:
      rates:                                  # the group's name
        base-url: https://rates.example.com
```

Now inject `RatesApi` like any bean. It's the same idea as OpenFeign ([Module 12](12-microservices-basics.md#openfeign)), but part of Spring itself.

________________________________________________________________________________

## Timeouts and Failures

**The problem:** the rates service doesn't answer. Your request waits. And the next one. After 200 waiting requests Tomcat has no threads left, and **your whole shop is down because of a small service.**

```yaml
spring:
  http:
    clients:
      connect-timeout: 2s        # to open the connection
      read-timeout: 5s           # to wait for the answer
```

| Rule | Why |
|---|---|
| Always set both timeouts | Defaults can be "forever" |
| Retry only what is safe to repeat | A `GET`, or a `POST` with an idempotency key |
| Wait longer between tries, with some randomness | Otherwise all clients come back at the same second |
| Have an answer ready when it fails | Yesterday's rate, or "price in USD isn't available now" |

> **2026 note:** Spring Framework 7 has retry built in. Switch it on with `@EnableResilientMethods`:
>
> ```java
> @Retryable(includes = RatesUnavailableException.class, maxRetries = 3, delay = 200, multiplier = 2)
> public BigDecimal rate(String from, String to) { … }
>
> @ConcurrencyLimit(10)          // at most 10 threads in this method at once
> public Report build() { … }
> ```
>
> I tested it: a method that failed twice answered on the third call. For circuit breakers you still need Resilience4j ([Module 12](12-microservices-basics.md#resilience4j)).

### Common mistakes

- An HTTP call inside `@Transactional` → **the database connection is held while you wait** for the other company. Ten slow calls and the pool is empty. Call first, then open the transaction.

________________________________________________________________________________

# Part 4: Seeing What Happens

## Logging

**The problem:** in production there's no debugger. The log is all you have.

**SLF4J** is the interface you write against. **Logback** is the library that writes. Boot sets up both.

```java
private static final Logger log = LoggerFactory.getLogger(OrderService.class);   // or Lombok's @Slf4j

log.info("Order {} placed, total {}", order.getId(), order.getTotal());
log.error("Payment for order {} failed", order.getId(), ex);                     // the exception last, without {}
```

| Level | Use it for | In production |
|---|---|---|
| `ERROR` | Somebody must look at it | On |
| `WARN` | Strange, but the app went on | On |
| `INFO` | Important business steps: order placed, job finished | On |
| `DEBUG` | Details for finding bugs | Off |
| `TRACE` | Everything | Off |

```yaml
logging:
  level:
    root: info
    com.example.bookshop: debug            # by package
    org.hibernate.SQL: debug
  group:
    shop: com.example.bookshop, org.springframework.web
  file:
    name: logs/bookshop.log                # without this, only the console
  logback:
    rollingpolicy:
      max-file-size: 10MB                  # the default
      max-history: 7                       # the default: 7 archive files
```

**In containers, log to the console only.** Docker and Kubernetes collect it. A log file inside a container disappears with it.

For more control (several files, different formats) write `logback-spring.xml`. The `-spring` part lets you use `<springProfile name="prod">` inside.

### Common mistakes

- `log.debug("Order " + order)` → **the text is built even when debug is off.** Use `{}`.
- `catch (Exception e) { log.error(e.getMessage()); }` → **the stack trace is lost.** Pass `e` as the last argument.
- Log **and** throw → **the same error appears three times.** Do one of them. Usually throw, and log once in the global handler.
- Passwords, tokens, card numbers, whole request bodies → **never in logs.** Many people can read them, for a long time.

________________________________________________________________________________

## Logs for Machines

**The problem:** 20 servers, a million lines. "Show all errors of customer 42 since 14:00" is hard with plain text.

**JSON logs** need one line of settings:

```yaml
logging:
  structured:
    format:
      console: ecs          # or gelf, logstash
```

```json
{"@timestamp":"2026-12-19T13:20:59.277Z","log":{"level":"INFO","logger":"…TimingInterceptor"},
 "service":{"name":"bookshop"},"message":"GET /books -> 200 in 12 ms","ecs":{"version":"8.11"}}
```

**MDC** puts the same value into every line of one request:

```java
MDC.put("orderId", order.getId().toString());
try {
    …                                  // every log line in here carries orderId
} finally {
    MDC.remove("orderId");             // threads are reused: always clean up
}
```

With tracing on, Boot does this for the trace ID, so you can follow one request through many services ([Module 13](13-microservices-advanced.md#distributed-tracing)).

### Common mistakes

- MDC values are missing in `@Async` methods → **MDC belongs to a thread.** Since Boot 4.1 you can switch on context propagation for `@Async`. See [Module 18](18-threads-async-and-scheduling.md#async-in-spring).

________________________________________________________________________________

## Actuator

**The problem:** is the app alive? Can it reach its database? How much memory does it use? Which version is running?

Actuator adds ready endpoints below `/actuator`:

| Endpoint | Shows |
|---|---|
| `health` | `UP` or `DOWN`, also for the database, Redis and disk space |
| `info` | Version, Git commit, your own text |
| `metrics` | Memory, threads, requests, connection pool |
| `loggers` | Log levels. **You can change them while the app runs** |
| `mappings` | All URLs of your controllers |
| `conditions` | What auto-configuration decided |
| `env`, `configprops` | Settings (values are hidden) |
| `threaddump`, `heapdump` | For hard problems |
| `prometheus` | All metrics for Prometheus (needs `micrometer-registry-prometheus`) |

**Only `health` is open by default.** Name the others one by one:

```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,loggers
  endpoint:
    health:
      show-details: when-authorized
      probes:
        enabled: true                  # /actuator/health/liveness and /readiness
  server:
    port: 9090                         # optional: a port only your own network can reach
```

```bash
# More detail from a running app, without a restart
curl -X POST localhost:9090/actuator/loggers/com.example.bookshop \
     -H 'Content-Type: application/json' -d '{"configuredLevel":"DEBUG"}'
```

| | Liveness | Readiness |
|---|---|---|
| Question | Is the process broken? | Can it take requests **now**? |
| If not | Restart it | Send no traffic, but leave it running |
| Should it check the database? | **No.** A restart doesn't repair the database | Only if the app is useless without it |

**Your own health check and your own number:**

```java
@Component
class RatesHealth implements HealthIndicator {
    @Override public Health health() {
        return ratesAreFresh() ? Health.up().build()
                               : Health.down().withDetail("reason", "rates are older than a day").build();
    }
}

Counter.builder("orders.placed").tag("channel", "web").register(meterRegistry).increment();
```

### Common mistakes

- `include: "*"` on a public port → **`heapdump` contains passwords and customer data.** Open only what you need, and protect it with Spring Security.
- A tag with the customer's ID → **every new value is a new time series.** Metrics systems die from this. Use tags with few values: channel, country, status.
- An endpoint gives 404 → **it isn't in `exposure.include`.** `/actuator/env` gave me 404 until I named it.

________________________________________________________________________________

# Part 5: Telling Others

## API Documentation

**The problem:** the mobile team asks every day what the endpoint expects. A Word document is wrong after a week.

**springdoc** reads your controllers and makes the documentation:

| URL | What |
|---|---|
| `/v3/api-docs` | The description as JSON (the **OpenAPI** format) |
| `/v3/api-docs.yaml` | The same as YAML |
| `/swagger-ui.html` | A page where you can read and try it |

Adding the dependency is enough. Your validation rules (`@NotBlank`, `@Size`) appear by themselves. Add words where the code isn't clear:

```java
@Tag(name = "Books", description = "Search and manage the catalogue")
@RestController
class BookController {

    @Operation(summary = "One book by its ID")
    @ApiResponse(responseCode = "404", description = "No book with this ID")
    @GetMapping("/{id}")
    BookResponse get(@PathVariable Long id) { … }
}
```

**A login button for JWT:**

```java
@Bean
OpenAPI openApi() {
    return new OpenAPI()
            .info(new Info().title("Bookshop API").version("1.0"))
            .addSecurityItem(new SecurityRequirement().addList("bearer"))
            .components(new Components().addSecuritySchemes("bearer",
                    new SecurityScheme().type(SecurityScheme.Type.HTTP).scheme("bearer").bearerFormat("JWT")));
}
```

**OpenAPI** is the standard. **Swagger** is a set of tools for it. From the JSON, others can generate a client in TypeScript, Kotlin or Swift.

### Common mistakes

- Open in production → springdoc itself warns about it. Switch it off there: `springdoc.api-docs.enabled=false` and `springdoc.swagger-ui.enabled=false`.
- Swagger UI gives 401 or 403 → **Spring Security blocks it.** Allow `/v3/api-docs/**`, `/swagger-ui/**` and `/swagger-ui.html`.
- "Failed to load remote configuration" → **your own response wrapper changed its JSON**, or the springdoc version doesn't fit your Boot version.

________________________________________________________________________________

# Part 6: Practice and Revision

## Build It Yourself

1. **Audit.** Add `AuditableEntity` to the bookshop and fill `createdBy` with a fixed name. In Module 5 replace it with the real user.
2. **Price history.** `GET /api/books/7/history` with every price, the date and who changed it, from Envers.
3. **Exchange rates.** Call a free currency API with `RestClient`. Add timeouts, turn its errors into your own exceptions, and write a `@RestClientTest` for a good answer, a 400 and a 500.
4. **Logs.** `INFO` for every order, `DEBUG` for details, errors in their own file with `logback-spring.xml`. Then switch to JSON and compare.
5. **Actuator.** Add a health check that is `DOWN` when rates are older than one day, and a counter for orders. Change a log level while the app runs.
6. **Swagger.** Describe all book endpoints, with a login button.

## Revision Tables

**Annotations and properties**

| Name | One line |
|---|---|
| `@MappedSuperclass` | Columns for the child tables, no table of its own |
| `@CreatedDate`, `@LastModifiedBy`… | Filled by Spring Data |
| `@EnableJpaAuditing` | Switches that on |
| `@Audited` | Envers keeps every version |
| `@HttpExchange`, `@GetExchange` | A client written as an interface |
| `@Retryable`, `@ConcurrencyLimit` | Built into Spring Framework 7 |
| `logging.level.<package>` | How much detail |
| `logging.structured.format.console` | JSON logs |
| `management.endpoints.web.exposure.include` | Which Actuator endpoints are open |

**Numbers**

| What | Value |
|---|---|
| Log file size before a new one starts | 10 MB |
| Archive files kept | 7 |
| Traces sampled | 10% (100% with DevTools) |
| Actuator endpoints open by default | Only `health` |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| SLF4J / Logback | Interface / the library that writes |
| Auditing / Envers | Last change / all versions |
| `RestClient` / `WebClient` | Waits / doesn't block |
| Connect / read timeout | To open the line / to wait for the answer |
| Liveness / readiness | Restart me / don't send traffic now |
| OpenAPI / Swagger | The standard / the tools |
| `/actuator/health` / `/actuator/info` | Is it well? / What is it? |

## Interview Questions

**1. How do you record who changed a row and when?**

<details>
<summary>Show answer</summary>

A `@MappedSuperclass` with `@CreatedDate`, `@LastModifiedDate`, `@CreatedBy` and `@LastModifiedBy`, the `AuditingEntityListener`, `@EnableJpaAuditing`, and an `AuditorAware` bean that returns the current user. For all old versions, add Envers.

Review: [Who Created It and When](#who-created-it-and-when)

</details>

**2. `RestTemplate`, `RestClient` or `WebClient`?**

<details>
<summary>Show answer</summary>

`RestClient` for normal blocking apps. `WebClient` for reactive apps or streaming. `RestTemplate` is the old one and deprecated. Interface clients with `@HttpExchange` sit on top of `RestClient` or `WebClient`.

Review: [Calling Another API](#calling-another-api)

</details>

**3. Why do timeouts matter so much?**

<details>
<summary>Show answer</summary>

Without them a slow service keeps your threads waiting. When all threads wait, your app can't serve anything, also not the parts that have nothing to do with that service. A failure spreads. Timeouts, limited retries, a circuit breaker and a fallback stop it.

Review: [Timeouts and Failures](#timeouts-and-failures)

</details>

**4. What's the difference between liveness and readiness?**

<details>
<summary>Show answer</summary>

Liveness says whether the process is broken and should be restarted. Readiness says whether it can take traffic at this moment. Don't put the database into liveness: a database problem would restart all copies of your app, again and again.

Review: [Actuator](#actuator)

</details>

**5. Which Actuator endpoints would you never open to the internet?**

<details>
<summary>Show answer</summary>

`heapdump`, `env`, `configprops`, `threaddump`, `loggers` and `shutdown`. They show secrets or change the app. Open `health` (without details), and keep the rest on an internal port or behind a login.

Review: [Actuator](#actuator)

</details>

**6. How do you change the log level of a running app?**

<details>
<summary>Show answer</summary>

`POST /actuator/loggers/{package}` with `{"configuredLevel": "DEBUG"}`. It lasts until the next restart. Send `null` to go back.

Review: [Actuator](#actuator)

</details>

**7. How do you follow one request through the logs of many services?**

<details>
<summary>Show answer</summary>

With a trace ID that goes along in an HTTP header and sits in the MDC of each service, so it's printed on every line. Micrometer Tracing does both. Then search for that ID in the central log system.

Review: [Logs for Machines](#logs-for-machines)

</details>

**8. Why use `{}` in log messages?**

<details>
<summary>Show answer</summary>

The text is only built when the level is on. With `+` it's always built, also for lines nobody will see.

Review: [Logging](#logging)

</details>

________________________________________________________________________________

**Next:** [Module 5: Spring Security Fundamentals](05-spring-security-fundamentals.md) · [Back to the main page](../README.md)
