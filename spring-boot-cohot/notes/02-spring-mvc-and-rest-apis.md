# Module 2: Spring MVC and REST APIs

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0. Every response shown here is the real output of the bookshop app.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 1: Basics](01-spring-and-spring-boot.md) · **Next:** [Module 3: Hibernate and Spring Data JPA](03-hibernate-and-spring-data-jpa.md)

**How to read this doc**

This module turns the bookshop into a real REST API: create, read, change and delete books, check the input and give clean errors. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 2.1 MVC architecture, Tomcat, DispatcherServlet | [The Journey of a Request](#the-journey-of-a-request), [Three Layers](#three-layers) |
| 2.2 Presentation layer, DTO, controllers | [Controllers and Mappings](#controllers-and-mappings), [Reading the Request](#reading-the-request), [DTOs](#dtos) |
| 2.3 Persistence layer, JpaRepository | [The Persistence Layer in Short](#the-persistence-layer-in-short) |
| 2.4 Service layer | [The Service Layer](#the-service-layer) |
| 2.5 PUT, PATCH, DELETE | [GET, POST, PUT, PATCH, DELETE](#get-post-put-patch-delete), [Status Codes](#status-codes) |
| 2.6 Validation and a custom annotation | [Validation](#validation), [Your Own Validation Annotation](#your-own-validation-annotation) |
| 2.7 Exception handling | [One Place for All Errors](#one-place-for-all-errors) |
| 2.8 Transforming the API response | [Wrapping Every Response](#wrapping-every-response) |
| 2.9 Lambda and streams | [Lambdas](#lambdas), [Streams](#streams) |

## Contents

- **[Part 1: How a Request Travels](#part-1-how-a-request-travels)**
  - [The Journey of a Request](#the-journey-of-a-request)
  - [Three Layers](#three-layers)
- **[Part 2: Building the API](#part-2-building-the-api)**
  - [Controllers and Mappings](#controllers-and-mappings)
  - [Reading the Request](#reading-the-request)
  - [GET, POST, PUT, PATCH, DELETE](#get-post-put-patch-delete)
  - [Status Codes](#status-codes)
  - [DTOs](#dtos)
  - [The Service Layer](#the-service-layer)
  - [The Persistence Layer in Short](#the-persistence-layer-in-short)
- **[Part 3: Checking Input and Reporting Errors](#part-3-checking-input-and-reporting-errors)**
  - [Validation](#validation)
  - [Your Own Validation Annotation](#your-own-validation-annotation)
  - [One Place for All Errors](#one-place-for-all-errors)
  - [Wrapping Every Response](#wrapping-every-response)
- **[Part 4: Useful Extras](#part-4-useful-extras)**
  - [Filters and Interceptors](#filters-and-interceptors)
  - [JSON Settings](#json-settings)
  - [Files Up and Down](#files-up-and-down)
  - [API Versions](#api-versions)
- **[Part 5: Lambdas and Streams](#part-5-lambdas-and-streams)**
  - [Lambdas](#lambdas)
  - [Streams](#streams)
- **[Part 6: Practice and Revision](#part-6-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: How a Request Travels

## The Journey of a Request

**The problem:** a browser sends text over a network cable. Your code is a Java method. Who connects them?

```mermaid
sequenceDiagram
    participant C as Client
    participant T as Tomcat
    participant F as Filters
    participant D as DispatcherServlet
    participant M as Your controller
    C->>T: GET /api/books/7
    T->>F: one thread takes the request
    F->>D: security, logging, CORS
    D->>D: find the method for GET /api/books/{id}
    D->>M: call get(7)
    M-->>D: BookResponse object
    D-->>C: JSON, 200 OK
```

| Part | Job |
|---|---|
| **Tomcat** | Listens on port 8080, gives each request a thread from its pool |
| **Filter** | Runs before and after everything. Security lives here |
| **DispatcherServlet** | The one front door of Spring MVC. It gets every request and finds the right method |
| **HandlerMapping** | The list "GET /api/books/{id} → `BookController.get`" |
| **HandlerAdapter** | Prepares the parameters and calls the method |
| **HttpMessageConverter** | JSON → object and object → JSON (with Jackson) |
| **HandlerExceptionResolver** | Finds your `@ExceptionHandler` when something is thrown |

This is the **front controller** pattern: one servlet for everything, instead of one servlet for each URL.

**MVC** means Model (data), View (what the user sees), Controller (takes the request). In a REST API there is no view: the JSON is the answer.

| | `@Controller` | `@RestController` |
|---|---|---|
| A returned `String` means | The name of an HTML template | The text itself |
| Use | Pages made on the server | APIs |
| Relation | | `@Controller` + `@ResponseBody` on every method |

### Common mistakes

- `@Controller` in an API, and the answer is a 404 or "circular view path" → **Spring looks for a template.** Use `@RestController`.
- "Each request has its own controller object" → **No.** There's one controller for all threads. Don't keep request data in its fields.

________________________________________________________________________________

## Three Layers

**The problem:** a controller that checks input, calculates prices and writes SQL can't be tested or reused.

| Layer | Knows about | Must not know about |
|---|---|---|
| **Controller** | URLs, status codes, JSON | SQL, business rules |
| **Service** | The rules of the business, transactions | HTTP, status codes |
| **Repository** | The database | Everything else |

Calls go down only: controller → service → repository. A good test question is: *"Could I call this service from a scheduled job?"* If it needs an `HttpServletRequest`, the answer is no.

### Common mistakes

- A service returning `ResponseEntity` → **that's the controller's job.** Return an object or throw an exception.
- A controller calling a repository directly "because it's simple" → **rules get copied** as soon as a second place needs them. For a real one-line read it's a matter of taste, but be consistent.

________________________________________________________________________________

# Part 2: Building the API

## Controllers and Mappings

**The problem:** which method answers which URL?

```java
@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping                                  // GET /api/books?title=dune
    public List<BookResponse> search(@RequestParam(required = false) String title) {
        return bookService.search(title);
    }

    @GetMapping("/{id}")                         // GET /api/books/7
    public BookResponse get(@PathVariable Long id) {
        return bookService.get(id);
    }

    @PostMapping                                 // 201 Created + Location header
    public ResponseEntity<BookResponse> create(@Valid @RequestBody BookRequest request) {
        BookResponse created = bookService.create(request);
        URI location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}").buildAndExpand(created.id()).toUri();
        return ResponseEntity.created(location).body(created);
    }

    @PutMapping("/{id}")                         // replaces the whole book
    public BookResponse replace(@PathVariable Long id, @Valid @RequestBody BookRequest request) {
        return bookService.replace(id, request);
    }

    @PatchMapping("/{id}")                       // changes only the fields that were sent
    public BookResponse patch(@PathVariable Long id, @Valid @RequestBody BookPatch patch) {
        return bookService.patch(id, patch);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        bookService.delete(id);
    }
}
```

**Good URLs**

| Rule | Good | Not so good |
|---|---|---|
| Nouns, not verbs | `POST /api/books` | `POST /api/createBook` |
| Plural | `/api/books/7` | `/api/book/7` |
| Belongs to a parent | `/api/books/7/reviews` | `/api/getReviewsOfBook?id=7` |
| Filter, sort, page in the query | `/api/books?genre=classic&page=2` | `/api/books/classic/page/2` |
| An action that isn't CRUD | `POST /api/orders/5/cancel` | `GET /api/cancelOrder/5` |

### Common mistakes

- `GET /api/books/` gives 404 and `/api/books` works → **since Spring 6 a trailing slash is a different URL.** I tested it: 404.
- Two methods with the same mapping → **"Ambiguous mapping" at start-up.** Make the paths different.
- `@PathVariable Long id` fails with "parameter name information not available" → **compile with `-parameters`.** Boot's Maven parent does it for you.

________________________________________________________________________________

## Reading the Request

**The problem:** data can arrive in the URL, the query, the headers or the body.

| Where | Example | Annotation |
|---|---|---|
| Path | `/books/7` | `@PathVariable Long id` |
| Query | `?page=2&tag=a&tag=b` | `@RequestParam(defaultValue = "0") int page`, `@RequestParam List<String> tag` |
| Header | `X-Request-Id: abc` | `@RequestHeader(name = "X-Request-Id", required = false) String requestId` |
| Cookie | `refresh=…` | `@CookieValue String refresh` |
| Body | JSON | `@RequestBody BookRequest book` |
| Many query values in one object | `?title=x&maxPrice=500` | `@ModelAttribute BookFilter filter` (a record works) |
| Date | `?from=2026-12-19` | `@DateTimeFormat(iso = ISO.DATE) LocalDate from` |

**Path or query?** The path says *which* thing. The query says *how you want it*: filtered, sorted, page 2.

### Common mistakes

- A missing `@RequestParam` gives 400 → **it's required by default.** Use `required = false` or a `defaultValue`.
- `@RequestParam int page` with `required = false` and no default → **`int` can't be `null`,** so it's an error. Use `Integer` or a default.
- Two `@RequestBody` parameters → **a request has one body.** Make one DTO with both.

________________________________________________________________________________

## GET, POST, PUT, PATCH, DELETE

**The problem:** networks fail. A client that gets no answer wants to know: *can I just send it again?*

| Method | Meaning | Changes data? | Safe to repeat (idempotent)? |
|---|---|---|---|
| GET | Read | No | Yes |
| POST | Create, or "do something" | Yes | **No**, it may create two |
| PUT | Replace the whole thing | Yes | Yes |
| PATCH | Change some fields | Yes | Usually, but not guaranteed |
| DELETE | Remove | Yes | Yes. The second call gives 404, but the result is the same |

**PUT vs PATCH.** With PUT, a field you leave out becomes empty. With PATCH, it stays.

```java
/** Every field may be missing. A missing field (null) means "leave it as it is". */
public record BookPatch(
        @Size(min = 1, max = 200) String title,
        @Positive BigDecimal price,
        @PositiveOrZero Integer stock) {          // Integer, not int, so it can be missing
}
```

```java
if (patch.title() != null) book.setTitle(patch.title());
if (patch.price() != null) book.setPrice(patch.price());
```

This has one limit: you can't *clear* a field, because `null` already means "not sent". If you need that, read the body as a `JsonNode` or a `Map` and check whether the key exists.

You may see a PATCH built with reflection: go over a `Map<String, Object>` and set each field by name. **It's dangerous in a real API.** A client can send `"id"`, `"role"` or `"price"` and change things nobody meant to open. A small DTO lists exactly what may change.

### Common mistakes

- `GET /api/books/7/delete` → **GET must never change data.** Browsers and crawlers open links by themselves.
- POST sent twice creates two orders → **use an idempotency key**: the client sends a unique `Idempotency-Key` header and the server keeps the first result. [Project 1](project-1-airbnb-clone.md#step-3-payment) needs this for payments.

________________________________________________________________________________

## Status Codes

**The problem:** the client's code must know what happened without reading the text.

| Code | Say it when… |
|---|---|
| **200** OK | It worked and here's the result |
| **201** Created | A new thing exists. Add a `Location` header with its URL |
| **202** Accepted | It will happen later (a job was started) |
| **204** No Content | It worked and there's nothing to say (DELETE) |
| **400** Bad Request | The input is wrong |
| **401** Unauthorized | I don't know who you are |
| **403** Forbidden | I know who you are, and you may not do this |
| **404** Not Found | No such thing |
| **405** / **415** | Wrong method / wrong content type |
| **409** Conflict | It clashes with the current state: duplicate, sold out, old version |
| **422** | The JSON is fine but the content isn't. Many APIs just use 400 |
| **429** | Too many requests |
| **500** | Our bug |
| **502 / 503 / 504** | Something behind us failed / we're not available / it took too long |

These are real answers from the bookshop, without any extra code from me for the last five:

| Request | Answer |
|---|---|
| Valid new book | 201, `Location: http://localhost/api/books/1` |
| Same ISBN again | 409 |
| `/api/books/99` | 404 |
| `/api/books/abc` | 400 "Failed to convert 'id' with value: 'abc'" |
| Body is `{` | 400 "Failed to read request" |
| `Content-Type: text/plain` | 415 |
| `POST /api/books/1` | 405, `Allow: GET, DELETE, PATCH, PUT` |
| `/api/nothing` | 404 "No static resource api/nothing." |

### Common mistakes

- Always 200 with `{"success": false}` → **caches, retries, monitoring and other developers all trust the code.** Use real codes.
- 500 for a missing book → **4xx means the client's mistake, 5xx means yours.** Your alarms should ring only for 5xx.

________________________________________________________________________________

## DTOs

**The problem:** if you return the database entity, your API and your table are the same thing. Change one and the other breaks. And private columns leak.

A **DTO** (Data Transfer Object) is a small class only for the API. Java records are perfect for it:

```java
public record BookResponse(Long id, String title, String isbn, BigDecimal price,
                           LocalDate publishedOn, boolean inStock) {

    static BookResponse from(Book book) {
        return new BookResponse(book.getId(), book.getTitle(), book.getIsbn(), book.getPrice(),
                book.getPublishedOn(), book.getStock() > 0);
    }
}
```

| Reason to use DTOs | Example |
|---|---|
| Hide fields | Password hash, internal notes |
| Protect fields | The client can't send `id` or `role` |
| Different shape | `inStock: true` instead of the exact number |
| Change the table freely | The API stays the same |
| No lazy-loading surprises | JSON of an entity can load half the database ([Module 3](03-hibernate-and-spring-data-jpa.md#the-n1-problem)) |

**Who copies the fields?**

| Way | Good | Bad |
|---|---|---|
| A `from(...)` method | Clear, fast, the compiler helps | You type it |
| **MapStruct** | Writes the code when you compile, so it's fast, and it warns about missing fields | One more tool |
| **ModelMapper** | No code at all | Uses reflection and **guesses** by name. Mistakes show only while running |

For up to 10 fields, write the method. For a big project use MapStruct.

### Common mistakes

- One DTO for create, update and response → **they need different fields.** `BookRequest` and `BookResponse` is the least you want.
- Entity as `@RequestBody` → **"mass assignment"**: the client can set any field, also `id`.

________________________________________________________________________________

## The Service Layer

**The problem:** "a book with this ISBN already exists" is a business rule. Where does it live?

```java
@Service
public class BookService {

    public BookResponse create(BookRequest request) {
        if (books.existsByIsbn(request.isbn())) {
            throw new DuplicateResourceException("A book with ISBN " + request.isbn() + " already exists");
        }
        Book book = books.save(Book.from(request));
        return BookResponse.from(book);
    }

    public BookResponse get(Long id) {
        return BookResponse.from(find(id));
    }

    private Book find(Long id) {
        return books.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book " + id + " not found"));
    }
}
```

- Say what went wrong with an **exception from your own language** (`ResourceNotFoundException`). The web layer turns it into a 404.
- One private `find` method keeps the "not found" rule in one place.
- `Optional` is for return values. Don't use it for fields or parameters.

**Interface + `Impl` for every service?** You'll see `BookService` and `BookServiceImpl` often. It made sense when proxies needed an interface. Today, write the interface when there's a second implementation.

### Common mistakes

- `optional.get()` without a check → `NoSuchElementException` and a 500. Use `orElseThrow`.
- `existsBy…` and then `save` as the only protection → **two requests at the same moment both pass the check.** Add a unique constraint in the database too. The check gives a nice message, the constraint gives safety.

________________________________________________________________________________

## The Persistence Layer in Short

**The problem:** the data must survive a restart.

[Module 3](03-hibernate-and-spring-data-jpa.md) is all about this. For now you need three things:

```java
@Entity
@Table(name = "books")
public class Book {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    // …
}

public interface BookRepository extends JpaRepository<Book, Long> {   // entity type, id type
    boolean existsByIsbn(String isbn);                                // Spring writes the SQL
}
```

```yaml
spring:
  datasource:
    url: jdbc:h2:mem:shop        # a database in memory, gone after a restart
  h2:
    console:
      enabled: true              # http://localhost:8080/h2-console
```

You write an interface and Spring makes the class at start-up. It already has `save`, `findById`, `findAll`, `deleteById`, `count` and `existsById`.

### Common mistakes

- H2 in development and PostgreSQL in production → **they differ** in types, locking and SQL. H2 is fine for a first hour. After that use the real one in Docker ([Module 15](15-docker.md#docker-compose)).

________________________________________________________________________________

# Part 3: Checking Input and Reporting Errors

## Validation

**The problem:** a price of −5, an empty title, a publishing date in the year 2999.

Add `spring-boot-starter-validation`, put rules on the DTO and `@Valid` on the parameter:

```java
public record BookRequest(
        @NotBlank(message = "Title is required")
        @Size(max = 200, message = "Title can have at most 200 characters")
        String title,

        @NotNull @Isbn
        String isbn,

        @NotNull @Positive @Digits(integer = 8, fraction = 2)
        BigDecimal price,

        @PastOrPresent
        LocalDate publishedOn,

        @PositiveOrZero
        int stock) {
}
```

| Rule | `null` | `""` | `"  "` |
|---|---|---|---|
| `@NotNull` | ✗ | ✓ | ✓ |
| `@NotEmpty` | ✗ | ✗ | ✓ |
| `@NotBlank` (text only) | ✗ | ✗ | ✗ |

**All other rules accept `null`.** `@Positive BigDecimal price` is happy with a missing price. Add `@NotNull`.

| Others worth knowing | |
|---|---|
| `@Min`, `@Max`, `@DecimalMin`, `@Positive` | Numbers |
| `@Size(min, max)` | Length of text or a list |
| `@Pattern(regexp = "…")`, `@Email` | Text format |
| `@Past`, `@Future`, `@PastOrPresent` | Dates |
| `@Valid` on a field or `List<@Valid Item>` | Also check the object inside |

**Checking path and query values:** put the rule directly on the parameter, `@RequestParam @Max(100) int size`. Spring checks it and answers 400.

**Different rules for create and update:** use two DTOs. *Validation groups* can also do it (`@Validated(OnCreate.class)`), but two records are easier to read.

> **2026 note:** with Jackson 3 (Boot 4) a JSON body without `stock` gives **400**, because `int` can't be missing. With Jackson 2 (Boot 3) it silently became 0. If "missing" is allowed, use `Integer`.

### Common mistakes

- Rules on the DTO but nothing is checked → **`@Valid` is missing** on the parameter, or the validation starter is missing.
- The inner object isn't checked → **`@Valid` is needed on that field too.**
- Only checking in the frontend → **anybody can call the API directly.** Frontend checks are for comfort, backend checks are for safety.

________________________________________________________________________________

## Your Own Validation Annotation

**The problem:** there's no ready rule for "a real ISBN-13" (the last digit is a check digit).

An annotation plus a class that does the check:

```java
@Target({FIELD, PARAMETER, RECORD_COMPONENT})
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = IsbnValidator.class)
@Documented
public @interface Isbn {
    String message() default "must be a valid ISBN-13";
    Class<?>[] groups() default {};                       // these three are always needed
    Class<? extends Payload>[] payload() default {};
}
```

```java
public class IsbnValidator implements ConstraintValidator<Isbn, String> {

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null) return true;              // let @NotNull report a missing value
        if (!value.matches("\\d{13}")) return false;
        int sum = 0;
        for (int i = 0; i < 13; i++) {
            int digit = value.charAt(i) - '0';
            sum += (i % 2 == 0) ? digit : digit * 3;
        }
        return sum % 10 == 0;
    }
}
```

A validator is a Spring bean, so you can inject things into it. Don't do database checks here, though: they run before the service and outside its transaction.

**A rule about two fields** ("check-out after check-in") goes on the class: `@Target(TYPE)` and `ConstraintValidator<ValidDates, BookingRequest>`. For a single case, an `@AssertTrue boolean isDatesValid()` method is shorter.

### Common mistakes

- `@Retention` is missing → **the rule does nothing.** Without `RUNTIME` the annotation is gone when the app runs.

________________________________________________________________________________

## One Place for All Errors

**The problem:** `try/catch` in every controller, each with a different error format. Or worse, a stack trace sent to the client.

`@RestControllerAdvice` catches exceptions from all controllers. `ProblemDetail` is the standard error format (RFC 9457, `application/problem+json`):

```java
@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(ResourceNotFoundException.class)
    ProblemDetail notFound(ResourceNotFoundException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
    }

    @ExceptionHandler(DuplicateResourceException.class)
    ProblemDetail conflict(DuplicateResourceException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, ex.getMessage());
    }

    /** Bean validation failed on a @RequestBody: add one message for each field. */
    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(MethodArgumentNotValidException ex,
            HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        Map<String, String> errors = ex.getBindingResult().getFieldErrors().stream()
                .collect(Collectors.toMap(e -> e.getField(), e -> e.getDefaultMessage(), (a, b) -> a + "; " + b));
        ProblemDetail body = ProblemDetail.forStatusAndDetail(status, "Some fields are not valid");
        body.setProperty("errors", errors);
        return ResponseEntity.status(status).body(body);
    }

    /** Anything we didn't expect: log the details, tell the client nothing about them. */
    @ExceptionHandler(Exception.class)
    ProblemDetail unexpected(Exception ex) {
        log.error("Unexpected error", ex);
        return ProblemDetail.forStatusAndDetail(HttpStatus.INTERNAL_SERVER_ERROR,
                "Something went wrong. Please try again.");
    }
}
```

Real answer for a book with five wrong fields:

```json
{
  "title": "Bad Request",
  "status": 400,
  "detail": "Some fields are not valid",
  "errors": {
    "title": "Title is required",
    "isbn": "must be a valid ISBN-13",
    "price": "must be greater than 0",
    "publishedOn": "must be a date in the past or in the present",
    "stock": "must be greater than or equal to 0"
  }
}
```

**Why extend `ResponseEntityExceptionHandler`?** It already turns about 20 Spring errors (wrong method, broken JSON, wrong type) into the right 4xx. Without it, your `Exception.class` handler catches them all and answers 500.

### Common mistakes

- Every wrong request becomes 500 → **`@ExceptionHandler(Exception.class)` without the base class.**
- Returning `ex.getMessage()` of an unknown exception → **it can contain SQL, table names or file paths.** Log it, don't send it.
- Errors from a **filter** (for example a bad JWT) don't reach the advice → **filters run before the DispatcherServlet.** [Module 5](05-spring-security-fundamentals.md#errors-in-the-filter-chain) shows the solution.
- The `(a, b) -> a + "; " + b` part is left out → **"Duplicate key"** when one field breaks two rules.

________________________________________________________________________________

## Wrapping Every Response

**The problem:** some teams want the same outer shape everywhere: `{"data": …, "timestamp": …}`.

```java
@RestControllerAdvice("com.example.bookshop")     // only our own controllers, not Swagger or Actuator
public class ApiResponseAdvice implements ResponseBodyAdvice<Object> {

    @Override
    public boolean supports(MethodParameter returnType, Class<? extends HttpMessageConverter<?>> converter) {
        return !returnType.getParameterType().equals(String.class);   // see "Common mistakes"
    }

    @Override
    public Object beforeBodyWrite(Object body, MethodParameter returnType, MediaType contentType,
            Class<? extends HttpMessageConverter<?>> converter, ServerHttpRequest request, ServerHttpResponse response) {
        if (body == null || body instanceof ApiResponse<?> || body instanceof ProblemDetail) return body;
        return new ApiResponse<>(body, Instant.now());
    }
}

public record ApiResponse<T>(T data, Instant timestamp) { }
```

Result: `{"data":[…],"timestamp":"2026-12-19T13:23:41Z"}`, and errors keep their own format.

**Do you need it?** HTTP already has a status code and headers. A wrapper is useful when the body needs room for more, like paging numbers. Otherwise plain objects are simpler.

### Common mistakes

- `ClassCastException: ApiResponse cannot be cast to String` → **a method that returns `String` already has its converter chosen.** Skip strings, or return an object.
- Swagger UI stops working → **the advice also wrapped its JSON.** Limit it to your package.

________________________________________________________________________________

# Part 4: Useful Extras

## Filters and Interceptors

**The problem:** the same small job for every request, like measuring time.

| | Filter | Interceptor | `@Aspect` ([Module 10](10-aspect-oriented-programming.md)) |
|---|---|---|---|
| Belongs to | Servlet container | Spring MVC | Spring beans |
| Sees | The raw request, also for unknown URLs | Which controller method will run | Method arguments and results |
| Can change the body | Yes | No | Yes (arguments, result) |
| Use for | Security, CORS, logging, compression | Timing, language, limits for some paths | Rules around services |

```java
@Component
public class RequestTimer extends OncePerRequestFilter {
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        long start = System.nanoTime();
        try {
            chain.doFilter(request, response);          // without this line the request stops here
        } finally {
            log.info("{} {} -> {} ({} ms)", request.getMethod(), request.getRequestURI(),
                    response.getStatus(), (System.nanoTime() - start) / 1_000_000);
        }
    }
}
```

```java
@Configuration
class WebConfiguration implements WebMvcConfigurer {
    private final TimingInterceptor timing;
    WebConfiguration(TimingInterceptor timing) { this.timing = timing; }

    @Override public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(timing).addPathPatterns("/api/**");
    }
}
```

### Common mistakes

- Adding `@EnableWebMvc` to change one thing → **it switches off Boot's whole MVC setup.** Only implement `WebMvcConfigurer`.

________________________________________________________________________________

## JSON Settings

**The problem:** dates, nulls and names must look the way your clients expect.

| Need | How |
|---|---|
| Another name in JSON | `@JsonProperty("published_on")` |
| Never send a field | `@JsonIgnore` (better: leave it out of the DTO) |
| Leave out `null` fields | `spring.jackson.default-property-inclusion=non_null` |
| snake_case everywhere | `spring.jackson.property-naming-strategy=SNAKE_CASE` |
| Refuse unknown fields | `spring.jackson.deserialization.fail-on-unknown-properties=true` (off by default) |

Dates come out as ISO text: `LocalDate` → `"1965-08-01"`, `Instant` → `"2026-12-19T13:23:41Z"`. Keep it like that and send times in UTC.

> **2026 note:** Boot 4 uses **Jackson 3**. The packages moved from `com.fasterxml.jackson` to `tools.jackson`, but the annotations (`@JsonProperty`…) stayed where they were. The main class to inject is `JsonMapper`, not `ObjectMapper`.

________________________________________________________________________________

## Files Up and Down

**The problem:** a book cover is not JSON.

```java
@PostMapping("/{id}/cover")
void upload(@PathVariable Long id, @RequestParam MultipartFile file) { … }

@GetMapping("/{id}/cover")
ResponseEntity<byte[]> cover(@PathVariable Long id) {
    return ResponseEntity.ok()
            .contentType(MediaType.IMAGE_PNG)
            .header(HttpHeaders.CONTENT_DISPOSITION,
                    ContentDisposition.attachment().filename("dune.png").build().toString())
            .cacheControl(CacheControl.maxAge(Duration.ofHours(1)))
            .body(bytes);
}
```

Limits: `spring.servlet.multipart.max-file-size` (default **1 MB**) and `max-request-size` (default **10 MB**).

**For a real app, don't send files through your server.** Give the browser a signed URL and let it upload to S3 or Cloud Storage directly. [Project 2](project-2-linkedin-clone.md#image-uploads) does it.

### Common mistakes

- Trusting `file.getOriginalFilename()` as a path → **`../../etc/passwd`.** Make your own name, like a UUID.
- Trusting the content type the client sent → **check the first bytes** of the file.

________________________________________________________________________________

## API Versions

**The problem:** the mobile app from last year still calls your API. You can't force people to update.

Spring Framework 7 has this built in:

```yaml
spring:
  mvc:
    apiversion:
      supported: 1,2,3
      default: 1
      use:
        header: API-Version        # or a path segment, a query parameter, a media type
```

```java
@GetMapping(version = "1")  String v1() { … }
@GetMapping(version = "2+") String v2() { … }      // version 2 and everything after it
```

| Header | Answer (tested) |
|---|---|
| none | v1, the default |
| `1` | v1 |
| `2`, `3` | v2 |
| `9`, `abc` | 400 |

**Most changes don't need a version.** Adding a field or an endpoint breaks nobody. Removing or renaming does.

________________________________________________________________________________

# Part 5: Lambdas and Streams

## Lambdas

**The problem:** to pass a small piece of behaviour, old Java needed a whole anonymous class.

A lambda is a short way to write an object of a **functional interface**, an interface with one abstract method.

| Interface | Shape | Example |
|---|---|---|
| `Predicate<T>` | T → yes/no | `b -> b.stock() > 0` |
| `Function<T, R>` | T → R | `b -> b.title()` or `Book::title` |
| `Consumer<T>` | T → nothing | `b -> log.info(b.title())` |
| `Supplier<T>` | nothing → T | `() -> new Book()` |
| `UnaryOperator<T>` | T → T | `price -> price.multiply(tax)` |
| `BinaryOperator<T>` | T, T → T | `BigDecimal::add` |
| `Comparator<T>` | T, T → order | `Comparator.comparing(Book::price)` |

```java
Function<Integer, Integer> twice = x -> x * 2, plus3 = x -> x + 3;
twice.andThen(plus3).apply(5);     // 13: first twice, then plus3
twice.compose(plus3).apply(5);     // 16: first plus3, then twice
```

### Common mistakes

- "local variables referenced from a lambda expression must be final or effectively final" → **a lambda can't change a local variable.** Use a `reduce`, or a normal loop.

________________________________________________________________________________

## Streams

**The problem:** loops mix *what* you want with *how* to go through the list.

A stream is a pipeline: **source → steps → one end operation.**

```java
record Book(String title, String genre, BigDecimal price, List<String> authors, int stock) { }

List<String> titles = books.stream()
        .filter(b -> b.stock() > 0)                      // keep some
        .sorted(Comparator.comparing(Book::price))       // order
        .map(Book::title)                                // change the type
        .toList();                                       // the end: now it runs
// [Neuromancer, Good Omens, Dune]
```

| I want | Code | Result with 4 books |
|---|---|---|
| A total | `.map(Book::price).reduce(BigDecimal.ZERO, BigDecimal::add)` | `1396` |
| Groups | `.collect(groupingBy(Book::genre))` | a `Map<String, List<Book>>` |
| Count per group | `.collect(groupingBy(Book::genre, counting()))` | `{classic=1, fantasy=1, sci-fi=2}` |
| Two halves | `.collect(partitioningBy(b -> b.stock() > 0, counting()))` | `{false=1, true=3}` |
| A map | `.collect(toMap(Book::title, Book::stock))` | `{Dune=3, Emma=0, …}` |
| Lists inside a list | `.flatMap(b -> b.authors().stream()).sorted().collect(joining(", "))` | `Austen, Gaiman, Gibson, …` |
| Yes or no | `.anyMatch(b -> b.stock() == 0)` | `true` |
| Statistics | `.mapToInt(Book::stock).summaryStatistics()` | `count=4, sum=10, min=0, average=2.5, max=5` |
| The biggest | `.max(Comparator.comparing(Book::price))` | an `Optional<Book>` |

**Nothing happens until the end operation.** This prints nothing, because there's no end:

```java
books.stream().filter(b -> { System.out.println("never printed"); return true; });
```

**And it stops early.** With `filter → map → findFirst` on four books, only Dune was filtered and mapped. The other three were never touched.

| Steps (lazy) | End operations (start the work) |
|---|---|
| `filter`, `map`, `flatMap`, `sorted`, `distinct`, `limit`, `skip`, `peek` | `toList`, `collect`, `forEach`, `reduce`, `count`, `findFirst`, `anyMatch`, `min`, `max` |

### Common mistakes

- `IllegalStateException: stream has already been operated upon or closed` → **a stream can be used once.** Call `list.stream()` again.
- `IllegalStateException: Duplicate key sci-fi (attempted merging values Dune and Neuromancer)` → **`toMap` needs a third argument** that says which one wins: `(a, b) -> a`.
- `UnsupportedOperationException` after `.toList()` → **that list is read-only.** Use `collect(Collectors.toCollection(ArrayList::new))`.
- `findAll().stream().filter(…)` on a repository → **it loads the whole table** and then throws most of it away. Filter in SQL.
- `parallelStream()` in a web app → **all requests share one small pool**, so it often makes things slower.

________________________________________________________________________________

# Part 6: Practice and Revision

## Build It Yourself

1. **Books API.** Build this module's controller from an empty project, with an in-memory map. Test every row of the [status code table](#status-codes) with Postman or `curl`.
2. **Publishers.** A second resource with `name`, `foundedYear` and `country`. Rules: the name is required, the year is not in the future. Write one annotation of your own: `@CountryCode` (two capital letters that exist, see `Locale.getISOCountries()`).
3. **PATCH that can clear a field.** Make `{"publishedOn": null}` remove the date, while a missing key changes nothing.
4. **Errors.** Add a `traceId` property to every `ProblemDetail` and print the same ID in the log.
5. **Streams.** From a list of orders (customer, total, date): total per customer, the three best customers, and the number of orders per month. Then write the same three as SQL in Module 3.

## Revision Tables

**Annotations of this module**

| Annotation | One line |
|---|---|
| `@RestController` | `@Controller` + `@ResponseBody` |
| `@RequestMapping`, `@GetMapping`… | URL and method → Java method |
| `@PathVariable` / `@RequestParam` / `@RequestHeader` | From the path / query / header |
| `@RequestBody` | JSON → object |
| `@Valid` | Check the rules of this object |
| `@ResponseStatus` | Fixed status code |
| `@RestControllerAdvice` + `@ExceptionHandler` | Errors in one place |
| `@Constraint` | Makes your own rule |

**Numbers**

| What | Value |
|---|---|
| Default port | 8080 |
| Max upload per file / per request | 1 MB / 10 MB |
| Tomcat threads | 200 at most |
| Error format | RFC 9457, `application/problem+json` |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| 401 / 403 | Who are you? / You may not |
| 400 / 409 | Wrong input / fine input, but it clashes with the current state |
| PUT / PATCH | Replace all / change some |
| `@PathVariable` / `@RequestParam` | Part of the URL / after the `?` |
| `@NotNull` / `@NotBlank` | `""` is fine / needs real text |
| Filter / interceptor | Before Spring MVC / inside it |
| `map` / `flatMap` | One → one / one → many, then flat |
| `ModelMapper` / `MapStruct` | Guesses while running / writes code when compiling |

## Interview Questions

**1. What happens from the moment a request arrives until the JSON goes back?**

<details>
<summary>Show answer</summary>

Tomcat gives the request a thread. It passes the filters, for example security. The `DispatcherServlet` asks the `HandlerMapping` which method fits, the `HandlerAdapter` prepares the parameters (a message converter reads the JSON, and `@Valid` checks it) and calls the controller. The returned object goes through a message converter (Jackson) and leaves as JSON. If something is thrown, an exception resolver finds the matching `@ExceptionHandler`.

Review: [The Journey of a Request](#the-journey-of-a-request)

</details>

**2. What's the difference between `@Controller` and `@RestController`?**

<details>
<summary>Show answer</summary>

`@RestController` is `@Controller` plus `@ResponseBody`. The return value becomes the response body. With a plain `@Controller`, a returned `String` is the name of a template.

Review: [The Journey of a Request](#the-journey-of-a-request)

</details>

**3. PUT or PATCH? And which methods are idempotent?**

<details>
<summary>Show answer</summary>

PUT replaces the whole resource, PATCH changes some fields. GET, PUT and DELETE are idempotent: sending them twice leaves the same result as once. POST isn't. PATCH depends on what it does.

Review: [GET, POST, PUT, PATCH, DELETE](#get-post-put-patch-delete)

</details>

**4. Why not return the entity from the controller?**

<details>
<summary>Show answer</summary>

It ties the API to the table, leaks private columns, lets clients set fields they shouldn't, and can trigger lazy loading while the JSON is written. A DTO separates them.

Review: [DTOs](#dtos)

</details>

**5. How do you handle errors for the whole application?**

<details>
<summary>Show answer</summary>

A `@RestControllerAdvice` class with `@ExceptionHandler` methods that returns `ProblemDetail`. It extends `ResponseEntityExceptionHandler`, so Spring's own errors keep their correct 4xx codes. A last handler for `Exception` logs the details and answers a neutral 500.

Review: [One Place for All Errors](#one-place-for-all-errors)

</details>

**6. A client sends the same POST twice because of a timeout. How do you avoid two orders?**

<details>
<summary>Show answer</summary>

An idempotency key. The client makes a unique ID for the action and sends it with both tries. The server saves the key with the result under a unique constraint. The second call finds the key and returns the first result.

Review: [GET, POST, PUT, PATCH, DELETE](#get-post-put-patch-delete)

</details>

**7. `existsByEmail` then `save`: what's wrong?**

<details>
<summary>Show answer</summary>

Two requests at the same time can both see "doesn't exist" and both save. Only a unique constraint in the database is safe. Keep the check for a friendly message, and turn the `DataIntegrityViolationException` into a 409.

Review: [The Service Layer](#the-service-layer)

</details>

**8. How do you write a custom validation annotation?**

<details>
<summary>Show answer</summary>

An annotation with `@Constraint(validatedBy = …)`, runtime retention and the three attributes `message`, `groups` and `payload`. Then a class that implements `ConstraintValidator<Annotation, Type>` and returns true or false. Let it return true for `null` and leave that to `@NotNull`.

Review: [Your Own Validation Annotation](#your-own-validation-annotation)

</details>

**9. What's the difference between a filter and an interceptor?**

<details>
<summary>Show answer</summary>

A filter belongs to the servlet container and runs before the `DispatcherServlet`, for every URL. It can wrap the request and response. An interceptor belongs to Spring MVC, runs around the controller call and knows which method will handle the request.

Review: [Filters and Interceptors](#filters-and-interceptors)

</details>

**10. What does "streams are lazy" mean?**

<details>
<summary>Show answer</summary>

Steps like `filter` and `map` only describe the work. It starts when an end operation such as `toList` or `findFirst` asks for results, and it goes element by element, so `findFirst` stops as soon as it has one.

Review: [Streams](#streams)

</details>

________________________________________________________________________________

**Next:** [Module 3: Hibernate and Spring Data JPA](03-hibernate-and-spring-data-jpa.md) · [Back to the main page](../README.md)
