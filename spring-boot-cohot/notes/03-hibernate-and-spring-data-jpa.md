# Module 3: Hibernate and Spring Data JPA

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, Hibernate 7.4, PostgreSQL 17. The SQL and the query counts are real output.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 2: REST APIs](02-spring-mvc-and-rest-apis.md) · **Next:** [Module 4: Production Ready Features](04-production-ready-features.md)

**How to read this doc**

JPA feels easy for a week. Then a page with 10 books sends 11 queries, or a change is saved that nobody saved. Both have the same explanation: the **persistence context**. Learn that one idea well and the rest of the module is detail. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?** Often with the SQL that really runs.
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 3.1 MySQL and DBeaver setup | [Connecting to a Database](#connecting-to-a-database) |
| 3.2 Hibernate, JPA and entities | [JDBC, JPA, Hibernate, Spring Data](#jdbc-jpa-hibernate-spring-data), [Mapping an Entity](#mapping-an-entity), [IDs](#ids) |
| 3.3 Interfaces and query methods | [Repositories](#repositories), [Derived Queries](#derived-queries), [JPQL and Native SQL](#jpql-and-native-sql) |
| 3.4 Sorting and pagination | [Sorting and Paging](#sorting-and-paging) |
| 3.5 Projection | [Projections](#projections) |
| 3.6 Entity lifecycle, persistence context | [The Persistence Context](#the-persistence-context), [The Four States](#the-four-states) |
| 3.7 Relations | [Relations](#relations) |
| 3.8 Cascading and transactional | [Cascade and Orphan Removal](#cascade-and-orphan-removal), [The Persistence Context](#the-persistence-context) |
| 3.9 FetchType, orphan removal, N+1 | [Lazy and Eager](#lazy-and-eager), [The N+1 Problem](#the-n1-problem) |

## Contents

- **[Part 1: Getting Connected](#part-1-getting-connected)**
  - [JDBC, JPA, Hibernate, Spring Data](#jdbc-jpa-hibernate-spring-data)
  - [Connecting to a Database](#connecting-to-a-database)
  - [Mapping an Entity](#mapping-an-entity)
  - [IDs](#ids)
- **[Part 2: Reading and Writing](#part-2-reading-and-writing)**
  - [Repositories](#repositories)
  - [Derived Queries](#derived-queries)
  - [JPQL and Native SQL](#jpql-and-native-sql)
  - [Sorting and Paging](#sorting-and-paging)
  - [Projections](#projections)
  - [Filters the User Chooses](#filters-the-user-chooses)
- **[Part 3: How Hibernate Thinks](#part-3-how-hibernate-thinks)**
  - [The Persistence Context](#the-persistence-context)
  - [The Four States](#the-four-states)
- **[Part 4: Relations](#part-4-relations)**
  - [Relations](#relations)
  - [Cascade and Orphan Removal](#cascade-and-orphan-removal)
  - [Lazy and Eager](#lazy-and-eager)
  - [The N+1 Problem](#the-n1-problem)
- **[Part 5: Practice and Revision](#part-5-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: Getting Connected

## JDBC, JPA, Hibernate, Spring Data

**The problem:** four names for what looks like the same thing.

```mermaid
flowchart TD
    A["Your service"] --> B["Spring Data JPA<br/>writes the repository class for you"]
    B --> C["JPA<br/>the standard: annotations and EntityManager"]
    C --> D["Hibernate<br/>the library that does the work"]
    D --> E["JDBC<br/>Java's basic way to send SQL"]
    E --> F["HikariCP<br/>a pool of open connections"]
    F --> G["PostgreSQL or MySQL"]
```

| Name | What it is |
|---|---|
| **JDBC** | Send SQL, read rows one by one. Everything below uses it |
| **ORM** | The idea: a row becomes an object, and a changed object becomes an `UPDATE` |
| **JPA** | A **specification**. Only interfaces and annotations, `jakarta.persistence.*` |
| **Hibernate** | The most used **implementation** of JPA |
| **Spring Data JPA** | Removes the repeated code around JPA |

**When not to use JPA:** big reports, bulk imports and heavy SQL. `JdbcClient` is simple and can live in the same app:

```java
record TitlePrice(String title, BigDecimal price) { }

List<TitlePrice> top = jdbcClient
        .sql("select title, price from books where stock > :min order by price desc limit 10")
        .param("min", 0).query(TitlePrice.class).list();
```

### Common mistakes

- *"JPA or Hibernate?"* → **Both at once.** You code against JPA, Hibernate runs it.

________________________________________________________________________________

## Connecting to a Database

**The problem:** the app needs an address, a user, a password and a driver.

Dependencies: `spring-boot-starter-data-jpa` and a driver with `runtime` scope (`org.postgresql:postgresql` or `com.mysql:mysql-connector-j`).

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/bookshop        # MySQL: jdbc:mysql://localhost:3306/bookshop
    username: ${DB_USERNAME:bookshop}
    password: ${DB_PASSWORD:bookshop}
  jpa:
    open-in-view: false           # explained below
    hibernate:
      ddl-auto: validate
logging:
  level:
    org.hibernate.SQL: debug      # shows the SQL. Better than show-sql, it goes through the logger
    org.hibernate.orm.jdbc.bind: trace    # also shows the values, only on your laptop
```

| `ddl-auto` | What it does at start | Use |
|---|---|---|
| `create` | Drops and creates the tables | Learning |
| `create-drop` | The same, and drops them at the end | Tests. The default for in-memory databases |
| `update` | Adds what's missing, never removes or renames | Only on your laptop |
| `validate` | Compares, and stops the app if something is wrong | **Production, with Flyway** |
| `none` | Nothing | The default for real databases |

**Never use `update` in production.** It can't rename a column, can't move data and leaves no history. Use migrations: [Flyway in Module 8](08-deployment-and-cicd.md#flyway).

**HikariCP** keeps 10 connections open by default (`spring.datasource.hikari.maximum-pool-size`). Opening a connection is slow, so they're shared. When all 10 are busy, the next request waits up to 30 seconds and then fails.

**`open-in-view`** is on by default and Boot logs a warning about it. It keeps the database session open until the JSON is written. That hides lazy loading problems and holds connections too long. Turn it off and load what you need in the service.

**DBeaver** is only a window to your database. It works with every database in this course.

### Common mistakes

- "Connection is not available, request timed out after 30000ms" → **the pool is empty.** Usually a transaction is too long, for example with an HTTP call inside. A bigger pool only delays the problem.
- Pool of 100 "to be safe" → **PostgreSQL allows 100 connections in total by default**, shared by all copies of your app.

________________________________________________________________________________

## Mapping an Entity

**The problem:** which class is which table?

```java
@Entity
@Table(name = "books", indexes = @Index(name = "idx_books_title", columnList = "title"))
@Getter @Setter
@NoArgsConstructor(access = AccessLevel.PROTECTED)     // JPA needs it, your code shouldn't use it
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, unique = true, length = 13)
    private String isbn;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    private LocalDate publishedOn;                     // published_on in the table

    private int stock;

    @Enumerated(EnumType.STRING)                       // store 'PAPERBACK', not 1
    private Format format = Format.PAPERBACK;

    public enum Format { PAPERBACK, HARDCOVER, EBOOK }
}
```

Hibernate makes this from it:

```sql
create table books (
    price numeric(10,2) not null, published_on date, stock integer not null, id bigint not null,
    isbn varchar(13) not null unique, title varchar(200) not null,
    format varchar(255) check ((format in ('PAPERBACK','HARDCOVER','EBOOK'))),
    primary key (id))
```

| Type in Java | Use it for | Never |
|---|---|---|
| `BigDecimal` | Money | `double`: `0.1 + 0.2` isn't `0.3` |
| `Instant` | A moment in time | `Date` |
| `LocalDate` | A day, like a birthday | |
| `@Enumerated(STRING)` | Fixed choices | `ORDINAL`, the default: a new value in the middle changes the meaning of old rows |
| `@Embedded` + `@Embeddable` | A group of columns: `Address` | |
| `@JdbcTypeCode(SqlTypes.JSON)` | A JSON column | |
| `@Transient` | Don't store this field | |

### Common mistakes

- Lombok's `@Data` on an entity → **it makes `equals`, `hashCode` and `toString` from all fields.** `toString` then loads lazy relations, and two-way relations end in a `StackOverflowError`. Use `@Getter @Setter`.
- `equals` based on an ID that's still `null` → **the object changes its hash after saving** and gets lost in a `HashSet`. Compare by a natural key (ISBN), or return a constant `hashCode`.
- An entity as a Java `record` → **not possible.** JPA needs a constructor without arguments and fields that can change. Records are for DTOs and projections.

________________________________________________________________________________

## IDs

**The problem:** every row needs a unique number, also when 100 requests insert at once.

| Strategy | How | Notes |
|---|---|---|
| `IDENTITY` | The table counts by itself (`AUTO_INCREMENT`, `identity`) | Simple. The usual choice on MySQL. Hibernate **can't batch inserts** with it |
| `SEQUENCE` | Hibernate asks a database counter | Best on PostgreSQL. It takes **50 numbers at once**, so 50 inserts need one question |
| `UUID` | Made in Java, no database needed | Can't be guessed. Bigger, and random ones slow down indexes |
| `AUTO` | Hibernate decides | `SEQUENCE` on PostgreSQL |
| `TABLE` | A table that imitates a counter | Don't |

**Gaps are normal.** `create sequence books_seq start with 1 increment by 50`: after a restart the next ID can be 51. IDs must be unique, not without gaps.

### Common mistakes

- Setting the ID yourself on a new object and calling `save()` → **Hibernate thinks the row exists.** Since 6.6 it throws `ObjectOptimisticLockingFailureException`. I tested it with ID 999.
- Flyway makes the table without the sequence → **"relation books_seq does not exist"** or a `validate` error. The sequence must also say `increment by 50`.

________________________________________________________________________________

# Part 2: Reading and Writing

## Repositories

**The problem:** `save`, `find` and `delete` look the same for every table.

```java
public interface BookRepository extends JpaRepository<Book, Long> { }
```

Spring builds a class for this interface at start-up (a proxy around `SimpleJpaRepository`).

| Interface | Adds |
|---|---|
| `Repository` | Nothing. Only a marker |
| `CrudRepository` | `save`, `findById`, `existsById`, `count`, `delete` |
| `ListCrudRepository` | The same, with `List` instead of `Iterable` |
| `PagingAndSortingRepository` | `findAll(Pageable)`, `findAll(Sort)` |
| `JpaRepository` | All of the above + `flush`, `saveAndFlush`, `deleteAllInBatch`, `getReferenceById` |

**`save()` does one of two things:** if the ID is `null` → `persist` (insert). If it has an ID → `merge` (first `SELECT`, then `UPDATE`).

| Method | What I measured |
|---|---|
| `findById` twice in one transaction | **1** query |
| `getReferenceById(3).getId()` | **0** queries. It returns an empty stand-in. Good for setting a foreign key |
| `deleteById(4)` | **6** statements: it loads the book and deletes its reviews and links first |

### Common mistakes

- `deleteAll()` on a big table → **it loads every row and deletes one by one.** Use `deleteAllInBatch()` or a query.
- `save()` in a loop for 10,000 rows → use `saveAll`, set `spring.jpa.properties.hibernate.jdbc.batch_size=50` and `SEQUENCE` IDs.

________________________________________________________________________________

## Derived Queries

**The problem:** most queries are simple conditions. Writing SQL for each is boring.

The method's **name** is the query:

```java
Optional<Book> findByIsbn(String isbn);
boolean existsByIsbn(String isbn);
long countByAuthorName(String name);                                    // goes through the relation
List<Book> findByTitleContainingIgnoreCaseOrderByTitleAsc(String part);
List<Book> findTop3ByStockGreaterThanOrderByPriceAsc(int stock);
List<Book> findByPriceBetweenAndPublishedOnAfter(BigDecimal low, BigDecimal high, LocalDate after);
```

| Word | SQL |
|---|---|
| `And`, `Or` | `and`, `or` |
| `Between`, `LessThan`, `GreaterThanEqual` | `between`, `<`, `>=` |
| `Containing`, `StartingWith` | `like '%x%'`, `like 'x%'` |
| `IgnoreCase` | `lower(…)` |
| `In`, `NotIn` | `in (…)` |
| `IsNull`, `True` | `is null`, `= true` |
| `OrderBy…Desc`, `Top3`, `First` | `order by … desc`, `limit 3` |

The names are checked **at start-up**. A wrong field gives `No property 'nope' found for type 'Book'`.

### Common mistakes

- `findByTitleContainingAndPriceLessThanAndStockGreaterThanAnd…` → **after two conditions, write `@Query`.** Nobody can read it.
- `findByEmail` returns one object, but two rows match → `IncorrectResultSizeDataAccessException`. Use `List`, `findFirstBy…` or a unique constraint.

________________________________________________________________________________

## JPQL and Native SQL

**The problem:** joins, groups and special features don't fit into a method name.

```java
// JPQL: class and field names, not table and column names
@Query("""
        select b from Book b
        where b.price <= :max and b.author.name = :author
        """)
List<Book> cheapBooksBy(@Param("author") String author, @Param("max") BigDecimal max);

// Native SQL: real tables, all features of your database
@Query(value = "select * from books where title ilike '%' || :q || '%' limit 20", nativeQuery = true)
List<Book> fastSearch(@Param("q") String q);

// Change many rows with one statement
@Modifying(clearAutomatically = true, flushAutomatically = true)
@Query("update Book b set b.price = b.price * 0.9 where b.author.id = :authorId")
int discountAuthor(@Param("authorId") Long authorId);
```

| | JPQL | Native |
|---|---|---|
| Works on every database | Yes | No |
| Checked at start-up | Yes | No |
| Window functions, `ilike`, JSON operators | Some | All |

**Why `clearAutomatically`?** A bulk update goes straight to the database. Objects already in memory keep the old price. Clearing makes Hibernate read them again.

### Common mistakes

- `"… where title = '" + title + "'"` → **SQL injection.** Always use `:name` parameters.
- `@Modifying` is missing → "Expecting a SELECT query".
- No transaction around a `@Modifying` query → `TransactionRequiredException`. Put `@Transactional` on the service method.

________________________________________________________________________________

## Sorting and Paging

**The problem:** nobody wants 50,000 books in one answer.

```java
Page<BookCard> page = books.findCards(PageRequest.of(0, 3, Sort.by("price").descending()));
// page.getContent(), getTotalElements() = 10, getTotalPages() = 4, hasNext() = true
```

From the web, Spring builds the `Pageable` by itself: `GET /api/books?page=0&size=20&sort=price,desc`

```java
@GetMapping
PagedModel<BookCard> list(@PageableDefault(size = 20, sort = "title") Pageable pageable) {
    return new PagedModel<>(books.findCards(pageable));
}
```

| Type | Queries | Knows the total? | Use |
|---|---|---|---|
| `Page` | 2 (rows + `count`) | Yes | Page numbers |
| `Slice` | 1 (asks for one row more) | No, only "is there more?" | "Load more" button |
| `List` + `Pageable` | 1 | No | Only the rows |

**Offset paging gets slow** on page 5,000, because the database reads and throws away everything before it. For endless lists use **keyset paging**: "20 books after ID 8421". Spring Data supports it with `ScrollPosition` and `Window`.

### Common mistakes

- Pages start at **0**.
- `size=1000000` in the URL → Spring stops at 2000 (`spring.data.web.pageable.max-page-size`). Set 100.
- No `sort` → **rows may appear twice or never.** Without `ORDER BY`, the database can return any order. Sort by something unique at the end, like the ID.
- Any field can be used for `sort` → an unknown one throws `PropertyReferenceException`. Answer 400 and allow only a few fields.
- Returning `Page` from a controller logs "Serializing PageImpl instances as-is is not supported" → use `PagedModel`, as above.

________________________________________________________________________________

## Projections

**The problem:** a list screen shows a title and a price, but you load 20 columns and an author.

```java
/** Only the columns a list screen needs. */
public record BookCard(Long id, String title, BigDecimal price, String authorName) { }

@Query("""
        select new com.example.bookshop.book.BookCard(b.id, b.title, b.price, a.name)
        from Book b join b.author a
        """)
Page<BookCard> findCards(Pageable pageable);
```

The SQL is as small as it can be:

```sql
select b.id, b.title, b.price, a.name from books b join authors a on a.id = b.author_id
order by b.price desc fetch first ? rows only
```

| Kind | Example | Good for |
|---|---|---|
| Record or class | `BookCard` above | Joins and calculations. **The best default** |
| Interface with getters | `interface TitleAndPrice { String getTitle(); BigDecimal getPrice(); }` | A few fields, no query needed |
| Dynamic | `<T> List<T> findByStockGreaterThan(int stock, Class<T> type)` | The caller chooses |

**Rule of thumb:** entities for changing, projections for showing.

### Common mistakes

- An interface getter with `@Value("#{target.…}")` → **the whole entity is loaded** to calculate it.

________________________________________________________________________________

## Filters the User Chooses

**The problem:** title, price and stock filters, and each can be empty. That's 8 combinations.

```java
public final class BookSpecs {
    public static Specification<Book> titleContains(String part) {
        return (book, query, cb) -> cb.like(cb.lower(book.get("title")), "%" + part.toLowerCase() + "%");
    }
    public static Specification<Book> cheaperThan(BigDecimal max) {
        return (book, query, cb) -> cb.lessThanOrEqualTo(book.get("price"), max);
    }
    public static Specification<Book> inStock() {
        return (book, query, cb) -> cb.greaterThan(book.get("stock"), 0);
    }
}
```

```java
public interface BookRepository extends JpaRepository<Book, Long>, JpaSpecificationExecutor<Book> { }

books.findAll(titleContains("book").and(inStock()).and(cheaperThan(new BigDecimal("600"))), pageable);
```

Only add the parts the user filled in. Querydsl and jOOQ do the same with more type safety and more setup.

________________________________________________________________________________

# Part 3: How Hibernate Thinks

## The Persistence Context

**The problem:** "I changed the price and never called `save()`. Why is it in the database?"

Inside a transaction, Hibernate keeps a **notebook** of every entity it loaded: the object and a copy of its original values. This notebook is the **persistence context**, also called the first-level cache.

```java
@Transactional
public void changePrice(Long id, BigDecimal price) {
    Book book = books.findById(id).orElseThrow();
    book.setPrice(price);                          // no save() call
}                                                  // commit: Hibernate compares and sends the UPDATE
```

| What the notebook gives you | What I measured |
|---|---|
| **One object per row** | `findById(id) == findById(id)` is `true` |
| **Fewer queries** | Two `findById` in one transaction = 1 query |
| **Dirty checking** | Changed fields become an `UPDATE` at commit |
| **Write-behind** | Inserts and updates are collected and sent late, together |

```mermaid
flowchart LR
    A["Transaction begins"] --> B["Empty notebook"]
    B --> C["findById: row goes into the notebook<br/>with a copy of its values"]
    C --> D["Your code changes the object"]
    D --> E["Flush: compare with the copy<br/>send INSERT, UPDATE, DELETE"]
    E --> F["Commit, notebook is thrown away"]
```

**Flush is not commit.** Flush sends the SQL. Commit makes it final. Hibernate flushes before a commit and before a query that could be affected.

| | First-level cache | Second-level cache |
|---|---|---|
| Lives | One transaction | The whole app, or Redis |
| On by default | Yes, can't be turned off | No |
| Use | Always | Rarely. Spring's `@Cacheable` is easier ([Module 11](11-caching-and-transactions.md)) |

### Common mistakes

- `save()` after changing a loaded entity → **not needed inside `@Transactional`.** It does no harm, but it shows you don't trust dirty checking.
- Without `@Transactional` the change disappears → **each repository call has its own short transaction.** The object is detached when you change it.
- 100,000 entities in one transaction → **the notebook grows and every flush compares them all.** Work in pieces with `em.flush(); em.clear();`, or use one `UPDATE`.
- Reading only → use `@Transactional(readOnly = true)`. Hibernate keeps no copies and skips the comparison.

________________________________________________________________________________

## The Four States

**The problem:** the same Java object can be "just an object" or "a row that will be saved". You can't see the difference.

| State | In the notebook? | Has a row? | How it gets there |
|---|---|---|---|
| **New** (transient) | No | No | `new Book(…)` |
| **Managed** (persistent) | **Yes** | Yes, or soon | `persist`, `find`, any query |
| **Detached** | No | Yes | The transaction ended, or `detach`, `clear` |
| **Removed** | Yes, marked | Until the commit | `remove` |

```mermaid
stateDiagram-v2
    [*] --> New: new Book()
    New --> Managed: persist / save
    Managed --> Detached: end of transaction
    Detached --> Managed: merge / save
    Managed --> Removed: remove / delete
    Removed --> [*]: commit
```

`EntityManager` is JPA's main tool, and repositories use it inside. You can inject it:

| Method | Does |
|---|---|
| `persist(x)` | New → managed |
| `find(Book.class, id)` | Loads, or takes it from the notebook |
| `merge(x)` | Copies a detached object into a **managed copy and returns the copy** |
| `remove(x)` | Marks for deletion |
| `flush()` / `clear()` | Send the SQL now / empty the notebook |

### Common mistakes

- Using the old object after `merge` → **`merge(a)` returns a different object**, and only that one is managed (I checked: same object? `false`). Same for `save()`: write `book = books.save(book)`.
- "detached entity passed to persist" → **it already has an ID.** Use `merge`, or load it first.

________________________________________________________________________________

# Part 4: Relations

## Relations

**The problem:** tables connect with foreign keys, objects connect with fields.

| Relation | Example | Mapping |
|---|---|---|
| Many-to-one | Many books, one author | `@ManyToOne` on `Book`. **The one you'll use most** |
| One-to-many | One book, many reviews | `@OneToMany(mappedBy = "book")` |
| One-to-one | A book and its details | `@OneToOne` + `@MapsId` |
| Many-to-many | Books and categories | `@ManyToMany` + `@JoinTable` |

**The owning side** is the one whose table has the foreign key. Only changes on that side are written. The other side says `mappedBy`, "look over there".

```java
// Book: owns author_id and is the parent of its reviews
@ManyToOne(fetch = FetchType.LAZY, optional = false)
@JoinColumn(name = "author_id")
private Author author;

@OneToMany(mappedBy = "book", cascade = CascadeType.ALL, orphanRemoval = true)
private List<Review> reviews = new ArrayList<>();

@ManyToMany
@JoinTable(name = "book_categories",
        joinColumns = @JoinColumn(name = "book_id"),
        inverseJoinColumns = @JoinColumn(name = "category_id"))
private Set<Category> categories = new HashSet<>();

public void addReview(Review review) {             // keep both sides in step
    reviews.add(review);
    review.setBook(this);
}
```

```java
// Review: the owning side
@ManyToOne(fetch = FetchType.LAZY, optional = false)
@JoinColumn(name = "book_id")
private Book book;
```

```java
// One-to-one that shares the primary key: book_details.book_id is both
@Id private Long id;
@OneToOne(fetch = FetchType.LAZY) @MapsId @JoinColumn(name = "book_id")
private Book book;
```

**Do you need both directions?** Start with only `@ManyToOne`. Add the list on the other side when the parent really controls the children, like an order and its lines. An author with 5,000 books doesn't need a list, but a query.

**Many-to-many with extra data** ("added on", "quantity") isn't `@ManyToMany`. Make the middle table an entity: `OrderLine` with `order`, `book`, `quantity` and `price`.

### Common mistakes

- `book_id` is `null` after saving → **only the `mappedBy` side was set.** Use a helper like `addReview`.
- `@OneToMany` without `mappedBy` → **Hibernate makes an extra join table.**
- `List` for `@ManyToMany` → **removing one link deletes all links and inserts the rest again.** Use a `Set`.
- Endless JSON: book → author → books → … → **return DTOs**, not entities.

________________________________________________________________________________

## Cascade and Orphan Removal

**The problem:** when you save an order, should its lines be saved too?

`cascade` passes an action from parent to child:

| Type | Passes on |
|---|---|
| `PERSIST` | Saving |
| `MERGE` | Merging |
| `REMOVE` | Deleting |
| `ALL` | Everything |

**`orphanRemoval = true`:** a child taken out of the list is deleted.

```java
book.removeReview(book.getReviews().getFirst());     // DELETE FROM reviews … at commit
```

| | `CascadeType.REMOVE` | `orphanRemoval` |
|---|---|---|
| Parent is deleted | Child is deleted | Child is deleted |
| Child is removed from the list | Nothing happens to the row | Child is deleted |

**Use cascade only when the child can't live alone.** Order → lines: yes. Book → author: never. `REMOVE` there would delete the author with all other books.

### Common mistakes

- "update or delete on table "authors" violates foreign key constraint" → **the author still has books.** That's the database protecting you. Decide: forbid it (409), or mark the author as inactive.
- `CascadeType.REMOVE` or `ALL` on `@ManyToMany` → **deleting one book can delete categories that others use.**
- "object references an unsaved transient instance" → **the child is new and there's no cascade.** Save it first, or add `PERSIST`.

________________________________________________________________________________

## Lazy and Eager

**The problem:** when you load a book, should the author come too? And the 2,000 reviews?

| Relation | Default | Better |
|---|---|---|
| `@ManyToOne`, `@OneToOne` | **EAGER** | Set `LAZY` yourself |
| `@OneToMany`, `@ManyToMany` | LAZY | Keep it |

- **LAZY:** the field holds a stand-in. The query runs when you first use it. (`book.getAuthor().getClass()` really printed `Author$HibernateProxy`.)
- **EAGER:** always loaded, also when nobody needs it. You can't switch it off in a query.

So: **everything LAZY, and say in each query what you need.**

The most famous error in Hibernate:

```
LazyInitializationException: Cannot lazily initialize collection of role
'com.example.bookshop.book.Book.reviews' with key '1' (no session)
```

It means: *you touched a lazy field after the transaction was over.* Nothing can load it any more.

| Fix | Verdict |
|---|---|
| Load it in the query (`join fetch`, `@EntityGraph`) | **Best** |
| Return a DTO, made inside the transaction | **Best** |
| `@Transactional` on the service method | Good, if the work belongs there |
| `FetchType.EAGER` | Bad: every query pays for it |
| `open-in-view: true` | Hides it |
| `hibernate.enable_lazy_load_no_trans` | Never |

### Common mistakes

- `@OneToOne` with `mappedBy` is always loaded, even when `LAZY` → **Hibernate must look whether the other row exists.** Use `@MapsId` and leave out the back reference.

________________________________________________________________________________

## The N+1 Problem

**The problem:** one query loads 10 books. Then each `getAuthor().getName()` sends another one. 1 + 10 = 11 queries. With 1,000 books, 1,001.

```java
books.findAll().forEach(b -> System.out.println(b.getAuthor().getName()));
```

I counted all the ways with 10 books:

| Way | Queries |
|---|---|
| `findAll()` + `getAuthor()` | **11** |
| `join fetch` | **1** |
| `@EntityGraph` | **1** |
| Projection with paging | **2** (rows and count) |

```java
@Query("select b from Book b join fetch b.author")
List<Book> findAllWithAuthor();

@EntityGraph(attributePaths = {"author", "categories"})
List<Book> findByStock(int stock);
```

| Tool | When |
|---|---|
| `join fetch` | You write the query anyway |
| `@EntityGraph` | On derived queries |
| `@BatchSize(size = 50)` or `hibernate.default_batch_fetch_size` | Many relations. 1,000 lazy loads become 20 queries with `in (…)` |
| Projection | You only show data. **The best one for lists** |

**How to find it:** turn on `org.hibernate.SQL: debug` and look for the same `SELECT` many times. Or count in a test with Hibernate's `Statistics`.

### Common mistakes

- *"EAGER solves N+1."* → **No.** With JPQL and derived queries, EAGER also sends one query per author. It's just earlier.
- `MultipleBagFetchException: cannot simultaneously fetch multiple bags` → **you fetched two `List`s at once.** The result would be every review times every category. Fetch one, and load the other with a batch size.
- `join fetch` of a collection together with paging → **old Hibernate loaded all rows and cut them in memory** (warning HHH90003004). Hibernate 7.4 does it in the database with a subquery. If you work with an older version, load the IDs of the page first, then the books by these IDs.

________________________________________________________________________________

# Part 5: Practice and Revision

## Build It Yourself

1. **Bookshop tables.** `Author`, `Book`, `Review`, `Category` with the relations above. Look at the SQL Hibernate makes, and write the same tables by hand.
2. **Prove N+1.** Load 10 books with authors and count the queries in the log. Fix it in three ways and count again.
3. **Borrowing.** A library where a member can borrow at most three books. Which side owns the relation? Which table gets the dates? (Hint: `Loan` is an entity.)
4. **Break laziness.** Get a `LazyInitializationException` on purpose, then fix it with a DTO, a fetch join and an entity graph.
5. **Search page.** `GET /api/books?title=&maxPrice=&inStock=&page=&size=&sort=` with specifications, a projection and a limit of 100 per page.
6. **No `save()`.** Change a price inside `@Transactional` without calling `save()`. Remove `@Transactional` and watch it stop working. Explain both.

## Revision Tables

**Annotations of this module**

| Annotation | One line |
|---|---|
| `@Entity`, `@Table` | This class is this table |
| `@Id`, `@GeneratedValue` | Primary key and who makes it |
| `@Column` | Name, length, `nullable`, `unique` |
| `@Enumerated(EnumType.STRING)` | Store the name, not the position |
| `@ManyToOne`, `@JoinColumn` | The side with the foreign key |
| `@OneToMany(mappedBy)` | The other side, only for reading the list |
| `@MapsId` | Foreign key = primary key |
| `@Query`, `@Param` | Your own query |
| `@Modifying` | The query changes data |
| `@EntityGraph` | Load these relations now |

**Numbers**

| What | Value |
|---|---|
| HikariCP pool | 10 connections, waits 30 s |
| Sequence step | 50 |
| Web page size | 20 by default, 2000 at most, starts at 0 |
| PostgreSQL connections | 100 in total by default |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| JPA / Hibernate | The standard / the library |
| `persist` / `merge` | Makes this object managed / returns a managed copy |
| `findById` / `getReferenceById` | Asks the database now / a stand-in, no query |
| Flush / commit | SQL is sent / SQL is final |
| `Page` / `Slice` | With total count / only "more?" |
| `REMOVE` / `orphanRemoval` | Parent deleted / child left the list |
| `update` / `validate` | Changes tables / only checks them |
| LAZY / EAGER | When used / always |

## Interview Questions

**1. What is the persistence context?**

<details>
<summary>Show answer</summary>

Hibernate's memory for one transaction. It holds every loaded entity and a copy of its first values. It guarantees one object per row, avoids repeated queries, and at flush time it compares and writes the changes (dirty checking).

Review: [The Persistence Context](#the-persistence-context)

</details>

**2. You change an entity and don't call `save()`. Is it saved?**

<details>
<summary>Show answer</summary>

Yes, if the entity is managed, which means it was loaded in the same transaction. Hibernate notices the change and sends an `UPDATE` at commit. If there's no transaction, the entity is detached and nothing is written.

Review: [The Persistence Context](#the-persistence-context)

</details>

**3. Explain N+1 and how to solve it.**

<details>
<summary>Show answer</summary>

One query loads N rows, then each row triggers one more query for a relation. Solve it with `join fetch`, `@EntityGraph`, a batch fetch size, or a projection that reads exactly the needed columns. `EAGER` doesn't solve it.

Review: [The N+1 Problem](#the-n1-problem)

</details>

**4. What causes a `LazyInitializationException`?**

<details>
<summary>Show answer</summary>

A lazy relation was used after the session closed, usually in the controller or while JSON was written. Load the data in the query, or build the DTO inside the transaction.

Review: [Lazy and Eager](#lazy-and-eager)

</details>

**5. What's the owning side of a relation?**

<details>
<summary>Show answer</summary>

The side whose table has the foreign key. Only this side is written to the database. The other side has `mappedBy`. For a two-way relation set both sides, with a helper method.

Review: [Relations](#relations)

</details>

**6. `cascade = REMOVE` or `orphanRemoval = true`?**

<details>
<summary>Show answer</summary>

Both delete the children when the parent is deleted. `orphanRemoval` also deletes a child that was only taken out of the parent's list.

Review: [Cascade and Orphan Removal](#cascade-and-orphan-removal)

</details>

**7. `Page`, `Slice` or `List`?**

<details>
<summary>Show answer</summary>

`Page` runs a second `count` query and knows the total. `Slice` reads one extra row to know whether there's more. `List` gives only the rows. On big tables the count and large offsets are slow, so use a slice or keyset paging.

Review: [Sorting and Paging](#sorting-and-paging)

</details>

**8. Why isn't `ddl-auto=update` enough for production?**

<details>
<summary>Show answer</summary>

It only adds things. It can't rename, can't move data, has no history and no review. Use Flyway or Liquibase for changes and set `validate`.

Review: [Connecting to a Database](#connecting-to-a-database)

</details>

**9. Which ID strategy would you use on PostgreSQL?**

<details>
<summary>Show answer</summary>

`SEQUENCE`. Hibernate takes 50 numbers at once, so it can send inserts in batches. With `IDENTITY` it has to insert each row to learn its ID, so batching is off.

Review: [IDs](#ids)

</details>

**10. When would you not use JPA?**

<details>
<summary>Show answer</summary>

For reports with heavy SQL, for bulk imports and updates, and where full control over the SQL matters more than objects. `JdbcClient` or jOOQ fit better, and they can live next to JPA in the same app.

Review: [JDBC, JPA, Hibernate, Spring Data](#jdbc-jpa-hibernate-spring-data)

</details>

________________________________________________________________________________

**Next:** [Module 4: Production Ready Features](04-production-ready-features.md) · [Back to the main page](../README.md)
