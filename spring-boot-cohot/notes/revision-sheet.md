# Revision Sheet

> **Created:** December 2026 · Everything here is explained in the modules. This page only helps you to find it and to remember it.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Project 2: LinkedIn Clone](project-2-linkedin-clone.md)

**How to read this doc**

| You have | Read |
|---|---|
| 10 minutes before an interview | [Every Module in One Line](#every-module-in-one-line), [What Catches Everybody](#what-catches-everybody) |
| An error on the screen | [From Error to Fix](#from-error-to-fix) |
| A task, and no idea which annotation | [Which Annotation](#which-annotation) |
| Two ways, and you must choose | [Which Way](#which-way) |
| An evening | [Mock Interview](#mock-interview) |

## Contents

- **[Part 1: The Short Version](#part-1-the-short-version)**
  - [Every Module in One Line](#every-module-in-one-line)
  - [What Catches Everybody](#what-catches-everybody)
- **[Part 2: Look It Up](#part-2-look-it-up)**
  - [Which Annotation](#which-annotation)
  - [The Annotation Does Nothing](#the-annotation-does-nothing)
  - [Which Way](#which-way)
  - [Settings](#settings)
  - [Numbers to Know](#numbers-to-know)
- **[Part 3: From Error to Fix](#part-3-from-error-to-fix)**
  - [From Error to Fix](#from-error-to-fix)
- **[Part 4: What I Measured](#part-4-what-i-measured)**
  - [The Numbers](#the-numbers)
- **[Part 5: Mock Interview](#part-5-mock-interview)**
  - [Mock Interview](#mock-interview)

________________________________________________________________________________

# Part 1: The Short Version

## Every Module in One Line

| | In one line |
|---|---|
| [1](01-spring-and-spring-boot.md) | Spring makes your objects (**beans**) and gives them to each other. Boot looks at your libraries and makes the usual beans by itself |
| [2](02-spring-mvc-and-rest-apis.md) | `DispatcherServlet` sends each request to a controller method and turns the result into JSON |
| [3](03-hibernate-and-spring-data-jpa.md) | Hibernate turns objects into rows, and remembers every loaded object until the transaction ends |
| [4](04-production-ready-features.md) | Who changed what, calls to others with a timeout, logs you can search, a health page |
| [5](05-spring-security-fundamentals.md) | A chain of filters stands in front of your controllers. A JWT is signed, not secret |
| [6](06-spring-security-advanced.md) | A short access token for each request, a long refresh token that you can switch off |
| [7](07-testing.md) | Many small tests, some for one layer, a few for everything, with a real database in Docker |
| [8](08-deployment-and-cicd.md) | One jar for all places, settings from outside, Flyway for the tables |
| [9](09-spring-ai-and-rag.md) | A model only predicts text. RAG gives it your documents, tools let it ask your code |
| [10](10-aspect-oriented-programming.md) | Spring puts a **proxy** in front of your bean. `@Transactional`, `@Async` and `@Cacheable` live there |
| [11](11-caching-and-transactions.md) | All or nothing, and a lock for the things that many want at once |
| [12](12-microservices-basics.md) | Services find each other by name, and protect themselves with timeout, retry and circuit breaker |
| [13](13-microservices-advanced.md) | One check at the gateway, one place for settings, one trace ID through all services |
| [14](14-apache-kafka.md) | A logbook that many can read. Same key = same partition = right order |
| [15](15-docker.md) | Build in one stage, run in another, and put the libraries into their own layer |
| [16](16-kubernetes-basics.md) | You say what you want, and Kubernetes works until it's true |
| [17](17-kubernetes-advanced.md) | Settings, one entrance, more Pods when it's needed, and a pipeline |
| [18](18-threads-async-and-scheduling.md) | Thread pools with a limit, work in the background, jobs at night |
| [19](19-reactive-programming-basics.md) | A recipe that only runs when somebody subscribes |
| [20](20-webflux-and-virtual-threads.md) | Virtual threads make waiting cheap. WebFlux is for streams |

________________________________________________________________________________

## What Catches Everybody

These twenty come up again and again, at work and in interviews:

1. A call **inside the same class** goes around the proxy: no transaction, no cache, no `@Async`. [→](10-aspect-oriented-programming.md#the-self-call-trap)
2. A **checked exception commits**. Only runtime exceptions roll back. [→](11-caching-and-transactions.md#rollback-rules)
3. `@Transactional` doesn't stop **two users at once**. You need a lock or an atomic update. [→](11-caching-and-transactions.md#the-last-copy)
4. One query for the list, then one for each row: **N+1**. [→](03-hibernate-and-spring-data-jpa.md#the-n1-problem)
5. `@ManyToOne` is **EAGER** if you say nothing. [→](03-hibernate-and-spring-data-jpa.md#lazy-and-eager)
6. A service is **one object for all threads**. Never keep a request's data in its fields. [→](18-threads-async-and-scheduling.md#when-threads-share-data)
7. An **entity** as request or response: private fields get out, or foreign ones get in. Use DTOs. [→](02-spring-mvc-and-rest-apis.md#dtos)
8. An HTTP call **inside a transaction** holds a database connection while you wait. [→](04-production-ready-features.md#timeouts-and-failures)
9. **No timeout** set: one slow service stops all the others. [→](12-microservices-basics.md#openfeign)
10. Retrying a **POST** without an idempotency key: two orders. [→](12-microservices-basics.md#resilience4j)
11. In the security rules, the **first match wins**. [→](05-spring-security-fundamentals.md#writing-the-rules)
12. A role says what kind of user it is, **not whose data** it is. [→](06-spring-security-advanced.md#the-owner-rule)
13. Everybody can **read** a JWT. It only can't be changed. [→](05-spring-security-fundamentals.md#what-a-jwt-is)
14. Renaming a column needs **two releases**. [→](08-deployment-and-cicd.md#changing-tables-without-stopping)
15. A Kafka message **can come twice**. Remember the IDs in a table. [→](14-apache-kafka.md#exactly-once)
16. Saving to the database **and** sending a message aren't one step. Use an outbox. [→](14-apache-kafka.md#the-outbox-pattern)
17. `localhost` inside a container is **the container itself**. [→](15-docker.md#volumes-and-networks)
18. The database in the **liveness** probe: one hiccup, and all your Pods restart. [→](16-kubernetes-basics.md#health-checks)
19. `@Scheduled` runs in **every copy** of the app. [→](18-threads-async-and-scheduling.md#one-job-many-copies)
20. A `Mono` that nobody returns **does nothing**, and says nothing. [→](19-reactive-programming-basics.md#nothing-happens-until-you-subscribe)

________________________________________________________________________________

# Part 2: Look It Up

## Which Annotation

**Beans and settings** ([Module 1](01-spring-and-spring-boot.md))

| I want to | Use |
|---|---|
| Make a bean of my own class | `@Component`, `@Service`, `@Repository` |
| Make a bean of somebody else's class | `@Bean` in a `@Configuration` class |
| Choose between two beans of one type | `@Primary` on the bean, `@Qualifier` at the parameter |
| Have a bean only in production | `@Profile("prod")` |
| Have a bean only if a setting is there | `@ConditionalOnProperty` |
| Read a group of settings, checked at the start | `@ConfigurationProperties` + `@Validated` |
| Run something when the app is ready | A bean of type `ApplicationRunner` |

**Web** ([Module 2](02-spring-mvc-and-rest-apis.md))

| I want to | Use |
|---|---|
| Answer with JSON | `@RestController`, `@GetMapping` … |
| Read `/books/7`, `?page=2`, a header, the body | `@PathVariable`, `@RequestParam`, `@RequestHeader`, `@RequestBody` |
| Check the input | `@Valid` at the parameter, `@NotBlank`, `@Size` … in the DTO |
| Turn exceptions into answers | `@RestControllerAdvice` + `@ExceptionHandler` |
| Know who's signed in | `@AuthenticationPrincipal` |

**Data** ([Module 3](03-hibernate-and-spring-data-jpa.md), [Module 11](11-caching-and-transactions.md))

| I want to | Use |
|---|---|
| A table, an ID | `@Entity`, `@Id` + `@GeneratedValue(strategy = SEQUENCE)` |
| A foreign key | `@ManyToOne(fetch = LAZY)` + `@JoinColumn` |
| The list on the other side | `@OneToMany(mappedBy = "…")` |
| My own query / one that changes data | `@Query` / plus `@Modifying` |
| Load a relation together with the list | `join fetch` or `@EntityGraph` |
| All or nothing | `@Transactional` |
| Notice that somebody else was faster | `@Version` |
| Let the others wait | `@Lock(PESSIMISTIC_WRITE)` |
| Do something only after the commit | `@TransactionalEventListener` |
| Who changed it, and when | `@CreatedDate`, `@LastModifiedBy` / all versions: `@Audited` |

**Security and tests** ([Module 6](06-spring-security-advanced.md), [Module 7](07-testing.md))

| I want to | Use |
|---|---|
| A rule on a method | `@PreAuthorize("hasRole('ADMIN')")` |
| Test one class | `@ExtendWith(MockitoExtension.class)`, `@Mock`, `@InjectMocks` |
| Test a controller / a repository / everything | `@WebMvcTest` / `@DataJpaTest` / `@SpringBootTest` |
| Replace a bean in a test | `@MockitoBean` |
| A real database in a test | `@Container` + `@ServiceConnection` |
| A signed-in user in a test | `@WithMockUser` |

**Extra work and other services** ([10](10-aspect-oriented-programming.md), [11](11-caching-and-transactions.md), [12](12-microservices-basics.md), [14](14-apache-kafka.md), [18](18-threads-async-and-scheduling.md))

| I want to | Use |
|---|---|
| Keep a result / throw it away | `@Cacheable` / `@CacheEvict` |
| Do it in another thread | `@Async` |
| Do it every night, in one copy only | `@Scheduled` + `@SchedulerLock` |
| Try again | `@Retryable` (Spring 7) or `@Retry` (Resilience4j) |
| Stop calling a broken service | `@CircuitBreaker` |
| At most 20 at the same time | `@ConcurrencyLimit(20)` |
| Call another service through an interface | `@HttpExchange` + `@ImportHttpServices`, or `@FeignClient` |
| Read messages / with waiting topics | `@KafkaListener` / plus `@RetryableTopic`, `@DltHandler` |
| The same extra work around many methods | `@Aspect` + `@Around` |

________________________________________________________________________________

## The Annotation Does Nothing

It's there, no error, and nothing happens. Go through this list:

| Check | Example |
|---|---|
| 1. Is it switched on? | See the next table |
| 2. Is the method called from the **same class**? | `this.save()` goes around the proxy |
| 3. Is the method `private` or `final`? | The proxy can't replace it |
| 4. Did **you** make the object, with `new`? | Then it isn't a bean |
| 5. Is it in `@PostConstruct`? | The proxy doesn't exist yet |
| 6. The wrong `import`? | `org.junit.Test` instead of `org.junit.jupiter.api.Test` |

| Works only with | These annotations |
|---|---|
| `@EnableCaching` | `@Cacheable`, `@CacheEvict`, `@CachePut` |
| `@EnableAsync` | `@Async` |
| `@EnableScheduling` | `@Scheduled` |
| `@EnableSchedulerLock` | `@SchedulerLock` |
| `@EnableMethodSecurity` | `@PreAuthorize`, `@PostAuthorize` |
| `@EnableJpaAuditing` + `@EntityListeners` | `@CreatedDate`, `@LastModifiedBy` |
| `@EnableResilientMethods` | `@Retryable`, `@ConcurrencyLimit` |
| `@EnableFeignClients` | `@FeignClient` |
| Nothing, Boot does it | `@Transactional`, `@KafkaListener` (with the starter) |

________________________________________________________________________________

## Which Way

**Calling another service**

| Situation | Take |
|---|---|
| One or two calls, normal app | `RestClient` |
| Many endpoints | An interface with `@HttpExchange` |
| An existing project with Feign | `@FeignClient`, it still works |
| Reactive app, or streams | `WebClient` |
| Nobody waits for the answer | A Kafka event |

**Many users want the same row**

| Situation | Take |
|---|---|
| A counter or stock | One atomic `update … set stock = stock - 1 where stock > 0` |
| A form that people edit | `@Version` |
| Several rows, many buyers | `select … for update`, always in the same order |

**Work in the background**

| Situation | Take |
|---|---|
| May get lost (a welcome email) | `@Async` |
| Must happen, inside one app | A table with jobs + `@Scheduled` |
| Must happen, other services | Outbox + Kafka |
| Every night | `@Scheduled` + ShedLock, or a Kubernetes CronJob |

**Many requests at once**

| Situation | Take |
|---|---|
| A normal API that waits for the database | MVC + virtual threads |
| Live updates to many browsers | WebFlux, or MVC with server-sent events |
| Heavy calculating | A pool as big as the number of CPUs |

**Where does the value go?**

| Value | Place |
|---|---|
| Same everywhere | `application.yaml` |
| Different in each place | Environment variable |
| Password, key | Secret manager, then environment variable |
| Changes while the app runs | Database, or config server |

**Which test?**

| What can be wrong? | Test |
|---|---|
| A rule or a calculation | Plain JUnit, no Spring |
| URL, JSON, validation, status code | `@WebMvcTest` |
| A query, a mapping, a constraint | `@DataJpaTest` with PostgreSQL |
| Transactions, locks, the whole way | `@SpringBootTest` |

________________________________________________________________________________

## Settings

Those you really change. The defaults are from Spring Boot 4.2.

| Setting | Default | Usual |
|---|---|---|
| `server.port` | 8080 | |
| `server.shutdown` | `graceful` (since 3.4) | |
| `server.tomcat.threads.max` | 200 | Leave it, look for what it's waiting for |
| `spring.threads.virtual.enabled` | `false` | `true` for apps that wait a lot |
| `spring.profiles.active` | None | From outside: `SPRING_PROFILES_ACTIVE=prod` |
| `spring.jpa.open-in-view` | `true` | **`false`** |
| `spring.jpa.hibernate.ddl-auto` | `none` for a real database | `validate`, together with Flyway |
| `spring.datasource.hikari.maximum-pool-size` | 10 | Copies × pool < what the database allows |
| `spring.data.web.pageable.max-page-size` | 2000 | 100 |
| `spring.http.clients.connect-timeout` | **None** | 2s |
| `spring.http.clients.read-timeout` | **None** | 5s |
| `spring.servlet.multipart.max-file-size` | 1 MB | 5 MB for photos |
| `spring.task.scheduling.pool.size` | 1 | More, if one long job blocks the others |
| `logging.level.org.hibernate.SQL` | | `debug`, to see the queries |
| `logging.structured.format.console` | Text | `ecs` in production |
| `management.endpoints.web.exposure.include` | `health` | `health,info,prometheus` |
| `management.tracing.sampling.probability` | 0.1 | 1.0 while learning |

**As environment variables:** capital letters, and `_` for dots and dashes: `spring.jpa.open-in-view` → `SPRING_JPA_OPEN_IN_VIEW`. The official docs leave the dashes out (`SPRING_JPA_OPENINVIEW`). I tested both, and both work. **A wrong name gives no error.**

________________________________________________________________________________

## Numbers to Know

| What | Value |
|---|---|
| Connections that PostgreSQL allows | 100 |
| Page number starts at | 0 |
| bcrypt: longest password | 72 bytes |
| HS256: shortest secret | 32 bytes |
| Access token / refresh token | 5 to 15 minutes / 7 to 30 days |
| Log file, archive files | 10 MB, 7 |
| `@Retryable` | 3 tries **more**, so 4 together |
| Eureka: heartbeat, then out | 30 s, 90 s (in practice minutes) |
| Kafka: keeps messages | 7 days |
| Kafka: longest work for one batch | 5 minutes |
| Java heap in a container | 25% of the memory |
| `docker stop` waits | 10 s, Kubernetes 30 s |
| Exit code 137 / 143 | Killed (often out of memory) / stopped normally |
| Memory for a virtual / a normal thread | A few KB, it grows when needed / about 1 MB |

________________________________________________________________________________

# Part 3: From Error to Fix

## From Error to Fix

**At the start**

| You see | Cause | Fix |
|---|---|---|
| "required a bean of type '…' that could not be found" | The class is outside the main package, has no annotation, or its profile is off | [When Injection Fails](01-spring-and-spring-boot.md#when-injection-fails) |
| "required a single bean, but 2 were found" | Two beans of one type | `@Primary` or `@Qualifier` |
| "form a cycle" | A needs B, B needs A | A third class, or an event |
| "Failed to configure a DataSource: 'url' attribute is not specified" | JPA is there, the settings aren't | Add them |
| `'url' must start with "jdbc"` | The environment variable is empty | [Profiles](08-deployment-and-cicd.md#profiles) |
| "Schema validation: missing table" | Entity and tables don't fit | A Flyway script is missing. In Boot 4 you also need the Flyway **starter** |
| "no main manifest attribute" | The jar was built without Boot's plugin | `spring-boot-maven-plugin` |
| "No spring.config.import property has been defined" | Config client without its address | [Config Server](13-microservices-advanced.md#config-server) |

**On the web**

| You see | Cause | Fix |
|---|---|---|
| 404, and the method exists | Slash at the end, wrong package, `@Controller` without `@ResponseBody` | [Controllers](02-spring-mvc-and-rest-apis.md#controllers-and-mappings) |
| Rules in the DTO, and nothing is checked | `@Valid` is missing | [Validation](02-spring-mvc-and-rest-apis.md#validation) |
| Endless JSON, `StackOverflowError` | An entity with relations in both directions | DTO |
| 401 everywhere | Security is there, and closed until you open it | [Writing the Rules](05-spring-security-fundamentals.md#writing-the-rules) |
| 403 only for `POST` | CSRF | [CSRF](05-spring-security-fundamentals.md#csrf) |
| 400 turns into 401 | `/error` isn't allowed | Allow it |
| Works in Postman, not in the browser | CORS | [CORS](05-spring-security-fundamentals.md#cors) |
| `http://` links behind HTTPS | The app doesn't know about the load balancer | `server.request.header.forwarded.strategy` |

**In the database**

| You see | Cause | Fix |
|---|---|---|
| `LazyInitializationException` | A lazy field after the transaction | Load it in the query, or make the DTO inside |
| "Connection is not available, request timed out after 30000ms" | All connections are busy, mostly with waiting | No HTTP calls inside transactions |
| `ObjectOptimisticLockingFailureException` | Somebody else was faster, **or** a new object with your own ID | 409 and load again |
| "object references an unsaved transient instance" | The child isn't saved | Save it, or `cascade = PERSIST` |
| "detached entity passed to persist" | It has an ID already | Load it first |
| `MultipleBagFetchException` | Two lists in one fetch | One with `join fetch`, the other with a batch size |
| `TransactionRequiredException` | `@Modifying` without a transaction | `@Transactional` on the service |
| `40001 could not serialize access` | Two transactions, higher isolation | Do the whole transaction again |
| `40P01 deadlock detected` | Two locks in different order | Always the same order |
| `UnexpectedRollbackException` | The inner method failed, and you caught it outside | [Propagation](11-caching-and-transactions.md#propagation) |

**Between services**

| You see | Cause | Fix |
|---|---|---|
| "No servers available for service" | Not registered yet, or a wrong name | Wait 30 s, check `spring.application.name` |
| Everything stops after 1 second | The time limit of Spring Cloud's circuit breaker | [Resilience4j](12-microservices-basics.md#resilience4j) |
| The fallback is never called | Other parameters, or a self-call | Same parameters + `Throwable` |
| Every service has another trace ID | A client that Spring didn't build | Use the injected builder |
| The Kafka consumer gets nothing | New group starts at `latest`, or more consumers than partitions | [Receiving](14-apache-kafka.md#receiving) |
| Kafka: first contact works, then "Connection to node 1 could not be established" | The advertised address | [Kafka on Your Computer](14-apache-kafka.md#kafka-on-your-computer) |
| One bad message comes again and again | It can't be read | `ErrorHandlingDeserializer` + dead letter topic |

**In containers**

| You see | Cause | Fix |
|---|---|---|
| "Connection to localhost:5432 refused" | The container is looking at itself | The service's name: `db:5432` |
| Exit code 137 | Too much memory, or killed after 10 s | Limit, heap, `exec` form |
| `ImagePullBackOff` | Wrong name or tag, or no login | `kubectl describe pod` |
| `CrashLoopBackOff` | The app dies at the start | `kubectl logs --previous` |
| `Running`, `0/1` | Readiness fails | `/actuator/health/readiness` |
| 503 from the Ingress | No Pod is ready behind the Service | `kubectl get endpointslices` |
| `cpu: <unknown>/70%` | No CPU request | Add it |

**With threads**

| You see | Cause | Fix |
|---|---|---|
| Wrong totals, only under load | Shared fields | Local variables |
| The user or the trace ID is missing | Another thread | `spring.task.execution.propagate-context` |
| `@Async` can't find the new row | It looks before the commit | `@TransactionalEventListener` |
| `TaskRejectedException` | Pool and queue are full | That's honest. Answer 503, or make the work smaller |
| "`block()` … not supported in thread …" | Blocking in reactive code | Return the `Mono` |

________________________________________________________________________________

# Part 4: What I Measured

## The Numbers

All from my own small tests on one laptop. The exact numbers will be different on yours. The **differences** are what matters.

| Question | Result | More |
|---|---|---|
| 10 buyers, 1 copy, no lock | **10 sold** | [The Last Copy](11-caching-and-transactions.md#the-last-copy) |
| The same with any lock | 1 sold | |
| `count++` from many threads, 100,000 times | 99,305 | [When Threads Share Data](18-threads-async-and-scheduling.md#when-threads-share-data) |
| Unit test / web layer / database / everything | 0.4 s / 6 s / 8 s / 14 s | [Choosing the Right Test](07-testing.md#choosing-the-right-test) |
| Eight threads ask for one missing cache entry in Redis | 8 reads, also with `sync = true`. 1 with a locking writer | [What Can Go Wrong with a Cache](11-caching-and-transactions.md#what-can-go-wrong-with-a-cache) |
| One of two copies dies, no protection | 30 of 60 calls fail | [One Copy Dies](12-microservices-basics.md#one-copy-dies) |
| Retry + breaker at 50% | 41 of 60 get the fallback. **Worse than nothing** | |
| Retry + breaker at 80% | 0 fail | |
| 30 Kafka messages without a key, 3 partitions | All in one partition | [Partitions and Keys](14-apache-kafka.md#partitions-and-keys) |
| New image after a change of the code | 4.9 s, and 8.4 kB to send | [The Good Dockerfile](15-docker.md#the-good-dockerfile) |
| Six Java services in Docker | 1.6 GB | [Many Services in Compose](15-docker.md#many-services-in-compose) |
| Many waiting tasks, normal pool / virtual threads | 5.0 s / 0.24 s | [Virtual Threads](20-webflux-and-virtual-threads.md#virtual-threads) |
| The same with `synchronized` on Java 21 | 8.4 s instead of 0.13 s | [When They Don't Help](20-webflux-and-virtual-threads.md#when-they-dont-help) |
| One blocking endpoint in WebFlux | Another one needs 4.8 s instead of 13 ms | [One Blocking Call](20-webflux-and-virtual-threads.md#one-blocking-call) |
| Page 10,000 with `offset` / with the last ID | 21.6 ms / 0.03 ms | [The Feed](project-2-linkedin-clone.md#the-feed) |
| 20 buyers, 2 rooms, dates that overlap | 2 booked, 18 refused | [Hold the Rooms](project-1-airbnb-clone.md#step-2-hold-the-rooms) |

________________________________________________________________________________

# Part 5: Mock Interview

## Mock Interview

Say the answer **aloud** before you open it. If you can't say it in one minute, you don't know it yet.

### Round 1: Explain It

**1. What happens between a click and the row in the database?**

<details>
<summary>Show answer</summary>

1. The request goes to Tomcat, which gives it a thread.
2. The security filters check the token and remember the user.
3. `DispatcherServlet` finds the controller method, turns the JSON into an object, and checks the rules.
4. The controller calls the service. In between is the proxy, which starts the transaction and takes a connection from the pool.
5. The repository hands the object to Hibernate, which remembers it.
6. At the end the proxy commits, and Hibernate sends the SQL just before that.
7. The result becomes a DTO, then JSON.

Review: [The Journey of a Request](02-spring-mvc-and-rest-apis.md#the-journey-of-a-request), [How @Transactional Works](11-caching-and-transactions.md#how-transactional-works)

</details>

**2. What's a proxy, and which annotations need it?**

<details>
<summary>Show answer</summary>

An object that Spring puts in front of your bean. It has the same methods and does something before and after. `@Transactional`, `@Async`, `@Cacheable`, `@PreAuthorize`, `@Retryable` and your own aspects work like that. So a call from inside the same class doesn't go through it, and the annotation does nothing.

Review: [How Spring Makes the Proxy](10-aspect-oriented-programming.md#how-spring-makes-the-proxy)

</details>

**3. How does Spring Boot know what to configure?**

<details>
<summary>Show answer</summary>

Each library brings a list of auto-configuration classes. Each class has conditions: is this class there, is there already such a bean, is this setting on? If they're true, the beans are made. Your own bean always wins. `--debug` shows the decisions.

Review: [Auto-Configuration](01-spring-and-spring-boot.md#auto-configuration)

</details>

**4. Constructor or field injection?**

<details>
<summary>Show answer</summary>

Constructor. The fields can be `final`, a missing bean is noticed at the start, circles are noticed too, and in a test I simply write `new Service(mock)`.

Review: [Three Ways to Inject](01-spring-and-spring-boot.md#three-ways-to-inject)

</details>

**5. Session or JWT?**

<details>
<summary>Show answer</summary>

A session is simple and can be ended at once, but the server must remember it. A JWT needs no memory, so it fits mobile apps and many services, but it's valid until it ends. That's why it's short, with a refresh token that can be switched off. For one website with one server I'd take a session.

Review: [What a JWT Is](05-spring-security-fundamentals.md#what-a-jwt-is), [Access and Refresh Tokens](06-spring-security-advanced.md#access-and-refresh-tokens)

</details>

**6. Kafka or REST between two services?**

<details>
<summary>Show answer</summary>

REST if I need the answer to go on. Kafka if I only report that something has happened. Then the other service may be down, new readers can come without changing me, and I can read old events again. The price: it's done later, and each message can come twice.

Review: [Why Events](14-apache-kafka.md#why-events)

</details>

**7. What do virtual threads change?**

<details>
<summary>Show answer</summary>

A waiting thread costs nearly nothing any more, so an app can have 10,000 requests waiting for a database. I write normal code and need no WebFlux for that. They don't help with calculating, and not if the database allows only 10 connections.

Review: [Virtual Threads](20-webflux-and-virtual-threads.md#virtual-threads), [When They Don't Help](20-webflux-and-virtual-threads.md#when-they-dont-help)

</details>

### Round 2: Something Is Wrong

**8. The list page takes 4 seconds. What do you do?**

<details>
<summary>Show answer</summary>

First look, then guess:

1. Switch on the SQL log, or look at the trace. How many queries, and how long is each?
2. Many small ones → N+1. `join fetch`, entity graph or a projection.
3. One slow → `explain analyze`. Is an index missing?
4. No slow query → is it an HTTP call, or waiting for a connection?
5. Does it load 5,000 rows to show 20? Paging.
6. Only then think about a cache.

Review: [The N+1 Problem](03-hibernate-and-spring-data-jpa.md#the-n1-problem), [Distributed Tracing](13-microservices-advanced.md#distributed-tracing)

</details>

**9. It works on your laptop. With 200 users it stands still. Where do you look?**

<details>
<summary>Show answer</summary>

Something is full, and everybody waits for it. Mostly the connection pool: "Connection is not available". Then I look for long transactions, above all HTTP calls inside of them. Next the threads: a thread dump shows what they're waiting for. And is there any call without a timeout?

Review: [Tomcat's Threads](18-threads-async-and-scheduling.md#tomcats-threads), [Connecting to a Database](03-hibernate-and-spring-data-jpa.md#connecting-to-a-database)

</details>

**10. The order was saved, but the stock wasn't reduced. How can that be?**

<details>
<summary>Show answer</summary>

It wasn't one transaction. Possible reasons: a self-call, so `@Transactional` did nothing. A checked exception, so it committed half of it. An exception that was caught and only logged. `REQUIRES_NEW` in the middle. Or the stock is in another service, and the message was lost between commit and sending.

Review: [Rollback Rules](11-caching-and-transactions.md#rollback-rules), [The Outbox Pattern](14-apache-kafka.md#the-outbox-pattern)

</details>

**11. A customer was charged twice. What could be the reason?**

<details>
<summary>Show answer</summary>

A double click, a retry after a timeout although the first call had worked, a message that came twice, or a job that ran in two copies. The answer is always the same idea: each payment has a key, the key is unique in the database, and the second one finds the first.

Review: [Exactly Once?](14-apache-kafka.md#exactly-once), [Project 1, Payment](project-1-airbnb-clone.md#step-3-payment)

</details>

**12. One user saw another user's data. Where do you look?**

<details>
<summary>Show answer</summary>

Four places. A query without the user's ID (`findById` instead of `findByIdAndUserId`). A field in a singleton bean or a `ThreadLocal` that wasn't cleaned. A cache key without the user's ID. Or a fake header that got past the gateway.

Review: [The Owner Rule](06-spring-security-advanced.md#the-owner-rule), [When Threads Share Data](18-threads-async-and-scheduling.md#when-threads-share-data), [Checking the User at the Door](13-microservices-advanced.md#checking-the-user-at-the-door)

</details>

**13. After the release, every tenth request fails for a minute. Why?**

<details>
<summary>Show answer</summary>

Old copies are stopped while requests are still coming, or new ones get requests before they're ready. I check the readiness probe, graceful shutdown, whether Java gets the stop signal (exec form in the Dockerfile), and whether the old version can work with the new tables.

Review: [Updating and Going Back](16-kubernetes-basics.md#updating-and-going-back), [Stopping Cleanly](15-docker.md#stopping-cleanly), [Changing Tables Without Stopping](08-deployment-and-cicd.md#changing-tables-without-stopping)

</details>

**14. The consumer is three hours behind. What do you do?**

<details>
<summary>Show answer</summary>

First see why: did the messages get more, or the work slower? Does one broken message block a partition? More consumers help only up to the number of partitions. Otherwise make the work for one message faster: write in batches, no HTTP call for each, or a retry topic for the slow ones. And an alarm on the lag, so that next time I know after five minutes.

Review: [Consumer Groups](14-apache-kafka.md#consumer-groups), [When a Message Fails](14-apache-kafka.md#when-a-message-fails)

</details>

**15. Tests are green, production is broken. What was missing?**

<details>
<summary>Show answer</summary>

Probably something that mocks can't see: a real query, a transaction, a security rule, or a different database than in production. A few tests with the whole app and the real PostgreSQL in Docker find that. Also check whether the settings of production were ever tested.

Review: [Choosing the Right Test](07-testing.md#choosing-the-right-test)

</details>

### Round 3: Design It

**16. 10,000 people want 100 tickets at 10 o'clock.**

<details>
<summary>Show answer</summary>

- Never sell too many: one atomic update, or a lock on the seat row. A constraint as the last guard.
- Keep seats for some minutes while people pay. A job gives them back.
- Protect the database: a waiting room or a queue lets in only as many as it can serve. Redis can count quickly.
- Everything twice-safe: idempotency key for the order, webhook that may come again.
- Show "sold out" from a cache, but decide in the database.

Review: [Project 1](project-1-airbnb-clone.md), [Choosing a Lock](11-caching-and-transactions.md#choosing-a-lock)

</details>

**17. You must rename a column, and the app may not stop.**

<details>
<summary>Show answer</summary>

Two releases. First add the new column, write to both and copy the old values. When every copy of the app uses the new one, the second release removes the old column. Because for a while old and new versions run at the same time.

Review: [Changing Tables Without Stopping](08-deployment-and-cicd.md#changing-tables-without-stopping)

</details>

**18. Design the login for a website, a mobile app and five services.**

<details>
<summary>Show answer</summary>

The user service checks the password and gives out a short access token and a refresh token, which is saved as a hash and changed at each use. The gateway checks the signature and passes the ID on, after removing any such header from outside. Each service checks whose data it is. The browser gets the refresh token as an `HttpOnly` cookie, the phone keeps it in its safe storage.

Review: [Rotation](06-spring-security-advanced.md#rotation), [Checking the User at the Door](13-microservices-advanced.md#checking-the-user-at-the-door)

</details>

**19. An order must reduce the stock, take money and send an email. Three services.**

<details>
<summary>Show answer</summary>

There's no common transaction. The order is saved as "pending" with an event in the outbox. Inventory reserves and reports back, payment takes the money and reports back. If the payment fails, an event gives the stock back. That's a saga. The email comes at the end, only as an event. Each step can be repeated safely.

Review: [Data in Many Services](12-microservices-basics.md#data-in-many-services), [The Outbox Pattern](14-apache-kafka.md#the-outbox-pattern)

</details>

**20. Your boss wants microservices for a team of four.**

<details>
<summary>Show answer</summary>

I'd ask what hurts today. With four people, one app with clean modules is mostly faster: one release, real transactions, simple debugging. I'd cut out one service if there's a reason, like very different load. And prepare for it: modules that talk through interfaces and events, no shared tables.

Review: [Monolith or Microservices](12-microservices-basics.md#monolith-or-microservices)

</details>

**21. How do you bring a new Spring Boot app safely to production?**

<details>
<summary>Show answer</summary>

Tests with a real database, Flyway for the tables, one image for all places, settings and secrets from outside. Health checks, graceful shutdown, limits for memory. Timeouts for each call. Logs as JSON, metrics, traces, and alarms for errors and slow answers. A rolling release with a way back. And only the endpoints open that must be open.

Review: [Ways to Release](08-deployment-and-cicd.md#ways-to-release), [Actuator](04-production-ready-features.md#actuator)

</details>

________________________________________________________________________________

**You know it when** you can open any page, read only the headings, and say the first three sentences yourself.

[Back to the main page](../README.md)
