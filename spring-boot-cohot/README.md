# Spring Boot: Complete Study Notes

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, Spring Framework 7.1, Spring Security 7.2, Hibernate 7.4, PostgreSQL 17  
> **What this is:** my own notes for 20 topics and 2 projects, from the first bean to Kubernetes. They follow the order of a Spring Boot course I took, but the words, the examples and the code are my own. They don't replace the videos.

**How to read this doc**

This page joins everything: 20 modules, 2 projects and a revision sheet. Each topic in them answers the same questions: **What problem does it solve? How does it work? What does it look like in code? What goes wrong?**

| You want to | Go to |
|---|---|
| Learn a topic from the start | [All Modules](#all-modules) |
| Understand how it all fits together | [The Whole Picture](#the-whole-picture) |
| Get hands-on practice | [One App Through All Modules](#one-app-through-all-modules) and the two projects |
| Revise before an interview, or fix an error | **[Revision Sheet](notes/revision-sheet.md)** |
| Know what's different in your old project | [Course Version vs Today](#course-version-vs-today) |

## Contents

- [How to Study](#how-to-study)
- [All Modules](#all-modules)
- [The Whole Picture](#the-whole-picture)
- [One App Through All Modules](#one-app-through-all-modules)
- [A Plan for 12 Weeks](#a-plan-for-12-weeks)
- [Course Version vs Today](#course-version-vs-today)
- [Coming from Node.js](#coming-from-nodejs)
- [What You Need](#what-you-need)
- [What Was Tested](#what-was-tested)
- [Good Sources](#good-sources)

________________________________________________________________________________

## How to Study

1. **Watch** the lecture. At the top of each page a table says which part belongs to which lecture.
2. **Read** the same part here. Begin with "The problem". If you know the problem, the solution is easy to remember.
3. **Build** the tasks under "Build It Yourself", without looking at the code. That's the step where you really learn.
4. **Test yourself** with the questions at the end. Say the answer aloud, then open it. Wrong? Follow the "Review" link.

| Time | What to do |
|---|---|
| 10 minutes | One "Common mistakes" list, or five questions from the [Revision Sheet](notes/revision-sheet.md) |
| 1 hour | Half a module: read it, then write one small thing yourself |
| A weekend | One step of the bookshop or of a project |

________________________________________________________________________________

## All Modules

| | Module | Lectures | Video | Read | You learn |
|---|---|---|---|---|---|
| | **The basics** | | | | |
| 1 | [Spring and Spring Boot](notes/01-spring-and-spring-boot.md) | 8 | 2:15 | 30 min | Beans, injection, auto-configuration, Maven |
| 2 | [Spring MVC and REST APIs](notes/02-spring-mvc-and-rest-apis.md) | 10 | 4:26 | 32 min | Controllers, DTOs, validation, errors, streams |
| 3 | [Hibernate and Spring Data JPA](notes/03-hibernate-and-spring-data-jpa.md) | 10 | 4:25 | 29 min | Entities, queries, relations, N+1 |
| | **Ready for production** | | | | |
| 4 | [Production-Ready Features](notes/04-production-ready-features.md) | 8 | 3:25 | 19 min | Auditing, HTTP clients, logs, Actuator, OpenAPI |
| 5 | [Spring Security: Fundamentals](notes/05-spring-security-fundamentals.md) | 9 | 3:55 | 27 min | Filter chain, passwords, JWT |
| 6 | [Spring Security: Advanced](notes/06-spring-security-advanced.md) | 7 | 3:07 | 20 min | Refresh tokens, Google login, roles |
| 7 | [Testing](notes/07-testing.md) | 9 | 4:05 | 18 min | JUnit, Mockito, Testcontainers |
| 8 | [Deployment and CI/CD](notes/08-deployment-and-cicd.md) | 6 | 2:37 | 18 min | Profiles, Flyway, AWS |
| | **Deeper** | | | | |
| 9 | [Spring AI and RAG](notes/09-spring-ai-and-rag.md) | 7 | 3:52 | 24 min | Chat, embeddings, RAG, tools |
| 10 | [Aspect-Oriented Programming](notes/10-aspect-oriented-programming.md) | 6 | 1:38 | 13 min | Aspects, proxies, the self-call trap |
| 11 | [Caching and Transactions](notes/11-caching-and-transactions.md) | 8 | 3:42 | 22 min | Redis, rollback, isolation, locks |
| | **Many services** | | | | |
| 12 | [Microservices Basics](notes/12-microservices-basics.md) | 7 | 3:10 | 21 min | Eureka, gateway, Feign, Resilience4j |
| 13 | [Advanced Microservices](notes/13-microservices-advanced.md) | 7 | 2:32 | 15 min | Gateway filters, config server, tracing |
| 14 | [Apache Kafka](notes/14-apache-kafka.md) | 7 | 2:53 | 22 min | Partitions, groups, retries, outbox |
| | **Running it** | | | | |
| 15 | [Docker](notes/15-docker.md) | 6 | 2:41 | 16 min | Good images, Compose |
| 16 | [Kubernetes Basics](notes/16-kubernetes-basics.md) | 7 | 3:35 | 18 min | Pods, Deployments, Services, storage |
| 17 | [Advanced Kubernetes](notes/17-kubernetes-advanced.md) | 7 | 2:42 | 16 min | Ingress, secrets, autoscaling, GitHub Actions |
| | **Many requests at once** | | | | |
| 18 | [Threads, Async and Scheduling](notes/18-threads-async-and-scheduling.md) | 7 | 2:57 | 18 min | Pools, `@Async`, jobs |
| 19 | [Reactive Programming Basics](notes/19-reactive-programming-basics.md) | 5 | 1:53 | 13 min | Mono, Flux, operators |
| 20 | [WebFlux and Virtual Threads](notes/20-webflux-and-virtual-threads.md) | 8 | 3:14 | 14 min | Virtual threads, WebFlux, R2DBC |
| | **Projects** | | | | |
| P1 | [Airbnb Clone](notes/project-1-airbnb-clone.md) | 8 live | 19:26 | 28 min | No double bookings, payment, refunds, prices |
| P2 | [LinkedIn Clone](notes/project-2-linkedin-clone.md) | 9 live | 16:29 | 22 min | Five services, graph database, feed, uploads |
| | **[Revision Sheet](notes/revision-sheet.md)** | | | 29 min | Which annotation, which error, mock interview |

All together: 149 lectures with 63 hours of video, 36 hours of live classes, and **8 hours of reading**.

**No time for everything?** For a backend job, these eight come first: 1, 2, 3, 5, 7, 10, 11, 18. Then project 1, then 14 and 15.

________________________________________________________________________________

## The Whole Picture

One request, and the modules it goes through:

```mermaid
flowchart TB
    B["Browser"] --> G["Gateway: token, routing<br/>(modules 12, 13)"]
    G --> F["Security filter chain<br/>(5, 6)"]
    F --> D["DispatcherServlet, controller, validation<br/>(2)"]
    D --> P["Proxy: transaction, cache<br/>(10, 11)"]
    P --> S["Your service<br/>(1)"]
    S --> R["Repository, Hibernate, SQL<br/>(3)"]
    S -->|"event"| K[["Kafka<br/>(14)"]]
    S --> H["HTTP client to others<br/>(4, 12)"]
    R --> DB[("PostgreSQL")]
    K --> N["Other services"]
```

Around it: tests (7), the way to the server (8, 15, 16, 17), threads (18, 19, 20) and AI (9).

**If you can explain each arrow in two sentences, you're ready for most interviews.**

________________________________________________________________________________

## One App Through All Modules

The examples use a **bookshop**. Build it along the way, in one repository, with one Git tag per step. At the end it shows everything you can do.

| Step | Modules | Add | It works when |
|---|---|---|---|
| 1 | 1 to 3 | Books, authors and reviews with REST and PostgreSQL | The list of books needs one or two queries, not one for each book |
| 2 | 4 to 6 | Who changed what, logs, login with JWT, roles | No token gives 401, a wrong role gives 403 |
| 3 | 7, 8 | Tests with Testcontainers, Flyway, a pipeline | A push runs all tests by itself |
| 4 | 10, 11 | A cache, and selling the last copy only once | 10 buyers at once, 1 copy sold |
| 5 | 12 to 14 | Orders and inventory as two services, with Kafka | You stop inventory, and no order is lost |
| 6 | 15 to 17 | Compose, then Kubernetes | An update without one failed request |
| 7 | 9, 18 to 20 | Jobs at night, live prices, an assistant for customers | 1,000 browsers get the new price |

Each module ends with "Build It Yourself", with smaller tasks for the same app.

________________________________________________________________________________

## A Plan for 12 Weeks

For somebody with a job: **one hour on weekdays** (half reading, half building) and **three hours at the weekend** for building. Every Sunday ten questions, always from the modules of the weeks before.

| Week | Read | Build | Done when |
|---|---|---|---|
| 1 | 1, 2 | Bookshop: API, validation, errors | Every wrong request gets the right code |
| 2 | 3 | PostgreSQL, relations, paging | You've seen N+1 in the log and removed it |
| 3 | 4, 5 | Logs, login with JWT | You can draw the filter chain |
| 4 | 6, 7 | Refresh tokens, roles, tests | Tests run with a real database |
| 5 | 8, 10, 11 | Flyway, cache, last copy | 10 buyers, 1 sold |
| 6 | [Project 1](notes/project-1-airbnb-clone.md), parts 1 and 2 | Tables, search, hold | 20 buyers, never too many |
| 7 | Project 1, the rest | Payment, webhook, refund | The same webhook twice changes nothing |
| 8 | 18, 14 | Jobs, Kafka, outbox | You stop Kafka, and nothing is lost |
| 9 | 12, 13, 15 | Two services, gateway, Compose | One command starts everything |
| 10 | [Project 2](notes/project-2-linkedin-clone.md) | Graph, likes, notifications | 300 likes, one notification |
| 11 | 16, 17 | Kubernetes on the laptop | Update without a failed request |
| 12 | 19, 20, 9 | Virtual threads, live prices | All questions of the [Mock Interview](notes/revision-sheet.md#mock-interview) |

**You missed a week?** Go on where you stopped. Don't start again from the beginning.

________________________________________________________________________________

## Course Version vs Today

Most courses and tutorials, also the one I took (Spring Boot 3.3), are for Boot 3. New projects start with Boot 4. The ideas are the same. These things are different:

| Boot 3 and older tutorials | Today (Boot 4.2) | Module |
|---|---|---|
| `spring-boot-starter-web` | `spring-boot-starter-webmvc` (the old name still works, but is deprecated) | [2](notes/02-spring-mvc-and-rest-apis.md) |
| `com.fasterxml.jackson.databind.ObjectMapper` | `tools.jackson.databind.json.JsonMapper`. The annotations stay in the old package | [2](notes/02-spring-mvc-and-rest-apis.md#json-settings) |
| `RestTemplate` | `RestClient`. `RestTemplate` is deprecated since 4.2 | [4](notes/04-production-ready-features.md#calling-another-api) |
| Spring Retry as an extra library | `@Retryable` and `@ConcurrencyLimit` are in the framework | [4](notes/04-production-ready-features.md#timeouts-and-failures) |
| `@MockBean`, `@SpyBean` | `@MockitoBean`, `@MockitoSpyBean` | [7](notes/07-testing.md) |
| `TestRestTemplate` in `@SpringBootTest`, without anything else | `RestTestClient` with `@AutoConfigureRestTestClient` | [7](notes/07-testing.md#testing-the-whole-app) |
| Only the library `flyway-core` | `spring-boot-starter-flyway`. **Without it no migration runs** | [8](notes/08-deployment-and-cicd.md#flyway) |
| `MessageChatMemoryAdvisor` | Session memory | [9](notes/09-spring-ai-and-rag.md#memory) |
| `spring-boot-starter-aop` | `spring-boot-starter-aspectj` | [10](notes/10-aspect-oriented-programming.md) |
| `spring.cloud.gateway.routes` | `spring.cloud.gateway.server.webflux.routes`. **With the old name: 404 everywhere, and no warning** | [12](notes/12-microservices-basics.md#api-gateway) |
| OpenFeign | HTTP service clients. Feign still works, but gets no new features | [12](notes/12-microservices-basics.md#the-newer-way-http-service-clients) |
| Sleuth for trace IDs | Micrometer Tracing | [13](notes/13-microservices-advanced.md#distributed-tracing) |
| Kafka with ZooKeeper | Kafka alone (KRaft) | [14](notes/14-apache-kafka.md#the-words) |
| `-Djarmode=layertools` | `-Djarmode=tools` | [15](notes/15-docker.md#the-good-dockerfile) |
| ingress-nginx | Retired in March 2026. Gateway API, or another controller | [17](notes/17-kubernetes-advanced.md#ingress-and-gateway-api) |
| WebFlux, to serve many requests | Mostly MVC with virtual threads | [20](notes/20-webflux-and-virtual-threads.md#which-one) |

**Moving an old project:** first to 3.5, repair every deprecation warning, then to 4. The library `spring-boot-properties-migrator` shows settings with new names.

**In a job you'll see both.** Many companies are still on Boot 3, some on 2. So it's good to know the old names too.

________________________________________________________________________________

## Coming from Node.js

| Node.js | Spring Boot |
|---|---|
| `package.json`, npm | `pom.xml`, Maven |
| `node_modules` | `~/.m2/repository`, one for all projects |
| Express, NestJS | Spring MVC |
| `app.use(middleware)` | Filter, interceptor |
| NestJS `@Injectable()` | `@Service`, `@Component` |
| Zod, class-validator | Bean Validation (`@NotBlank`, `@Valid`) |
| Prisma, TypeORM | Spring Data JPA |
| `prisma migrate` | Flyway |
| `.env` | `application.yaml` + environment variables |
| Passport | Spring Security |
| Jest, Supertest | JUnit + AssertJ + Mockito, `MockMvc` |
| BullMQ, node-cron | `@Async`, `@Scheduled`, Kafka |
| `Promise` | `CompletableFuture`, `Mono` |
| Nodemon | DevTools |
| Event loop | One thread per request, or virtual threads |

**The biggest difference:** in Node, one thread runs your code. A variable in a module is safe between two `await`s. In Spring, **many threads use the same object at the same time**, so a field in a service can mix up two customers: [When Threads Share Data](notes/18-threads-async-and-scheduling.md#when-threads-share-data).

**The second one:** Prisma does what you write. Hibernate watches your objects and saves changes by itself: [The Persistence Context](notes/03-hibernate-and-spring-data-jpa.md#the-persistence-context).

________________________________________________________________________________

## What You Need

| Tool | For |
|---|---|
| JDK 21 or 25 | Both are long-term versions. The notes use 21 |
| IntelliJ IDEA (the free edition is enough) or VS Code | |
| Docker | PostgreSQL, Redis and Kafka, without installing them. Also for the tests |
| An HTTP client (Postman, Bruno, or `.http` files in the IDE) | |
| Git | One tag per step |

Start a project at [start.spring.io](https://start.spring.io): Maven, Java 21, then *Spring Web*, *Spring Data JPA*, *PostgreSQL Driver*, *Validation*. And a database in one line:

```bash
docker run -d --name shop-db -p 5432:5432 -e POSTGRES_DB=bookshop -e POSTGRES_PASSWORD=dev -v shop-data:/var/lib/postgresql/data postgres:17-alpine
```

________________________________________________________________________________

## What Was Tested

The Java code in these notes was compiled and run, and the tables with "measured" or "tested" come from real runs on one laptop in December 2026. Every page says at the top what it was tested with.

| Ran for real | Ran against a stand-in | Only checked in the official docs |
|---|---|---|
| Everything with PostgreSQL 17, Redis 7, Neo4j 5 and Kafka 4.4 in Docker | Spring AI, with a fake model | AWS: RDS, Beanstalk, CodePipeline |
| Five services with Eureka, gateway and config server | Stripe, with a fake server and real signatures | Google Cloud: GKE |
| Docker images and Compose | Cloudinary and Google Cloud Storage, with fake servers | The run of the GitHub Actions workflow (its file was checked with `actionlint`) |
| Kubernetes, on a small local cluster (k3s) | Login with Google, up to Google's page | Zipkin and the ELK servers, buildpacks, jib |

________________________________________________________________________________

## Good Sources

| | |
|---|---|
| Official | [Spring Boot](https://docs.spring.io/spring-boot/) · [Spring Framework](https://docs.spring.io/spring-framework/reference/) · [Spring Security](https://docs.spring.io/spring-security/reference/) · [Spring Data JPA](https://docs.spring.io/spring-data/jpa/reference/) · [Hibernate](https://hibernate.org/orm/documentation/) |
| Databases and messages | [PostgreSQL](https://www.postgresql.org/docs/) · [Kafka](https://kafka.apache.org/documentation/) · [Redis](https://redis.io/docs/latest/) |
| Running it | [Docker](https://docs.docker.com/) · [Kubernetes](https://kubernetes.io/docs/home/) |
| My other notes | [AWS Developer Associate](../AWS%20Certified%20Developer%20Associate%20%28DVA-C03%29/study-guide.md) · [Redis and its design patterns](https://github.com/berasumitdev/redis-design-patterns) |
