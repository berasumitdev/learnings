Exactly. **Your understanding is correct.** AOP in Spring Boot is mainly about taking **cross-cutting concerns** like logging, security, transactions, auditing, etc. out of your main business logic.

### The problem without AOP

Suppose you have:

```java
public void createOrder(Order order) {

    System.out.println("API started");

    // business logic
    validateOrder(order);
    saveOrder(order);
    calculatePrice(order);

    System.out.println("API completed");
}
```

Then your manager says:

> "We need logging for every API."

You don't want to go into **100 business methods** and add:

```java
System.out.println(...)
```

everywhere.

That's where **AOP** helps.

---

## AOP separates the concern

You keep your business code clean:

```java
public void createOrder(Order order) {

    validateOrder(order);
    saveOrder(order);
    calculatePrice(order);
}
```

And create a separate logging aspect:

```java
@Aspect
@Component
public class LoggingAspect {

    @Before("execution(* com.example.service.*.*(..))")
    public void logBefore() {
        System.out.println("API started");
    }

    @After("execution(* com.example.service.*.*(..))")
    public void logAfter() {
        System.out.println("API completed");
    }
}
```

Now:

```text
                 Spring AOP
                     │
                     ▼
Request → Logging → Business Logic → Logging → Response
                     │
                     ▼
               createOrder()
```

Your `createOrder()` doesn't know anything about logging.

---

## The important terminology

There are a few terms you should know for interviews:

### 1. Aspect

The separate module containing the cross-cutting logic.

```java
@Aspect
@Component
public class LoggingAspect {
}
```

**Aspect = what concern are we separating?**

Examples:

```text
LoggingAspect
SecurityAspect
TransactionAspect
AuditAspect
```

---

### 2. Join Point

A point during program execution where an aspect can be applied.

In Spring AOP, the most common join points are **method executions**.

For example:

```java
createOrder()
getOrder()
deleteOrder()
```

---

### 3. Pointcut

This tells Spring:

> **"Which methods should my aspect apply to?"**

For example:

```java
@Before("execution(* com.example.service.*.*(..))")
```

Meaning roughly:

```text
All methods
inside com.example.service
```

So:

```text
OrderService.createOrder()  ← apply
UserService.createUser()    ← apply
PaymentService.pay()        ← apply
```

---

### 4. Advice

This is **what you actually want to execute**.

Examples:

```java
@Before
@After
@Around
@AfterReturning
@AfterThrowing
```

For example:

```java
@Before(...)
public void logBefore() {
    System.out.println("Started");
}
```

That's an **advice**.

---

## `@Around` is particularly powerful

You can think of it as:

```text
        BEFORE
          ↓
    ┌─────────────┐
    │   Business  │
    │    Logic    │
    └─────────────┘
          ↓
        AFTER
```

Example:

```java
@Around("execution(* com.example.service.*.*(..))")
public Object logExecution(ProceedingJoinPoint joinPoint)
        throws Throwable {

    long start = System.currentTimeMillis();

    System.out.println("Started: "
            + joinPoint.getSignature().getName());

    Object result = joinPoint.proceed();

    long time = System.currentTimeMillis() - start;

    System.out.println("Completed in " + time + " ms");

    return result;
}
```

The critical line is:

```java
joinPoint.proceed();
```

It means:

> **"Now execute the original business method."**

So the flow becomes:

```text
Request
   ↓
@Around
   ↓
log start
   ↓
joinPoint.proceed()
   ↓
createOrder()
   ↓
business logic
   ↓
return result
   ↓
log execution time
   ↓
Response
```

---

## Why companies use AOP

Logging is only one example.

### Logging

```text
API
 ↓
Logging Aspect
 ↓
Business Logic
```

### Security

```text
API
 ↓
Security Aspect
 ↓
Check permission
 ↓
Business Logic
```

### Transaction

```text
API
 ↓
Transaction Aspect
 ↓
BEGIN TRANSACTION
 ↓
Business Logic
 ↓
COMMIT / ROLLBACK
```

That's essentially how `@Transactional` fits into the AOP model.

### Auditing

```text
API
 ↓
Audit Aspect
 ↓
Business Logic
 ↓
Store who changed what
```

---

## The core idea

Your understanding can be summarized as:

> **AOP allows us to separate cross-cutting concerns from core business logic and apply them automatically to selected methods.**

Instead of:

```text
Business Logic
+ Logging
+ Security
+ Transaction
+ Auditing
+ Metrics
```

inside every method, you have:

```text
             ┌── Logging Aspect
             ├── Security Aspect
API ─────────┼── Transaction Aspect
             ├── Audit Aspect
             │
             └── Business Logic
```

**One interview sentence to remember:**

> **"AOP is a programming paradigm used to separate cross-cutting concerns such as logging, security, transactions, and auditing from core business logic."**

And in Spring Boot, **Spring AOP commonly achieves this using proxies** around your Spring-managed beans.


Yes. Since you understand **what AOP is**, the next important concept is **Pointcut**.

## What is a Pointcut?

A **Pointcut tells Spring AOP *where* an Aspect should be applied.**

Think:

```text
Aspect = WHAT should happen?
Pointcut = WHERE should it happen?
Advice = WHEN should it happen?
```

For example, your manager says:

> "Log every method inside the service package."

You write:

```java
@Pointcut("execution(* com.example.service.*.*(..))")
public void serviceMethods() {}
```

Then use it:

```java
@Before("serviceMethods()")
public void logBefore() {
    System.out.println("Method started");
}
```

---

# 1. `execution()` — most commonly used

The most important Pointcut expression in Spring AOP is:

```java
execution(...)
```

Example:

```java
@Pointcut("execution(* com.example.service.*.*(..))")
public void serviceMethods() {}
```

Break it down:

```text
execution(
    *                         ← return type
    com.example.service.*    ← package/class
    .                        ← separator
    *                        ← method
    (..)                      ← any arguments
)
```

So:

```java
execution(* com.example.service.*.*(..))
```

means:

> Match any method, with any return type, in any class directly inside `com.example.service`, with any parameters.

---

# 2. Specific method

Suppose:

```java
@Service
public class OrderService {

    public void createOrder() {
    }
}
```

You can target exactly that method:

```java
@Pointcut(
    "execution(* com.example.service.OrderService.createOrder(..))"
)
public void createOrderMethod() {}
```

Now the aspect applies only to:

```java
OrderService.createOrder()
```

---

# 3. Any method in a class

```java
@Pointcut(
    "execution(* com.example.service.OrderService.*(..))"
)
public void orderServiceMethods() {}
```

Matches:

```text
OrderService
 ├── createOrder()
 ├── getOrder()
 ├── deleteOrder()
 └── updateOrder()
```

---

# 4. Any method in a package

```java
@Pointcut(
    "execution(* com.example.service.*.*(..))"
)
public void serviceMethods() {}
```

Matches:

```text
service
 ├── OrderService
 │    ├── createOrder()
 │    └── getOrder()
 │
 ├── UserService
 │    ├── createUser()
 │    └── getUser()
 │
 └── PaymentService
      └── pay()
```

---

# 5. Any subpackage

You might have:

```text
com.example.service
    ├── order
    ├── user
    └── payment
```

Then:

```java
@Pointcut(
    "execution(* com.example.service..*(..))"
)
public void allServiceMethods() {}
```

The `..` is useful for matching subpackages.

---

# 6. Pointcut with `@annotation`

You don't always have to select methods based on their package/name.

Suppose you create:

```java
@LogExecutionTime
public void createOrder() {
}
```

Then:

```java
@Pointcut("@annotation(LogExecutionTime)")
public void logExecutionTime() {}
```

Now only methods with:

```java
@LogExecutionTime
```

are matched.

This is very useful because you explicitly choose which methods get the behavior.

---

# 7. Combining Pointcuts

You can combine conditions.

### AND

```java
@Pointcut(
    "execution(* com.example.service.*.*(..)) && @annotation(LogExecutionTime)"
)
```

Means:

> Method must be in the service package **AND** have `@LogExecutionTime`.

### OR

```java
@Pointcut(
    "execution(* com.example.service.*.*(..)) || execution(* com.example.controller.*.*(..))"
)
```

Means:

> Match service methods **OR** controller methods.

---

# 8. Why create a separate `@Pointcut` method?

You could directly write:

```java
@Before("execution(* com.example.service.*.*(..))")
```

But this becomes difficult to maintain when the expression is reused.

Instead:

```java
@Pointcut("execution(* com.example.service.*.*(..))")
public void serviceMethods() {}
```

Then:

```java
@Before("serviceMethods()")
public void logBefore() {}

@After("serviceMethods()")
public void logAfter() {}

@Around("serviceMethods()")
public Object measureTime(ProceedingJoinPoint joinPoint) {
    ...
}
```

Now you define the **WHERE** once and reuse it.

---

## The mental model

When learning Spring AOP, remember these four things:

```text
                 AOP
                  │
        ┌─────────┴─────────┐
        │                   │
    Pointcut              Advice
    "WHERE?"              "WHAT?"
        │                   │
        ↓                   ↓
 Which methods?       What should happen?
        │                   │
        └─────────┬─────────┘
                  ↓
                Aspect
```

For example:

```java
@Aspect
@Component
public class LoggingAspect {

    @Pointcut("execution(* com.example.service.*.*(..))")
    public void serviceMethods() {}

    @Around("serviceMethods()")
    public Object logging(ProceedingJoinPoint joinPoint)
            throws Throwable {

        System.out.println("START");

        Object result = joinPoint.proceed();

        System.out.println("END");

        return result;
    }
}
```

Here:

* `@Aspect` → this class contains AOP logic
* `@Pointcut` → **WHERE**
* `execution(...)` → defines the matching rule
* `@Around` → **WHAT/WHEN**
* `joinPoint.proceed()` → execute the original method

**For interviews, master `execution()`, `@annotation`, `&&`, `||`, `*`, `..`, and `(..)` first.** These cover a large portion of practical Spring AOP usage.

Exactly. If **Pointcut = WHERE**, then **Advice = WHAT/WHEN**.

In Spring AOP, **Advice is the code that runs when a Pointcut matches a method**.

Think:

```text
Pointcut → Which methods?
Advice   → What should happen?
```

### 1. `@Before`

Runs **before** the target method.

```java
@Before("serviceMethods()")
public void logBefore() {
    System.out.println("Method is starting");
}
```

Flow:

```text
Request
  ↓
@Before
  ↓
Business method
  ↓
Response
```

Good for:

* Logging
* Authorization checks
* Validation

---

### 2. `@After`

Runs **after the method finishes**, regardless of whether it succeeds or throws an exception.

```java
@After("serviceMethods()")
public void logAfter() {
    System.out.println("Method finished");
}
```

Flow:

```text
Business method
      ↓
success OR exception
      ↓
   @After
```

---

### 3. `@AfterReturning`

Runs **only when the method successfully returns**.

```java
@AfterReturning(
    pointcut = "serviceMethods()",
    returning = "result"
)
public void logResult(Object result) {
    System.out.println("Result: " + result);
}
```

For:

```java
public User getUser() {
    return user;
}
```

The aspect can access the returned `User`.

```text
Method
  ↓
returns User
  ↓
@AfterReturning
```

---

### 4. `@AfterThrowing`

Runs when the method throws an exception.

```java
@AfterThrowing(
    pointcut = "serviceMethods()",
    throwing = "ex"
)
public void logException(Exception ex) {
    System.out.println("Error: " + ex.getMessage());
}
```

Flow:

```text
Business method
      ↓
   Exception
      ↓
@AfterThrowing
```

Useful for error logging/auditing.

---

### 5. `@Around` ⭐

This is the most powerful one.

It can run code **before and after** the method and control whether/when the method executes.

```java
@Around("serviceMethods()")
public Object logExecution(ProceedingJoinPoint joinPoint)
        throws Throwable {

    System.out.println("START");

    Object result = joinPoint.proceed();

    System.out.println("END");

    return result;
}
```

Flow:

```text
          @Around
             │
          START
             ↓
    joinPoint.proceed()
             ↓
      Business method
             ↓
          result
             ↓
           END
             ↓
          Response
```

The important part:

```java
joinPoint.proceed();
```

means:

> **Execute the original business method.**

Without `proceed()`, the original method doesn't execute.

---

## All Advice types together

| Advice            | Runs                               |
| ----------------- | ---------------------------------- |
| `@Before`         | Before method                      |
| `@After`          | After method, success or exception |
| `@AfterReturning` | After successful return            |
| `@AfterThrowing`  | After exception                    |
| `@Around`         | Around the entire method           |

### Easy way to remember

```text
@Before
   ↓
┌──────────────────┐
│ Business Method  │
└──────────────────┘
   ↓
@After

Successful → @AfterReturning
Exception  → @AfterThrowing

@Around = controls the whole thing
```

### Your logging example

You originally said:

> "The manager later asks me to add API logging, so I don't want to change all my business logic."

That's exactly where AOP shines:

```java
@Aspect
@Component
public class LoggingAspect {

    @Around("execution(* com.example.service..*(..))")
    public Object log(ProceedingJoinPoint joinPoint)
            throws Throwable {

        long start = System.currentTimeMillis();

        System.out.println(
            "START: " + joinPoint.getSignature()
        );

        Object result = joinPoint.proceed();

        long time = System.currentTimeMillis() - start;

        System.out.println("END: " + time + "ms");

        return result;
    }
}
```

Your business code remains clean:

```java
public Order createOrder(OrderRequest request) {

    validate(request);

    return orderRepository.save(order);
}
```

But automatically:

```text
API
 ↓
Logging Aspect
 ↓
createOrder()
 ↓
Logging Aspect
 ↓
Response
```

**Pointcut decides WHERE. Advice decides WHAT/WHEN. Aspect brings them together.**
Yes — this is the **most important part** of understanding Spring AOP. Once you understand **Spring Proxy**, `@Aspect`, `@Pointcut`, and `@Advice` will all make sense.

## 1. The big idea

Spring AOP usually works by putting a **proxy object in front of your actual Spring bean**.

Instead of:

```text
Controller
    ↓
OrderService
    ↓
Database
```

Spring effectively creates:

```text
Controller
    ↓
OrderService Proxy
    ↓
Actual OrderService
    ↓
Database
```

The proxy is where your AOP logic runs.

---

# 2. Without AOP

Suppose you have:

```java
@Service
public class OrderService {

    public void createOrder() {
        System.out.println("Creating order");
    }
}
```

Normally:

```text
Controller
     ↓
OrderService
     ↓
createOrder()
```

---

# 3. Add an Aspect

Now you create:

```java
@Aspect
@Component
public class LoggingAspect {

    @Around("execution(* com.example.service..*(..))")
    public Object log(ProceedingJoinPoint joinPoint)
            throws Throwable {

        System.out.println("Before");

        Object result = joinPoint.proceed();

        System.out.println("After");

        return result;
    }
}
```

Spring sees:

```text
@Service
OrderService
```

and:

```text
@Aspect
LoggingAspect
```

Spring realizes:

> "Some methods of OrderService match this Pointcut."

So Spring creates a **proxy around OrderService**.

---

# 4. What you actually get

Conceptually:

```text
                    Spring Container
                         │
                         ↓
                ┌─────────────────┐
                │ OrderService     │
                │     Proxy        │
                └────────┬────────┘
                         │
                    @Around Advice
                         │
                         ↓
                ┌─────────────────┐
                │ Actual          │
                │ OrderService    │
                └─────────────────┘
```

When your Controller asks Spring:

```java
private final OrderService orderService;
```

it usually receives the **proxy**, not the raw `OrderService` object.

So:

```java
orderService.createOrder();
```

actually becomes conceptually:

```text
Controller
   ↓
Proxy.createOrder()
   ↓
Logging Aspect
   ↓
Actual OrderService.createOrder()
   ↓
return
   ↓
Logging Aspect
   ↓
Controller
```

---

# 5. What does the Proxy actually do?

Imagine Spring generates something conceptually like:

```java
class OrderServiceProxy extends OrderService {

    private OrderService target;

    public void createOrder() {

        System.out.println("Before");

        target.createOrder();

        System.out.println("After");
    }
}
```

This is **conceptual**, not literally the exact code Spring generates.

The important idea is:

```text
Proxy
  ↓
intercepts method call
  ↓
runs advice
  ↓
calls target
```

---

# 6. JDK Dynamic Proxy vs CGLIB

Spring commonly uses two mechanisms for proxies.

### JDK Dynamic Proxy

Works through an **interface**.

For example:

```java
public interface OrderService {
    void createOrder();
}
```

```java
@Service
public class OrderServiceImpl implements OrderService {
    ...
}
```

Spring can create a proxy implementing:

```text
OrderService
      ↑
      │
JDK Proxy
      │
OrderServiceImpl
```

---

### CGLIB Proxy

If you don't have an interface, Spring can create a proxy by subclassing your class.

```java
@Service
public class OrderService {

    public void createOrder() {
    }
}
```

Conceptually:

```text
OrderService
      ↑
      │ extends
      │
OrderService$$SpringCGLIBProxy
```

The proxy intercepts method calls.

Modern Spring commonly uses **CGLIB-style class-based proxies by default**, while JDK proxies are used when configured/appropriate.

---

# 7. Where does `joinPoint.proceed()` fit?

This is extremely important.

When you write:

```java
@Around(...)
public Object log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    System.out.println("Before");

    Object result = joinPoint.proceed();

    System.out.println("After");

    return result;
}
```

The flow is:

```text
Controller
     ↓
Proxy
     ↓
Around Advice
     ↓
"Before"
     ↓
joinPoint.proceed()
     ↓
Actual target method
     ↓
return result
     ↓
"After"
     ↓
Proxy
     ↓
Controller
```

So:

```java
joinPoint.proceed();
```

basically means:

> **Continue the invocation chain and eventually execute the target method.**

---

# 8. Why `new OrderService()` breaks AOP

This is a VERY common interview question.

Suppose:

```java
@Service
public class OrderService {
}
```

Spring manages it.

So:

```java
@Autowired
OrderService orderService;
```

gets:

```text
OrderService Proxy
```

But if you do:

```java
OrderService service = new OrderService();

service.createOrder();
```

you're bypassing Spring.

Therefore:

```text
new OrderService()
      ↓
Actual object
      ↓
❌ No Spring proxy
      ↓
❌ No Spring AOP
```

This is why Spring beans should generally be obtained from the Spring container.

---

# 9. The famous self-invocation problem

Another **very important interview question**.

Suppose:

```java
@Service
public class OrderService {

    public void createOrder() {
        processPayment();
    }

    @Transactional
    public void processPayment() {
        // payment
    }
}
```

You might expect:

```text
createOrder()
    ↓
processPayment()
    ↓
@Transactional
```

But it doesn't work the way you might expect.

Why?

Because:

```java
this.processPayment();
```

is effectively happening inside the same object.

The call doesn't go through the proxy:

```text
Proxy
  ↓
createOrder()
  ↓
actual object
  ↓
this.processPayment()
  ↓
actual method
```

It doesn't do:

```text
Proxy
 ↓
processPayment()
 ↓
Transaction interceptor
```

Therefore the AOP advice may not be triggered for that internal call.

---

# 10. The correct architecture

Separate the method into another Spring bean:

```java
@Service
public class OrderService {

    private final PaymentService paymentService;

    public void createOrder() {

        // order logic

        paymentService.processPayment();
    }
}
```

```java
@Service
public class PaymentService {

    @Transactional
    public void processPayment() {
        // payment
    }
}
```

Now:

```text
OrderService Proxy
      ↓
OrderService
      ↓
PaymentService Proxy
      ↓
@Transactional
      ↓
PaymentService
```

The call goes through the proxy.

---

# 11. How Spring creates this at startup

Conceptually, Spring does something like:

```text
Application starts
       ↓
Component scanning
       ↓
Find @Service
       ↓
Find @Aspect
       ↓
Create beans
       ↓
Find methods matching Pointcuts
       ↓
Create proxy where needed
       ↓
Put proxy into ApplicationContext
```

So the ApplicationContext might conceptually contain:

```text
OrderService → OrderService Proxy
UserService  → UserService Proxy
PaymentService → PaymentService Proxy
```

rather than simply the raw objects.

---

# 12. AOP + `@Transactional`

This is where this knowledge becomes really useful.

When you write:

```java
@Transactional
public void transferMoney() {
    ...
}
```

Spring can use an interceptor/proxy around the method.

Conceptually:

```text
Client
  ↓
Transaction Proxy
  ↓
BEGIN TRANSACTION
  ↓
transferMoney()
  ↓
SUCCESS?
  │
  ├── Yes → COMMIT
  │
  └── No  → ROLLBACK
```

So `@Transactional` isn't magic.

It is part of Spring's infrastructure that uses **proxy/interceptor-based behavior**.

---

# The complete picture

Put everything you've learned together:

```text
                    SPRING CONTAINER
                          │
                          ↓
                   ┌──────────────┐
                   │    Proxy     │
                   │              │
                   │ Pointcut     │
                   │     ↓        │
                   │   Advice     │
                   └──────┬───────┘
                          │
                          ↓
                  Actual Bean
                          │
                          ↓
                   Business Logic
```

For your logging example:

```text
Controller
    │
    ▼
OrderService Proxy
    │
    ├── Pointcut → "Does this method need logging?"
    │
    ├── Advice → log START
    │
    ▼
Actual OrderService
    │
    ├── validateOrder()
    ├── saveOrder()
    └── calculatePrice()
    │
    ▼
Advice → log END
    │
    ▼
Controller
```

### 🔥 The 5 things I'd memorize

```text
1. Aspect     → Cross-cutting concern
2. Pointcut   → Which methods?
3. Advice     → What code should run?
4. Proxy      → Intercepts the method call
5. Target     → Actual Spring bean/business logic
```

And the core flow:

```text
Caller
  ↓
Proxy
  ↓
Advice
  ↓
Target method
  ↓
Advice
  ↓
Caller
```

Once you understand **Proxy → Interceptor → Target**, Spring AOP, `@Transactional`, method security, caching, and several other Spring features become much easier to understand.
If you mean **AOP Weaving**, this is the next concept after **Proxy**.

### What is Weaving?

**Weaving = applying the aspect's behavior to the target code.**

In simple words:

> **Weaving is the process of connecting your Aspect/Advice with the actual business code at a particular stage.**

For example:

```text
Business code:
createOrder()

Aspect:
logging()

Weaving:
"Connect logging with createOrder"
```

---

## 1. Proxy-based AOP — Spring's common approach

Spring AOP usually uses **runtime proxies**.

```text
Controller
    ↓
Proxy
    ↓
Logging Advice
    ↓
OrderService
    ↓
createOrder()
```

The original `OrderService` class doesn't need to be modified.

Spring creates a proxy around it.

```text
              Proxy
          ┌─────────────┐
Request → │ Logging     │
          │ Security    │
          │ Transaction │
          └──────┬──────┘
                 ↓
          OrderService
```

This is why we often say:

> **Spring AOP = proxy-based AOP.**

---

## 2. AspectJ Weaving

AspectJ can work differently.

Instead of putting a proxy in front:

```text
Proxy → Target
```

AspectJ can actually **weave aspect behavior into the bytecode/code itself**.

Conceptually:

Before weaving:

```java
public void createOrder() {
    saveOrder();
}
```

After weaving conceptually:

```java
public void createOrder() {

    // logging advice woven here
    logStart();

    saveOrder();

    // logging advice woven here
    logEnd();
}
```

You don't manually write those logging calls. The **weaver** inserts the required behavior.

---

## 3. When can weaving happen?

There are three important concepts:

### Compile-time weaving

```text
.java
  ↓
AspectJ Compiler
  ↓
.woven .class
```

The aspect is applied during compilation.

---

### Load-time weaving

The `.class` is modified when the JVM loads it.

```text
.class
  ↓
Class Loader
  ↓
Weaver
  ↓
Modified class
  ↓
JVM
```

---

### Runtime / proxy-based

This is what you're most likely dealing with in normal Spring AOP:

```text
Application starts
      ↓
Spring creates bean
      ↓
Spring creates proxy
      ↓
Method call
      ↓
Advice
      ↓
Target method
```

Strictly speaking, **proxy-based Spring AOP is not the same thing as bytecode weaving**. People sometimes loosely call the overall process "weaving," but technically Spring's default AOP mechanism is proxying/interception.

---

## Proxy vs Weaving

This distinction is very important:

|                           | Spring Proxy AOP          | AspectJ Weaving   |
| ------------------------- | ------------------------- | ----------------- |
| How?                      | Proxy around object       | Modifies bytecode |
| Typical Spring AOP        | ✅                         | ❌                 |
| Needs Spring bean?        | Generally yes             | Not necessarily   |
| Self-invocation           | Usually doesn't intercept | Can intercept     |
| Runtime proxy             | ✅                         | ❌                 |
| More powerful join points | Limited                   | Much broader      |

### The key difference

With Spring proxy:

```text
caller
  ↓
proxy ← advice
  ↓
target
```

With weaving:

```text
caller
  ↓
woven target
  ↓
business logic + aspect behavior
```

---

### One interview answer

If asked **"What is weaving in AOP?"**, say:

> **"Weaving is the process of applying an aspect's advice to the target code at a specific point such as compile time, load time, or runtime. Spring AOP primarily uses runtime proxies, while AspectJ supports bytecode weaving at compile time and load time."**

And remember:

**Pointcut → identifies WHERE**
**Advice → defines WHAT**
**Weaving/Proxying → connects the aspect to the target**.
