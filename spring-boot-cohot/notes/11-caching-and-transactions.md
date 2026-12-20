# Module 11: Caching and Transactions

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, PostgreSQL 17, Redis 7. All tables called "measured" come from my own tests.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 10: AOP](10-aspect-oriented-programming.md) · **Next:** [Module 12: Microservices Basics](12-microservices-basics.md)  
> **Related notes:** [Redis and its design patterns](https://github.com/berasumitdev/redis-design-patterns)

**How to read this doc**

This is the module that separates "it works" from "it works with a thousand users". Two questions run through it: **is this data still true?** (caching) and **what if two people do it at the same moment?** (transactions and locks). The second one decides whether you sell one last book once or ten times. I tested it, and the answer is in [The Last Copy](#the-last-copy). Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 11.1 Introduction to caching | [Why Cache](#why-cache), [What Can Go Wrong with a Cache](#what-can-go-wrong-with-a-cache) |
| 11.2 Default caching provider | [The Cache Annotations](#the-cache-annotations) |
| 11.3 Redis as a cache | [Redis Cache](#redis-cache) |
| 11.4 Transactions and ACID | [ACID](#acid) |
| 11.5 Isolation levels | [Isolation Levels](#isolation-levels) |
| 11.6 @Transactional in detail | [How @Transactional Works](#how-transactional-works), [Rollback Rules](#rollback-rules), [Propagation](#propagation), [After the Commit](#after-the-commit) |
| 11.7 Optimistic and pessimistic locks | [The Last Copy](#the-last-copy), [Choosing a Lock](#choosing-a-lock) |

## Contents

- **[Part 1: Caching](#part-1-caching)**
  - [Why Cache](#why-cache)
  - [The Cache Annotations](#the-cache-annotations)
  - [Redis Cache](#redis-cache)
  - [What Can Go Wrong with a Cache](#what-can-go-wrong-with-a-cache)
- **[Part 2: Transactions](#part-2-transactions)**
  - [ACID](#acid)
  - [How @Transactional Works](#how-transactional-works)
  - [Rollback Rules](#rollback-rules)
  - [Propagation](#propagation)
  - [After the Commit](#after-the-commit)
- **[Part 3: Many Users at Once](#part-3-many-users-at-once)**
  - [Isolation Levels](#isolation-levels)
  - [The Last Copy](#the-last-copy)
  - [Choosing a Lock](#choosing-a-lock)
  - [Deadlocks](#deadlocks)
- **[Part 4: Practice and Revision](#part-4-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: Caching

## Why Cache

**The problem:** the home page shows the same 20 books to everybody. The database answers the same question 5,000 times a minute.

A **cache** keeps the answer close by and gives it out again.

| Word | Meaning |
|---|---|
| **Hit / miss** | It was there / it wasn't, ask the database |
| **TTL** (time to live) | After this time the entry is gone |
| **Eviction** | Removing an entry, by you or because memory is full |
| **Stale** | The cache says 499, the database says 450 |

| Good for a cache | Bad for a cache |
|---|---|
| Read often, changed rarely | Changes every second |
| Slow or expensive to calculate | A fast lookup by ID |
| A bit old is fine | Money, stock, permissions |
| The same for many people | Different for everybody |

**Cache-aside** is the usual pattern: look in the cache → if it's not there, ask the database → put it in. On a change: update the database → delete the entry.

### Common mistakes

- Caching to repair a slow query → **first look at the query and the index.** A cache hides the problem until the cache is empty.

________________________________________________________________________________

## The Cache Annotations

**The problem:** cache-aside by hand is ten lines in each method.

Add `spring-boot-starter-cache`, put `@EnableCaching` on a configuration class, then:

```java
@Service
@CacheConfig(cacheNames = "books")
public class CachedBooks {

    @Cacheable(key = "#id")                                        // look in the cache first
    public BookView get(Long id) {
        return view(books.findById(id).orElseThrow());
    }

    @CachePut(key = "#id")                                         // always run, then store the result
    @Transactional
    public BookView changePrice(Long id, BigDecimal price) {
        Book book = books.findById(id).orElseThrow();
        book.setPrice(price);
        return view(book);
    }

    @CacheEvict(key = "#id")                                       // remove one entry
    @Transactional
    public void delete(Long id) { books.deleteById(id); }

    @CacheEvict(allEntries = true)                                 // empty the whole cache
    public void clear() { }
}
```

| Annotation | Method runs? | Cache |
|---|---|---|
| `@Cacheable` | Only on a miss | Reads, then writes |
| `@CachePut` | **Always** | Writes the result |
| `@CacheEvict` | Always | Deletes |
| `@Caching` | | Several of them on one method |

| Option | Example |
|---|---|
| `key` | `"#id"`, `"#filter.genre + ':' + #page"`. Without it: all parameters together |
| `condition` | `"#page < 3"`: only the first pages. Checked **before** |
| `unless` | `"#result == null"`: don't store this. Checked **after** |
| `sync = true` | On a miss, only one thread calculates, the others wait. Read the [warning for Redis](#what-can-go-wrong-with-a-cache) |

**The default provider** is a `ConcurrentHashMap` in memory: no TTL, no size limit, lost at restart, and each copy of the app has its own. Fine for learning. For one server use **Caffeine** (size limit and TTL). For several servers use **Redis**.

### Common mistakes

- `@Cacheable` on a method called from the same class → **does nothing.** It's a proxy again: [The Self-Call Trap](10-aspect-oriented-programming.md#the-self-call-trap).
- `@CachePut` returns another type than `@Cacheable` → **the next reader gets a `ClassCastException`.** Both must return the same type.
- Caching entities → **they come back detached**, with lazy fields that can't load. Cache small records.

________________________________________________________________________________

## Redis Cache

**The problem:** three servers, three caches, three different prices.

Redis is one shared cache outside the app. Add `spring-boot-starter-data-redis`:

```yaml
spring:
  data:
    redis:
      host: localhost
      port: 6379
  cache:
    type: redis
```

Own TTLs and readable JSON:

```java
@Configuration
@EnableCaching
class RedisCacheSettings {

    @Bean
    RedisCacheManagerBuilderCustomizer cacheSettings(JsonMapper json) {
        return builder -> builder
                .withCacheConfiguration("books", cacheOf(BookView.class, Duration.ofMinutes(10), json))
                .withCacheConfiguration("prices", cacheOf(BookView.class, Duration.ofSeconds(30), json));
    }

    private static RedisCacheConfiguration cacheOf(Class<?> type, Duration ttl, JsonMapper json) {
        return RedisCacheConfiguration.defaultCacheConfig()
                .entryTtl(ttl)
                .disableCachingNullValues()
                .serializeValuesWith(SerializationPair.fromSerializer(new JacksonJsonRedisSerializer<>(json, type)));
    }
}
```

What's in Redis then:

```
books::50  →  {"id":50,"title":"Dune","price":499.00}      TTL 600
```

| Serializer | Good | Bad |
|---|---|---|
| Java serialization (the default) | No setup | Unreadable, breaks when the class changes, needs `Serializable`, a security risk |
| **JSON with a fixed type** | Readable, safe | One setting for each cache |
| JSON with the class name inside | One setting for all | The class name is in the data: moving a class breaks it |

### Common mistakes

- "Cannot serialize" → **your class isn't `Serializable`.** Use JSON as above.
- No TTL → **an entry lives forever.** Always set one, as a safety net when you forget to evict somewhere.
- Redis is down and so is your shop → **a cache must be optional.** Write a `CacheErrorHandler` that logs the error and goes on to the database, with short timeouts.

________________________________________________________________________________

## What Can Go Wrong with a Cache

| Name | What happens | Answer |
|---|---|---|
| **Stale data** | The database changed, the cache didn't | Evict on every write, plus a TTL |
| **Stampede** | A popular entry runs out, and 500 requests ask the database at once | One calculates, the others wait |
| **Penetration** | Somebody asks for IDs that don't exist. Never a hit | Cache "not found" for a short time |
| **Avalanche** | 10,000 entries made at the same second end at the same second | A TTL with a bit of randomness |

**Stampede, measured.** Eight threads ask for the same missing book at the same moment:

| Setting | Database reads |
|---|---|
| `@Cacheable` | 8 |
| `@Cacheable(sync = true)` with Redis | **still 8** |
| `@Cacheable(sync = true)` + locking cache writer | **1** |

With Redis, `sync = true` alone did nothing. It needs a writer that uses a lock in Redis:

```java
builder.cacheWriter(RedisCacheWriter.lockingRedisCacheWriter(connectionFactory))
```

**Another surprise:** right after `@CacheEvict(allEntries = true)` the key was still there, and 300 ms later it was gone. Emptying a whole Redis cache happens in the background. Deleting one key is immediate, and so is `@CacheEvict(allEntries = true, beforeInvocation = true)`.

**Evict and commit.** With `@CacheEvict` and `@Transactional` on one method, the entry is removed after the method. If another reader comes just before the commit is done, it puts the old value back. A TTL limits the damage. For important data evict [after the commit](#after-the-commit).

________________________________________________________________________________

# Part 2: Transactions

## ACID

**The problem:** take 500 from Asha, give 500 to Bilal. The power fails between the two lines.

| Letter | Promise | In our example |
|---|---|---|
| **A**tomicity | All or nothing | Both lines or none |
| **C**onsistency | All rules still hold | The balance is never below 0 |
| **I**solation | Others don't see half of it | Nobody sees the money missing in between |
| **D**urability | After the commit it stays | Also after a power failure |

```sql
begin;
update accounts set balance = balance - 500 where id = 1;
update accounts set balance = balance + 500 where id = 2;
commit;      -- or: rollback;
```

________________________________________________________________________________

## How @Transactional Works

**The problem:** `begin`, `commit`, `rollback` and closing the connection, in every service method.

```java
@Transactional
public void transfer(Long from, Long to, BigDecimal amount) {
    accounts.findById(from).orElseThrow().withdraw(amount);
    accounts.findById(to).orElseThrow().deposit(amount);
}
```

```mermaid
sequenceDiagram
    participant C as Controller
    participant P as Proxy
    participant T as Transaction manager
    participant S as Your service
    C->>P: transfer(…)
    P->>T: take a connection, begin
    P->>S: transfer(…)
    S-->>P: finished, or RuntimeException
    P->>T: commit, or rollback
    P-->>C: result or exception
```

The connection is bound to the **thread**. So every repository called inside uses the same one, without you passing it around.

| Option | Meaning |
|---|---|
| `readOnly = true` | Hibernate keeps no copies to compare. Use it for all reads |
| `timeout = 5` | Stop after 5 seconds |
| `rollbackFor = Exception.class` | See the next topic |
| `propagation`, `isolation` | See below |

**Where to put it:** on the **service** method, the unit "all or nothing". Not on controllers, and repository methods have one of their own already.

### Common mistakes

- Self-call → **no transaction.** Measured: `isInTransaction()` called from inside gave `false`, from outside `true`.
- `@Transactional` on a `private` method → **ignored.** The proxy can't see it.
- An HTTP call or a file upload inside → **the connection is held for all that time.** The pool runs empty. Do slow things before or after.
- `@Async` inside → **another thread, another transaction** (or none).
- Use Spring's `org.springframework.transaction.annotation.Transactional`. The one from `jakarta.transaction` works too, but has fewer options.

________________________________________________________________________________

## Rollback Rules

**The problem:** an exception was thrown, and half of the data was saved anyway.

**By default only `RuntimeException` and `Error` roll back. A checked exception commits.** Measured, with one row saved before the exception:

| Thrown | Rows saved |
|---|---|
| `IllegalStateException` | 0, rolled back |
| `IOException` (checked) | **1, committed** |
| `IOException` with `rollbackFor = Exception.class` | 0, rolled back |

Two ways out: use your own **runtime** exceptions (what most projects do), or set `rollbackFor`.

### Common mistakes

- `try { … } catch (Exception e) { log.error(…); }` inside the method → **the proxy sees no exception and commits.** Throw it again, or call `TransactionAspectSupport.currentTransactionStatus().setRollbackOnly()`.

________________________________________________________________________________

## Propagation

**The problem:** a method with `@Transactional` calls another one with `@Transactional`. One transaction or two?

| Type | A transaction is running | None is running | Use |
|---|---|---|---|
| **REQUIRED** (default) | Join it | Start one | Nearly always |
| **REQUIRES_NEW** | Pause it, start a second one | Start one | An audit row that must stay even if the rest fails |
| **NESTED** | A savepoint inside it | Start one | Undo only a part. JDBC only, not with JPA |
| **SUPPORTS** | Join it | Without | Rare |
| **MANDATORY** | Join it | **Exception** | "Never call me alone" |
| **NOT_SUPPORTED** | Pause it, run without | Without | A slow call that shouldn't be in it |
| **NEVER** | **Exception** | Without | Rare |

**Measured:**

| Situation | Result |
|---|---|
| Audit with `REQUIRES_NEW`, then the outer one fails | The audit row stays, the rest is rolled back |
| The outer one catches an exception of an inner `REQUIRED` | `UnexpectedRollbackException: Transaction silently rolled back because it has been marked as rollback-only` |
| `MANDATORY` without a transaction | `IllegalTransactionStateException` |

**The second one confuses everybody.** Inner and outer share **one** transaction. The inner proxy saw the exception and marked it "must roll back". Catching it later doesn't remove the mark. Solution: `REQUIRES_NEW` for the inner one, or don't throw for a normal case.

### Common mistakes

- `REQUIRES_NEW` in a loop → **each one needs a second connection** while the first waits. With a pool of 10 and 10 requests at once, all of them wait for each other, until the 30-second timeout.

________________________________________________________________________________

## After the Commit

**The problem:** you send "Your order is confirmed". Then the commit fails.

```java
@Transactional
public void place(Order order) {
    orders.save(order);
    events.publishEvent(new OrderPlaced(order.getId()));       // ApplicationEventPublisher
}

@TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
void sendReceipt(OrderPlaced event) { … }                      // runs only if the commit worked
```

Measured: for a good order the receipt came after the commit. For a failed one it never came.

### Common mistakes

- Saving something in an `AFTER_COMMIT` listener → **the old transaction is already over, so nothing is written.** Add `@Transactional(propagation = REQUIRES_NEW)`.
- The app crashes between the commit and the email → **the message is lost.** If that must never happen, write the message into a table in the same transaction (**outbox pattern**): [Module 14](14-apache-kafka.md#the-outbox-pattern).

________________________________________________________________________________

# Part 3: Many Users at Once

## Isolation Levels

**The problem:** two transactions run at the same time. What may one see of the other?

| Name | What happens |
|---|---|
| **Dirty read** | I see a change that isn't committed yet |
| **Non-repeatable read** | I read the same row twice and get two values |
| **Phantom** | I run the same query twice and get new rows |
| **Lost update** | We both read 150 and both write 160. One +10 is lost |
| **Write skew** | We both check "there are two admins" and each removes one. Now there's none |

**Measured on PostgreSQL 17:**

| Level | Dirty read | Non-repeatable | Phantom | Lost update | Write skew |
|---|---|---|---|---|---|
| `READ_UNCOMMITTED` | No* | Yes | Yes | **Happens** | **Happens** |
| `READ_COMMITTED` (default) | No | Yes | Yes | **Happens** | **Happens** |
| `REPEATABLE_READ` | No | No | No* | Stopped with an error | **Happens** |
| `SERIALIZABLE` | No | No | No | Stopped with an error | Stopped with an error |

\* The SQL standard would allow it, PostgreSQL is stricter.

The "error" is `40001 could not serialize access due to concurrent update`. It means: **start the whole transaction again.**

| Database | Default |
|---|---|
| PostgreSQL, Oracle, SQL Server | `READ_COMMITTED` |
| MySQL (InnoDB) | `REPEATABLE_READ` |

```java
@Transactional(isolation = Isolation.SERIALIZABLE)
```

**In practice:** stay with the default and protect the few critical places with a lock or an atomic update. A higher level costs speed, and your code must be able to try again.

### Common mistakes

- *"`@Transactional` protects me from two users at once."* → **It doesn't**, as the lost update row shows. It gives you all-or-nothing.

________________________________________________________________________________

## The Last Copy

**The problem:** one copy of a book is left. Ten people press "Buy" at the same moment.

```java
@Transactional
public boolean noLock(Long id) {
    Stock stock = stocks.findById(id).orElseThrow();
    if (stock.getLeft() <= 0) return false;
    stock.setLeft(stock.getLeft() - 1);              // everybody read 1, everybody writes 0
    return true;
}
```

**Measured, 10 buyers at once:**

| Way | Sold | What the others get |
|---|---|---|
| No protection | **10** | Nobody is refused. Nine angry customers |
| Optimistic lock | 1 | 9 × `ObjectOptimisticLockingFailureException` |
| Pessimistic lock | 1 | 9 × "sold out", one after the other |
| Atomic update | 1 | 9 × "sold out", at once |

**Optimistic: "probably nobody else is here".** One extra column:

```java
@Version private long version;
```

Hibernate then writes `update books set stock = 0, version = 8 where id = 11 and version = 7`. If somebody was faster, 0 rows change and an exception comes.

**Pessimistic: "everybody wait, I'm working on it".**

```java
@Lock(LockModeType.PESSIMISTIC_WRITE)                           // select ... for update
@QueryHints(@QueryHint(name = "jakarta.persistence.lock.timeout", value = "3000"))
@Query("select b from Book b where b.id = :id")
Optional<Book> findForUpdate(@Param("id") Long id);
```

**Atomic update: let the database do it in one step.**

```java
@Modifying
@Query("update Book b set b.stock = b.stock - 1 where b.id = :id and b.stock > 0")
int takeOne(@Param("id") Long id);                              // 1 = got it, 0 = sold out
```

________________________________________________________________________________

## Choosing a Lock

| | Optimistic | Pessimistic | Atomic update |
|---|---|---|---|
| Waits | No | Yes | Very short |
| When they collide | Exception, try again | The others queue up | 0 rows changed |
| Good for | Forms that people edit, rare collisions | Short work on several rows, many collisions | Counters and stock |
| Across several requests | **Yes**, send the version to the client and back | No | No |
| Risk | Many retries when it's busy | Deadlocks, long queues | Only simple rules |

**First choice for stock: the atomic update.** It's the shortest and the fastest. Add a `check (stock >= 0)` in the table as the last line of defence.

**Try again after an optimistic failure:** a new transaction each time, at most 3 times. The retry must be outside the transaction.

### Common mistakes

- A lock in Java (`synchronized`) → **works only inside one copy of the app.** With two servers it protects nothing.
- The user's form saves over somebody else's change → **send the `version` in the DTO**, compare it, and answer 409.

________________________________________________________________________________

## Deadlocks

**The problem:** A locked row 1 and wants row 2. B locked row 2 and wants row 1. Both wait forever.

PostgreSQL finds it after about a second and stops one of them. I caused it: `40P01 ERROR: deadlock detected`. The other one finished normally.

**How to avoid them:**

1. **Always lock in the same order**, for example by ID: `… order by id for update`.
2. Short transactions.
3. Be ready to try again.

________________________________________________________________________________

# Part 4: Practice and Revision

## Build It Yourself

1. **Cache.** Cache `GET /api/books/{id}`. Show with a log line that the second call doesn't reach the database. Then change the price: is the new one shown?
2. **Redis.** Move the cache to Redis with JSON and a TTL of 10 minutes. Look into it with `redis-cli`. Then stop Redis. Does your shop still work?
3. **Rollback.** A method saves a row and then throws an `IOException`. Is the row there? Repair it in two ways.
4. **The last copy.** Ten threads, one book. Write the test for all four ways and make your own table.
5. **Audit that survives.** A failed order must leave a row in `audit_log`.
6. **Edit conflict.** Two people open the same book form. The second one to save gets 409 with a clear message.

## Revision Tables

| Annotation | One line |
|---|---|
| `@Cacheable` / `@CachePut` / `@CacheEvict` | Ask first / always store / delete |
| `@Transactional` | All or nothing |
| `@Version` | Optimistic lock |
| `@Lock(PESSIMISTIC_WRITE)` | `select … for update` |
| `@TransactionalEventListener` | After the commit |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| `condition` / `unless` | Before the method / after it, knows the result |
| `@Cacheable` / `@CachePut` | May skip the method / always runs it |
| `REQUIRED` / `REQUIRES_NEW` | One shared / a second, separate one |
| Non-repeatable read / phantom | A row changed / new rows appeared |
| Optimistic / pessimistic | Notice a collision / prevent it |
| Isolation / propagation | What I see of others / how my own methods share a transaction |
| Checked / runtime exception | Commits / rolls back |

## Interview Questions

**1. What does `@Transactional` do inside?**

<details>
<summary>Show answer</summary>

Spring puts a proxy in front of the bean. It takes a connection, starts a transaction and binds it to the thread. Your method runs, and all repositories use that connection. At the end the proxy commits, or rolls back when a runtime exception comes out.

Review: [How @Transactional Works](#how-transactional-works)

</details>

**2. Which exceptions roll back by default?**

<details>
<summary>Show answer</summary>

`RuntimeException` and `Error`. Checked exceptions commit. Change it with `rollbackFor`.

Review: [Rollback Rules](#rollback-rules)

</details>

**3. `REQUIRED` and `REQUIRES_NEW`: give an example for each.**

<details>
<summary>Show answer</summary>

`REQUIRED`: placing an order and reducing the stock belong together, one fails and both go back. `REQUIRES_NEW`: writing "payment failed" into an audit table must stay, even if the order is rolled back. It needs a second connection.

Review: [Propagation](#propagation)

</details>

**4. You catch an exception of an inner service and still get `UnexpectedRollbackException`. Why?**

<details>
<summary>Show answer</summary>

Both share one transaction. When the exception left the inner proxy, the transaction was marked rollback-only. The outer method ends normally and tries to commit, which isn't possible any more.

Review: [Propagation](#propagation)

</details>

**5. Two users buy the last item. How do you make sure only one gets it?**

<details>
<summary>Show answer</summary>

An atomic update, `set stock = stock - 1 where id = ? and stock > 0`, and check that one row changed. Or a pessimistic lock if more must happen in between, or `@Version` with a retry when collisions are rare. Plus a check constraint. `@Transactional` alone isn't enough.

Review: [The Last Copy](#the-last-copy)

</details>

**6. Optimistic or pessimistic locking?**

<details>
<summary>Show answer</summary>

Optimistic doesn't lock anything. It notices the collision at the end through a version number, so it suits rare collisions and long editing. Pessimistic locks the row, others wait. It suits short work with many collisions.

Review: [Choosing a Lock](#choosing-a-lock)

</details>

**7. Explain the isolation levels.**

<details>
<summary>Show answer</summary>

Read uncommitted allows dirty reads. Read committed shows only committed data, but a second read can differ. Repeatable read gives the same rows during the whole transaction. Serializable behaves as if all ran one after the other. Each step is safer and slower. PostgreSQL's default is read committed, MySQL's is repeatable read.

Review: [Isolation Levels](#isolation-levels)

</details>

**8. How do you keep a cache and a database in step?**

<details>
<summary>Show answer</summary>

Evict (or update) the entry on every write, best after the commit, and always set a TTL as a safety net. Full agreement isn't possible without giving up the speed, so decide how old the data may be.

Review: [What Can Go Wrong with a Cache](#what-can-go-wrong-with-a-cache)

</details>

**9. What's a cache stampede?**

<details>
<summary>Show answer</summary>

A popular entry runs out and hundreds of requests calculate it at the same time. Let only one do it: `sync = true`, with Redis also a locking cache writer. A TTL with some randomness keeps many entries from ending together.

Review: [What Can Go Wrong with a Cache](#what-can-go-wrong-with-a-cache)

</details>

**10. Where would you not use a cache?**

<details>
<summary>Show answer</summary>

For data that must be exact now, like stock at checkout, balances or permissions. For data that changes more often than it's read. And as a bandage for a missing index.

Review: [Why Cache](#why-cache)

</details>

________________________________________________________________________________

**Next:** [Module 12: Microservices Basics](12-microservices-basics.md) · [Back to the main page](../README.md)
