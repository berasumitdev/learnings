# Module 10: Aspect-Oriented Programming

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, Spring Framework 7.1. The order of the log lines is real output.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 9: Spring AI](09-spring-ai-and-rag.md) · **Next:** [Module 11: Caching and Transactions](11-caching-and-transactions.md)

**How to read this doc**

You'll rarely write an aspect. But you use one every day: `@Transactional`, `@Cacheable`, `@Async`, `@PreAuthorize` and `@Retryable` are all built this way. **If you understand the proxy in this module, you understand why these annotations sometimes do nothing.** Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 10.1 Introduction | [The Idea](#the-idea), [Words You Need](#words-you-need) |
| 10.2 Pointcuts | [Pointcuts](#pointcuts) |
| 10.3 Advice | [Five Kinds of Advice](#five-kinds-of-advice) |
| 10.4 Proxy internals | [How Spring Makes the Proxy](#how-spring-makes-the-proxy), [The Self-Call Trap](#the-self-call-trap) |
| 10.5 Real-world uses | [Real Uses](#real-uses), [Your Own Annotation](#your-own-annotation) |

## Contents

- **[Part 1: The Idea of Aspects](#part-1-the-idea-of-aspects)**
  - [The Idea](#the-idea)
  - [Words You Need](#words-you-need)
- **[Part 2: Writing Aspects](#part-2-writing-aspects)**
  - [Five Kinds of Advice](#five-kinds-of-advice)
  - [Pointcuts](#pointcuts)
  - [Your Own Annotation](#your-own-annotation)
- **[Part 3: How It Works Inside](#part-3-how-it-works-inside)**
  - [How Spring Makes the Proxy](#how-spring-makes-the-proxy)
  - [The Self-Call Trap](#the-self-call-trap)
  - [Several Aspects](#several-aspects)
  - [Real Uses](#real-uses)
- **[Part 4: Practice and Revision](#part-4-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: The Idea of Aspects

## The Idea

**The problem:** you want to know how long each service method takes. So you write this, 80 times:

```java
public Order place(Cart cart) {
    long start = System.nanoTime();
    try {
        // … the real work, 5 lines
    } finally {
        log.info("place took {} ms", (System.nanoTime() - start) / 1_000_000);
    }
}
```

Timing, logging, security checks and transactions are needed everywhere, but they belong to no single class. They're called **cross-cutting concerns**.

**AOP** lets you write such a thing **once** and say **where** it should apply. The service keeps only its real work.

### Common mistakes

- Business rules in an aspect ("10% off on Fridays") → **nobody will find them.** Aspects are for technical extras. If the app gives wrong results without it, it doesn't belong there.

________________________________________________________________________________

## Words You Need

| Word | Meaning | Example |
|---|---|---|
| **Aspect** | The class with the extra work | `TimingAspect` |
| **Advice** | What to do, and when | "Around the method: measure" |
| **Join point** | A place where it can happen. In Spring: always a **method call** | `QuoteService.slowQuote(..)` |
| **Pointcut** | The rule that picks join points | "All methods with `@Timed`" |
| **Target** | Your real object | `QuoteService` |
| **Proxy** | The object in front of it | `QuoteService$$SpringCGLIB$$0` |
| **Weaving** | Connecting aspect and target | Spring does it at start-up |

Dependency: `spring-boot-starter-aspectj` (called `spring-boot-starter-aop` before Boot 4).

________________________________________________________________________________

# Part 2: Writing Aspects

## Five Kinds of Advice

```java
@Aspect
@Component                                                             // it must also be a bean
public class ServiceLogAspect {

    @Pointcut("execution(* com.example.bookshop..*Service.*(..))")     // any method of any ...Service class
    void serviceMethod() { }

    @Before("serviceMethod()")
    void before(JoinPoint call) {
        log.info("@Before {}{}", call.getSignature().getName(), Arrays.toString(call.getArgs()));
    }

    @AfterReturning(pointcut = "serviceMethod()", returning = "result")
    void ok(JoinPoint call, Object result) { log.info("@AfterReturning {}", result); }

    @AfterThrowing(pointcut = "serviceMethod()", throwing = "ex")
    void failed(JoinPoint call, Exception ex) { log.info("@AfterThrowing {}", ex.getMessage()); }

    @After("serviceMethod()")
    void always(JoinPoint call) { log.info("@After {}", call.getSignature().getName()); }
}
```

What I saw:

```
A good call                      A failing call
@Before slowQuote[Dune]          @Before fails[]
@AfterReturning Dune: 499        @AfterThrowing no quote
@After slowQuote                 @After fails
```

| Advice | Runs | Can change the result? |
|---|---|---|
| `@Before` | Before. Can stop the call by throwing | No |
| `@AfterReturning` | Only after success | No (but it can change the object itself) |
| `@AfterThrowing` | Only after an exception | No. It can throw another one, but can't hide it |
| `@After` | Always, like `finally` | No |
| `@Around` | Before **and** after | **Yes.** It decides if the method runs at all |

Use the smallest one that does the job. `@Around` can do everything, so it can also break everything.

### Common mistakes

- `@Around` without `return` → **every method suddenly returns `null`.** Write `return call.proceed();`.
- `@Around` catches the exception and doesn't throw it again → **the error is gone, and so is the rollback.**
- `@Aspect` without `@Component` → **nothing happens.**

________________________________________________________________________________

## Pointcuts

**The problem:** say exactly which methods, in one line.

```
execution( public  com.example.bookshop.book.BookView  com.example.bookshop..*Service . get* (Long, ..) )
           access  return type                          package and class                method  parameters
```

Access is optional. `*` means one of anything, `..` means any number (of packages or parameters).

| Pointcut | Picks |
|---|---|
| `execution(* com.example.bookshop.book.*.*(..))` | All methods in this package |
| `execution(* com.example.bookshop..*.*(..))` | The same, with sub-packages |
| `execution(* *..*Service.find*(Long))` | `find…` methods with one `Long`, in classes ending with Service |
| `within(com.example.bookshop.book..*)` | Everything in these classes. Shorter |
| `@annotation(com.example.bookshop.Timed)` | Methods with this annotation. **The clearest** |
| `@within(org.springframework.stereotype.Service)` | All methods of classes with this annotation |
| `bean(*Service)` | Beans by name. Only in Spring |
| `args(Long, ..)` | By the real type of the arguments |

Combine them with `&&`, `||` and `!`:

```java
@Before("within(com.example.bookshop..*) && @annotation(audited) && args(id, ..)")
void check(Audited audited, Long id) { … }          // the values arrive as parameters
```

### Common mistakes

- `execution(* *(..))` → **matches library beans too.** The start gets slow, or fails because some classes are `final`. Always begin with your own package.
- The package was renamed, and the aspect stays silent → **a text pointcut isn't checked by the compiler.** An annotation is safer, and the reader of the method sees it.

________________________________________________________________________________

## Your Own Annotation

**The problem:** measure only some methods, with a limit for each.

```java
@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)                                // without this, it's invisible at runtime
public @interface Timed {
    long warnAfterMs() default 500;
}
```

```java
@Aspect
@Component
@Order(1)                                                          // lower number = outer = runs first
public class TimingAspect {

    private static final Logger log = LoggerFactory.getLogger(TimingAspect.class);

    @Around("@annotation(timed)")                                  // every method that has @Timed
    public Object measure(ProceedingJoinPoint call, Timed timed) throws Throwable {
        long start = System.nanoTime();
        try {
            return call.proceed();                                 // run the real method, give back its result
        } finally {
            long ms = (System.nanoTime() - start) / 1_000_000;
            if (ms > timed.warnAfterMs()) log.warn("{} took {} ms", call.getSignature().toShortString(), ms);
            else log.info("{} took {} ms", call.getSignature().toShortString(), ms);
        }
    }
}
```

```java
@Timed(warnAfterMs = 20)
public String slowQuote(String book) { … }
// WARN … QuoteService.slowQuote(..) took 43 ms
```

The name `timed` in the pointcut is the name of the **parameter**. That's how you get the annotation's values.

________________________________________________________________________________

# Part 3: How It Works Inside

## How Spring Makes the Proxy

**The problem:** your class has no timing code. Where does it run?

When Spring creates a bean, it checks whether any pointcut fits. If yes, it puts a **proxy** into the container **instead of** your object. Everybody who injects `QuoteService` gets the proxy.

```mermaid
flowchart LR
    C["Controller"] --> P["Proxy<br/>a subclass made by Spring"]
    P --> A["Aspects<br/>timing, transaction, security"]
    A --> T["Your QuoteService"]
```

| | CGLIB proxy | JDK proxy |
|---|---|---|
| How | Makes a **subclass** of your class | Makes an object that implements the **interface** |
| In Spring Boot | **The default** | With `spring.aop.proxy-target-class=false` |
| Can't handle | `final` classes, `final` and `private` methods | Methods that aren't in the interface |

Look for yourself: `AopUtils.isAopProxy(quotes)` gave `true`, and the class name was `QuoteService$$SpringCGLIB$$0`.

**Three consequences of the subclass:**

| You do | Result |
|---|---|
| Call a `final` method | The proxy can't override it. No aspect runs |
| Call a `private` method | The same |
| Read a **field** directly: `service.counter` | **`null`.** The proxy has its own empty fields, the values are in the real object. It happened to me in a test. Always use a method |

### Common mistakes

- Kotlin classes → **they're `final` by default.** The Spring plugin for Kotlin opens them.
- `bean.getClass()` in an `if` → **you get the proxy's class.** Use `AopUtils.getTargetClass(bean)`.

________________________________________________________________________________

## The Self-Call Trap

**The problem:** the annotation is there, the aspect works for others, and still nothing happens.

```java
@Service
public class QuoteService {

    @Timed
    public String slowQuote(String book) { … }

    public String callsItself(String book) {
        return slowQuote(book);              // this.slowQuote(): no proxy, no timing
    }
}
```

`this` is your real object, **behind** the proxy. The call never passes the proxy. In my test the timing line was missing for the self-call.

**It's the same for `@Transactional`, `@Cacheable`, `@Async`, `@PreAuthorize` and `@Retryable`.** This is one of the most frequent bugs in Spring apps, and a favourite interview question.

| Fix | Verdict |
|---|---|
| Move the method into another bean | **Best.** Often it belongs there anyway |
| Put the annotation on the outer method | Good, if it fits |
| `TransactionTemplate` for transactions | Good and clear |
| Inject yourself with `@Lazy` and call `self.slowQuote()` | Works, looks strange |
| Real AspectJ weaving | Changes the class itself, no proxy. Rarely worth the setup |

________________________________________________________________________________

## Several Aspects

**The problem:** security, transaction, timing. Which one first?

`@Order`: a **lower number is further outside**. It starts first and ends last, like the layers of an onion.

```
@Order(1) timing starts
   @Order(2) log: @Before
        the real method
   @Order(2) log: @AfterReturning, @After
@Order(1) timing ends
```

**One important case:** retry and transaction. Retry must be **outside**, so each try gets a new transaction. Inside, the second try works in a transaction that's already marked for rollback.

________________________________________________________________________________

## Real Uses

| Use | Already there as |
|---|---|
| Transactions | `@Transactional` |
| Caching | `@Cacheable` |
| Background work | `@Async` |
| Permissions | `@PreAuthorize` |
| Retry, limits | `@Retryable`, `@ConcurrencyLimit`, Resilience4j |
| Metrics | `@Timed` and `@Counted` from Micrometer |

**Worth writing yourself:** an audit trail ("who called this and with what"), an idempotency check, a feature switch, a limit per user.

| Instead of an aspect, use… | When |
|---|---|
| A filter or interceptor | It's about HTTP, not about methods |
| An event | Something should happen **after** a business step |
| A plain method call | It's needed in only two places |

### Common mistakes

- Logging all arguments of all methods → **passwords and personal data land in the log.**

________________________________________________________________________________

# Part 4: Practice and Revision

## Build It Yourself

1. **Timing.** Build `@Timed` from this page without looking. Then make the limit a setting.
2. **See the trap.** Call a `@Timed` method from inside its own class. Watch the line disappear and fix it in two ways.
3. **Audit.** `@Audited("change price")` writes user, action, arguments, result and time into a table, also when the method fails.
4. **All advice types.** Print a line in each of the five for a good and a failing method. Guess the order first.
5. **A retry of your own.** `@RetryThis(times = 3)` with `@Around`. Then read why the order with `@Transactional` matters, and test it.
6. **Break it.** Make the service method `final`. What happens? Make the class `final`. What happens now?

## Revision Tables

| Annotation | One line |
|---|---|
| `@Aspect` + `@Component` | A class with extra work |
| `@Pointcut` | A name for a rule |
| `@Before` / `@After` | Before / always at the end |
| `@AfterReturning` / `@AfterThrowing` | Only on success / only on failure |
| `@Around` | Full control, must call `proceed()` |
| `@Order` | Lower = further outside |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| Advice / pointcut | What / where |
| `JoinPoint` / `ProceedingJoinPoint` | Information / also `proceed()`, only for `@Around` |
| `@After` / `@AfterReturning` | Always / only on success |
| CGLIB / JDK proxy | Subclass / interface |
| Spring AOP / AspectJ | Proxies, only public bean methods / changes the bytecode, everything |
| `execution` / `within` | Describes a method / describes a class |

## Interview Questions

**1. What is AOP and where do you use it, perhaps without knowing?**

<details>
<summary>Show answer</summary>

AOP moves work that's needed in many places, like transactions, caching or security, out of the business code into one aspect. Every `@Transactional` and `@Cacheable` is Spring AOP.

Review: [The Idea](#the-idea)

</details>

**2. Why does `@Transactional` not work when I call the method from the same class?**

<details>
<summary>Show answer</summary>

Spring puts a proxy in front of the bean, and the transaction starts there. A call with `this` stays inside the real object and never passes the proxy. Move the method to another bean.

Review: [The Self-Call Trap](#the-self-call-trap)

</details>

**3. JDK proxy or CGLIB?**

<details>
<summary>Show answer</summary>

A JDK proxy implements the interface of the bean. CGLIB creates a subclass, so it needs no interface, but it can't override `final` or `private` methods. Spring Boot uses CGLIB by default.

Review: [How Spring Makes the Proxy](#how-spring-makes-the-proxy)

</details>

**4. What must you never forget in `@Around`?**

<details>
<summary>Show answer</summary>

Call `proceed()`, return its result, and let exceptions through. Otherwise the method doesn't run, returns `null`, or errors disappear.

Review: [Five Kinds of Advice](#five-kinds-of-advice)

</details>

**5. You have a logging, a security and a transaction aspect. Who decides the order?**

<details>
<summary>Show answer</summary>

`@Order`. The lowest number is outside: it starts first and finishes last. Without an order it isn't defined.

Review: [Several Aspects](#several-aspects)

</details>

**6. What's the difference between Spring AOP and AspectJ?**

<details>
<summary>Show answer</summary>

Spring AOP uses proxies while the app runs, only for Spring beans, only for method calls that come from outside. AspectJ changes the bytecode, so it also works for self-calls, `private` methods, constructors and fields, but it needs a special build or a Java agent. Spring only borrows AspectJ's annotations and pointcut language.

Review: [How Spring Makes the Proxy](#how-spring-makes-the-proxy)

</details>

________________________________________________________________________________

**Next:** [Module 11: Caching and Transactions](11-caching-and-transactions.md) · [Back to the main page](../README.md)
