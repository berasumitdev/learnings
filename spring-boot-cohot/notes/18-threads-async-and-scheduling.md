# Module 18: Threads, Async and Scheduling

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, 12 CPU cores. All numbers are measured.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 17: Advanced Kubernetes](17-kubernetes-advanced.md) · **Next:** [Module 19: Reactive Programming Basics](19-reactive-programming-basics.md)

**How to read this doc**

Most Spring code never creates a thread, because Tomcat does it for you. But **every bean you write is used by many threads at the same time**, and one `@Async` at the wrong place can lose work without a message. So: first what threads are, then how to let a pool do the work, then what Spring makes of it. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 18.1 Threads | [What a Thread Is](#what-a-thread-is), [When Threads Share Data](#when-threads-share-data) |
| 18.2 Executor framework | [Thread Pools](#thread-pools), [How Big?](#how-big) |
| 18.3 Future and CompletableFuture | [CompletableFuture](#completablefuture) |
| 18.4 Task scheduling | [Scheduled Jobs](#scheduled-jobs) |
| 18.5 Async scheduling | [Async in Spring](#async-in-spring), [One Job, Many Copies](#one-job-many-copies) |
| 18.6 Tomcat threading | [Tomcat's Threads](#tomcats-threads) |

## Contents

- **[Part 1: Java Threads](#part-1-java-threads)**
  - [What a Thread Is](#what-a-thread-is)
  - [When Threads Share Data](#when-threads-share-data)
  - [Thread Pools](#thread-pools)
  - [How Big?](#how-big)
  - [CompletableFuture](#completablefuture)
- **[Part 2: In Spring](#part-2-in-spring)**
  - [Async in Spring](#async-in-spring)
  - [Scheduled Jobs](#scheduled-jobs)
  - [One Job, Many Copies](#one-job-many-copies)
  - [Tomcat's Threads](#tomcats-threads)
- **[Part 3: Practice and Revision](#part-3-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: Java Threads

## What a Thread Is

**The problem:** your program waits 300 ms for the database. Meanwhile, the CPU does nothing.

A **thread** is one line of work inside your program. Several can run at the same time.

| Word | Meaning |
|---|---|
| **Process** | A running program with its own memory |
| **Thread** | A line of work inside it. All threads share the memory |
| **Concurrent** | Several jobs are in progress, perhaps in turns |
| **Parallel** | Several jobs run at the same moment, on several cores |

```java
Thread t = new Thread(() -> System.out.println("hello from " + Thread.currentThread().getName()));
t.start();          // a new thread. t.run() would simply run it here!
t.join();           // wait until it's finished
```

```mermaid
stateDiagram-v2
    [*] --> NEW
    NEW --> RUNNABLE: start()
    RUNNABLE --> BLOCKED: wants a lock that's taken
    RUNNABLE --> WAITING: join(), wait()
    RUNNABLE --> TIMED_WAITING: sleep(100)
    BLOCKED --> RUNNABLE
    WAITING --> RUNNABLE
    TIMED_WAITING --> RUNNABLE
    RUNNABLE --> TERMINATED: finished
```

A normal ("platform") thread is expensive: about 1 MB for its stack, and the operating system must switch between them. So you don't create one for every task. (Virtual threads are cheap: [Module 20](20-webflux-and-virtual-threads.md#virtual-threads).)

### Common mistakes

- `t.run()` instead of `t.start()` → **no new thread.**
- `catch (InterruptedException e) { }` → **the wish "please stop" is gone.** Write `Thread.currentThread().interrupt();`.

________________________________________________________________________________

## When Threads Share Data

**The problem:** `count++` looks like one step. It's three: read, add, write. Two threads read 5, both write 6.

**Measured:** 100,000 times `count++` from 8 threads:

| Way | Result |
|---|---|
| `int count; count++` | **99,305** |
| `AtomicInteger.incrementAndGet()` | 100,000 |
| Inside `synchronized` | 100,000 |

**A second, less known problem: one thread doesn't see what another one wrote.**

```java
boolean stop = false;
while (!stop) { … }          // another thread sets stop = true
```

In my test this loop **never ended**. Java had noticed that the loop doesn't change `stop` and didn't read it again. With `volatile boolean stop` it ended at once.

| Tool | Gives you | Use |
|---|---|---|
| **No shared data** | No problem at all | **First choice.** Local variables, records |
| `AtomicInteger`, `LongAdder` | One value, safe | Counters |
| `ConcurrentHashMap` | A safe map | `merge`, `computeIfAbsent` |
| `synchronized`, `ReentrantLock` | One after the other | Several values that belong together |
| `volatile` | Everybody sees the newest value | Only a flag. **`count++` is still wrong** |

**Deadlock:** A has lock 1 and wants 2, B has 2 and wants 1. Take locks always in the same order, or use `tryLock` with a time limit. In my test both gave up after 200 ms instead of waiting forever.

**What does this mean in Spring?** Beans are singletons, so all requests use the same object.

```java
@Service
public class CartService {
    private BigDecimal total;        // WRONG: all customers share this field
}
```

### Common mistakes

- Fields with data of a request in a `@Service` → **customer A sees the total of customer B.** Only under load, never on your laptop.
- `ThreadLocal` without `remove()` in a pool → **the next task finds the old value.** Measured: it saw "asha" from the task before. That can be another user.
- `if (!map.containsKey(k)) map.put(k, …)` with `ConcurrentHashMap` → two steps, not safe. `computeIfAbsent` is one.

________________________________________________________________________________

## Thread Pools

**The problem:** 10,000 tasks. 10,000 threads would kill the server.

A **pool** has a few threads that take one task after the other from a queue.

```java
var pool = new ThreadPoolExecutor(
        2,                                  // core: always there
        5,                                  // max: if the queue is full
        30, TimeUnit.SECONDS,               // an extra thread goes after 30 s without work
        new ArrayBlockingQueue<>(10));      // the queue
```

**The order surprises everybody:**

```mermaid
flowchart LR
    T["New task"] --> A{"Fewer than<br/>2 threads?"}
    A -- yes --> N["New thread"]
    A -- no --> Q{"Room in<br/>the queue?"}
    Q -- yes --> W["Wait there"]
    Q -- no --> M{"Fewer than<br/>5 threads?"}
    M -- yes --> X["Extra thread"]
    M -- no --> R["REJECTED"]
```

**Measured, 20 tasks at once:**

| After task | Threads | In the queue | Rejected |
|---|---|---|---|
| 2 | 2 | 0 | 0 |
| 12 | 2 | 10 | 0 |
| 15 | 5 | 10 | 0 |
| 20 | 5 | 10 | **5** |

**First the queue fills, then come more threads.** So with an endless queue, `max` never matters.

| When it's full | What happens |
|---|---|
| `AbortPolicy` (default) | `RejectedExecutionException` |
| **`CallerRunsPolicy`** | The one who sends the task does it. That slows them down: a natural brake |
| `DiscardPolicy` | **Thrown away without a word** |

```java
try (var pool = Executors.newFixedThreadPool(8)) {          // since Java 19: close() waits for all tasks
    pool.submit(() -> …);
}
```

### Common mistakes

- `Executors.newFixedThreadPool(8)` in a server → **its queue has no limit.** When work comes faster than it's done, the memory fills up until the app dies. Build the pool with a limited queue.
- `pool.submit(task)`, and nobody calls `get()` → **an exception in the task disappears.** With `execute` it's at least printed.

________________________________________________________________________________

## How Big?

| Kind of work | Pool size | Why |
|---|---|---|
| **Calculating** (images, encryption) | Number of cores | More threads only take turns |
| **Waiting** (database, HTTP) | Much more, 50 to 200 | Most of them sleep |
| **Waiting, with Java 21+** | Virtual threads, one per task | No pool needed |

**The real limit is often somewhere else:** 200 threads and 10 database connections = 190 threads wait for a connection.

________________________________________________________________________________

## CompletableFuture

**The problem:** the page needs price (200 ms) and rating (200 ms). One after the other: 400 ms.

```java
var price  = CompletableFuture.supplyAsync(() -> prices.of(isbn), pool);
var rating = CompletableFuture.supplyAsync(() -> ratings.of(isbn), pool);

String page = price.thenCombine(rating, (p, r) -> "Rs " + p + ", " + r + " stars")
                   .get(1, TimeUnit.SECONDS);                                        // measured: 205 ms
```

| Method | Does |
|---|---|
| `supplyAsync` / `runAsync` | Start with / without a result |
| `thenApply` | Change the result (like `map`) |
| `thenCompose` | Start the next async step (like `flatMap`) |
| `thenCombine` | Two results together |
| `allOf(…)` | Wait for all |
| `exceptionally`, `handle` | Plan B if it fails |
| `orTimeout`, `completeOnTimeout` | Time limit with an error / with a default value |

`Future` (Java 5) could only wait: `get()`. `CompletableFuture` (Java 8) can be put together.

### Common mistakes

- No pool given → **the common pool is used**, shared by the whole JVM and made for calculating. For database and HTTP give your own.
- In `exceptionally` the exception isn't yours → **it's a `CompletionException`, yours is in `getCause()`.**
- `.get()` after each `supplyAsync` → **one after the other again.** Start all of them, then wait.

________________________________________________________________________________

# Part 2: In Spring

## Async in Spring

**The problem:** the customer waits until the receipt is sent by email.

```java
@Configuration
@EnableAsync
class AsyncConfig implements AsyncConfigurer {

    @Bean
    AsyncTaskExecutor emailExecutor() {
        var pool = new ThreadPoolTaskExecutor();
        pool.setThreadNamePrefix("email-");
        pool.setCorePoolSize(2);
        pool.setMaxPoolSize(4);
        pool.setQueueCapacity(100);                                // never leave a queue without a limit
        pool.setRejectedExecutionHandler(new ThreadPoolExecutor.CallerRunsPolicy());
        pool.setWaitForTasksToCompleteOnShutdown(true);
        pool.setAwaitTerminationSeconds(20);
        return pool;
    }

    @Override
    public AsyncUncaughtExceptionHandler getAsyncUncaughtExceptionHandler() {
        return (ex, method, args) -> log.error("@Async {} failed", method.getName(), ex);
    }
}
```

```java
@Async("emailExecutor")                                        // returns at once, runs on an email- thread
public CompletableFuture<String> send(String to) {
    …
    return CompletableFuture.completedFuture("sent");
}
```

Measured: the call came back after 5 ms, and the work ran on `email-1`.

**What doesn't come along to the other thread:**

| Lost | Solution |
|---|---|
| The transaction | The async method needs its own `@Transactional` |
| Lazy JPA entities | Pass the ID, not the entity |
| The signed-in user, the trace ID | `spring.task.execution.propagate-context: true` |
| Your own values in the log (`MDC`) | A `TaskDecorator` bean that copies them |

Measured: without the setting the other thread saw no user and no trace ID. With it, it saw both, but still not my own `orderId` from `MDC`. For your own pool, write `pool.setTaskDecorator(new ContextPropagatingTaskDecorator())`.

**Without your own executor,** Boot uses one with 8 threads and an **endless queue**. If you define your own executor bean, Boot's own one is gone. `spring.task.execution.mode: force` keeps it.

### Common mistakes

- A call from the same class → **runs in the same thread.** Measured: `sent … on main`. It's the [self-call trap](10-aspect-oriented-programming.md#the-self-call-trap).
- `@Async void` fails → **the caller never hears of it.** Return a `CompletableFuture`, or have an exception handler as above.
- `@Async` inside `@Transactional`: the new thread looks for the order **before the commit** → **"not found".** Use `@TransactionalEventListener`.
- Important work with `@Async` → **lost if the app restarts.** Use Kafka or a table with jobs.

________________________________________________________________________________

## Scheduled Jobs

```java
@Scheduled(fixedRate = 5000)                                     // every 5 s, from start to start
@Scheduled(fixedDelay = 5000)                                    // 5 s after the last one ended
@Scheduled(initialDelay = 5, fixedRate = 60, timeUnit = TimeUnit.MINUTES)
@Scheduled(cron = "0 30 2 * * *", zone = "Asia/Kolkata")         // every night at 2:30
```

```
 ┌───────── second
 │ ┌─────── minute
 │ │  ┌──── hour
 │ │  │ ┌── day of the month
 │ │  │ │ ┌─ month
 │ │  │ │ │ ┌ day of the week
 0 30 2 * * MON-FRI
```

| Cron | When |
|---|---|
| `0 0 * * * *` | Every full hour |
| `0 */15 * * * *` | Every 15 minutes |
| `0 0 9 * * MON-FRI` | Workdays at 9 |
| `0 0 0 1 * *` | The first of each month |

It needs `@EnableScheduling`.

**All jobs share one thread.** Measured with two jobs of 150 ms each: both always ran on `scheduling-1`, and the "every 200 ms" job often came late, because it had to wait for the other one. Give it more: `spring.task.scheduling.pool.size: 4`.

### Common mistakes

- Cron copied from Linux → **Spring has six fields, the first is seconds.** Linux has five.
- No `zone` → **it uses the server's time.** In the cloud that's UTC: 2:30 becomes 8:00 in India.
- An exception in a `@Scheduled` method → it's logged and the next run still comes. In a plain `ScheduledExecutorService` **no run ever comes again.**

________________________________________________________________________________

## One Job, Many Copies

**The problem:** two copies of the app run, and the customer gets two invoices.

**Measured,** two copies, a job that was due 5 times:

| Way | Runs |
|---|---|
| Plain `@Scheduled` | **10** |
| ShedLock | 5 |
| Own lock in the database | 5 |

**ShedLock** keeps a lock in a table:

```java
@Scheduled(cron = "0 30 2 * * *", zone = "Asia/Kolkata")
@SchedulerLock(name = "nightly-report", lockAtLeastFor = "1m", lockAtMostFor = "10m")
void report() { … }
```

```java
@EnableSchedulerLock(defaultLockAtMostFor = "10m")               // shedlock-spring, shedlock-provider-jdbc-template

@Bean
LockProvider lockProvider(DataSource dataSource) {
    return new JdbcTemplateLockProvider(JdbcTemplateLockProvider.Configuration.builder()
            .withJdbcTemplate(new JdbcTemplate(dataSource)).usingDbTime().build());
}
```

```sql
create table shedlock (name varchar(64) primary key, lock_until timestamp not null,
                       locked_at timestamp not null, locked_by varchar(255) not null);
```

**The idea behind it is one line of SQL**, which also works without a library:

```java
int got = jdbc.sql("""
        update job_lock set locked_until = now() + interval '10 minutes'
        where name = 'cleanup' and locked_until < now()""").update();
if (got == 0) return;                                            // another copy was faster
```

`lockAtMostFor` is for the case that the copy dies: after this time the lock is free again. It must be longer than the job can ever take.

________________________________________________________________________________

## Tomcat's Threads

**The problem:** 300 people click at the same time. What happens?

Tomcat takes one thread from its pool for each request, and **this thread stays with the request to the end**, also while it waits for the database.

| Setting | Default | Meaning |
|---|---|---|
| `server.tomcat.threads.max` | 200 | Requests at the same time |
| `server.tomcat.threads.min-spare` | 10 | Always ready |
| `server.tomcat.max-connections` | 8192 | Open connections |
| `server.tomcat.accept-count` | 100 | Waiting before the door. Then: refused |

**Measured:** Tomcat with only 10 threads, 100 requests that each wait 300 ms:

| | All finished after |
|---|---|
| 10 platform threads | **3.4 s** (10 rounds of 300 ms) |
| `spring.threads.virtual.enabled: true` | **0.39 s** |

So if your app mostly waits, this one line helps a lot. But the next limit comes at once: the database pool has 10 connections.

**Other ways to free the thread:** return a `Callable`, a `CompletableFuture` or a `StreamingResponseBody` from the controller. Another thread does the work, and Tomcat's is free for others.

### Common mistakes

- `threads.max: 2000` because it's slow → **now 2,000 threads wait for 10 connections.** Find out what they're waiting for.
- `@Async` to make an endpoint faster → **if you wait for the result, nobody wins anything.**

________________________________________________________________________________

# Part 3: Practice and Revision

## Build It Yourself

1. **The race.** `count++` from 8 threads. See the wrong number, then repair it in three ways.
2. **Pool rules.** Core 2, max 5, queue 10, 20 slow tasks. Guess the table first, then print it.
3. **Book page.** Price, rating and stock from three slow methods, in parallel. One of them fails: the page still comes, without the rating.
4. **Receipt.** Place an order, answer at once, send the receipt in the background after the commit. Let the mail server fail.
5. **Two copies.** Start the app twice on two ports, with a job every 10 seconds. Then add a lock.
6. **Under load.** An endpoint with `Thread.sleep(300)`, 10 Tomcat threads, 100 requests at once. Then turn on virtual threads.

## Revision Tables

| Part | One line |
|---|---|
| `synchronized`, `ReentrantLock` | One after the other |
| `volatile` | See the newest value |
| `AtomicInteger` | Safe counter |
| `ThreadPoolExecutor` | core → queue → max → reject |
| `CompletableFuture` | Put async steps together |
| `@Async` + `@EnableAsync` | Another thread |
| `@Scheduled` + `@EnableScheduling` | At a time |
| `@SchedulerLock` | Only one copy |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| `start()` / `run()` | New thread / just a method call |
| `fixedRate` / `fixedDelay` | From start to start / from end to start |
| `thenApply` / `thenCompose` | Change the value / start another future |
| `execute` / `submit` | No result, the error is printed / a `Future`, the error waits in it |
| `volatile` / `AtomicInteger` | Seeing / seeing and changing in one step |
| `sleep` / `wait` | Keeps the lock / gives it back |
| Concurrent / parallel | In turns / at the same moment |

## Interview Questions

**1. Are Spring beans thread-safe?**

<details>
<summary>Show answer</summary>

Not by themselves. Singletons are used by all threads at the same time. They're safe as long as they have no fields that change. Data of a request belongs in local variables or parameters.

Review: [When Threads Share Data](#when-threads-share-data)

</details>

**2. Explain core size, queue and max size of a pool.**

<details>
<summary>Show answer</summary>

Up to the core size, each task gets a new thread. Then tasks wait in the queue. Only when the queue is full are extra threads made, up to max. After that, tasks are rejected. So with an unlimited queue, max has no effect.

Review: [Thread Pools](#thread-pools)

</details>

**3. What's the difference between `synchronized` and `volatile`?**

<details>
<summary>Show answer</summary>

`volatile` only makes sure that everybody reads the newest value. `synchronized` also lets only one thread into the block. `count++` needs the second one, or an atomic class.

Review: [When Threads Share Data](#when-threads-share-data)

</details>

**4. `@Async` doesn't work. What can be the reason?**

<details>
<summary>Show answer</summary>

`@EnableAsync` is missing, the method is called from the same class, it isn't public, or the object was made with `new`. And if it fails without a message: a `void` method has nobody to tell, so add an exception handler.

Review: [Async in Spring](#async-in-spring)

</details>

**5. How do you make two slow calls faster?**

<details>
<summary>Show answer</summary>

Start both with `CompletableFuture.supplyAsync` and my own pool, put the results together with `thenCombine`, with a time limit and a plan B. The time is that of the slowest one, not the sum.

Review: [CompletableFuture](#completablefuture)

</details>

**6. A scheduled job runs twice in production. Why?**

<details>
<summary>Show answer</summary>

Two copies of the app are running, and each has its own scheduler. Use a lock in the database, like ShedLock, or a CronJob of Kubernetes.

Review: [One Job, Many Copies](#one-job-many-copies)

</details>

**7. What happens in Tomcat when 201 slow requests come?**

<details>
<summary>Show answer</summary>

200 threads are busy. Number 201 is connected but waits until a thread is free. Up to 8,192 connections are open, another 100 wait outside, and after that new ones are refused. Virtual threads take away the limit of 200, but then the database pool is the next one.

Review: [Tomcat's Threads](#tomcats-threads)

</details>

**8. What does a `ThreadLocal` do, and why is it dangerous?**

<details>
<summary>Show answer</summary>

It gives each thread its own value. Spring uses it for the transaction and the signed-in user. In a pool the thread is used again, so an old value can reach the next task. Always call `remove()` in `finally`.

Review: [When Threads Share Data](#when-threads-share-data)

</details>

________________________________________________________________________________

**Next:** [Module 19: Reactive Programming Basics](19-reactive-programming-basics.md) · [Back to the main page](../README.md)
