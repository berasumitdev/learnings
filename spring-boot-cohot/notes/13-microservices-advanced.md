# Module 13: Advanced Microservices

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, Spring Cloud 2026.0.1, five services running together  
> **Not tested:** the Zipkin server and the ELK stack themselves. The trace IDs in the logs are tested.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 12: Microservices Basics](12-microservices-basics.md) · **Next:** [Module 14: Apache Kafka](14-apache-kafka.md)

**How to read this doc**

With one app, login, settings and logs are in one place. With eight apps, each of these becomes a question: **who checks the user, where are the settings, and where did this request get lost?** This module answers the three. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 13.1 Gateway filters | [Gateway Filters](#gateway-filters) |
| 13.2 Authentication in the gateway | [Checking the User at the Door](#checking-the-user-at-the-door) |
| 13.3 Config server with GitHub | [Config Server](#config-server) |
| 13.4 Refresh without a restart | [New Settings Without a Restart](#new-settings-without-a-restart) |
| 13.5 Zipkin and Micrometer | [Distributed Tracing](#distributed-tracing) |
| 13.6 ELK | [Logs in One Place](#logs-in-one-place) |

## Contents

- **[Part 1: The Gateway](#part-1-the-gateway)**
  - [Gateway Filters](#gateway-filters)
  - [Checking the User at the Door](#checking-the-user-at-the-door)
- **[Part 2: Settings](#part-2-settings)**
  - [Config Server](#config-server)
  - [New Settings Without a Restart](#new-settings-without-a-restart)
- **[Part 3: Seeing What Happens](#part-3-seeing-what-happens)**
  - [Three Kinds of Signals](#three-kinds-of-signals)
  - [Distributed Tracing](#distributed-tracing)
  - [Logs in One Place](#logs-in-one-place)
- **[Part 4: Practice and Revision](#part-4-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: The Gateway

## Gateway Filters

**The problem:** log each request, add a header, check a token. For all services, in one place.

| Kind | Runs | How |
|---|---|---|
| Ready-made | On the routes where you name it | `- StripPrefix=2` |
| **Global filter** | On every route | A bean that implements `GlobalFilter` |
| **Your own route filter** | Where you name it | A class `…GatewayFilterFactory` |

| Ready-made filter | Does |
|---|---|
| `StripPrefix=2` | Removes 2 parts of the path |
| `RewritePath=/old/(?<rest>.*), /new/$\{rest}` | Rewrites the path |
| `AddRequestHeader=X-Source, gateway` | Adds a header |
| `RequestRateLimiter` | A limit per user or address, with Redis |
| `CircuitBreaker` | A breaker, with a fallback address |
| `Retry` | Tries again |

**A global filter:**

```java
@Component
public class LoggingGlobalFilter implements GlobalFilter, Ordered {

    private static final Logger log = LoggerFactory.getLogger(LoggingGlobalFilter.class);

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        long start = System.nanoTime();                                  // "pre": before the service is called
        return chain.filter(exchange)
                .doFinally(signal -> log.info("{} {} -> {} in {} ms",    // "post": when the answer is there
                        exchange.getRequest().getMethod(), exchange.getRequest().getURI().getPath(),
                        exchange.getResponse().getStatusCode(), (System.nanoTime() - start) / 1_000_000));
    }

    @Override
    public int getOrder() { return -1; }                                 // smaller = earlier
}
```

```mermaid
flowchart LR
    R["Request"] --> A["Filter 1<br/>pre"] --> B["Filter 2<br/>pre"] --> S["Service"]
    S --> B2["Filter 2<br/>post"] --> A2["Filter 1<br/>post"] --> X["Answer"]
```

### Common mistakes

- A blocking call in a filter (JPA, `RestClient`) → **the gateway is reactive and has only a few threads.** One slow database call stops everybody. Use `WebClient`, or the `webmvc` kind of the gateway.

________________________________________________________________________________

## Checking the User at the Door

**The problem:** each of eight services checks the JWT, and each needs the secret.

The gateway checks it **once** and passes the user's ID on:

```java
/** Used in a route as "- Authentication". The name is the class name without "GatewayFilterFactory". */
@Component
public class AuthenticationGatewayFilterFactory
        extends AbstractGatewayFilterFactory<AuthenticationGatewayFilterFactory.Config> {

    private final SecretKey key;

    public AuthenticationGatewayFilterFactory(@Value("${jwt.secret}") String secret) {
        super(Config.class);
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    @Override
    public GatewayFilter apply(Config config) {
        return (exchange, chain) -> {
            String header = exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
            if (header == null || !header.startsWith("Bearer ")) return reject(exchange);
            try {
                String userId = Jwts.parser().verifyWith(key).build()
                        .parseSignedClaims(header.substring(7)).getPayload().getSubject();
                var request = exchange.getRequest().mutate()
                        .headers(h -> h.set("X-User-Id", userId))         // set() also removes a fake one from outside
                        .build();
                return chain.filter(exchange.mutate().request(request).build());
            } catch (JwtException e) {
                return reject(exchange);
            }
        };
    }

    private static Mono<Void> reject(ServerWebExchange exchange) {
        exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
        return exchange.getResponse().setComplete();
    }

    public static class Config { }
}
```

```yaml
spring:
  cloud:
    gateway:
      server:
        webflux:
          default-filters:
            - RemoveRequestHeader=X-User-Id        # for all routes, also the public ones
          routes:
            - id: login                            # public: no Authentication here
              uri: lb://user-service
              predicates:
                - Path=/api/v1/auth/**
              filters:
                - StripPrefix=2
            - id: orders
              uri: lb://order-service
              predicates:
                - Path=/api/v1/orders/**
              filters:
                - StripPrefix=2
                - Authentication
```

In the service: `@RequestHeader("X-User-Id") Long userId`.

**Tested:**

| Request | Result |
|---|---|
| No token | 401, the service is never called |
| Good token for user 42 | The service sees `X-User-Id: 42` |
| Good token **and** a fake `X-User-Id: 1` | The service still sees 42 |
| Public route with a fake `X-User-Id: 1`, **without** the default filter | **The service sees 1** |
| The same, with `RemoveRequestHeader` | The service sees nothing |

**Passing it on:** when orders calls inventory, the header must go along. A small `RequestInterceptor` bean for Feign adds it: [Project 2](project-2-linkedin-clone.md#login).

| How much do you trust the inside? | Do |
|---|---|
| The services can only be reached through the gateway | A header is enough |
| Bigger company, many teams | Each service checks the token again (resource server), or mTLS between services |

### Common mistakes

- `add` instead of `set` for the header → **there are two values, and the attacker's is the first.**
- Only the protected routes are cleaned → **on a public route the fake header goes straight through.** I tested it. Remove it for all routes with a default filter.
- Services with open ports → **anybody sends `X-User-Id: 1` directly.** In Docker Compose: no `ports:` for them. In Kubernetes: no Ingress, plus a network policy.
- The gateway decides who may cancel which order → **it can't know.** The gateway checks *who* you are, the service checks *what* you may do.

________________________________________________________________________________

# Part 2: Settings

## Config Server

**The problem:** eight services, three environments. A changed value means 24 files.

A **config server** gives the settings to all services. They're in a **Git** repository, so you see who changed what, and you can go back.

```java
@SpringBootApplication
@EnableConfigServer                                  // spring-cloud-config-server
public class ConfigApplication { … }
```

```yaml
spring:
  cloud:
    config:
      server:
        git:
          uri: https://github.com/you/shop-config
          default-label: main                        # the branch
          username: ${GIT_USER}
          password: ${GIT_TOKEN}                     # for a private repository
```

```
shop-config/
├── application.yaml                  for all services
├── inventory-service.yaml            only for this service
└── inventory-service-prod.yaml       only for this service in prod
```

The client needs `spring-cloud-starter-config` and one line:

```yaml
spring:
  application:
    name: inventory-service                          # the file name
  config:
    import: configserver:${CONFIG_URL:http://localhost:8888}      # "optional:configserver:…" starts without it too
```

**Which one wins?** The more exact file: service + profile → service → `application.yaml`. And the config server wins over the file inside the jar. Look at it in the browser: `http://localhost:8888/inventory-service/prod`.

**Secrets:** Git is the wrong place. Use a real store (Vault, AWS Secrets Manager), or at least `{cipher}` values that the server decrypts.

### Common mistakes

- `No spring.config.import property has been defined` → **the starter is there, the line is missing.**
- The config server is down → **no service can start.** Run two copies of it. Those already running don't care.

> **In Kubernetes** many teams use ConfigMaps and Secrets instead: [Module 17](17-kubernetes-advanced.md#configmap-and-secret).

________________________________________________________________________________

## New Settings Without a Restart

**The problem:** change one value, restart eight services?

```java
@RestController
@RefreshScope                                        // made again with the new values after a refresh
class GreetingController {

    private final String greeting;

    GreetingController(@Value("${shop.greeting:none}") String greeting) { this.greeting = greeting; }
}
```

```yaml
management.endpoints.web.exposure.include: health, refresh
```

```bash
curl -X POST http://localhost:8081/actuator/refresh
# ["config.client.version","shop.greeting"]          the names of the changed values
```

**Tested:** after the Git commit, the old value stayed. Only after the `POST` did the new one come.

| | Gets new values after a refresh? |
|---|---|
| `@Value` in a normal bean | No |
| `@Value` in a `@RefreshScope` bean | Yes |
| `@ConfigurationProperties` class with setters | Yes |
| Port, thread pools | No, restart |

**For many copies:** Spring Cloud Bus sends the message over Kafka or RabbitMQ, so one call to `/actuator/busrefresh` reaches all. Today many teams simply do a rolling restart. It's slower, but every copy surely has the same values.

### Common mistakes

- `/actuator/refresh` is open to the internet → **protect it.**

________________________________________________________________________________

# Part 3: Seeing What Happens

## Three Kinds of Signals

| Signal | Answers | Tools |
|---|---|---|
| **Metrics** | *Is* something wrong? Numbers over time | Micrometer → Prometheus → Grafana |
| **Traces** | *Where* is it wrong? The way of one request | Micrometer Tracing → Zipkin, Jaeger, Tempo |
| **Logs** | *Why* is it wrong? | ELK, Loki |

You need them in this order: an alarm from a metric, the slow step in a trace, the reason in the log. Together it's called **observability**. **OpenTelemetry** is the common standard for all three.

________________________________________________________________________________

## Distributed Tracing

**The problem:** "Checkout took 4 seconds at 14:03." It went through the gateway, orders, inventory and payment. Which one was slow?

| Word | Meaning |
|---|---|
| **Trace** | One request on its whole way. It has one **trace ID** |
| **Span** | One step of it, with start and length |

```
trace 6b268b58041a…
├── api-gateway        GET /api/v1/orders/check/1   [==============================] 412 ms
│   └── order-service      GET /orders/check/1         [===========================] 398 ms
│       └── inventory-service  GET /inventory/1            [===================]     310 ms   ← here
```

The ID travels in a header (`traceparent`) from service to service. Micrometer adds it by itself.

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-zipkin</artifactId>
</dependency>
```

```yaml
management:
  tracing:
    sampling:
      probability: 1.0                  # all requests. The default is 0.1 = only 10%
```

```bash
docker run -d -p 9411:9411 openzipkin/zipkin      # then open http://localhost:9411
```

**The same ID is also in every log line**, between the brackets:

```
INFO … [order-service] [io-8083-exec-5] [6b268b58a1dbd7e70341ea1f17183499-887ac5abda9ebc43] … order check by 42
                                         └────────── trace ID ──────────┘ └── span ID ──┘
```

**Tested: at first the IDs were different in each service.** Two things were missing, and nothing told me:

| Missing | Symptom | Solution |
|---|---|---|
| Feign doesn't pass the ID on | Inventory starts a new trace | Add `io.github.openfeign:feign-micrometer` |
| The reactive gateway doesn't show it in its logs | Empty brackets | `spring.reactor.context-propagation: auto` |

Then one ID was in the logs of all three services.

> **2026 note:** Spring Cloud Sleuth was the old library for this. It ended with Boot 3. For a new system, `spring-boot-starter-opentelemetry` sends to anything that speaks OTLP.

### Common mistakes

- "My request isn't in Zipkin" → **sampling is 10%.** For learning 1.0, in production a small part.
- `RestClient.create()` or `new RestTemplate()` → **no ID goes along.** Only clients made with Spring's **builder bean** know about tracing.
- Work in another thread → **the ID gets lost.** See [Module 18](18-threads-async-and-scheduling.md#async-in-spring).

________________________________________________________________________________

## Logs in One Place

**The problem:** the error is in one of 14 containers, and that one was replaced ten minutes ago, with its log.

```mermaid
flowchart LR
    S["Services<br/>log JSON to the console"] --> C["Collector<br/>Filebeat, Logstash, Fluent Bit"]
    C --> E["Elasticsearch<br/>stores and searches"]
    E --> K["Kibana<br/>search and charts"]
```

**ELK** = Elasticsearch + Logstash + Kibana. Today a small collector (Filebeat, Elastic Agent, Fluent Bit) often takes the place of Logstash.

**Step 1 is the most useful one, and it's one line:** write logs as JSON, so nobody has to cut text into pieces.

```yaml
logging:
  structured:
    format:
      console: ecs              # or logstash, gelf
```

```json
{"@timestamp":"2026-12-19T14:02:54.456Z","log":{"level":"INFO","logger":"com.example.orders.OrderController"},
 "service":{"name":"order-service"},"message":"order check by 42","traceId":"6b268e8e61988217…","spanId":"fd34d0ed…"}
```

Step 2: in containers, log only to the console. The collector reads it there. Step 3: in Kibana, search for `traceId : "6b26…"` and you see the whole story over all services.

| Alternative | When |
|---|---|
| **Grafana Loki** | Cheaper: it only indexes labels, not the whole text |
| CloudWatch, Cloud Logging | You're in that cloud anyway |
| Datadog, New Relic, … | You pay and don't run it yourself |

### Common mistakes

- Elasticsearch on the laptop stops at once → **it wants a lot of memory.** Give Docker at least 4 GB and limit its heap.
- Passwords, tokens and personal data in logs → **now everybody in the company can search for them.**
- Keeping everything forever → **it becomes the most expensive part of the system.** 14 to 30 days are enough for most logs.

________________________________________________________________________________

# Part 4: Practice and Revision

## Build It Yourself

1. **Filter.** Write a route filter that refuses requests without a header `X-Client-Version`, with the smallest version as a setting (`- ClientVersion=3`).
2. **Login at the door.** The gateway checks the JWT. Try to cheat with your own `X-User-Id`.
3. **Config server.** Put the settings of both services into a Git repository, with a `dev` and a `prod` profile. Stop the config server and restart a service. What happens?
4. **Refresh.** A switch `shop.sale-active` that changes without a restart.
5. **One ID.** Find one request in the logs of all services by its trace ID. Take `feign-micrometer` out and look again.
6. **Find the slow one.** Put `Thread.sleep(800)` somewhere and let a friend find it with Zipkin only.

## Revision Tables

| Part | One line |
|---|---|
| `GlobalFilter` | For all routes |
| `AbstractGatewayFilterFactory` | Your own named filter |
| `@EnableConfigServer` | Settings from Git |
| `spring.config.import=configserver:` | Get them |
| `@RefreshScope` + `/actuator/refresh` | New values without a restart |
| Trace / span | Whole way / one step |
| `management.tracing.sampling.probability` | Which part of the requests is recorded |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| Authentication in the gateway / permissions in the service | Who are you / may you do this |
| Config server / Eureka | Settings / addresses |
| Trace ID / span ID | Same on the whole way / new at each step |
| Metric / log | A number over time / a text about one moment |
| Logstash / Elasticsearch / Kibana | Moves / stores / shows |

## Interview Questions

**1. Where do you check the JWT in a microservice system?**

<details>
<summary>Show answer</summary>

In the gateway, once for all. It puts the user's ID into a header, after removing any header with this name from outside. The services must not be reachable directly. Permissions stay in the service. With higher security, each service checks the token again.

Review: [Checking the User at the Door](#checking-the-user-at-the-door)

</details>

**2. What's a config server good for?**

<details>
<summary>Show answer</summary>

All settings of all services and environments in one Git repository, with history and review. Services load them at the start, and with `@RefreshScope` also while running. Secrets belong in a secret store.

Review: [Config Server](#config-server)

</details>

**3. A value was changed in Git, but the service still uses the old one. Why?**

<details>
<summary>Show answer</summary>

Nobody told the service. It needs a `POST /actuator/refresh` or a restart, and the bean must be `@RefreshScope` or a `@ConfigurationProperties` class.

Review: [New Settings Without a Restart](#new-settings-without-a-restart)

</details>

**4. How do you find out which of five services is slow?**

<details>
<summary>Show answer</summary>

With distributed tracing. Each request gets a trace ID that travels in a header. Each step is a span with its length. In Zipkin or Jaeger I see them as bars. With the same ID I find the log lines.

Review: [Distributed Tracing](#distributed-tracing)

</details>

**5. Metrics, traces, logs: when which?**

<details>
<summary>Show answer</summary>

Metrics show that something is wrong, and they're cheap, so alarms use them. Traces show where. Logs show why.

Review: [Three Kinds of Signals](#three-kinds-of-signals)

</details>

**6. The trace ID is different in each service. What do you check?**

<details>
<summary>Show answer</summary>

Is the header sent? The HTTP client must come from Spring's builder, and Feign needs the Micrometer module. In reactive code and other threads the context has to be passed on.

Review: [Distributed Tracing](#distributed-tracing)

</details>

________________________________________________________________________________

**Next:** [Module 14: Apache Kafka](14-apache-kafka.md) · [Back to the main page](../README.md)
