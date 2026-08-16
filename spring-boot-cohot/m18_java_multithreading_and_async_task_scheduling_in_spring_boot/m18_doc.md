# Module 18: Java Multithreading and Async Task Scheduling in Spring Boot

## 1. Introduction to Multithreading & Asynchronous Execution
Multithreading allows multiple threads to execute concurrently to improve performance and throughput. In Spring Boot, asynchronous processing offloads long-running tasks (e.g., sending emails, generating reports, external API calls) from the main request/thread pool.

---

## 2. Enable Async in Spring Boot (`@EnableAsync`)

To enable asynchronous method execution, annotate a configuration class with `@EnableAsync`.

```java
@Configuration
@EnableAsync
public class AsyncConfig {

    @Bean(name = "taskExecutor")
    public Executor taskExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(5);
        executor.setMaxPoolSize(10);
        executor.setQueueCapacity(100);
        executor.setThreadNamePrefix("AsyncThread-");
        executor.initialize();
        return executor;
    }
}
```

---

## 3. Asynchronous Methods using `@Async`

### Void Async Method
```java
@Service
public class EmailService {

    @Async("taskExecutor")
    public void sendEmailAsync(String to, String message) {
        System.out.println("Sending email on thread: " + Thread.currentThread().getName());
        // Simulating long task
        try { Thread.sleep(3000); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
    }
}
```

### Async Method Returning `CompletableFuture<T>`
```java
@Service
public class ReportService {

    @Async("taskExecutor")
    public CompletableFuture<String> generateReportAsync() {
        // Business logic...
        return CompletableFuture.completedFuture("Report generated successfully!");
    }
}
```

---

## 4. Task Scheduling in Spring Boot (`@EnableScheduling` & `@Scheduled`)

Enable scheduling by adding `@EnableScheduling` to a configuration class.

```java
@Configuration
@EnableScheduling
public class SchedulingConfig {
}
```

### Scheduled Tasks Examples

```java
@Service
public class ScheduledTaskService {

    // 1. Fixed Rate (runs every 5 seconds regardless of previous task completion)
    @Scheduled(fixedRate = 5000)
    public void runAtFixedRate() {
        System.out.println("Fixed rate task - " + System.currentTimeMillis());
    }

    // 2. Fixed Delay (waits 5 seconds after completion of previous task)
    @Scheduled(fixedDelay = 5000)
    public void runWithFixedDelay() {
        System.out.println("Fixed delay task - " + System.currentTimeMillis());
    }

    // 3. Initial Delay + Fixed Rate
    @Scheduled(initialDelay = 10000, fixedRate = 5000)
    public void runWithInitialDelay() {
        System.out.println("Task with initial delay - " + System.currentTimeMillis());
    }

    // 4. Cron Expression (At 10:15 AM every day: "sec min hour day-of-month month day-of-week")
    @Scheduled(cron = "0 15 10 * * ?")
    public void runCronTask() {
        System.out.println("Cron job executed at 10:15 AM");
    }
}
```

---

## 5. Key Best Practices
- **Custom Thread Pool**: Always configure a custom `ThreadPoolTaskExecutor` instead of relying on Spring's default `SimpleAsyncTaskExecutor` (which creates a new thread per task).
- **Self-Invocation Limitation**: Calling an `@Async` or `@Scheduled` method from within the same class will bypass Spring's AOP proxy.
- **Exception Handling**: Use `AsyncUncaughtExceptionHandler` for `@Async` void methods to capture unhandled exceptions.


You probably mean **Java Executor Framework**.

It is Java's built-in way to **manage threads and execute tasks without manually creating and managing `Thread` objects**.

### The problem without Executor Framework

You could write:

```java
Thread t1 = new Thread(() -> task1());
Thread t2 = new Thread(() -> task2());

t1.start();
t2.start();
```

But imagine 10,000 tasks. Creating/managing thousands of threads manually is expensive and difficult.

The Executor Framework gives you a **thread pool**:

```text
        Tasks
          ↓
 ┌─────────────────┐
 │ ExecutorService │
 └────────┬────────┘
          ↓
    Thread Pool
   ┌────┬────┬────┐
   ↓    ↓    ↓    ↓
  T1   T2   T3   T4
```

You submit tasks, and the executor manages the threads.

### Basic example

```java
ExecutorService executor =
        Executors.newFixedThreadPool(4);

executor.submit(() -> {
    System.out.println("Task running");
});

executor.shutdown();
```

Here:

```text
newFixedThreadPool(4)
        ↓
4 worker threads
        ↓
tasks are submitted
        ↓
workers execute them
```

If you submit 100 tasks:

```text
100 tasks
   ↓
ExecutorService
   ↓
4 threads
   ↓
Task 1
Task 2
Task 3
Task 4
   ↓
when one finishes
   ↓
next task starts
```

So you can have **100 tasks without creating 100 threads**.

### Important classes/interfaces

**`Executor`**

Basic abstraction for executing a task.

```java
executor.execute(task);
```

**`ExecutorService`**

Adds lifecycle management and task submission.

```java
executor.submit(task);
executor.shutdown();
```

**`ScheduledExecutorService`**

Used for delayed or periodic tasks.

```java
scheduler.schedule(
    task,
    5,
    TimeUnit.SECONDS
);
```

**`Future`**

Represents a result that will be available later.

```java
Future<Integer> future =
        executor.submit(() -> 10 + 20);

Integer result = future.get();
```

Conceptually:

```text
submit task
    ↓
Future
    ↓
task executes
    ↓
result becomes available
```

### Why is this useful in backend applications?

Suppose your Spring Boot service receives:

```text
POST /order
```

After creating the order, you need to:

```text
send email
generate report
update analytics
```

Those tasks might be executed asynchronously using an executor instead of creating new threads for each request.

But in modern Spring applications, you should also understand **Spring's `@Async` and task executors**, because Spring manages the executor integration for you.

### One important distinction

Executor Framework is **not the same as asynchronous programming itself**.

It is primarily a mechanism for:

> **Managing a pool of threads and scheduling/submitting tasks to those threads.**

The mental model to remember is:

```text
Task
 ↓
ExecutorService
 ↓
Thread Pool
 ↓
Worker Thread
 ↓
Task executes
```

And this is a very important Java backend concept because it leads directly to **thread pools, `Callable`, `Future`, `CompletableFuture`, `ForkJoinPool`, and concurrency control**.


# FUTURE 
In Java's `java.util.concurrent` package, `Future` is the original interface for representing the result of an asynchronous computation, and `CompletableFuture` is the modern successor that stays **backward-compatible with `Future`** by implementing it. There's no separate class literally called `FutureCompatible` in the JDK — what people usually mean by that phrase is *"how does `CompletableFuture` stay compatible with `Future`?"* Here's the breakdown:

## `Future<T>` — the basics

```java
ExecutorService executor = Executors.newSingleThreadExecutor();
Future<Integer> future = executor.submit(() -> {
    Thread.sleep(1000);
    return 42;
});

// blocking call
Integer result = future.get(); // waits until done
```

Key methods:
- `get()` — blocks until the result is ready (throws `ExecutionException`, `InterruptedException`)
- `get(timeout, unit)` — blocks with a timeout
- `isDone()`, `isCancelled()`
- `cancel(boolean mayInterruptIfRunning)`

**Limitations of plain `Future`:**
- No way to attach a callback — you must call `.get()` and block.
- No easy way to chain/compose multiple async operations.
- No built-in way to combine two futures or handle exceptions functionally.

## `CompletableFuture<T>` — implements `Future`

```java
public class CompletableFuture<T> implements Future<T>, CompletionStage<T>
```

Because it **implements `Future`**, any API expecting a `Future` still works with a `CompletableFuture` — that's the "compatibility." But it adds a much richer, non-blocking API on top:

```java
CompletableFuture<Integer> cf = CompletableFuture.supplyAsync(() -> {
    return 42;
});

cf.thenApply(x -> x * 2)
  .thenAccept(System.out::println)  // no blocking .get() needed
  .exceptionally(ex -> {
      System.out.println("Error: " + ex.getMessage());
      return null;
  });
```

## Bridging an existing `Future` into a `CompletableFuture`

If you have a legacy API that only returns `Future<T>` (e.g., from `ExecutorService.submit`), there's no direct built-in adapter (`Future` has no callback mechanism), so the common pattern is to poll or wrap it in another async task:

```java
public static <T> CompletableFuture<T> toCompletableFuture(Future<T> future, Executor executor) {
    return CompletableFuture.supplyAsync(() -> {
        try {
            return future.get();
        } catch (InterruptedException | ExecutionException e) {
            throw new CompletionException(e);
        }
    }, executor);
}
```

Some libraries (Guava's `ListenableFuture`, Netty's `Future`) provide direct conversion methods like `.toCompletableFuture()` because they support callbacks internally — plain JDK `Future` does not.

## Quick comparison

| Feature | `Future` | `CompletableFuture` |
|---|---|---|
| Blocking `get()` | ✅ | ✅ (inherited) |
| Callback on completion | ❌ | ✅ (`thenApply`, `thenAccept`, etc.) |
| Chaining/composition | ❌ | ✅ (`thenCompose`, `thenCombine`) |
| Manual completion | ❌ | ✅ (`complete()`, `completeExceptionally()`) |
| Exception handling | try/catch only | ✅ (`exceptionally`, `handle`) |
| Combine multiple futures | ❌ | ✅ (`allOf`, `anyOf`) |

If you meant something more specific — like a particular library's `FutureCompatible` interface, or Kotlin coroutines/Guava/Vert.x interop — let me know which context and I can go deeper into that specific case.

Spring Boot provides built-in support for scheduling tasks via the `spring-boot-starter` (task scheduling is part of `spring-context`). Here's a complete guide:

## 1. Enable Scheduling

Add `@EnableScheduling` to a configuration class or your main application class:

```java
@SpringBootApplication
@EnableScheduling
public class MyApp {
    public static void main(String[] args) {
        SpringApplication.run(MyApp.class, args);
    }
}
```

## 2. Basic `@Scheduled` Methods

Create a component with methods annotated `@Scheduled`. Rules: the method must have **no parameters** and typically **void return type**.

```java
@Component
public class MyScheduledTasks {

    private static final Logger log = LoggerFactory.getLogger(MyScheduledTasks.class);

    // Runs 5 seconds after the previous execution FINISHES
    @Scheduled(fixedDelay = 5000)
    public void fixedDelayTask() {
        log.info("Fixed delay task - " + new Date());
    }

    // Runs every 5 seconds regardless of previous execution time
    @Scheduled(fixedRate = 5000)
    public void fixedRateTask() {
        log.info("Fixed rate task - " + new Date());
    }

    // Waits 2 seconds before the FIRST execution, then fixedRate applies
    @Scheduled(initialDelay = 2000, fixedRate = 5000)
    public void delayedStartTask() {
        log.info("Delayed start task - " + new Date());
    }

    // Cron expression: sec min hour day month weekday
    @Scheduled(cron = "0 0 9 * * MON-FRI")
    public void cronTask() {
        log.info("Runs every weekday at 9 AM");
    }
}
```

### Cron format quick reference
```
 ┌───────────── second (0-59)
 │ ┌───────────── minute (0-59)
 │ │ ┌───────────── hour (0-23)
 │ │ │ ┌───────────── day of month (1-31)
 │ │ │ │ ┌───────────── month (1-12)
 │ │ │ │ │ ┌───────────── day of week (0-7, MON-SUN)
 │ │ │ │ │ │
 * * * * * *
```
Examples:
- `0 */10 * * * *` → every 10 minutes
- `0 0 0 * * *` → every day at midnight
- `0 0 12 1 * *` → noon on the 1st of every month

## 3. Externalizing Schedule Values (recommended)

Don't hardcode intervals — pull from `application.properties`/`yml`:

```java
@Scheduled(cron = "${task.cron.expression}")
public void configurableTask() { ... }
```

```yaml
task:
  cron:
    expression: "0 0 9 * * *"
```

## 4. Thread Pool Configuration (important!)

By default, Spring uses a **single-threaded scheduler** — meaning all `@Scheduled` methods share one thread and can block each other. Fix this with a `TaskScheduler` bean:

```java
@Configuration
public class SchedulerConfig {

    @Bean
    public TaskScheduler taskScheduler() {
        ThreadPoolTaskScheduler scheduler = new ThreadPoolTaskScheduler();
        scheduler.setPoolSize(10);
        scheduler.setThreadNamePrefix("scheduled-task-");
        scheduler.setErrorHandler(t -> log.error("Scheduled task error", t));
        return scheduler;
    }
}
```

Or via properties (Spring Boot 3+):

```yaml
spring:
  task:
    scheduling:
      pool:
        size: 10
      thread-name-prefix: scheduled-task-
```

## 5. Dynamic / Programmatic Scheduling

If you need to schedule tasks at runtime (not fixed at startup), use `TaskScheduler` directly:

```java
@Component
public class DynamicScheduler {

    @Autowired
    private TaskScheduler taskScheduler;

    private ScheduledFuture<?> scheduledFuture;

    public void startTask(String cronExpression) {
        scheduledFuture = taskScheduler.schedule(
            () -> System.out.println("Dynamic task running: " + new Date()),
            new CronTrigger(cronExpression)
        );
    }

    public void stopTask() {
        if (scheduledFuture != null) {
            scheduledFuture.cancel(false);
        }
    }
}
```

This is the pattern to use if the schedule needs to change based on user input, database config, etc.

## 6. Async Tasks (separate but related)

If your scheduled task needs to run in the background without blocking, combine with `@EnableAsync` + `@Async`:

```java
@Configuration
@EnableAsync
public class AsyncConfig {}

@Component
public class AsyncTasks {
    @Async
    @Scheduled(fixedRate = 5000)
    public void asyncTask() {
        // runs on a separate thread pool from @Async config
    }
}
```

## 7. Common Pitfalls

- **Single-threaded default**: without a custom `TaskScheduler`, long-running tasks delay others.
- **Exceptions swallowed silently**: uncaught exceptions in `@Scheduled` methods don't crash the app — they just stop that task's future executions (for `fixedRate`) unless you handle them. Always wrap logic in try/catch or set an `errorHandler`.
- **Testing**: disable scheduling in tests via `@TestPropertySource` or excluding `@EnableScheduling`'s config, otherwise scheduled jobs may fire during test runs.
- **Clustered/multi-instance deployments**: `@Scheduled` runs independently on **every instance** — if you have 3 pods, the task runs 3 times. For distributed locking, use **ShedLock** (`net.javacrumbs.shedlock`) so only one instance executes at a time:

```java
@Scheduled(cron = "0 0 * * * *")
@SchedulerLock(name = "myTask", lockAtMostFor = "PT30M", lockAtLeastFor = "PT5M")
public void clusterSafeTask() { ... }
```

(Requires `@EnableSchedulerLock` and a lock provider bean backed by e.g. JDBC, Redis, or Mongo.)

---

For heavier-duty needs (persistence, retries, job dependencies, misfire handling), consider **Quartz Scheduler**, which Spring Boot also integrates with via `spring-boot-starter-quartz` — worth mentioning if your use case goes beyond simple interval/cron jobs. Want me to cover the Quartz integration too, or go deeper on any of the above (e.g., ShedLock setup, dynamic scheduling with a database-backed schedule)?

Here's a focused guide on **async task scheduling** in Spring Boot — combining `@Async` (background execution) with `@Scheduled` (timing), plus programmatic async patterns.

## 1. Why combine them

`@Scheduled` alone runs on the scheduler's thread pool (often just 1 thread by default). If a scheduled task is slow or you want it to **not block** the scheduler thread, mark it `@Async` too — it hands off execution to a separate thread pool immediately.

## 2. Setup: Enable both

```java
@SpringBootApplication
@EnableScheduling
@EnableAsync
public class MyApp {
    public static void main(String[] args) {
        SpringApplication.run(MyApp.class, args);
    }
}
```

## 3. Configure a dedicated Async executor

Don't rely on the default `SimpleAsyncExecutor` (creates a new thread per call — no pooling, no limits). Define your own:

```java
@Configuration
public class AsyncConfig implements AsyncConfigurer {

    @Override
    public Executor getAsyncExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(5);
        executor.setMaxPoolSize(10);
        executor.setQueueCapacity(25);
        executor.setThreadNamePrefix("async-task-");
        executor.initialize();
        return executor;
    }

    @Override
    public AsyncUncaughtExceptionHandler getAsyncUncaughtExceptionHandler() {
        return (throwable, method, params) ->
            log.error("Async error in method {}", method.getName(), throwable);
    }
}
```

## 4. Async + Scheduled together

```java
@Component
public class AsyncScheduledTasks {

    @Async
    @Scheduled(fixedRate = 5000)
    public void runAsyncTask() {
        System.out.println("Running on: " + Thread.currentThread().getName());
        // long-running work here, doesn't block the scheduler thread
    }
}
```

**Important:** since the scheduled method now returns immediately (fire-and-forget), `@Async` scheduled methods must return `void` or `CompletableFuture<Void>` — never a value you plan to inspect synchronously, since nothing's waiting on it.

## 5. Multiple named executors (recommended for real apps)

If you have both quick and heavy tasks, use separate pools so one doesn't starve the other:

```java
@Configuration
@EnableAsync
public class AsyncConfig {

    @Bean(name = "reportExecutor")
    public Executor reportExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(3);
        executor.setMaxPoolSize(6);
        executor.setThreadNamePrefix("report-");
        executor.initialize();
        return executor;
    }

    @Bean(name = "notificationExecutor")
    public Executor notificationExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(2);
        executor.setMaxPoolSize(4);
        executor.setThreadNamePrefix("notify-");
        executor.initialize();
        return executor;
    }
}
```

```java
@Component
public class Tasks {

    @Async("reportExecutor")
    @Scheduled(cron = "0 0 1 * * *")
    public void generateDailyReport() {
        // heavy task, isolated pool
    }

    @Async("notificationExecutor")
    @Scheduled(fixedRate = 10000)
    public void sendPendingNotifications() {
        // lighter, frequent task, different pool
    }
}
```

## 6. Returning a result from an async scheduled task

Since `@Scheduled` doesn't consume return values, if you need to *track* completion/result, don't return it from the scheduled method — instead call an async method from within and manage the `CompletableFuture` yourself:

```java
@Component
public class TaskRunner {

    @Autowired
    private AsyncWorker worker;

    @Scheduled(fixedRate = 30000)
    public void trigger() {
        CompletableFuture<String> future = worker.doWork();
        future.thenAccept(result -> log.info("Task completed: {}", result))
              .exceptionally(ex -> {
                  log.error("Task failed", ex);
                  return null;
              });
    }
}

@Component
public class AsyncWorker {
    @Async
    public CompletableFuture<String> doWork() {
        // simulate work
        return CompletableFuture.completedFuture("done");
    }
}
```

## 7. Common pitfalls

| Pitfall | Fix |
|---|---|
| `@Async` on a method called from within the same class | Doesn't work — Spring proxies intercept only external calls. Move the method to a separate `@Component`. |
| Using default executor in production | Always define a `ThreadPoolTaskExecutor` bean; default has no queue limits and spawns unbounded threads. |
| Exceptions silently swallowed | Set `AsyncUncaughtExceptionHandler`, or use `CompletableFuture` and call `.exceptionally()`/`.handle()`. |
| Multiple `@Scheduled` async tasks overwhelming one pool | Use separate named executors per task category (as above). |
| Task overlap (a slow run + fixedRate firing again before it finishes) | Since `@Async` detaches execution, overlapping runs *can* pile up — consider `fixedDelay` instead of `fixedRate`, or add a lock/flag to skip if already running. |
| Multi-instance deployment duplicate execution | Same as with plain `@Scheduled` — use **ShedLock** for distributed locking regardless of async. |

## 8. Preventing overlapping async runs (simple guard)

```java
@Component
public class SafeAsyncTask {

    private final AtomicBoolean running = new AtomicBoolean(false);

    @Async
    @Scheduled(fixedRate = 5000)
    public void task() {
        if (!running.compareAndSet(false, true)) {
            log.warn("Previous execution still running, skipping this cycle");
            return;
        }
        try {
            // do work
        } finally {
            running.set(false);
        }
    }
}
```

---

Want me to go into **ShedLock setup for distributed async scheduling**, or show a pattern for **dynamically adding/removing async scheduled jobs at runtime** (e.g., via a REST endpoint)?


Here's a deep dive into Tomcat's threading model — how it handles concurrent requests under the hood.

## 1. High-level architecture

Tomcat's threading model is built around a **thread-per-request** design, layered on top of Java NIO. The main components:

```
Client Request
     │
     ▼
┌─────────────────┐
│  Acceptor Thread │  ← accepts incoming socket connections
└─────────────────┘
     │
     ▼
┌─────────────────┐
│  Poller Thread(s)│  ← NIO selector, detects readable/writable sockets
└─────────────────┘
     │
     ▼
┌─────────────────────────┐
│  Worker Thread Pool      │  ← executes the actual request (Servlet/Filter chain)
│  (shared Executor)       │
└─────────────────────────┘
```

## 2. The Connector

Each Tomcat **Connector** (HTTP/1.1, AJP, etc.) has its own threading setup, configured in `server.xml` or via Spring Boot properties. Since Tomcat 8+, the default protocol is:

```xml
<Connector port="8080" protocol="org.apache.coyote.http11.Http11NioProtocol" />
```

- `Http11NioProtocol` — NIO-based (non-blocking I/O), the default
- `Http11Nio2Protocol` — NIO.2 (AIO), used rarely
- `Http11AprProtocol` — native APR/OpenSSL bindings, deprecated in favor of OpenSSL directly via NIO

## 3. Acceptor Thread

- One thread (by default) whose sole job is to call `accept()` on the server socket and hand off new connections.
- It doesn't process requests — it just registers the accepted socket with a **Poller**.

## 4. Poller Thread(s)

- Uses a `java.nio.channels.Selector` to monitor many sockets for readiness (readable/writable) without blocking a thread per connection.
- This is what allows Tomcat to hold **thousands of idle keep-alive connections** with only a handful of threads — the poller doesn't dedicate a thread per connection, only when there's actual I/O to process.
- When a socket becomes readable, the Poller submits the socket-processing task to the **worker thread pool**.

## 5. Worker Thread Pool (the `Executor`)

This is the pool most people configure and are most familiar with:

```yaml
server:
  tomcat:
    threads:
      max: 200          # maxThreads
      min-spare: 10      # minSpareThreads
    accept-count: 100    # queue length once maxThreads is exhausted
    max-connections: 8192
```

- **`maxThreads`** (default 200) — max number of simultaneous request-processing threads.
- **`minSpareThreads`** (default 10) — threads kept alive/idle even under low load.
- **`acceptCount`** (default 100) — size of the OS-level backlog queue for incoming connections once all threads are busy. Beyond this, connections are refused.
- **`maxConnections`** (default 8192 for NIO) — max number of connections (including keep-alive idle ones) the poller will track at once.

Once a worker thread picks up a socket, it runs the **entire request lifecycle synchronously on that thread**: Filters → Servlet → your Spring MVC `DispatcherServlet` → Controller method → response write. This thread is **blocked** for the full duration unless you use Servlet 3.0+ **async processing**.

## 6. Why this matters: blocking I/O in your controller

Even though the network layer is NIO-based (non-blocking accept/read/write), **your business logic still runs on a blocking worker thread**. If your controller calls a slow DB query or an external HTTP API synchronously:

```java
@GetMapping("/data")
public String getData() {
    return restTemplate.getForObject(url, String.class); // blocks the worker thread
}
```

That worker thread sits idle waiting on I/O, unavailable to serve other requests. With `maxThreads=200`, you can only have 200 such concurrent blocking calls before new requests queue up (and eventually get rejected once `acceptCount` fills too).

## 7. Async Servlets — decoupling request from thread

To avoid tying up a worker thread for long operations, use Servlet 3.0+ async support:

```java
@GetMapping("/async-data")
public DeferredResult<String> getDataAsync() {
    DeferredResult<String> result = new DeferredResult<>();
    someAsyncService.fetch().thenAccept(result::setResult);
    return result; // worker thread is released immediately
}
```

Or with Spring's reactive stack:

```java
@GetMapping("/reactive-data")
public Mono<String> getReactive() {
    return webClient.get().uri(url).retrieve().bodyToMono(String.class);
}
```

With `DeferredResult`/`Callable`/`Mono`, Tomcat's worker thread returns to the pool immediately after starting the async operation, and only reclaims a thread (from the same or a separate pool) when the response is finally ready to write — freeing up the `maxThreads` pool for other incoming requests.

## 8. Thread pool sizing considerations

| Workload type | Guidance |
|---|---|
| CPU-bound | `maxThreads` ≈ number of CPU cores (or slightly more) |
| I/O-bound, blocking (JDBC, sync REST calls) | Higher `maxThreads` (200–800+) since threads spend most time waiting, not computing |
| I/O-bound, using async/reactive | Keep `maxThreads` modest; rely on async processing/WebFlux instead of scaling threads |

Formula often cited (Little's Law style):
```
threads needed ≈ requests/sec × avg response time (seconds)
```

## 9. Tomcat vs Servlet container thread pools — don't confuse with your own executors

Your `@Async` executor (from `AsyncConfig`) is **completely separate** from Tomcat's connector thread pool. Tomcat threads handle the HTTP request/response lifecycle; your `@Async` methods run on whatever `Executor` bean you define. Mixing them up is a common source of confusion — Tomcat threads are the ones actually blocked waiting on network I/O for a client's request/response; your custom executors are for offloading business logic within that request (or entirely decoupled background jobs).

## 10. Monitoring in practice

Key metrics/actuator endpoints (`spring-boot-starter-actuator`) to watch:
- `tomcat.threads.busy` — currently active worker threads
- `tomcat.threads.config.max` — configured max
- `tomcat.threads.current` — total threads currently alive (busy + idle)
- `tomcat.connections.current` vs `tomcat.connections.max` — connection saturation, separate from thread saturation

If `threads.busy` is consistently near `threads.config.max`, you're thread-starved — either scale `maxThreads`, move to async/reactive controllers, or investigate why individual requests are taking so long (often a downstream blocking call).

## 11. Comparison: Tomcat (servlet, blocking) vs Netty (WebFlux, reactive)

| | Tomcat (Servlet stack) | Netty (WebFlux/reactive stack) |
|---|---|---|
| Model | Thread-per-request (blocking business logic) | Event-loop, small fixed thread count, non-blocking end-to-end |
| Scaling under load | Add more threads (bounded by memory/context-switch cost) | Same few threads handle many requests via non-blocking I/O |
| Best fit | Traditional JDBC, blocking libraries | Reactive drivers (R2DBC, reactive Mongo), WebClient |

---

Want me to go deeper into tuning `maxThreads`/`acceptCount` for a specific load pattern, or walk through configuring **Undertow** (Spring Boot's other embedded server option) for comparison?