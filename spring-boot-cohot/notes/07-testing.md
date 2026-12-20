# Module 7: Testing

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, JUnit 6.1, Mockito 5.24, AssertJ 3.27, Testcontainers 2.0, JaCoCo 0.8.16. Every test in this doc ran green.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 6: Security Advanced](06-spring-security-advanced.md) · **Next:** [Module 8: Deployment and CI/CD](08-deployment-and-cicd.md)

**How to read this doc**

Tests aren't there to please a tool. They let you change code on a Friday without fear. The skill of this module is **choosing the smallest test that can catch the bug**: a plain Java test if it's a rule, a database test if it's SQL, the whole app only if it's about the parts working together. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 7.1 Introduction | [Why and What to Test](#why-and-what-to-test) |
| 7.2 JUnit and AssertJ | [JUnit](#junit), [AssertJ](#assertj) |
| 7.3 Unit vs integration tests | [Choosing the Right Test](#choosing-the-right-test) |
| 7.4 Persistence layer and Testcontainers | [Testcontainers](#testcontainers), [Testing the Repository](#testing-the-repository) |
| 7.5 Mockito | [Mockito](#mockito) |
| 7.6 Service layer | [Testing the Service](#testing-the-service) |
| 7.7 Integration tests | [Testing the Controller](#testing-the-controller), [Testing the Whole App](#testing-the-whole-app) |
| 7.8 JaCoCo | [Coverage with JaCoCo](#coverage-with-jacoco) |

## Contents

- **[Part 1: The Idea](#part-1-the-idea)**
  - [Why and What to Test](#why-and-what-to-test)
  - [Choosing the Right Test](#choosing-the-right-test)
- **[Part 2: The Tools](#part-2-the-tools)**
  - [JUnit](#junit)
  - [AssertJ](#assertj)
  - [Mockito](#mockito)
  - [Testcontainers](#testcontainers)
- **[Part 3: One Layer at a Time](#part-3-one-layer-at-a-time)**
  - [Testing the Service](#testing-the-service)
  - [Testing the Repository](#testing-the-repository)
  - [Testing the Controller](#testing-the-controller)
  - [Testing the Whole App](#testing-the-whole-app)
- **[Part 4: Keeping Tests Useful](#part-4-keeping-tests-useful)**
  - [Coverage with JaCoCo](#coverage-with-jacoco)
  - [Fast and Stable Tests](#fast-and-stable-tests)
- **[Part 5: Practice and Revision](#part-5-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: The Idea

## Why and What to Test

**The problem:** you fix a bug in the discount. Two weeks later somebody changes the same line, and the bug is back.

| Test this | Don't spend time on |
|---|---|
| Rules: discounts, limits, permissions | Getters and setters |
| Borders: 0, 1, the last one, one too many, empty, `null` | That Spring can inject |
| Every bug you fixed: first the failing test, then the fix | That `save()` saves |
| Your own SQL and JPQL | Private methods. Test them through the public one |
| Who may call what | |

**A good test has three parts:** Arrange (prepare), Act (one call), Assert (check). And a name that reads like a sentence: `refusesWhenOutOfStock`.

### Common mistakes

- A test without an assertion → **it only checks that nothing crashed.**
- A test that repeats the code (`verify` on every line) → **it breaks with every change** and finds no bugs. Check the result, not the way.

________________________________________________________________________________

## Choosing the Right Test

**The problem:** a test that starts the whole app takes seconds. Five hundred of them take an afternoon.

I measured the same small app in four ways:

| Kind | Starts | Time for the class | Finds |
|---|---|---|---|
| **Unit test** (JUnit + Mockito) | Nothing | **0.4 s** for 7 tests | Wrong rules |
| **`@WebMvcTest`** | Only the web layer | 6.3 s | Wrong URL, JSON, validation, status |
| **`@DataJpaTest`** + PostgreSQL in Docker | Only JPA | 8 s | Wrong queries and mappings |
| **`@SpringBootTest`** + PostgreSQL + real server | Everything | 14 s | Parts that don't fit together |

```mermaid
flowchart TD
    A["A few: whole app<br/>@SpringBootTest"] --- B["Some: one layer<br/>@WebMvcTest, @DataJpaTest"]
    B --- C["Many: plain Java<br/>JUnit + Mockito"]
```

This is the **test pyramid**. Many small and fast ones at the bottom, few big ones at the top.

| | Unit test | Integration test |
|---|---|---|
| Tests | One class | Several parts together |
| Others are | Fakes | Real, or in Docker |
| When it fails you know | Exactly where | Only that something is wrong |

### Common mistakes

- `@SpringBootTest` for everything → **minutes instead of seconds**, so people stop running them.
- Only mocks → **all tests are green and the app doesn't start.** You need a few real ones.

________________________________________________________________________________

# Part 2: The Tools

`spring-boot-starter-test` brings JUnit, AssertJ, Mockito, JSONPath and Awaitility.

> **2026 note:** in Boot 4 each technology has its own test starter: `spring-boot-starter-webmvc-test`, `-data-jpa-test`, `-security-test`, `-kafka-test`. Each of them includes `spring-boot-starter-test`. The test annotations also moved to new packages, so let the IDE import them again.

## JUnit

| Annotation | Meaning |
|---|---|
| `@Test` | This is a test |
| `@BeforeEach` / `@AfterEach` | Around every test |
| `@BeforeAll` / `@AfterAll` | Once per class, `static` |
| `@DisplayName("…")` | A readable name |
| `@Nested` | Group tests that share a setup |
| `@ParameterizedTest` + `@CsvSource`, `@ValueSource`, `@MethodSource` | The same test with many values |
| `@Disabled("why")` | Skip it, with a reason |
| `@Tag("slow")` | Run or skip a group |
| `@ExtendWith(…)` | Add an extension, like Mockito |

JUnit makes a **new object of the test class for every test**. So fields don't leak from one test to the next.

```java
@ParameterizedTest(name = "{0} books cost {1}")
@CsvSource({"1, 100", "4, 400", "5, 450", "10, 900"})          // 10% off for 5 or more
void discount(int quantity, BigDecimal expected) {
    assertThat(service.buy("9780441172719", quantity, "a@example.com")).isEqualByComparingTo(expected);
}
```

Four tests in six lines, and the border (4 and 5) is in it.

### Common mistakes

- Tests that need each other's order → **each test must work alone.**
- `import org.junit.Test` → **that's JUnit 4.** You need `org.junit.jupiter.api.Test`. With the wrong one, the test is silently not run.

________________________________________________________________________________

## AssertJ

Write `assertThat(`, then a dot, and the IDE shows what fits.

| Check | Code |
|---|---|
| A value | `assertThat(total).isEqualTo(200)` |
| Money | `assertThat(total).isEqualByComparingTo("200")` (see below) |
| A list | `assertThat(books).hasSize(2).extracting(Book::getTitle).containsExactly("Dune", "Emma")` |
| Any order | `.containsExactlyInAnyOrder(…)` |
| An Optional | `assertThat(found).isPresent().get().extracting(Book::getStock).isEqualTo(8)` |
| An exception | `assertThatThrownBy(() -> …).isInstanceOf(OutOfStockException.class).hasMessage("Only 10 left of Dune")` |
| A whole object | `assertThat(a).usingRecursiveComparison().ignoringFields("id").isEqualTo(b)` |
| Several checks, all reported | `assertSoftly(s -> { s.assertThat(…); s.assertThat(…); })` |

### Common mistakes

- `new BigDecimal("200.00").equals(new BigDecimal("200"))` is **false**, because the number of decimals differs → use `isEqualByComparingTo`.
- `assertThat(x.equals(y));` → **checks nothing!** There's no check after the bracket.

________________________________________________________________________________

## Mockito

**The problem:** to test the service you don't want a database and real emails.

A **mock** is a stand-in that you teach what to answer, and that remembers how it was called.

```java
@ExtendWith(MockitoExtension.class)               // no Spring: starts in milliseconds
class PurchaseServiceTest {

    @Mock BookRepository books;
    @Mock ReceiptSender receipts;
    @InjectMocks PurchaseService service;         // a real object, the mocks go into its constructor
```

| I want | Classic | BDD style (reads like a sentence) |
|---|---|---|
| Teach an answer | `when(books.findByIsbn("1")).thenReturn(…)` | `given(books.findByIsbn("1")).willReturn(…)` |
| Teach an error | `.thenThrow(new …)` | `.willThrow(new …)` |
| A `void` method fails | `doThrow(…).when(receipts).send(…)` | `willThrow(…).given(receipts).send(…)` |
| Was it called? | `verify(receipts).send(…)` | `then(receipts).should().send(…)` |
| Never called | `verify(receipts, never()).send(…)` | `then(receipts).shouldHaveNoInteractions()` |
| What was passed? | `ArgumentCaptor` | `ArgumentCaptor` |

| | Mock | Spy |
|---|---|---|
| Without teaching | Does nothing, returns `null`, 0 or empty | Calls the **real** method |
| Use | Almost always | Rarely: old code you can't change |

### Common mistakes

- `InvalidUseOfMatchersException` → **when one argument is a matcher, all must be:** `send(eq("asha"), anyString())`.
- `UnnecessaryStubbingException` → **you taught something nobody used.** Delete it, or move it to the test that needs it.
- `when(…)` on a spy calls the real method → use `doReturn(x).when(spy).method()`.
- Mocking `Book` or a DTO → **use a real object.** Mock only the things at the border: repositories, senders, clocks, other services.
- `LocalDate.now()` inside the code → **can't be tested.** Inject a `Clock` and use `Clock.fixed(…)` in tests.

________________________________________________________________________________

## Testcontainers

**The problem:** tests on H2 are green, and PostgreSQL in production says "syntax error". The two databases are different.

Testcontainers starts a **real** PostgreSQL in Docker for the test and removes it at the end.

```java
@TestConfiguration(proxyBeanMethods = false)
public class TestcontainersConfig {

    @Bean
    @ServiceConnection                            // sets the datasource URL, user and password for you
    PostgreSQLContainer postgres() {
        return new PostgreSQLContainer("postgres:17-alpine");
    }
}
```

Use it with `@Import(TestcontainersConfig.class)`. It works the same for Redis, Kafka, MongoDB, RabbitMQ and Neo4j.

**Also good for development:** a `main` method in the test folder that starts the app with its containers, so nobody has to install a database:

```java
public class TestBookshopApplication {
    public static void main(String[] args) {
        SpringApplication.from(BookshopApplication::main).with(TestcontainersConfig.class).run(args);
    }
}
```

> **2026 note:** Testcontainers 2 renamed things. The artifacts are now `testcontainers-postgresql` and `testcontainers-junit-jupiter`, the class is `org.testcontainers.postgresql.PostgreSQLContainer`, and the `<?>` after it is gone.

### Common mistakes

- "Could not find a valid Docker environment" → **Docker isn't running**, or it uses another socket. With Docker Desktop on Linux check `DOCKER_HOST`.
- `latest` as the version → **one day the tests break** without any change by you. Use the same version as production.

________________________________________________________________________________

# Part 3: One Layer at a Time

## Testing the Service

The code to test:

```java
@Transactional
public BigDecimal buy(String isbn, int quantity, String customer) {
    Book book = books.findByIsbn(isbn).orElseThrow(() -> new NoSuchElementException("No book " + isbn));
    book.takeFromStock(quantity);                                            // throws OutOfStockException
    BigDecimal total = book.getPrice().multiply(BigDecimal.valueOf(quantity));
    if (quantity >= 5) total = total.multiply(new BigDecimal("0.90"));       // 10% off for 5 or more
    receipts.send(customer, quantity + " x " + book.getTitle() + " = " + total);
    return total;
}
```

The test:

```java
@Captor ArgumentCaptor<String> text;
Book dune = new Book("9780441172719", "Dune", new BigDecimal("100.00"), 10);

@Nested @DisplayName("when the book exists")
class Found {

    @BeforeEach
    void setUp() {
        given(books.findByIsbn("9780441172719")).willReturn(Optional.of(dune));
    }

    @Test
    @DisplayName("takes the books from stock and sends a receipt")
    void buys() {
        BigDecimal total = service.buy("9780441172719", 2, "asha@example.com");

        assertThat(total).isEqualByComparingTo("200");
        assertThat(dune.getStock()).isEqualTo(8);
        then(receipts).should().send(eq("asha@example.com"), text.capture());
        assertThat(text.getValue()).contains("2 x Dune");
    }

    @Test
    void refusesWhenOutOfStock() {
        assertThatThrownBy(() -> service.buy("9780441172719", 11, "a@example.com"))
                .isInstanceOf(OutOfStockException.class)
                .hasMessage("Only 10 left of Dune");
        then(receipts).shouldHaveNoInteractions();          // no email for a failed purchase
    }
}

@Test
void unknownBook() {
    given(books.findByIsbn(anyString())).willReturn(Optional.empty());
    assertThatExceptionOfType(NoSuchElementException.class).isThrownBy(() -> service.buy("x", 1, "a@example.com"));
}
```

### Common mistakes

- *"My `@Transactional` is tested here."* → **No.** There's no Spring, so there's no proxy and no transaction. Rollback needs an integration test.

________________________________________________________________________________

## Testing the Repository

```java
@DataJpaTest                                      // only JPA: entities, repositories, a transaction per test
@Import(TestcontainersConfig.class)
class BookRepositoryTest {

    @Autowired BookRepository books;
    @Autowired TestEntityManager em;

    @Test
    void searchIgnoresCase() {
        em.persistAndFlush(new Book("1", "Dune", BigDecimal.TEN, 1));
        em.persistAndFlush(new Book("2", "Emma", BigDecimal.TEN, 1));

        assertThat(books.search("DUN")).extracting(Book::getTitle).containsExactly("Dune");
    }

    @Test
    void isbnIsUnique() {
        books.saveAndFlush(new Book("1", "Dune", BigDecimal.TEN, 1));

        assertThatThrownBy(() -> books.saveAndFlush(new Book("1", "Copy", BigDecimal.TEN, 1)))
                .isInstanceOf(DataIntegrityViolationException.class);
    }
}
```

Each test runs in a transaction that is **rolled back** at the end. So the tests don't see each other's data.

### Common mistakes

- `save()` and no error for a duplicate → **nothing was sent to the database yet.** Use `saveAndFlush`.
- Save and then read gives the same object → **it comes from the persistence context**, not from the database. Call `em.clear()` in between.
- It uses H2 although you have Testcontainers → in Boot 3 you needed `@AutoConfigureTestDatabase(replace = NONE)`. In Boot 4 a container with `@ServiceConnection` is kept.

________________________________________________________________________________

## Testing the Controller

```java
@WebMvcTest(PurchaseController.class)             // only the web layer, no database, no real server
class PurchaseControllerTest {

    @Autowired MockMvcTester mvc;
    @MockitoBean PurchaseService purchases;       // was @MockBean before Spring Boot 3.4

    @Test
    void returnsTheTotal() {
        given(purchases.buy("1", 2, "asha")).willReturn(new BigDecimal("200.00"));

        assertThat(mvc.post().uri("/api/purchases").contentType(MediaType.APPLICATION_JSON).content("""
                {"isbn": "1", "quantity": 2, "customer": "asha"}"""))
                .hasStatusOk()
                .bodyJson().extractingPath("$.total").asNumber().isEqualTo(200.00);
    }

    @Test
    void refusesZeroBooks() {
        assertThat(mvc.post().uri("/api/purchases").contentType(MediaType.APPLICATION_JSON).content("""
                {"isbn": "1", "quantity": 0, "customer": "asha"}"""))
                .hasStatus(HttpStatus.BAD_REQUEST);
        then(purchases).shouldHaveNoInteractions();
    }
}
```

`MockMvcTester` is the AssertJ version of `MockMvc`. The classic style still works: `mockMvc.perform(post(…)).andExpect(status().isOk()).andExpect(jsonPath("$.total").value(200.0))`.

### Common mistakes

- "No qualifying bean of type PurchaseService" → **`@WebMvcTest` doesn't load services.** Add `@MockitoBean`.
- 401 or 403 in all tests → **Spring Security is part of the web layer.** Add `@WithMockUser`, and `@Import(SecurityConfig.class)` for your own rules.
- "JPA metamodel must not be empty" → `@EnableJpaAuditing` sits on the main class. Move it to its own configuration ([Module 4](04-production-ready-features.md#who-created-it-and-when)).

________________________________________________________________________________

## Testing the Whole App

```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)   // a real server on a free port
@AutoConfigureRestTestClient
@Import(TestcontainersConfig.class)
class PurchaseFlowIT {

    @Autowired RestTestClient http;
    @Autowired BookRepository books;

    @BeforeEach
    void cleanDatabase() {                        // @Transactional can't roll back work done in the server's thread
        books.deleteAll();
        books.save(new Book("1", "Dune", new BigDecimal("100.00"), 3));
    }

    @Test
    void buyingReducesTheStock() {
        http.post().uri("/api/purchases").contentType(MediaType.APPLICATION_JSON)
                .body(new PurchaseController.Purchase("1", 2, "asha"))
                .exchange()
                .expectStatus().isOk()
                .expectBody().jsonPath("$.total").isEqualTo(200.0);

        assertThat(books.findByIsbn("1")).get().extracting(Book::getStock).isEqualTo(1);
    }

    @Test
    void cannotBuyMoreThanTheStock() {
        http.post().uri("/api/purchases").contentType(MediaType.APPLICATION_JSON)
                .body(new PurchaseController.Purchase("1", 4, "asha"))
                .exchange()
                .expectStatus().isEqualTo(409)
                .expectBody().jsonPath("$.detail").isEqualTo("Only 3 left of Dune");
    }
}
```

| `webEnvironment` | Server | Client |
|---|---|---|
| `MOCK` (default) | No real one | `MockMvcTester` + `@AutoConfigureMockMvc` |
| `RANDOM_PORT` | Real, on a free port | `RestTestClient` + `@AutoConfigureRestTestClient` |
| `NONE` | No web at all | Call beans directly |

> **2026 note:** `TestRestTemplate` is deprecated since Boot 4.2. `RestTestClient` is the new one (dependency `spring-boot-resttestclient`). `WebTestClient` is for reactive apps. And `@SpringBootTest` no longer brings MockMvc by itself.

**Names decide who runs it:** `*Test` runs with `mvn test` (Surefire). `*IT` runs with `mvn verify` (Failsafe, which you must add to the `pom.xml`). So slow tests don't disturb you all the time.

### Common mistakes

- `@Transactional` on a `RANDOM_PORT` test doesn't clean up → **the server works in another thread with its own transaction.** Clean in `@BeforeEach`.
- Other services in tests → use WireMock or `MockRestServiceServer`, never the real payment provider.
- `Thread.sleep(2000)` for async work → **slow and still fails sometimes.** Use Awaitility: `await().atMost(5, SECONDS).untilAsserted(() -> …)`.

________________________________________________________________________________

# Part 4: Keeping Tests Useful

## Coverage with JaCoCo

**The problem:** which parts of the code did no test ever run?

```xml
<plugin>
  <groupId>org.jacoco</groupId>
  <artifactId>jacoco-maven-plugin</artifactId>
  <version>0.8.16</version>
  <executions>
    <execution><goals><goal>prepare-agent</goal></goals></execution>
    <execution><id>report</id><phase>verify</phase><goals><goal>report</goal></goals></execution>
    <execution>
      <id>check</id>
      <goals><goal>check</goal></goals>
      <configuration>
        <rules>
          <rule>
            <limits>
              <limit><counter>LINE</counter><value>COVEREDRATIO</value><minimum>0.80</minimum></limit>
            </limits>
          </rule>
        </rules>
      </configuration>
    </execution>
  </executions>
</plugin>
```

`mvn verify` writes `target/site/jacoco/index.html` and **fails the build below 80%**.

| Colour | Meaning |
|---|---|
| Green | Was run |
| Yellow | Only one side of an `if` was run |
| Red | Never run |

**Coverage shows what isn't tested. It doesn't show what is tested well.** A test without an assertion gives 100% too. Leave out generated code, DTOs and configuration, and look at the red lines in your services.

### Common mistakes

- 100% as a goal → **people write tests for getters.** 70 to 80% with good tests is worth more.
- The report is empty → **another plugin sets `argLine`** and removes JaCoCo's part. Write `<argLine>@{argLine} …</argLine>`.

________________________________________________________________________________

## Fast and Stable Tests

| Do | Why |
|---|---|
| Keep the Spring context the same in many tests | **Spring reuses a started context** when the configuration is equal. Every other `@MockitoBean` set or property starts a new one |
| Put common settings into one base class | The same reason |
| Avoid `@DirtiesContext` | It throws the context away |
| One container for all test classes | The `@Bean` way above does it as long as the context is reused |
| No fixed ports, no real time, no random data without a fixed seed | "Flaky" tests destroy trust |

**A flaky test is worse than none.** People learn to ignore red. Fix it or delete it the same day.

________________________________________________________________________________

# Part 5: Practice and Revision

## Build It Yourself

1. **Discount.** Write the tests first: 1, 4, 5, 10 books. Then the code (test-driven development). Then change `>=` to `>` and see which test notices it.
2. **Orders.** Unit tests for `OrderService`: happy path, unknown book, sold out, the repository throws. Mock only what's outside.
3. **Your hardest query.** A `@DataJpaTest` with Testcontainers for the search with filters and paging from Module 3.
4. **Controller.** For one endpoint: 200, 400, 404, 401 and 403.
5. **Full flow.** Sign up → log in → order → see the order, with a real server and a real database.
6. **Coverage.** Add JaCoCo with 80%. Find one red line that really needs a test and one that doesn't.

## Revision Tables

**Annotations of this module**

| Annotation | Loads |
|---|---|
| `@ExtendWith(MockitoExtension.class)` | Nothing from Spring |
| `@WebMvcTest` | Controllers, advice, security, JSON |
| `@DataJpaTest` | Entities, repositories. Rolls back after each test |
| `@JsonTest`, `@RestClientTest` | Only JSON / only an HTTP client |
| `@SpringBootTest` | Everything |
| `@MockitoBean` | Replaces a bean with a mock |
| `@ServiceConnection` | Container → connection settings |
| `@ActiveProfiles("test")` | `application-test.yaml` |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| Unit / integration | One class / parts together |
| `@Mock` / `@MockitoBean` | Plain Mockito / a mock inside the Spring context |
| Mock / spy | Does nothing / calls the real thing |
| `given` / `then` | Teach before / check after |
| `*Test` / `*IT` | Surefire, `mvn test` / Failsafe, `mvn verify` |
| `isEqualTo` / `isEqualByComparingTo` | `200.00` ≠ `200` / equal in value |

## Interview Questions

**1. What's the difference between a unit and an integration test?**

<details>
<summary>Show answer</summary>

A unit test checks one class alone, with fakes around it, in milliseconds. An integration test checks that several parts work together, for example a controller, a service and a real database. You want many of the first and a few of the second.

Review: [Choosing the Right Test](#choosing-the-right-test)

</details>

**2. `@Mock` or `@MockitoBean`?**

<details>
<summary>Show answer</summary>

`@Mock` is plain Mockito, without Spring. `@MockitoBean` puts the mock into the Spring context and replaces the real bean. You need it with `@WebMvcTest` and `@SpringBootTest`. It was called `@MockBean` before.

Review: [Testing the Controller](#testing-the-controller)

</details>

**3. Why Testcontainers and not H2?**

<details>
<summary>Show answer</summary>

H2 isn't your production database. Types, locks, functions and constraints behave differently, so tests can be green while production fails. Testcontainers runs the same version as production in Docker.

Review: [Testcontainers](#testcontainers)

</details>

**4. What does `@DataJpaTest` do?**

<details>
<summary>Show answer</summary>

It starts only the JPA parts: entities, repositories and a data source. Each test runs in a transaction that's rolled back. Controllers and services aren't loaded.

Review: [Testing the Repository](#testing-the-repository)

</details>

**5. Your test saves a duplicate and no exception comes. Why?**

<details>
<summary>Show answer</summary>

Hibernate collects the SQL and sends it at flush or commit. In a test with rollback the commit never comes. Call `saveAndFlush` or `em.flush()`.

Review: [Testing the Repository](#testing-the-repository)

</details>

**6. When would you use a spy?**

<details>
<summary>Show answer</summary>

When you need the real object but want to replace or watch one method, mostly in old code. If you need it often, the class probably does too much.

Review: [Mockito](#mockito)

</details>

**7. How do you test that a transaction rolls back?**

<details>
<summary>Show answer</summary>

With an integration test. Call the service through Spring, let it fail in the middle, then read the database with a new query and check that nothing changed. The test itself must not be `@Transactional`.

Review: [Testing the Service](#testing-the-service)

</details>

**8. Is 100% coverage a good goal?**

<details>
<summary>Show answer</summary>

No. Coverage only says that a line ran, not that its result was checked. Use it to find untested rules, and set a fair minimum like 80%.

Review: [Coverage with JaCoCo](#coverage-with-jacoco)

</details>

**9. Your test suite takes 12 minutes. What do you do?**

<details>
<summary>Show answer</summary>

Look at how many Spring contexts start (each different mock or property makes a new one) and join them. Move rules into unit tests. Share containers. Run slow tests separately as `*IT`. Then run classes in parallel.

Review: [Fast and Stable Tests](#fast-and-stable-tests)

</details>

________________________________________________________________________________

**Next:** [Module 8: Deployment and CI/CD](08-deployment-and-cicd.md) · [Back to the main page](../README.md)
