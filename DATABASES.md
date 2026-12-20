# Databases: Complete Study Notes

> **Created:** 2026-12-20  
> **Tested:** all SQL, JavaScript and Java here ran on MySQL 8.0 and PostgreSQL 18, with Node.js 24, Java 21 and Spring Boot 4.2. The replica and restore labs ran in Docker with PostgreSQL 17. The times come from one laptop. Yours will be different, but what's slow here is slow there too.  
> **Checked, not run:** MongoDB, DynamoDB, PostGIS, pgvector, AWS, PostgreSQL 19 and the Docker image of MySQL 8.4 (facts from the official docs, December 2026), and the six exercises in Part 5 with mistakes on purpose.  
> **Related notes:** [Hibernate and Spring Data JPA](spring-boot-cohot/notes/03-hibernate-and-spring-data-jpa.md) · [Caching and Transactions](spring-boot-cohot/notes/11-caching-and-transactions.md) · [Redis and its design patterns](https://github.com/berasumitdev/redis-design-patterns) · [AWS Solutions Architect](AWS%20Certified%20Solutions%20Architect%20Associate%20%28SAA-C03%29/study-guide.md)

**How to read this doc**

An AI can write a query in two seconds. It doesn't know how many rows you'll have next year, which mistake costs money, or who gets the call when the server dies. Those decisions stay with you, and this document is about them. Every topic answers:

1. **What problem does it solve?** What breaks without it.
2. **How does it work?** Just enough of the inside to explain the rest.
3. **What does it look like?** Short code you can run in the practice lab.
4. **How do I decide?** When to use it, when not, and what it costs.
5. **What goes wrong?** The **Common mistakes** at the end of a topic.

Two words for big numbers: **1 lakh = 100,000** and **1 crore = 10,000,000** (10 million).

## I Have to Decide Something Now

| Your question | Short answer | Read |
|---|---|---|
| Which database for a new project? | PostgreSQL or MySQL, unless you can name the reason against them | [Which Database Do I Need?](#which-database-do-i-need) |
| SQL or MongoDB? | Relations and money: SQL. One big document, read as a whole: MongoDB | [MongoDB and Documents](#mongodb-and-documents) |
| Number or UUID as the ID? | A number. UUID v7 if the ID is made on a phone or on many servers. Never v4 as the key of a big MySQL table | [Keys and IDs](#keys-and-ids) |
| Store the total, or calculate it? | Calculate it, until you can measure that it's too slow | [Breaking the Rule on Purpose](#breaking-the-rule-on-purpose) |
| Which index? | Columns with `=` first, then the one you sort by | [Which Index Do I Create?](#which-index-do-i-create) |
| Why is this page slow? | Count the queries, then read `EXPLAIN` | [Fixing a Slow Page](#fixing-a-slow-page-step-by-step) |
| How do I import 1 lakh rows? | In batches, through a staging table | [Loading and Changing Lakhs of Rows](#loading-and-changing-lakhs-of-rows) |
| Two users click at the same moment | Put the check inside the `UPDATE` | [The Last Item](#the-last-item-four-ways) |
| The same request arrives twice | A unique key for each request | [Doing It Only Once](#doing-it-only-once) |
| ORM or SQL? | ORM for saving and simple lists, SQL for reports and bulk work | [Four Layers](#four-layers-between-your-code-and-the-database) |
| Is the code from the AI good? | Twelve questions | [Checking Database Code an AI Wrote](#checking-database-code-an-ai-wrote) |
| One server isn't enough any more | Climb the ladder step by step. Sharding is the last step | [The Scaling Ladder](#the-scaling-ladder) |
| Partition, replica or shard? | Old data: partition. Too many reads: replica. Too many writes: shard | [Sharding](#sharding-one-table-on-many-servers) |
| What if somebody deletes a table? | A replica won't help. A backup plus the log will | [Backups](#backups) |
| How do I change a big table without downtime? | Add first, remove later, always with a lock timeout | [Changing Tables While People Use Them](#changing-tables-while-people-use-them) |
| RDS, Aurora or DynamoDB? | RDS until you need more | [Which AWS Service?](#which-aws-service) |
| Multi-AZ or read replica? | Multi-AZ to survive, replica to read more | [Multi-AZ or Read Replica?](#multi-az-or-read-replica) |
| The app must work offline | SQLite on the phone, and an outbox | [An App That Works Offline](#case-6-an-app-that-works-offline) |
| Many companies use one app | One database, a company ID on every table | [One App, Many Companies](#case-7-one-app-many-companies) |

## Study Plan

Seven weeks, five days a week, about 45 minutes a day. Read one or two topics, type the examples yourself, then close the doc and say aloud: what's the problem, how does it work, when do I use it?

| Week | Read | Do with your own hands |
|---|---|---|
| 1 | Part 0 and Part 1 | Start the lab. Solve the 20 SQL tasks |
| 2 | Part 2 | Design the tables of an app you use every day |
| 3 | Part 3 | Create 20 lakh rows and make one slow query fast |
| 4 | Part 4 | Open two terminals, sell the last item twice, then fix it |
| 5 | Part 5 and Part 6 | Review one file of real code with the twelve questions |
| 6 | Part 7 and Part 8 | Build a replica, kill the main server, restore a backup |
| 7 | Part 9, Part 10 and Part 11 | Do the numbers for your own app, and write one decision record |

## Contents

- **[Part 0: The Big Picture](#part-0-the-big-picture)**
  - [What a Database Does for You](#what-a-database-does-for-you)
  - [The Kinds of Databases](#the-kinds-of-databases)
  - [How to Decide: Seven Questions](#how-to-decide-seven-questions)
  - [Your Practice Lab](#your-practice-lab)
- **[Part 1: SQL](#part-1-sql)**
  - [Tables and Types](#tables-and-types)
  - [Insert, Update, Delete](#insert-update-delete)
  - [SELECT, in the Order It Runs](#select-in-the-order-it-runs)
  - [NULL](#null)
  - [Joins](#joins)
  - [Grouping](#grouping)
  - [Subqueries and CTEs](#subqueries-and-ctes)
  - [Window Functions](#window-functions)
  - [Views, Procedures and Triggers](#views-procedures-and-triggers)
  - [Practice: 20 Tasks](#practice-20-tasks)
- **[Part 2: Designing Tables](#part-2-designing-tables)**
  - [From Words to Tables](#from-words-to-tables)
  - [Keys and IDs](#keys-and-ids)
  - [Rules the Database Checks for You](#rules-the-database-checks-for-you)
  - [Normalization](#normalization)
  - [Breaking the Rule on Purpose](#breaking-the-rule-on-purpose)
  - [Patterns You Meet in Every Project](#patterns-you-meet-in-every-project)
- **[Part 3: Making It Fast](#part-3-making-it-fast)**
  - [What Happens to a Query](#what-happens-to-a-query)
  - [How an Index Works](#how-an-index-works)
  - [Which Index Do I Create?](#which-index-do-i-create)
  - [Reading EXPLAIN](#reading-explain)
  - [Why the Index Isn't Used](#why-the-index-isnt-used)
  - [Fixing a Slow Page, Step by Step](#fixing-a-slow-page-step-by-step)
  - [Paging Through Millions of Rows](#paging-through-millions-of-rows)
  - [Loading and Changing Lakhs of Rows](#loading-and-changing-lakhs-of-rows)
- **[Part 4: Many Users at Once](#part-4-many-users-at-once)**
  - [Transactions and ACID](#transactions-and-acid)
  - [What Two Users Can Do to Each Other](#what-two-users-can-do-to-each-other)
  - [How Reading and Writing Don't Block Each Other](#how-reading-and-writing-dont-block-each-other)
  - [Locks](#locks)
  - [The Last Item: Four Ways](#the-last-item-four-ways)
  - [Deadlocks](#deadlocks)
  - [Doing It Only Once](#doing-it-only-once)
- **[Part 5: From Code to the Database](#part-5-from-code-to-the-database)**
  - [Four Layers Between Your Code and the Database](#four-layers-between-your-code-and-the-database)
  - [The Driver](#the-driver)
  - [The Connection Pool](#the-connection-pool)
  - [What an ORM Does](#what-an-orm-does)
  - [The N+1 Problem](#the-n1-problem)
  - [Transactions in Code](#transactions-in-code)
  - [Checking Database Code an AI Wrote](#checking-database-code-an-ai-wrote)
- **[Part 6: Choosing the Database](#part-6-choosing-the-database)**
  - [Start with a Relational Database](#start-with-a-relational-database)
  - [MySQL or PostgreSQL?](#mysql-or-postgresql)
  - [MongoDB and Documents](#mongodb-and-documents)
  - [SQLite: A Database in a File](#sqlite-a-database-in-a-file)
  - [Key and Value: Redis and DynamoDB](#key-and-value-redis-and-dynamodb)
  - [The Specialists: Search, Maps, Time, Vectors, Graphs](#the-specialists-search-maps-time-vectors-graphs)
  - [Reports: OLTP and OLAP](#reports-oltp-and-olap)
  - [Which Database Do I Need?](#which-database-do-i-need)
- **[Part 7: Scaling](#part-7-scaling)**
  - [Do the Numbers First](#do-the-numbers-first)
  - [The Scaling Ladder](#the-scaling-ladder)
  - [Caching and Summary Tables](#caching-and-summary-tables)
  - [Replication: Copies of the Data](#replication-copies-of-the-data)
  - [Reading from a Replica Safely](#reading-from-a-replica-safely)
  - [Partitioning: One Table in Pieces](#partitioning-one-table-in-pieces)
  - [Sharding: One Table on Many Servers](#sharding-one-table-on-many-servers)
  - [How Each Database Scales](#how-each-database-scales)
  - [CAP, Quorum and "Eventually"](#cap-quorum-and-eventually)
  - [Data in Several Services](#data-in-several-services)
- **[Part 8: Copies, Backups and Daily Care](#part-8-copies-backups-and-daily-care)**
  - [Lab: A Replica on Your Laptop](#lab-a-replica-on-your-laptop)
  - [Lab: When the Main Server Dies](#lab-when-the-main-server-dies)
  - [Backups](#backups)
  - [Lab: Back to One Minute Before the Accident](#lab-back-to-one-minute-before-the-accident)
  - [Changing Tables While People Use Them](#changing-tables-while-people-use-them)
  - [What to Watch](#what-to-watch)
  - [The Database Is Slow: First 15 Minutes](#the-database-is-slow-first-15-minutes)
  - [Security](#security)
- **[Part 9: Databases on AWS](#part-9-databases-on-aws)**
  - [Which AWS Service?](#which-aws-service)
  - [RDS or Aurora?](#rds-or-aurora)
  - [Multi-AZ or Read Replica?](#multi-az-or-read-replica)
  - [Backups on AWS](#backups-on-aws)
  - [Connections, Lambda and RDS Proxy](#connections-lambda-and-rds-proxy)
  - [Moving a Database to AWS](#moving-a-database-to-aws)
  - [What You Pay For](#what-you-pay-for)
- **[Part 10: Real Problems, Worked Through](#part-10-real-problems-worked-through)**
  - [Case 1: An Excel File with 1 Lakh Rows](#case-1-an-excel-file-with-1-lakh-rows)
  - [Case 2: Refresh 2 Crore Rows While the App Runs](#case-2-refresh-2-crore-rows-while-the-app-runs)
  - [Case 3: The List Page That Got Slow](#case-3-the-list-page-that-got-slow)
  - [Case 4: The Dashboard That Slows Everything](#case-4-the-dashboard-that-slows-everything)
  - [Case 5: The Table That Never Stops Growing](#case-5-the-table-that-never-stops-growing)
  - [Case 6: An App That Works Offline](#case-6-an-app-that-works-offline)
  - [Case 7: One App, Many Companies](#case-7-one-app-many-companies)
  - [Case 8: A Chat](#case-8-a-chat)
  - [Case 9: A Wallet](#case-9-a-wallet)
  - [Case 10: A Catalogue Where Every Product Is Different](#case-10-a-catalogue-where-every-product-is-different)
  - [Case 11: From 100 Users to 1 Crore](#case-11-from-100-users-to-1-crore)
  - [Decide Yourself: 12 Small Situations](#decide-yourself-12-small-situations)
- **[Part 11: Revision Sheet](#part-11-revision-sheet)**
  - [Which Tool Do I Need?](#which-tool-do-i-need)
  - [Numbers to Remember](#numbers-to-remember)
  - [Commonly Confused Pairs](#commonly-confused-pairs)
  - [The Same Command in Three Databases](#the-same-command-in-three-databases)
  - [Interview Questions](#interview-questions)
  - [Where to Go Deeper](#where-to-go-deeper)

________________________________________________________________________________

# Part 0: The Big Picture

What a database is, which kinds exist, and a method for deciding.

## What a Database Does for You

**The problem:** an app can save its data in a file. That works until two users write at the same moment, the power fails in the middle of a write, or somebody asks for "all orders from Pune in May".

A database is a program that solves these problems once, for every app:

| Promise | Without it | How it's kept |
|---|---|---|
| **Nothing half done** | Money leaves one account and never reaches the other | [Transactions](#transactions-and-acid) |
| **Nothing lost after "OK"** | A power cut eats the last orders | A log on disk, [backups](#backups) |
| **Many users at once** | Two people buy the last seat | [Locks and versions](#locks) |
| **Fast answers** | Every question reads the whole file | [Indexes](#how-an-index-works) |
| **No nonsense** | An order for a customer who doesn't exist | [Constraints](#rules-the-database-checks-for-you) |

**Words you need:**

| Word | Meaning |
|---|---|
| **Database server** | The program (MySQL, PostgreSQL). It owns the files. Your app never touches them, it sends requests |
| **Database** | One box of tables inside that server. One server can hold many |
| **Table, row, column** | Customers, one customer, the city of each customer |
| **Schema** | The plan: which tables and columns exist. In PostgreSQL the word also means a folder for tables |
| **Query** | A question or an order in SQL |
| **SQL** | The language. MySQL, PostgreSQL and SQLite all speak it, each with a small accent |
| **Storage engine** | The part that puts rows on disk. MySQL uses **InnoDB** |

```mermaid
flowchart LR
    A["Your app"] -->|SQL| D["Driver<br/>(JDBC, mysql2, pg)"]
    D -->|network| S["Database server"]
    S <--> M["Memory<br/>hot pages"]
    M <--> F[("Data files")]
    S -->|every change first| L[("Log")]
```

### Common mistakes

- *"SQL is a database."* → It's the **language**. MySQL and PostgreSQL are the programs.
- *"We deleted the rows, so the disk is free again."* → Mostly not. The space is **reused** for new rows, the file doesn't shrink.
- *"The app already checks that."* → Two copies of the app, a script and a colleague with a SQL tool don't. The database sees **every** write.

________________________________________________________________________________

## The Kinds of Databases

**The problem:** there are hundreds of databases. They fall into about ten families, and each family gave something up to be very good at one thing.

| Kind | The data looks like | Very good at | Gave up | Examples |
|---|---|---|---|---|
| **Relational** (SQL) | Tables that point at each other | Correct data, any question | One server takes all the writes | MySQL, PostgreSQL |
| **Document** | JSON documents | One thing read as a whole, with changing fields | Easy questions across documents | MongoDB |
| **Key-value** | A key and a value | Lakhs of tiny reads and writes a second | Every question that isn't "by key" | Redis, DynamoDB |
| **Wide-column** | Rows spread over servers by a key | Huge amounts of writes | Questions nobody planned | Cassandra, ScyllaDB |
| **Search** | Words that point to documents | Text, typos, ranking | Being the truth: it's a copy | OpenSearch, Elasticsearch |
| **Analytics** (columnar) | Each column stored on its own | Sums over crores of rows | Changing single rows | ClickHouse, BigQuery, Redshift |
| **Time series** | Values with a time | Sensors, metrics | Everything without a time | TimescaleDB, InfluxDB |
| **Graph** | Points and connections | "Friends of friends", routes | Simple lists | Neo4j, Neptune |
| **Vector** | Long lists of numbers | "Find similar" for AI | Exact questions | pgvector, Qdrant |
| **Embedded** | One file inside your app | No server, works offline | Many writers, many machines | SQLite, DuckDB |

**NoSQL** is a loose word for "not relational": mostly document, key-value, wide-column and graph.

**How to decide:** start with relational. Add a second kind only when you can name the question the first one can't answer fast enough. [Part 6](#part-6-choosing-the-database) goes through them one by one.

### Common mistakes

- *"NoSQL is newer, so it's better."* → It's a different **trade**. You get more servers or a free shape, and lose joins, rules or fresh answers.
- *"NoSQL has no schema."* → The schema moved into **your code**, where nothing checks it for you.
- *"Each kind of data gets its own database."* → Each one must be run, paid, backed up and kept in step. **Two systems are more than twice the work of one.**

________________________________________________________________________________

## How to Decide: Seven Questions

**The problem:** "Which database should I use?" has no answer. "Which database for 2,000 orders a day that must never be lost, read by 50 shops, run by two people?" has one.

Ask these before you open any product page:

| | Question | Why it matters | Example: food delivery |
|---|---|---|---|
| 1 | What must never go wrong? | Decides about transactions and rules | Charged twice, order lost |
| 2 | Which five questions will the app ask most? | Decides the shape and the indexes | Menu of a restaurant, my orders, open orders of a driver |
| 3 | How does the data hang together? | Tables or documents | Many relations: tables |
| 4 | How much is it, and how fast does it grow? | One server or many | 50,000 orders a day, 20 GB a year |
| 5 | How old may an answer be? | Cache and replicas | Menu: 5 minutes. Order status: 1 second |
| 6 | How much may be lost, and how long may it be down? | Copies and backups | Nothing lost, 2 minutes down |
| 7 | Who runs it, and what may it cost? | Managed service or own server | Two developers: managed |

[Do the Numbers First](#do-the-numbers-first) shows how to get the answer to question 4 with a pencil.

**Think longest about what's hard to change:**

| Hard to change later: take a day | Easy to change: decide now |
|---|---|
| The database itself | An index |
| The type of the main IDs | The size of the server |
| How money and time are stored | A read replica |
| The shard key | A cache |
| One database for all customers, or one for each | A new column or table |

**Write it down.** A decision record is half a page. In a year nobody remembers why, and the record shows you when to think again:

```text
Decision 7: orders live in PostgreSQL                         2026-12-20, accepted

Why now       Orders, payments and stock must always agree.
              2,000 orders a day today, maybe 50,000 in two years.
Looked at     PostgreSQL   transactions, joins, JSON, the team knows SQL
              MongoDB      free shape, but our data is full of relations
              DynamoDB     scales by itself, but nobody can list all reports today
Decision      PostgreSQL on RDS, Multi-AZ, backups for 14 days
Price         One server takes all writes
Think again   when we write more than 1,000 orders a second, or reach 2 TB
```

**Let the AI help you decide, not decide for you.** Good questions to ask it:

- "Here are my tables, their sizes and my five most common queries. Give me **two options and what each one costs me**."
- "What happens when two requests do this at the same moment?"
- "What happens with 100 times more data?"
- "What would have to be true for this to be the wrong choice?"

### Common mistakes

- Choosing because a big company uses it → they have **their** numbers, you have yours
- Building for 1 crore users when you have 500 → build for **ten times** today, and know the next step
- No decision record → the same discussion every six months

________________________________________________________________________________

## Your Practice Lab

**The problem:** nobody learns to swim from a book. You need a database you can break.

Save this as `compose.yaml` in an empty folder:

```yaml
services:
  mysql:
    image: mysql:8.4
    command: --server-id=1 --gtid-mode=ON --enforce-gtid-consistency=ON
    environment:
      MYSQL_ROOT_PASSWORD: secret
      MYSQL_DATABASE: shop
    ports: ["127.0.0.1:3307:3306"]
  postgres:
    image: postgres:18
    command: postgres -c shared_preload_libraries=pg_stat_statements
    environment:
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: shop
    ports: ["127.0.0.1:5433:5432"]
  mongo:
    image: mongo:8.0
    ports: ["127.0.0.1:27018:27017"]
```

```bash
docker compose up -d
docker compose exec mysql mysql -uroot -psecret shop        # SQL prompt of MySQL
docker compose exec postgres psql -U postgres shop          # SQL prompt of PostgreSQL
docker compose exec mongo mongosh shop                      # prompt of MongoDB
```

PostgreSQL 19 came out in November 2026. The lab stays on 18, the version these notes were tested with. The ports are unusual on purpose, so they don't clash with a database you already have. `docker compose down -v` deletes everything.

**The practice data is a small shop:**

```mermaid
erDiagram
    CUSTOMERS ||--o{ ORDERS : places
    ORDERS ||--|{ ORDER_ITEMS : contains
    PRODUCTS ||--o{ ORDER_ITEMS : "appears in"
    EMPLOYEES |o--o{ EMPLOYEES : manages
    CUSTOMERS {
        bigint id PK
        varchar email UK
        varchar city
    }
    ORDERS {
        bigint id PK
        bigint customer_id FK
        varchar status
        decimal total
    }
    ORDER_ITEMS {
        bigint order_id PK
        bigint product_id PK
        int quantity
        decimal unit_price
    }
    PRODUCTS {
        bigint id PK
        varchar name
        decimal price
        int stock
    }
```

<details>
<summary><b>Tables for PostgreSQL</b> (save as schema-pg.sql)</summary>

```sql
CREATE TABLE customers (
  id         BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(255) NOT NULL UNIQUE,
  city       VARCHAR(100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id       BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  name     VARCHAR(100)   NOT NULL,
  category VARCHAR(50)    NOT NULL,
  price    DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
  stock    INT            NOT NULL DEFAULT 0 CHECK (stock >= 0)
);

CREATE TABLE orders (
  id          BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  customer_id BIGINT         NOT NULL,
  status      VARCHAR(20)    NOT NULL DEFAULT 'NEW'
              CHECK (status IN ('NEW', 'PAID', 'SHIPPED', 'CANCELLED')),
  total       DECIMAL(10, 2) NOT NULL CHECK (total >= 0),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers (id)
);

CREATE TABLE order_items (
  order_id   BIGINT         NOT NULL,
  product_id BIGINT         NOT NULL,
  quantity   INT            NOT NULL CHECK (quantity > 0),
  unit_price DECIMAL(10, 2) NOT NULL,
  PRIMARY KEY (order_id, product_id),
  FOREIGN KEY (order_id)   REFERENCES orders (id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products (id)
);

CREATE TABLE employees (
  id         BIGINT PRIMARY KEY,
  name       VARCHAR(100)   NOT NULL,
  department VARCHAR(50)    NOT NULL,
  salary     DECIMAL(10, 2) NOT NULL,
  manager_id BIGINT,
  FOREIGN KEY (manager_id) REFERENCES employees (id)
);
```

</details>

<details>
<summary><b>Tables for MySQL</b> (save as schema-mysql.sql)</summary>

```sql
CREATE TABLE customers (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(255) NOT NULL UNIQUE,
  city       VARCHAR(100),
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id       BIGINT AUTO_INCREMENT PRIMARY KEY,
  name     VARCHAR(100)   NOT NULL,
  category VARCHAR(50)    NOT NULL,
  price    DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
  stock    INT            NOT NULL DEFAULT 0 CHECK (stock >= 0)
);

CREATE TABLE orders (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  customer_id BIGINT         NOT NULL,
  status      VARCHAR(20)    NOT NULL DEFAULT 'NEW'
              CHECK (status IN ('NEW', 'PAID', 'SHIPPED', 'CANCELLED')),
  total       DECIMAL(10, 2) NOT NULL CHECK (total >= 0),
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers (id)
);

CREATE TABLE order_items (
  order_id   BIGINT         NOT NULL,
  product_id BIGINT         NOT NULL,
  quantity   INT            NOT NULL CHECK (quantity > 0),
  unit_price DECIMAL(10, 2) NOT NULL,
  PRIMARY KEY (order_id, product_id),
  FOREIGN KEY (order_id)   REFERENCES orders (id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products (id)
);

CREATE TABLE employees (
  id         BIGINT PRIMARY KEY,
  name       VARCHAR(100)   NOT NULL,
  department VARCHAR(50)    NOT NULL,
  salary     DECIMAL(10, 2) NOT NULL,
  manager_id BIGINT,
  FOREIGN KEY (manager_id) REFERENCES employees (id)
);
```

</details>

<details>
<summary><b>Rows for both</b> (save as data.sql)</summary>

```sql
INSERT INTO customers (name, email, city, created_at) VALUES
  ('Asha',   'asha@example.com',   'Kolkata', '2026-01-05 09:00:00'),
  ('Ravi',   'ravi@example.com',   'Pune',    '2026-01-20 11:30:00'),
  ('Meera',  'meera@example.com',  'Kolkata', '2026-02-11 18:45:00'),
  ('John',   'john@example.com',   NULL,      '2026-03-02 08:15:00'),
  ('Fatima', 'fatima@example.com', 'Delhi',   '2026-03-15 20:00:00'),
  ('Kabir',  'kabir@example.com',  'Pune',    '2026-04-01 12:00:00');

INSERT INTO products (name, category, price, stock) VALUES
  ('Notebook',     'stationery',    60.00, 200),
  ('Pen',          'stationery',    10.00, 500),
  ('Backpack',     'bags',        1499.00,  25),
  ('Headphones',   'electronics', 2499.00,  10),
  ('Keyboard',     'electronics', 1799.00,   0),
  ('Desk lamp',    'home',         899.00,  15),
  ('Mouse',        'electronics',  699.00,  40),
  ('Water bottle', 'home',         349.00,  60);

INSERT INTO orders (customer_id, status, total, created_at) VALUES
  (1, 'PAID',       170.00, '2026-04-02 10:15:00'),
  (2, 'PAID',      2499.00, '2026-04-03 16:40:00'),
  (1, 'SHIPPED',   1499.00, '2026-04-18 09:05:00'),
  (3, 'CANCELLED', 1799.00, '2026-04-20 21:30:00'),
  (4, 'PAID',      2498.00, '2026-05-01 13:00:00'),
  (1, 'PAID',      3198.00, '2026-05-09 19:20:00'),
  (5, 'NEW',        698.00, '2026-05-12 07:50:00'),
  (2, 'PAID',       800.00, '2026-05-20 15:10:00'),
  (3, 'PAID',      1848.00, '2026-06-02 11:25:00'),
  (2, 'NEW',       1398.00, '2026-06-03 22:05:00');

INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES
  (1, 1, 2, 60.00), (1, 2, 5, 10.00),
  (2, 4, 1, 2499.00),
  (3, 3, 1, 1499.00),
  (4, 5, 1, 1799.00),
  (5, 7, 1, 699.00), (5, 5, 1, 1799.00),
  (6, 4, 1, 2499.00), (6, 7, 1, 699.00),
  (7, 8, 2, 349.00),
  (8, 1, 10, 60.00), (8, 2, 20, 10.00),
  (9, 3, 1, 1499.00), (9, 8, 1, 349.00),
  (10, 7, 2, 699.00);

INSERT INTO employees (id, name, department, salary, manager_id) VALUES
  (1, 'Nila',  'management',  300000, NULL),
  (2, 'Arjun', 'engineering', 180000, 1),
  (3, 'Sara',  'engineering', 150000, 2),
  (4, 'Dev',   'engineering', 150000, 2),
  (5, 'Tara',  'engineering', 120000, 3),
  (6, 'Imran', 'sales',       140000, 1),
  (7, 'Lena',  'sales',        90000, 6),
  (8, 'Vik',   'sales',       145000, 6),
  (9, 'Zoya',  'support',      70000, 1);
```

</details>

**Start fresh before each topic.** Many examples change the tables. These commands throw the shop away and build it again in a second. Save them as `reset.sh`:

```bash
docker compose exec -T postgres psql -q -U postgres -c "DROP DATABASE IF EXISTS shop WITH (FORCE)" \
  -c "DROP ROLE IF EXISTS app, web" -c "CREATE DATABASE shop"
cat schema-pg.sql data.sql | docker compose exec -T postgres psql -q -U postgres shop

docker compose exec -T mysql mysql -uroot -psecret -e "
  DROP DATABASE IF EXISTS shop; DROP USER IF EXISTS 'app'@'%'; CREATE DATABASE shop"
cat schema-mysql.sql data.sql | docker compose exec -T mysql mysql -uroot -psecret shop
```

A block of SQL that starts with `-- MySQL` or `-- PostgreSQL` is only for that one. All others run on both.

**For Part 3 you need a lot of rows.** This makes a table with 20 lakh orders in a few seconds:

<details>
<summary><b>20 lakh rows for PostgreSQL</b></summary>

```sql
DROP TABLE IF EXISTS big_orders;
CREATE TABLE big_orders (
  id          BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  customer_id BIGINT         NOT NULL,
  status      VARCHAR(20)    NOT NULL,
  total       DECIMAL(10, 2) NOT NULL,
  created_at  TIMESTAMPTZ    NOT NULL,
  note        VARCHAR(200)   NOT NULL
);
INSERT INTO big_orders (customer_id, status, total, created_at, note)
SELECT 1 + (n * 7919) % 100000,
       CASE WHEN n % 100 < 90 THEN 'SHIPPED' WHEN n % 100 < 99 THEN 'CANCELLED' ELSE 'NEW' END,
       50 + (n * 31) % 5000,
       TIMESTAMP '2024-01-01 00:00:00' + n * INTERVAL '45 seconds',
       REPEAT('x', 120)
FROM generate_series(1::BIGINT, 2000000) AS n;
ANALYZE big_orders;
```

</details>

<details>
<summary><b>20 lakh rows for MySQL</b></summary>

```sql
SET SESSION cte_max_recursion_depth = 2000000;
DROP TABLE IF EXISTS big_orders;
CREATE TABLE big_orders (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  customer_id BIGINT         NOT NULL,
  status      VARCHAR(20)    NOT NULL,
  total       DECIMAL(10, 2) NOT NULL,
  created_at  DATETIME       NOT NULL,
  note        VARCHAR(200)   NOT NULL
);
INSERT INTO big_orders (customer_id, status, total, created_at, note)
WITH RECURSIVE numbers AS (
  SELECT 1 AS n UNION ALL SELECT n + 1 FROM numbers WHERE n < 2000000
)
SELECT 1 + (n * 7919) % 100000,
       CASE WHEN n % 100 < 90 THEN 'SHIPPED' WHEN n % 100 < 99 THEN 'CANCELLED' ELSE 'NEW' END,
       50 + (n * 31) % 5000,
       TIMESTAMP '2024-01-01 00:00:00' + INTERVAL n * 45 SECOND,
       REPEAT('x', 120)
FROM numbers;
ANALYZE TABLE big_orders;
```

</details>

### Common mistakes

- Testing with 10 rows → **everything is fast with 10 rows**. Test with the number of rows you expect in two years
- Practising on the database of your company → always your own lab
- Opening the port to everybody (`"3306:3306"`) → bind it to `127.0.0.1`, as above. Docker goes around many firewalls

________________________________________________________________________________

# Part 1: SQL

The language itself, with the practice shop. Everything runs on MySQL and PostgreSQL, unless the first line of a block names one of them.

## Tables and Types

**The problem:** the type of a column decides what fits in, how much space it takes, and whether the value can be slightly wrong. It's also one of the hardest things to change later.

```sql
CREATE TABLE coupons (
  code      VARCHAR(20)    PRIMARY KEY,
  percent   SMALLINT       NOT NULL CHECK (percent BETWEEN 1 AND 90),
  min_total DECIMAL(10, 2) NOT NULL DEFAULT 0,
  active    BOOLEAN        NOT NULL DEFAULT TRUE,
  last_day  DATE
);
```

**How to decide:**

| You store | MySQL | PostgreSQL | Why not something else |
|---|---|---|---|
| **Money** | `DECIMAL(12, 2)` | `DECIMAL(12, 2)` | `FLOAT` and `DOUBLE` round: 0.1 + 0.2 is 0.30000000000000004 |
| **A moment** (created at) | `DATETIME`, always in UTC | `TIMESTAMPTZ` | MySQL's `TIMESTAMP` ends on 19 January 2038 |
| **A day** (birthday) | `DATE` | `DATE` | A time zone can move a moment to another day |
| **ID, counter** | `BIGINT` | `BIGINT` | `INT` ends at 2,147,483,647 |
| **Text** | `VARCHAR(n)`, `TEXT` | `TEXT`, `VARCHAR(n)` | |
| **Phone, PIN code** | `VARCHAR(20)` | `TEXT` | A number loses the `+` and the first zero |
| **One of a few words** | `VARCHAR` with `CHECK` | the same | An `ENUM` is hard to change |
| **Free extra fields** | `JSON` | `JSONB` | See [Patterns](#patterns-you-meet-in-every-project) |
| **UUID** | `BINARY(16)` | `UUID` | As text it needs 36 bytes |
| **Photo, PDF** | The link to it | The link to it | Files belong in file storage (S3). They make backups huge |

Money can also be a `BIGINT` in paise (₹ 1,499.00 = 149900). Then there's nothing to round at all.

**Two accents to know:**

```sql
-- MySQL: text ignores upper and lower case, so this finds 'Asha'
SELECT COUNT(*) FROM customers WHERE name = 'ASHA';    -- 1
```

```sql
-- PostgreSQL: it doesn't
SELECT COUNT(*) FROM customers WHERE name = 'ASHA';    -- 0
```

In MySQL the character set should be `utf8mb4` (the default since 8.0). The old `utf8` can't store emoji.

### Common mistakes

- Price as `FLOAT` → `DECIMAL`, or whole paise
- A date as text (`'20-12-2026'`) → can't be sorted, can't be compared. Use the real type
- Every column may be empty → `NOT NULL`, unless "we don't know yet" is a real answer
- `INT` for the ID of a table that grows fast → `BIGINT` from the first day. Changing it later copies the whole table

________________________________________________________________________________

## Insert, Update, Delete

**The problem:** three commands change data, and two of them can ruin a whole table in one second.

```sql
INSERT INTO products (name, category, price, stock)
VALUES ('Marker',  'stationery',  25.00, 100),
       ('Stapler', 'stationery', 120.00,  30);

UPDATE products SET price = price * 1.10 WHERE category = 'stationery';

DELETE FROM products WHERE name = 'Stapler';
```

**A safe habit** when you change data by hand: look first, and keep it only when it's right.

```sql
START TRANSACTION;
UPDATE orders SET status = 'CANCELLED' WHERE id = 7;
SELECT id, status FROM orders WHERE id = 7;
ROLLBACK;        -- or COMMIT, when the result is what you wanted
```

**Insert, or update when it's already there** (an "upsert"):

```sql
-- MySQL
INSERT INTO products (id, name, category, price, stock)
VALUES (1, 'Notebook', 'stationery', 62.00, 180) AS new
ON DUPLICATE KEY UPDATE price = new.price, stock = new.stock;
```

```sql
-- PostgreSQL
INSERT INTO products (id, name, category, price, stock)
VALUES (1, 'Notebook', 'stationery', 62.00, 180)
ON CONFLICT (id) DO UPDATE SET price = EXCLUDED.price, stock = EXCLUDED.stock;
```

**The ID of the new row:** PostgreSQL gives it back with `INSERT ... RETURNING id`. In MySQL it's `LAST_INSERT_ID()`, and the driver hands it to you.

| Command | Removes | Can you undo it before `COMMIT`? | Speed |
|---|---|---|---|
| `DELETE` | The rows you choose | Yes | Slow for lakhs of rows |
| `TRUNCATE` | All rows | PostgreSQL yes, **MySQL no** | At once |
| `DROP TABLE` | The table with everything | PostgreSQL yes, **MySQL no** | At once |

**How to decide:** the row may exist already → upsert. Some rows must go → `DELETE`. All of them → `TRUNCATE`. Old rows, every month → [partitions](#partitioning-one-table-in-pieces).

### Common mistakes

- `UPDATE` without `WHERE` → changes **every** row. Start the MySQL client with `--safe-updates`, then it refuses
- "First check whether it exists, then insert" in code → two requests check at the same moment and both insert. Use a **unique key** and an upsert
- *"`REPLACE INTO` is an upsert."* → It **deletes** the old row first. Every column you didn't name is lost

________________________________________________________________________________

## SELECT, in the Order It Runs

**The problem:** you write `SELECT` first, but the database does it almost last. Most questions like "why doesn't it know this name?" come from that.

```sql
SELECT customer_id, COUNT(*) AS orders, SUM(total) AS money
FROM orders
WHERE status <> 'CANCELLED'
GROUP BY customer_id
HAVING SUM(total) > 1000
ORDER BY money DESC
LIMIT 3;
```

| customer_id | orders | money |
|---|---|---|
| 1 | 3 | 4867.00 |
| 2 | 3 | 4697.00 |
| 4 | 1 | 2498.00 |

| Step | Part | What happens |
|---|---|---|
| 1 | `FROM`, `JOIN` | Collect the rows |
| 2 | `WHERE` | Throw rows away |
| 3 | `GROUP BY` | Put the rest into groups |
| 4 | `HAVING` | Throw groups away |
| 5 | `SELECT` | Calculate the columns and give them names |
| 6 | `DISTINCT` | Remove doubles |
| 7 | `ORDER BY` | Sort |
| 8 | `LIMIT` | Keep the first few |

So `WHERE money > 1000` fails: the name `money` is born in step 5. `ORDER BY money` works, because step 7 comes later.

**Times: include the start, exclude the end.**

```sql
SELECT COUNT(*) FROM orders
WHERE created_at BETWEEN '2026-04-01' AND '2026-04-03';                      -- 1, wrong

SELECT COUNT(*) FROM orders
WHERE created_at >= '2026-04-01' AND created_at < '2026-04-04';              -- 2, right
```

`'2026-04-03'` means midnight at the **start** of that day, so `BETWEEN` lost the order from the afternoon.

### Common mistakes

- `SELECT *` in the code of an app → name the columns. You read less, and a new big column doesn't slow down every page
- *"It always came back in the same order."* → Without `ORDER BY` there is **no** order. In the lab it changed after one update
- Two rows with the same `created_at` at the edge of a page → add the ID to the sort: `ORDER BY created_at DESC, id DESC`

________________________________________________________________________________

## NULL

**The problem:** `NULL` isn't zero and isn't an empty text. It means **"unknown"**, and it quietly removes rows from your results.

```sql
SELECT name FROM customers WHERE city <> 'Kolkata';                     -- Ravi, Fatima, Kabir

SELECT name FROM customers WHERE city <> 'Kolkata' OR city IS NULL;     -- and John
```

John's city is unknown. Is "unknown" different from Kolkata? The answer is also "unknown", and `WHERE` keeps only what is surely true.

| You write | You get |
|---|---|
| `NULL = NULL` | `NULL`, not true. Use `IS NULL` |
| `NULL + 5` | `NULL` |
| `COUNT(*)` / `COUNT(city)` | All rows (6) / only rows with a known city (5) |
| `SUM`, `AVG`, `MAX` | They skip the unknown ones |
| `COALESCE(city, 'unknown')` | The first value that isn't `NULL` |
| `total / NULLIF(quantity, 0)` | `NULL` instead of an error when you'd divide by zero |
| A `UNIQUE` column | Many `NULL`s are allowed |

**The trap that costs an afternoon:** who manages nobody?

```sql
SELECT name FROM employees
WHERE id NOT IN (SELECT manager_id FROM employees);                     -- nothing at all!

SELECT e.name FROM employees e
WHERE NOT EXISTS (SELECT 1 FROM employees x WHERE x.manager_id = e.id); -- Dev, Tara, Lena, Vik, Zoya
```

The boss has no manager, so the list contains one `NULL`. "Is 4 not in (1, 2, unknown)?" Nobody can say, so no row survives.

**How to decide:** every column is `NOT NULL` until you can say what "unknown" means for it. `delivered_at` may be `NULL` (not delivered yet). A price may not.

### Common mistakes

- `WHERE city = NULL` → never true. `IS NULL`
- `NOT IN (SELECT ...)` on a column that can be `NULL` → `NOT EXISTS`

________________________________________________________________________________

## Joins

**The problem:** an order knows the number of its customer, not the name. The data is in two tables and you need one list.

```sql
SELECT o.id, c.name, o.total
FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE o.total > 2000
ORDER BY o.id;                              -- 2 Ravi 2499, 5 John 2498, 6 Asha 3198
```

| Join | Gives you | Use it for |
|---|---|---|
| `JOIN` (inner) | Only pairs that match | Orders with their customer |
| `LEFT JOIN` | Everything on the left, `NULL` where nothing matches | Customers **and** those without orders |
| `RIGHT JOIN` | The mirror | Nothing. Turn it around and write `LEFT JOIN` |
| `FULL JOIN` | Everything from both (not in MySQL) | Comparing two lists |
| `CROSS JOIN` | Each with each | All sizes × all colours |
| Self join | A table with itself | Employee and manager |

**Who never ordered?** Only a `LEFT JOIN` can show what's missing:

```sql
SELECT c.name, COUNT(o.id) AS orders
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.id, c.name
ORDER BY orders DESC, c.name;               -- Asha 3, Ravi 3, Meera 2, Fatima 1, John 1, Kabir 0
```

`COUNT(*)` would say 1 for Kabir, because it counts the row, and his row is there with an empty order. `COUNT(o.id)` counts orders.

**Many to many** goes through the table in the middle:

```sql
SELECT p.name, SUM(i.quantity) AS sold
FROM order_items i
JOIN orders o   ON o.id = i.order_id
JOIN products p ON p.id = i.product_id
WHERE o.status <> 'CANCELLED'
GROUP BY p.id, p.name
ORDER BY sold DESC
LIMIT 3;                                    -- Pen 25, Notebook 12, Mouse 4
```

**Trap 1: a join multiplies.** An order with two items becomes two rows, so its total is added twice:

```sql
SELECT SUM(o.total) FROM orders o JOIN order_items i ON i.order_id = o.id;   -- 24921, wrong
SELECT SUM(total) FROM orders;                                               -- 16407, right
```

Add up first, then join. Or don't join what you don't need.

**Trap 2: a condition in the wrong place turns a `LEFT JOIN` into a `JOIN`:**

```sql
SELECT c.name, o.id FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.status = 'NEW';                     -- 2 rows, the others are gone

SELECT c.name, o.id FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'NEW';   -- all 6 customers
```

**How to decide:** must every row of the first list appear, also without a partner? `LEFT JOIN`. Only pairs? `JOIN`. Only "is there one, yes or no"? [`EXISTS`](#subqueries-and-ctes).

**How the database does it:**

| Way | How | Good when |
|---|---|---|
| **Nested loop** | For each row here, look up the matching rows there | Few rows, and an index on the other side |
| **Hash join** | Put the smaller table into memory, then read the big one once | Many rows, no index needed |
| **Merge join** (PostgreSQL) | Walk through two sorted lists together | Both sides already sorted |

So the rule is: **an index on every foreign key**. MySQL creates it by itself. **PostgreSQL doesn't**, you must do it.

### Common mistakes

- *"Joins are slow."* → A join over an index for 20 rows takes less than a millisecond. 20 single queries from your code take far longer
- A missing `ON` (or `FROM a, b`) → every row with every row: 1,000 × 1,000 = 10 lakh rows
- `SELECT DISTINCT` to hide double rows → find the join that multiplies

________________________________________________________________________________

## Grouping

**The problem:** "How much did we sell for each status?" needs one answer for each group, not one for each row.

```sql
SELECT status, COUNT(*) AS orders, SUM(total) AS money
FROM orders
GROUP BY status
ORDER BY money DESC;
```

| status | orders | money |
|---|---|---|
| PAID | 6 | 11013.00 |
| NEW | 2 | 2096.00 |
| CANCELLED | 1 | 1799.00 |
| SHIPPED | 1 | 1499.00 |

**Several numbers in one pass.** A dashboard with three numbers doesn't need three queries:

```sql
SELECT COUNT(*)                                            AS all_orders,
       SUM(CASE WHEN status = 'PAID' THEN total ELSE 0 END) AS paid_money,
       SUM(CASE WHEN status = 'CANCELLED' THEN 1 ELSE 0 END) AS cancelled
FROM orders;                                               -- 10, 11013.00, 1
```

**By month:**

```sql
-- MySQL
SELECT DATE_FORMAT(created_at, '%Y-%m') AS month, COUNT(*) AS orders, ROUND(AVG(total), 2) AS average
FROM orders WHERE status <> 'CANCELLED' GROUP BY month ORDER BY month;
```

```sql
-- PostgreSQL
SELECT to_char(created_at, 'YYYY-MM') AS month, COUNT(*) AS orders, ROUND(AVG(total), 2) AS average
FROM orders WHERE status <> 'CANCELLED' GROUP BY month ORDER BY month;
```

| | `WHERE` | `HAVING` |
|---|---|---|
| Filters | Rows, before grouping | Groups, after grouping |
| Can use an index | Yes | No |
| Example | `status = 'PAID'` | `COUNT(*) > 5` |

**One rule:** every column after `SELECT` is either in `GROUP BY` or inside a function like `SUM`. Otherwise the database wouldn't know which of the many values to show, and it says so with an error.

### Common mistakes

- A row filter in `HAVING` → groups everything first, then throws it away. Put it in `WHERE`
- The average of averages → wrong when the groups have different sizes. Add up the money and the orders, then divide

________________________________________________________________________________

## Subqueries and CTEs

**The problem:** some questions need a first answer before the second question. "Orders above the average": what's the average?

```sql
SELECT id, total FROM orders
WHERE total > (SELECT AVG(total) FROM orders)
ORDER BY total DESC;                        -- 6, 2, 5, 9, 4  (the average is 1640.70)
```

**A CTE gives a step a name,** so you read it from top to bottom like code. Who spent more than the average customer?

```sql
WITH spent AS (
  SELECT customer_id, SUM(total) AS money
  FROM orders
  WHERE status <> 'CANCELLED'
  GROUP BY customer_id
)
SELECT c.name, s.money
FROM spent s
JOIN customers c ON c.id = s.customer_id
WHERE s.money > (SELECT AVG(money) FROM spent)
ORDER BY s.money DESC;                      -- Asha 4867, Ravi 4697
```

**`EXISTS` asks "is there at least one?"** and stops at the first. Who bought electronics, and not how often:

```sql
SELECT c.name FROM customers c
WHERE EXISTS (
  SELECT 1
  FROM orders o
  JOIN order_items i ON i.order_id = o.id
  JOIN products p    ON p.id = i.product_id
  WHERE o.customer_id = c.id AND p.category = 'electronics'
)
ORDER BY c.id;                              -- Asha, Ravi, Meera, John
```

**A tree of unknown depth** needs a recursive CTE. Everybody below Arjun:

```sql
WITH RECURSIVE team AS (
  SELECT id, name, 0 AS level FROM employees WHERE name = 'Arjun'
  UNION ALL
  SELECT e.id, e.name, t.level + 1
  FROM employees e JOIN team t ON e.manager_id = t.id
)
SELECT name, level FROM team ORDER BY level, name;   -- Arjun 0, Dev 1, Sara 1, Tara 2
```

**How to decide:**

| You want | Use |
|---|---|
| Columns from both tables | `JOIN` |
| Only "is there one?" | `EXISTS` |
| Only "is there none?" | `NOT EXISTS` |
| One number to compare with | A subquery in brackets |
| More than two steps | A CTE for each step |
| Two lists under each other | `UNION ALL`. Plain `UNION` also removes doubles, and that costs time |

### Common mistakes

- A `JOIN` only to check for existence, then `DISTINCT` against the doubles → `EXISTS`
- A subquery in the `SELECT` line that runs again for every row → join once to a grouped CTE

________________________________________________________________________________

## Window Functions

**The problem:** `GROUP BY` presses many rows into one. Sometimes you need the rank or the running total **and** every row.

```sql
SELECT department, name, salary,
       DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS place
FROM employees
WHERE department IN ('engineering', 'sales')
ORDER BY department, place, name;
```

| department | name | salary | place |
|---|---|---|---|
| engineering | Arjun | 180000 | 1 |
| engineering | Dev | 150000 | 2 |
| engineering | Sara | 150000 | 2 |
| engineering | Tara | 120000 | 3 |
| sales | Vik | 145000 | 1 |
| sales | Imran | 140000 | 2 |
| sales | Lena | 90000 | 3 |

`PARTITION BY` is the group, `ORDER BY` the order inside it. Three ways to count when two people are equal:

| Salary | `ROW_NUMBER` | `RANK` | `DENSE_RANK` |
|---|---|---|---|
| 180000 | 1 | 1 | 1 |
| 150000 | 2 | 2 | 2 |
| 150000 | 3 | 2 | 2 |
| 120000 | 4 | 4 | 3 |

**The newest row of each group,** the most useful pattern of all. The latest order of each customer:

```sql
SELECT customer_id, id, total
FROM (
  SELECT o.*, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC) AS n
  FROM orders o
) numbered
WHERE n = 1
ORDER BY customer_id;                       -- orders 6, 10, 9, 5, 7
```

**A running total, and the row before:**

```sql
SELECT id, total,
       SUM(total) OVER (ORDER BY created_at)         AS so_far,
       total - LAG(total) OVER (ORDER BY created_at) AS difference
FROM orders
WHERE status = 'PAID'
ORDER BY created_at;                        -- so_far: 170, 2669, 5167, 8365, 9165, 11013
```

**How to decide:** should many rows become one? `GROUP BY`. Should every row stay and get an extra number? A window function.

**The second highest salary** (asked in many interviews):

```sql
SELECT DISTINCT salary
FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS place FROM employees) ranked
WHERE place = 2;                            -- 180000
```

### Common mistakes

- `WHERE n = 1` in the same query as `ROW_NUMBER()` → windows are calculated after `WHERE`. Put it one level outside
- `RANK` for "the first three" with equal values → you may get more or fewer than three. Choose the function on purpose

________________________________________________________________________________

## Views, Procedures and Triggers

**The problem:** the same long query sits in five places. Or something must happen with every change, no matter who makes it.

| | What it is | Good for | Careful |
|---|---|---|---|
| **View** | A saved query. It runs again each time | Hiding a hard join, showing only some columns | It isn't faster |
| **Materialized view** (PostgreSQL) | A saved **result** | Slow reports | Old until you refresh it |
| **Stored procedure** | Code inside the database | Many steps close to the data | Hard to test, to review and to move |
| **Trigger** | Code that runs by itself on a change | An audit trail | Invisible for everybody who reads the app |

```sql
CREATE VIEW open_orders AS
SELECT o.id, c.name, o.total, o.created_at
FROM orders o JOIN customers c ON c.id = o.customer_id
WHERE o.status IN ('NEW', 'PAID');

SELECT COUNT(*) FROM open_orders;           -- 8
```

```sql
-- PostgreSQL
CREATE MATERIALIZED VIEW sales_by_day AS
SELECT DATE(created_at) AS day, SUM(total) AS money FROM orders GROUP BY DATE(created_at);

CREATE UNIQUE INDEX ON sales_by_day (day);
REFRESH MATERIALIZED VIEW CONCURRENTLY sales_by_day;    -- readers aren't blocked
```

**How to decide:** rules about **data** go into constraints. Rules of the **business** go into the app, where tests, reviews and versions are. Triggers only for things that must never be forgotten, like an audit trail.

### Common mistakes

- *"We put it in a view to make it faster."* → A view is only a name. You need an index or a saved result
- Five triggers that call each other → one `UPDATE` takes a second and nobody knows why

________________________________________________________________________________

## Practice: 20 Tasks

Write the query first, then open the answer. All of them use the practice shop.

**1.** Customers from Pune, A to Z.

<details>
<summary>Show answer</summary>

Result: Kabir, Ravi

```sql
SELECT name FROM customers WHERE city = 'Pune' ORDER BY name;
```

</details>

**2.** Products that cost less than ₹ 100, or are sold out.

<details>
<summary>Show answer</summary>

Result: Keyboard, Notebook, Pen

```sql
SELECT name, price, stock FROM products
WHERE price < 100 OR stock = 0
ORDER BY name;
```

</details>

**3.** The three most expensive products.

<details>
<summary>Show answer</summary>

Result: Headphones, Keyboard, Backpack

```sql
SELECT name, price FROM products ORDER BY price DESC LIMIT 3;
```

</details>

**4.** How many orders came in during May 2026?

<details>
<summary>Show answer</summary>

Result: 4

```sql
SELECT COUNT(*) FROM orders
WHERE created_at >= '2026-05-01' AND created_at < '2026-06-01';
```

</details>

**5.** Customers who never ordered.

<details>
<summary>Show answer</summary>

Result: Kabir

```sql
SELECT c.name FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
```

</details>

**6.** Products nobody ever ordered.

<details>
<summary>Show answer</summary>

Result: Desk lamp

```sql
SELECT p.name FROM products p
WHERE NOT EXISTS (SELECT 1 FROM order_items i WHERE i.product_id = p.id);
```

</details>

**7.** Money for each category, without cancelled orders.

<details>
<summary>Show answer</summary>

Result: electronics 9593, bags 2998, home 1047, stationery 970

```sql
SELECT p.category, SUM(i.quantity * i.unit_price) AS money
FROM order_items i
JOIN orders o   ON o.id = i.order_id
JOIN products p ON p.id = i.product_id
WHERE o.status <> 'CANCELLED'
GROUP BY p.category
ORDER BY money DESC;
```

</details>

**8.** The customer who spent the most, without cancelled orders.

<details>
<summary>Show answer</summary>

Result: Asha, 4867

```sql
SELECT c.name, SUM(o.total) AS money
FROM orders o JOIN customers c ON c.id = o.customer_id
WHERE o.status <> 'CANCELLED'
GROUP BY c.id, c.name
ORDER BY money DESC
LIMIT 1;
```

</details>

**9.** Number of orders and number of different customers, in one query.

<details>
<summary>Show answer</summary>

Result: 10 orders, 5 customers

```sql
SELECT COUNT(*) AS orders, COUNT(DISTINCT customer_id) AS customers FROM orders;
```

</details>

**10.** Cities with more than one customer.

<details>
<summary>Show answer</summary>

Result: Kolkata 2, Pune 2

```sql
SELECT city, COUNT(*) AS customers FROM customers
WHERE city IS NOT NULL
GROUP BY city
HAVING COUNT(*) > 1
ORDER BY city;
```

</details>

**11.** What's the stock of each category worth?

<details>
<summary>Show answer</summary>

Result: electronics 52950, bags 37475, home 34425, stationery 17000

```sql
SELECT category, SUM(price * stock) AS worth FROM products
GROUP BY category
ORDER BY worth DESC;
```

</details>

**12.** Every employee with the name of the manager. The boss must be in the list.

<details>
<summary>Show answer</summary>

Result: 9 rows, Nila without a manager

```sql
SELECT e.name, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id
ORDER BY e.id;
```

</details>

**13.** Who earns more than their own manager?

<details>
<summary>Show answer</summary>

Result: Vik (145000), Imran has 140000

```sql
SELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary
FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary;
```

</details>

**14.** The second most expensive product, without `LIMIT`.

<details>
<summary>Show answer</summary>

Result: Keyboard

```sql
SELECT name FROM (
  SELECT name, DENSE_RANK() OVER (ORDER BY price DESC) AS place FROM products
) ranked
WHERE place = 2;
```

</details>

**15.** The best paid person of each department.

<details>
<summary>Show answer</summary>

Result: Arjun, Nila, Vik, Zoya

```sql
SELECT department, name, salary FROM (
  SELECT e.*, RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS place
  FROM employees e
) ranked
WHERE place = 1
ORDER BY department;
```

</details>

**16.** Average salary of each department, and how far each person is from it.

<details>
<summary>Show answer</summary>

Result: Arjun is 30000 above the 150000 of engineering

```sql
SELECT name, department, salary,
       salary - AVG(salary) OVER (PARTITION BY department) AS difference
FROM employees
ORDER BY department, salary DESC, name;
```

</details>

**17.** A running total of paid money, day by day.

<details>
<summary>Show answer</summary>

Result: 170, 2669, 5167, 8365, 9165, 11013

```sql
SELECT day, SUM(money) OVER (ORDER BY day) AS so_far
FROM (
  SELECT DATE(created_at) AS day, SUM(total) AS money
  FROM orders WHERE status = 'PAID' GROUP BY DATE(created_at)
) days
ORDER BY day;
```

</details>

**18.** For each order: which number is it for this customer (first, second, ...)?

<details>
<summary>Show answer</summary>

Result: Order 6 is the third order of customer 1

```sql
SELECT id, customer_id,
       ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at) AS order_number
FROM orders
ORDER BY customer_id, order_number;
```

</details>

**19.** Orders that contain both a Notebook and a Pen.

<details>
<summary>Show answer</summary>

Result: 1 (Asha), 8 (Ravi)

```sql
SELECT o.id, c.name
FROM orders o
JOIN customers c   ON c.id = o.customer_id
JOIN order_items i ON i.order_id = o.id
JOIN products p    ON p.id = i.product_id
WHERE p.name IN ('Notebook', 'Pen')
GROUP BY o.id, c.name
HAVING COUNT(DISTINCT p.id) = 2
ORDER BY o.id;
```

</details>

**20.** Put the items of all cancelled orders back into stock, with one `UPDATE`.

<details>
<summary>Show answer</summary>

Result: Keyboard goes from 0 to 1

```sql
UPDATE products
SET stock = stock + (
  SELECT SUM(i.quantity)
  FROM order_items i JOIN orders o ON o.id = i.order_id
  WHERE o.status = 'CANCELLED' AND i.product_id = products.id
)
WHERE id IN (
  SELECT i.product_id
  FROM order_items i JOIN orders o ON o.id = i.order_id
  WHERE o.status = 'CANCELLED'
);
```

</details>

________________________________________________________________________________

# Part 2: Designing Tables

Good tables make the queries easy and wrong data impossible. Bad tables can't be repaired by any index.

## From Words to Tables

**The problem:** you get a description in normal sentences, and you have to turn it into tables.

1. **Underline the nouns.** Customer, order, product. Each thing with its own life is a table.
2. **For each pair, ask in both directions:** "Can one have many?" One customer, many orders. One order, many products, and one product in many orders.
3. **Give each table its facts.** Only facts about **that** thing.
4. **Write down the five most common questions** of the app and check that each one can be answered.
5. **Write the rules in words** ("stock never goes below zero") and turn each into a constraint.

| Relation | Example | How to build it |
|---|---|---|
| **One to many** | A customer has many orders | The ID goes to the "many" side: `orders.customer_id` |
| **Many to many** | Orders and products | A table in the middle: `order_items` with both IDs |
| **One to one** | A user and their profile | Usually just one table. Two, when one part is big, secret or rarely read |

The table in the middle often gets facts of its own. `quantity` and `unit_price` belong neither to the order nor to the product, only to the pair.

**How to decide: a table of its own, or only a column?** A table, if the thing has a life of its own: somebody opens it alone, it changes alone, several others point to it, or there can be many of them. Otherwise a column. The city of a customer is a column, until the app has to know something **about** the city.

**Try it yourself:** "Patients book appointments with doctors. A doctor works in several clinics. Each appointment is at one clinic and has one status. A doctor can't have two appointments at the same time."

<details>
<summary>Show answer</summary>

- `patients`, `doctors`, `clinics`
- `doctor_clinics (doctor_id, clinic_id)`: many to many
- `appointments (id, patient_id, doctor_id, clinic_id, starts_at, status)`
- The rule: `UNIQUE (doctor_id, starts_at)`. Cancelled appointments must not block the time, so the rule may only count the live ones (see [Patterns](#patterns-you-meet-in-every-project))
- Common questions: the day of a doctor → index on `(doctor_id, starts_at)`, which the unique rule already gives you. The history of a patient → index on `(patient_id, starts_at)`

</details>

### Common mistakes

- `product1, product2, product3` as columns → a fourth product needs a new column. Use a table in the middle
- A list in one cell (`'12,15,18'`) → can't be joined, checked or indexed. Same answer
- Starting with the screens → screens change every month. Start with the things and the rules

________________________________________________________________________________

## Keys and IDs

**The problem:** every row needs a name that's unique, never changes and is cheap to look up. In a big system this is a decision you keep for years.

| Word | Meaning |
|---|---|
| **Primary key** | Names a row. Unique, never `NULL`, never changes |
| **Foreign key** | Points at the primary key of another table |
| **Natural key** | A value from real life: email, ISBN, PAN |
| **Surrogate key** | An ID you made up |
| **Composite key** | Several columns together: `(order_id, product_id)` |

**Use an ID you made up.** Emails change, phone numbers move to new owners, and government numbers are private. Keep the natural key as a `UNIQUE` column.

**Which kind of ID?** Measured with 10 lakh rows in MySQL, with less memory than the table needs, and 20 lakh in PostgreSQL:

| | Number that counts up | UUID v7 | UUID v4 |
|---|---|---|---|
| Looks like | `4711` | `01a29159-64ce-77f6-8814-…` | `4b3a7f5c-3e69-4140-a12d-…` |
| Size | 8 bytes | 16 bytes | 16 bytes |
| In order of time | Yes | Yes | **No, random** |
| Can be made on a phone or on many servers | No | Yes | Yes |
| What a stranger learns from it | How many rows you have, and the next ID | When the row was made | Nothing |
| MySQL, time to insert | 9.6 s | 12.5 s | **450 s** |
| MySQL, size of the table | 141 MB | 148 MB | 239 MB |
| PostgreSQL, time / size of the key's index | 5.4 s / 43 MB | 8.5 s / 60 MB | 12.9 s / 76 MB |

**Why v4 is so bad in MySQL:** the table is stored in the order of its primary key. A number or a v7 always goes to the end. A random v4 goes somewhere into the middle, each time to another page, and that page must first be fetched from disk. While everything fits in memory, you don't notice (19 s instead of 9). The day it doesn't, inserts become 40 times slower.

**How to decide:**

| Situation | Choose |
|---|---|
| Normal app with one database | `BIGINT` that counts up |
| The ID appears in links, and strangers shouldn't guess or count | Keep the number inside, add a random `public_id` column |
| The ID must exist before the server is reached (offline app, many writers) | **UUID v7** |
| Many shards, and 8 bytes matter | A **Snowflake** ID: time + machine number + counter, in one `BIGINT` |

```sql
-- PostgreSQL 18
CREATE TABLE invoices (
  id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  public_id UUID   NOT NULL UNIQUE DEFAULT gen_random_uuid(),   -- for links
  order_id  BIGINT NOT NULL REFERENCES orders (id)
);

SELECT uuidv7();                                                -- a UUID in order of time
```

```sql
-- MySQL
CREATE TABLE invoices (
  id        BIGINT     AUTO_INCREMENT PRIMARY KEY,
  public_id BINARY(16) NOT NULL UNIQUE,                         -- made by the app
  order_id  BIGINT     NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders (id)
);
```

### Common mistakes

- Email as the primary key → it changes, and then every table that points at it must change too
- UUID as `CHAR(36)` in MySQL → `BINARY(16)`. Every other index of that table contains the key again
- *"There are gaps in my IDs: 5, 6, 9."* → Normal. A rolled back insert keeps its number. Never use the ID as an invoice number that must have no gaps
- *"The ID is hard to guess, so it's safe."* → It isn't a permission. Check on the server whether **this** user may see **this** row

________________________________________________________________________________

## Rules the Database Checks for You

**The problem:** your code checks the rules. Then somebody runs a script, a second service writes to the same table, or two requests come at the same moment. Months later you find orders without customers.

A **constraint** is a rule inside the database. Nobody gets past it.

| Rule in words | Constraint |
|---|---|
| Every customer has a name | `name VARCHAR(100) NOT NULL` |
| One account for each email | `UNIQUE (email)` |
| Stock never goes below zero | `CHECK (stock >= 0)` |
| A product appears once in an order | `PRIMARY KEY (order_id, product_id)` |
| An order belongs to a real customer | `FOREIGN KEY (customer_id) REFERENCES customers (id)` |
| Only these four words | `CHECK (status IN ('NEW', 'PAID', 'SHIPPED', 'CANCELLED'))` |

**What happens to the children when the parent is deleted?**

| `ON DELETE` | Effect | Use it for |
|---|---|---|
| `RESTRICT` or nothing | The delete is refused | Customers with orders |
| `CASCADE` | The children are deleted too | Items of an order |
| `SET NULL` | The children stay, and forget the parent | Posts of a deleted user |

**The database says no. What does your app do?** Catch that one error and turn it into a clear answer (409, "this email is already used"):

| Broken rule | MySQL | PostgreSQL |
|---|---|---|
| Unique | `1062` (`ER_DUP_ENTRY`) | `23505` |
| Foreign key | `1452`, `1451` | `23503` |
| Check | `3819` | `23514` |

In Spring the first one arrives as `DuplicateKeyException`, the others as `DataIntegrityViolationException`. In Sequelize they're `UniqueConstraintError`, `ForeignKeyConstraintError` and `DatabaseError`.

Checking first in code is still nice for a friendly message. But only the constraint is **sure**, because two requests can both check before either one writes.

**A trap in MySQL 8:** this short form is accepted and **silently ignored** (MySQL 9 takes it seriously). In the lab it stored an order number that doesn't exist:

```sql
-- MySQL
CREATE TABLE notes_wrong (order_id BIGINT REFERENCES orders (id));
INSERT INTO notes_wrong VALUES (99999);              -- accepted!

CREATE TABLE notes_right (order_id BIGINT, FOREIGN KEY (order_id) REFERENCES orders (id));
```

**A rule PostgreSQL can check and others can't:** no two bookings of one room may overlap.

```sql
-- PostgreSQL
CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE TABLE bookings (
  id      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  room_id BIGINT    NOT NULL,
  during  TSTZRANGE NOT NULL,
  EXCLUDE USING gist (room_id WITH =, during WITH &&)
);
INSERT INTO bookings (room_id, during) VALUES (101, '[2026-12-24 12:00, 2026-12-26 11:00)');
```

**How to decide:** every rule you can write as a constraint becomes one. Leave foreign keys out only with a measured reason, for example across shards, where they can't work.

### Common mistakes

- *"Foreign keys are slow."* → Each insert looks up one row by its key. Finding and repairing orphan rows by hand is slow
- `CASCADE` everywhere → deleting one customer quietly deletes three years of orders
- Constraints added after two years → the old rows already break them. Clean up first, then add

________________________________________________________________________________

## Normalization

**The problem:** the same fact in two places will disagree one day. Here's an order list kept as one sheet:

| order | customer | email | city | products |
|---|---|---|---|---|
| 1 | Asha | asha@example.com | Kolkata | 2 × Notebook, 5 × Pen |
| 2 | Ravi | ravi@example.com | Pune | 1 × Headphones |
| 3 | Asha | asha@example.com | Kolkata | 1 × Backpack |

- **Change:** Asha moves to Delhi. Forget one row, and she lives in two cities.
- **Add:** a new customer without an order has no row to live in.
- **Delete:** remove order 2, and Ravi is gone too.
- **Ask:** how many pens did we sell? The answer is hidden in a text.

Normalization means: **each fact has exactly one home.**

| Step | Rule | In plain words | Fix in the example |
|---|---|---|---|
| **1NF** | One value in each cell | No lists in a cell, no `phone1, phone2` | One row for each product: `order_items` |
| **2NF** | Every column depends on the **whole** key | In `order_items (order_id, product_id)` the product's name depends only on half of the key | Name and price move to `products` |
| **3NF** | Columns depend on the key and on **nothing else** | Email and city depend on the customer, not on the order | They move to `customers` |
| **BCNF** | Whatever decides another column is itself a key | A rare corner of 3NF | Nothing to do here |

An easy way to remember it: a column must tell something about **the key, the whole key, and nothing but the key**.

The result is the practice shop: `customers`, `products`, `orders`, `order_items`. Asha's city is stored once.

**How to decide:** go to 3NF for everything an app writes. Copy data only on purpose, as in the next topic.

### Common mistakes

- *"Normalized tables need too many joins, so they're slow."* → Joins over indexed keys are cheap. Measure before you merge tables
- A table for everything, even for "Mr" and "Ms" → a short fixed list is a `CHECK`

________________________________________________________________________________

## Breaking the Rule on Purpose

**The problem:** sometimes the clean answer is too slow. A page with 50 posts counts the comments of each one. A dashboard adds up 20 lakh orders whenever somebody opens it.

**Denormalization** stores a copy or a result on purpose:

| Copy | Why it's worth it | How it stays right |
|---|---|---|
| `order_items.unit_price` | It's the price on **that day**. This isn't even a copy, it's history | It never changes |
| `orders.total` | Lists don't have to open the items | Written in the same transaction as the items |
| `posts.comment_count` | No counting for each post | `+ 1` in the same transaction, and a nightly check |
| `daily_sales` | The dashboard needs 4 ms instead of **8 seconds** | A job recalculates today and yesterday every five minutes |

The last line is measured, with 20 lakh orders in MySQL. 18 lakh rows became 1,042:

```sql
CREATE TABLE daily_sales (
  day    DATE PRIMARY KEY,
  orders INT            NOT NULL,
  money  DECIMAL(14, 2) NOT NULL
);

INSERT INTO daily_sales (day, orders, money)
SELECT DATE(created_at), COUNT(*), SUM(total)
FROM orders
WHERE status <> 'CANCELLED'
GROUP BY DATE(created_at);
```

**How to decide.** Four questions, and you need an answer to all of them:

1. Did you **measure** that the clean way is too slow, with the right index?
2. Who keeps the copy right, and in the same transaction?
3. How would you **notice** that it's wrong?
4. Can you **rebuild** it from the real data at any time?

### Common mistakes

- A counter updated in three places of the code → one place, or a job that recalculates
- Copying the customer's name into every order "for speed" → then the copy must be changed in 500 rows. The join was cheaper
- Forgetting `unit_price` → you change a price today, and all old invoices change with it

________________________________________________________________________________

## Patterns You Meet in Every Project

**The problem:** the same small design questions come back in every app. Here's one good answer for each.

**1. Who and when.** Every table gets `created_at` and `updated_at`. MySQL can keep the second one by itself (`ON UPDATE CURRENT_TIMESTAMP`). In PostgreSQL the app or a trigger does it.

**2. Delete, but keep it** ("soft delete"). A `deleted_at` column instead of a real delete. The price: every query needs `WHERE deleted_at IS NULL`, and unique rules must ignore deleted rows:

```sql
-- PostgreSQL
ALTER TABLE customers ADD COLUMN deleted_at TIMESTAMPTZ;
ALTER TABLE customers DROP CONSTRAINT customers_email_key;
CREATE UNIQUE INDEX one_live_email ON customers (email) WHERE deleted_at IS NULL;
```

```sql
-- MySQL: a unique index ignores NULL, so deleted rows get a NULL
ALTER TABLE customers
  ADD COLUMN deleted_at DATETIME,
  ADD COLUMN live_email VARCHAR(255) AS (IF(deleted_at IS NULL, email, NULL)),
  DROP INDEX email,
  ADD UNIQUE (live_email);
```

Use it when people want an undo button. For old data, an archive table is cleaner. And when a person asks you to delete their data, the law usually means a **real** delete.

**3. Status with a history.** `orders.status` says what is now. A second table says how it got there. Write both in one transaction:

```sql
CREATE TABLE order_status_history (
  order_id   BIGINT       NOT NULL,
  status     VARCHAR(20)  NOT NULL,
  changed_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,      -- better: DATETIME (MySQL), TIMESTAMPTZ (PostgreSQL)
  changed_by VARCHAR(100) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders (id)
);
```

**4. Fields that are different for each row.** Headphones have battery hours, a backpack has litres. A JSON column holds the extras, and the common fields stay real columns:

```sql
-- PostgreSQL
ALTER TABLE products ADD COLUMN details JSONB NOT NULL DEFAULT '{}';
UPDATE products SET details = '{"color": "black", "battery_hours": 30}' WHERE id = 4;

CREATE INDEX idx_products_color ON products ((details ->> 'color'));
SELECT name FROM products WHERE details ->> 'color' = 'black';       -- Headphones
```

```sql
-- MySQL: a calculated column can have an index
ALTER TABLE products ADD COLUMN details JSON;
UPDATE products SET details = '{"color": "black", "battery_hours": 30}' WHERE id = 4;

ALTER TABLE products
  ADD COLUMN color VARCHAR(30) AS (details ->> '$.color'),
  ADD INDEX idx_products_color (color);
SELECT name FROM products WHERE color = 'black';                     -- Headphones
```

As soon as you filter, join or check a field all the time, make it a real column.

**5. A tree** (categories, comments, managers). `parent_id` in the same table, read with a [recursive CTE](#subqueries-and-ctes).

**6. Files.** The file goes to file storage (S3). The table keeps the place, the size, the type and who may see it.

**7. Time zones.** Store moments in UTC and turn them into local time on the screen. One exception: an appointment in the future ("9:00 in Kolkata") is stored as local time **plus** the zone, because the rules of a zone can change until then.

**8. Who changed what** (audit). A table that only grows: time, user, table, row, old and new value. Nobody gets the right to change it.

### Common mistakes

- Everything in one JSON column → no rules, no types, big updates. JSON is for the **rest**, not for the core
- `is_deleted`, `is_paid`, `is_shipped`, `is_cancelled` → four yes/no columns allow 16 combinations, most of them nonsense. One `status`

________________________________________________________________________________

# Part 3: Making It Fast

Almost every "the database is slow" ends here: a missing index, too many rows, or too many queries. The measured numbers come from a table with 20 lakh orders (`big_orders` in the lab).

## What Happens to a Query

**The problem:** without a picture of the inside, speed looks like luck.

```mermaid
flowchart LR
    Q["SELECT ..."] --> P["Parser<br/>is it valid?"]
    P --> O["Optimizer<br/>which way is cheapest?"]
    O --> E["Executor<br/>does the work"]
    E <--> B["Memory<br/>buffer pool"]
    B <-->|"page by page"| D[("Disk")]
```

**1. Everything is a page.** A database never reads one row. It reads a page full of rows: 16 KB in MySQL, 8 KB in PostgreSQL. So speed means: **how few pages must be touched?**

| Where the page is | Time to get it (roughly) |
|---|---|
| In memory | 0.0001 ms |
| On an SSD | 0.1 ms, a thousand times longer |
| A round trip over the network to the server | 0.5 ms |

**2. Memory keeps the hot pages.** It's the most important setting of a server, and the default is tiny (128 MB):

| | Setting | On a server only for the database |
|---|---|---|
| MySQL | `innodb_buffer_pool_size` | About 75% of the memory |
| PostgreSQL | `shared_buffers` | About 25%. The operating system's cache does the rest |

**3. The optimizer guesses.** It knows statistics (how many rows, how many different values) and picks the cheapest way. With old statistics it picks badly. `ANALYZE` refreshes them.

**4. A change goes to the log first.** `COMMIT` writes a short note into a log on disk (**WAL** in PostgreSQL, **redo log** in MySQL) and only then says OK. The big data pages follow later. After a crash the database replays the log. That's why a commit costs one real disk write, and why 1,000 commits cost 1,000 of them.

### Common mistakes

- *"The server has 64 GB, so the database uses 64 GB."* → Only if you told it to
- *"The second run was fast, so it's fixed."* → The pages were in memory by then. Look at the plan, not only at the clock

________________________________________________________________________________

## How an Index Works

**The problem:** to find the orders of one customer, the database must read all 20 lakh rows: **352 ms** in MySQL. With an index it reads a handful of pages: **0.1 ms**.

An index is a sorted copy of one or more columns, with a pointer to the row. It's built as a flat tree (a **B+ tree**), like the signs in a big library: hall, shelf, book.

```mermaid
flowchart TD
    R["Root page<br/>1 to 33,000<br/>33,001 to 66,000<br/>..."] --> A["Branch page<br/>4,001 to 4,300<br/>4,301 to 4,600<br/>..."]
    R --> B["Branch page<br/>33,001 to 33,300<br/>..."]
    A --> L1["Leaf page<br/>4241 → its rows<br/>4242 → its rows<br/>..."]
    A --> L2["Leaf page<br/>4301 → its rows<br/>..."]
```

One page holds hundreds of entries, so the tree is very flat. With 400 on each page, three levels reach 400 × 400 × 400 = **6.4 crore rows**, and four levels reach billions. Finding one row in 1,000 or in 1 crore takes nearly the same time.

The leaves are sorted and linked, so an index also helps with ranges, with `ORDER BY`, and with the smallest and the biggest value.

**Where's the rest of the row?** This is the biggest difference between the two databases:

| | MySQL (InnoDB) | PostgreSQL |
|---|---|---|
| The table itself | **Is** the tree of the primary key | A heap: a row goes wherever there's space |
| Another index points to | The **primary key**. So: a second search | The exact place of the row |
| What follows | Finding by primary key is fastest. A big key makes every index big. A random key is a disaster | All indexes are equal |

**What an index costs.** Every `INSERT`, `DELETE` and many `UPDATE`s must also change every index. Inserting 10 lakh rows with random values:

| Extra indexes | Time |
|---|---|
| 0 | 13 s |
| 1 | 18 s |
| 5 | **53 s** |

### Common mistakes

- *"More indexes are always better."* → Each one makes every write slower and fills the memory
- *"A small table needs an index too."* → 200 rows fit into a few pages. Reading them all is fine

________________________________________________________________________________

## Which Index Do I Create?

**The problem:** "Put an index on every column in `WHERE`" is a common answer, and it's wrong. An index is made for a **query**, not for a column.

**The rule: first the columns with `=`, then the column you sort by or search a range in.**

```sql
SELECT id, total, created_at
FROM big_orders
WHERE customer_id = 4242
ORDER BY created_at DESC
LIMIT 10;

CREATE INDEX idx_customer_time ON big_orders (customer_id, created_at);
```

Think of a phone book, sorted by last name, then first name:

| You look for | Does the book help? |
|---|---|
| Last name = Roy | Yes |
| Last name = Roy **and** first name = Asha | Yes |
| First name = Asha | No. The Ashas are everywhere |
| Last name from B to D **and** first name = Asha | Only for the first part |

So an index on `(a, b, c)` helps for `a`, for `a, b` and for `a, b, c`. It hardly helps for `b` alone. The order matters a lot. "New orders since January", the same two columns:

| Index | MySQL | PostgreSQL |
|---|---|---|
| `(created_at, status)`: range first | 111 ms | 24 ms |
| `(status, created_at)`: `=` first | **3.8 ms** | **0.9 ms** |

**Kinds of indexes:**

| Kind | For | MySQL | PostgreSQL |
|---|---|---|---|
| **B-tree** | Nearly everything | Yes | Yes |
| **Unique** | A rule, and speed | Yes | Yes |
| **Covering** | The whole answer is in the index, the table isn't opened | Add the column at the end | `INCLUDE (total)` |
| **Partial** | Only the rows you ask for | No | `WHERE status = 'NEW'` |
| **On a calculation** | `LOWER(email)` | `((LOWER(email)))` | `(LOWER(email))` |
| **Words in a text** | Search | `FULLTEXT` | `GIN` on a `tsvector` |
| **Part of a word** | `LIKE '%abc%'` | `FULLTEXT` with `ngram` | `GIN` with `pg_trgm` |
| **Place** | "Near me" | `SPATIAL` | `GiST` (PostGIS) |
| **Huge and sorted by time** | Logs | Partitions | `BRIN`, very small |

A partial index is a hidden gem. Only 1% of the orders are new:

```sql
-- PostgreSQL
CREATE INDEX idx_new_orders ON big_orders (created_at) WHERE status = 'NEW';   -- 456 KB instead of 13 MB
```

**How to decide,** in this order:

1. Is the query slow **and** does it run often?
2. Does it want only a small part of the table? Above roughly 10%, reading everything is faster.
3. Which columns have `=`? Which one has a range or the sort?
4. Is there already an index that starts with these columns? Then make it longer instead of adding one.
5. Create it, and look at `EXPLAIN`. Not used? Remove it.

**On a live system** the creation must not block writes. MySQL does it online by default. In PostgreSQL you ask for it:

```sql
-- PostgreSQL
CREATE INDEX CONCURRENTLY idx_total ON big_orders (total);
```

**Find indexes nobody uses:**

```sql
-- MySQL
SELECT object_name, index_name FROM sys.schema_unused_indexes WHERE object_schema = 'shop';
SELECT table_name, redundant_index_name, dominant_index_name FROM sys.schema_redundant_indexes;
```

```sql
-- PostgreSQL
SELECT relname, indexrelname, idx_scan FROM pg_stat_user_indexes ORDER BY idx_scan, relname;
```

MySQL counts since the last restart, PostgreSQL since the last reset, and both only on **this** server. An index may be used once a month, or only on a replica.

### Common mistakes

- One index for each column: `(a)`, `(b)`, `(c)` → one index `(a, b, c)` that fits the query
- `(a)` **and** `(a, b)` → the first one is superfluous
- An index on a yes/no column → useless when half of the rows match. See the next topics for what it can do

________________________________________________________________________________

## Reading EXPLAIN

**The problem:** you made an index. Is it used? Never guess. Ask.

`EXPLAIN` shows the plan. `EXPLAIN ANALYZE` **runs** the query and shows the plan with real times.

**MySQL,** before and after the index:

| | `type` | `key` | `rows` | `Extra` |
|---|---|---|---|---|
| Before | `ALL` | `NULL` | 1927504 | Using where; Using filesort |
| After | `ref` | `idx_customer_time` | 20 | Backward index scan |

| `type`, from bad to good | Means |
|---|---|
| `ALL` | Reads the whole table |
| `index` | Reads a whole index |
| `range` | Reads a part of an index |
| `ref` | Finds the rows with one value |
| `eq_ref`, `const` | Finds exactly one row |

In `Extra`: `Using index` is good (the table wasn't opened). `Using filesort` means it had to sort, `Using temporary` that it needed a helper table.

**PostgreSQL,** before and after. Read from the inside (the deepest line) to the outside:

```text
Limit  (actual time=100.514..100.516 rows=10)
  ->  Sort  (actual time=100.512..100.514 rows=10)
        Sort Key: created_at DESC
        ->  Seq Scan on big_orders  (actual time=3.883..100.473 rows=20)
              Filter: (customer_id = 4242)
              Rows Removed by Filter: 1999980        <- read 20 lakh rows to keep 20
Execution Time: 100.552 ms

Limit  (actual time=0.059..0.151 rows=10)
  ->  Index Scan Backward using idx_customer_time on big_orders  (actual time=0.059..0.149 rows=10)
        Index Cond: (customer_id = 4242)
Execution Time: 0.183 ms
```

| In PostgreSQL | Means |
|---|---|
| `Seq Scan` | Reads the whole table. Fine for small tables |
| `Index Scan` | Index, then the row |
| `Index Only Scan` | The index was enough |
| `Bitmap Heap Scan` | Collects places from the index first, then reads the pages in order. Good for a few thousand rows |

**Four things to look for:**

1. **Many rows read, few kept** (`Rows Removed by Filter`, or `rows` in MySQL far above the result) → an index is missing.
2. **The estimate is far from the truth** (`rows=10` planned, `rows=90000` real) → run `ANALYZE`.
3. **A big sort** → an index that already has the order.
4. **`loops=5000`** → a small step done very often. Multiply the time by the loops.

### Common mistakes

- `EXPLAIN ANALYZE DELETE ...` to "just look" → it really **deletes**. Put it between `BEGIN` and `ROLLBACK`
- Reading the plan on the test server with 100 rows → small tables always get a full scan. Use real sizes

________________________________________________________________________________

## Why the Index Isn't Used

**The problem:** the index is there, and the query is still slow. It's nearly always one of these. Measured in MySQL:

| You wrote | Why it can't help | Write this | Before → after |
|---|---|---|---|
| `WHERE DATE(created_at) = '2026-05-20'` | The index is sorted by the column, not by the result of a function | `created_at >= '2026-05-20' AND created_at < '2026-05-21'` | 634 → 1.6 ms |
| `WHERE phone = 9000700000`, and `phone` is text | Every phone is turned into a number first | `phone = '9000700000'` | 36 → 0.03 ms |
| `WHERE LOWER(email) = 'a@b.com'` | A function again | An index on `LOWER(email)` | 56 → 0.03 ms |
| `WHERE email LIKE '%1000@%'` | The beginning is unknown | A search index | 51 ms, reads everything |
| The columns in the wrong order | See the phone book | `=` first | 111 → 3.8 ms |
| `WHERE a = 1 OR b = 2` | One index can't do both | Two indexes, or `UNION` | |
| `WHERE status = 'SHIPPED'` | 90% of the rows match | Nothing. Reading all is right | |

The second line is sneaky: MySQL converts quietly, PostgreSQL refuses with an error. With an ORM it happens when the column is a string and your variable is a number.

**An index can even make it slower.** The last line, measured: MySQL used the index on `status` for 18 lakh rows and jumped to the table for each of them: **2,600 ms**. Without the index: **490 ms**. So an index on a column with few values should answer only for the **rare** value.

**In PostgreSQL,** `LIKE 'abc%'` needs a special index in most databases, because the normal one is sorted by the rules of a language:

```sql
-- PostgreSQL
CREATE INDEX idx_email_start ON customers (email varchar_pattern_ops);   -- 91 ms became 0.3 ms (10 lakh rows)
```

### Common mistakes

- Forcing the index with a hint → first find out **why** the optimizer didn't take it. Often it's right
- Blaming the database before counting → the page may send 200 fast queries ([N+1](#the-n1-problem))

________________________________________________________________________________

## Fixing a Slow Page, Step by Step

**The problem:** "The orders page is slow." Don't start changing things. Follow the same path every time:

1. **Find the query.** Let the database tell you which one costs the most **in total**, not which one feels slow.
2. **Count.** How many queries does one page send? More than ten is suspicious.
3. **Explain.** `EXPLAIN ANALYZE` with real values.
4. **Fix,** the cheapest way first: ask for fewer rows → a better index → fewer columns → another shape of the query → a saved result → a cache.
5. **Measure again,** with real amounts of data.
6. **Write down** what you changed and what it brought.

```sql
-- MySQL: log everything above 0.2 seconds (from the next connection on), and list the most expensive queries
SET GLOBAL slow_query_log = ON;
SET GLOBAL long_query_time = 0.2;

SELECT query, exec_count, avg_latency, rows_examined_avg
FROM sys.statement_analysis WHERE db = 'shop' LIMIT 10;
```

```sql
-- PostgreSQL: the server must load pg_stat_statements at the start (the lab does)
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;

SELECT calls, round(mean_exec_time::numeric, 1) AS ms, rows, left(query, 60) AS query
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 10;
```

**One real path,** the last ten orders of a customer, 20 lakh rows, MySQL:

| Step | Time | 50 people a second need |
|---|---|---|
| No index | 352 ms | 17.6 seconds of work each second: **18 CPU cores** |
| Index on `(customer_id)` | 0.15 ms | Nothing you'd notice |
| Index on `(customer_id, created_at)` | 0.11 ms | The same, and no sorting for customers with 10,000 orders |

The first index did 99.9% of the work. Know when to stop.

### Common mistakes

- Buying a bigger server first → it would have helped by a factor of 2. The index helped by 3,000
- Fixing the slowest query → fix the one with the biggest **total** time. 5 ms, ten lakh times a day, beats 3 s once a night

________________________________________________________________________________

## Paging Through Millions of Rows

**The problem:** page 1 is fast, page 50,000 is slow. `OFFSET` counts and throws away everything before.

| | MySQL | PostgreSQL |
|---|---|---|
| `LIMIT 20 OFFSET 0` | 0.02 ms | 0.05 ms |
| `LIMIT 20 OFFSET 1000000` | **139 ms** | **125 ms** |
| "20 rows after ID 1000000" | 0.1 ms | 0.09 ms |

The third line is **keyset paging** (also "cursor"). You remember the last row of the page and ask for what comes after it:

```sql
SELECT id, total, created_at FROM orders
ORDER BY created_at DESC, id DESC
LIMIT 3;                                                    -- 10, 9, 8
```

```sql
-- PostgreSQL: the next page after order 8
SELECT id, total, created_at FROM orders
WHERE (created_at, id) < ('2026-05-20 15:10:00+00', 8)
ORDER BY created_at DESC, id DESC
LIMIT 3;                                                    -- 7, 6, 5
```

```sql
-- MySQL: the same, written so that it uses the index
SELECT id, total, created_at FROM orders
WHERE created_at <= '2026-05-20 15:10:00'
  AND (created_at < '2026-05-20 15:10:00' OR id < 8)
ORDER BY created_at DESC, id DESC
LIMIT 3;                                                    -- 7, 6, 5
```

The short form with brackets is also valid in MySQL, but it can't jump into the index. On 20 lakh rows it took **2,400 ms**, the long form **7 ms**.

**How to decide:**

| Situation | Use |
|---|---|
| Admin list, a few thousand rows, page numbers wanted | `OFFSET` |
| Feed, "load more", public API | Keyset |
| Reading the whole table in a job | Keyset on the ID |

**"1 to 20 of 2,000,000":** counting all rows took 150 ms. Show "more than 1,000", keep the number in a cache, or take the estimate of the database (`table_rows` in MySQL's `information_schema.tables`, `reltuples` in PostgreSQL's `pg_class`).

### Common mistakes

- Sorting only by `created_at` → two rows with the same time can appear twice or never. Always add the ID
- An export that reads page by page with `OFFSET` → gets slower with every page, and misses rows that moved meanwhile

________________________________________________________________________________

## Loading and Changing Lakhs of Rows

**The problem:** code that works for 100 rows takes 18 minutes for 1 lakh.

**Inserting 1 lakh rows,** measured:

| Way | MySQL, from Node.js | PostgreSQL, from Java |
|---|---|---|
| One by one, a commit for each | 93 rows a second: **18 minutes** | 2,679 a second: 37 s |
| One by one, one transaction | 13,875: 7 s | 25,326: 4 s |
| Batches of 1,000 | 38,388: 2.6 s | 92,799: 1.1 s |
| Batches of 5,000 | 66,138: 1.5 s | |
| The file loader (`LOAD DATA`, `COPY`) | 82,850: 1.2 s | 307,408: **0.3 s** |

Two costs explain it all: each **commit** waits for the disk, and each **statement** travels over the network.

```js
// Node.js, mysql2: many rows in one statement
for (let i = 0; i < rows.length; i += 1000) {
  await pool.query('INSERT INTO customers (name, email, city) VALUES ?', [rows.slice(i, i + 1000)]);
}
```

```java
// Java, JDBC. For PostgreSQL add ?reWriteBatchedInserts=true to the URL: twice as fast again
for (int i = 0; i < rows.size(); i++) {
    ps.setString(1, rows.get(i).name());
    ps.setString(2, rows.get(i).email());
    ps.addBatch();
    if (i % 1000 == 999) ps.executeBatch();
}
ps.executeBatch();
con.commit();
```

**A file from a human is full of mistakes.** Don't check it row by row in code. Load everything into a **staging table** where every column is plain text, and let SQL do the checks:

```sql
CREATE TABLE import_customers (
  line    INT PRIMARY KEY,
  name    VARCHAR(255),
  email   VARCHAR(255),
  city    VARCHAR(255),
  problem VARCHAR(255)
);

INSERT INTO import_customers (line, name, email, city) VALUES
  (2, 'Nisha', 'nisha@example.com', 'Pune'),
  (3, '',      'bina@example.com',  'Delhi'),
  (4, 'Omar',  'not an email',      'Delhi'),
  (5, 'Asha',  'asha@example.com',  'Delhi'),
  (6, 'Nisha', 'nisha@example.com', 'Mumbai');

UPDATE import_customers SET problem = 'name is missing'
WHERE name IS NULL OR name = '';

UPDATE import_customers SET problem = 'email looks wrong'
WHERE problem IS NULL AND email NOT LIKE '%_@_%._%';

UPDATE import_customers SET problem = 'email twice in the file'
WHERE problem IS NULL AND line NOT IN (
  SELECT first_line FROM (
    SELECT MIN(line) AS first_line FROM import_customers WHERE problem IS NULL GROUP BY email
  ) AS firsts
);

SELECT line, problem FROM import_customers WHERE problem IS NOT NULL ORDER BY line;   -- 3, 4, 6
```

The same table, filled by the file loader, the fastest way of all:

```bash
# PostgreSQL
psql shop -c "\copy import_customers (line, name, email, city) FROM 'customers.csv' CSV HEADER"

# MySQL. The server must allow it once: SET GLOBAL local_infile = ON
mysql --local-infile=1 shop -e "
  LOAD DATA LOCAL INFILE 'customers.csv' INTO TABLE import_customers
  FIELDS TERMINATED BY ',' OPTIONALLY ENCLOSED BY '\"' IGNORE 1 LINES (line, name, email, city)"
```

After the check, the good rows go over in **one** statement. Asha exists already, so her city is updated:

```sql
-- PostgreSQL
INSERT INTO customers (name, email, city)
SELECT name, email, city FROM import_customers WHERE problem IS NULL
ON CONFLICT (email) DO UPDATE SET city = EXCLUDED.city;
```

```sql
-- MySQL
INSERT INTO customers (name, email, city)
SELECT i.name, i.email, i.city FROM import_customers i WHERE i.problem IS NULL
ON DUPLICATE KEY UPDATE city = i.city;
```

**Updating lakhs of rows** works the same way: new values into a helper table, then one `UPDATE` with a join. 1 lakh rows took **0.4 s**. Only 3,000 rows one by one took 18 s.

```sql
CREATE TABLE new_prices (id BIGINT PRIMARY KEY, price DECIMAL(10, 2) NOT NULL);
INSERT INTO new_prices VALUES (1, 61.00), (2, 11.00);
```

```sql
-- MySQL
UPDATE products p JOIN new_prices n ON n.id = p.id SET p.price = n.price;
```

```sql
-- PostgreSQL
UPDATE products p SET price = n.price FROM new_prices n WHERE n.id = p.id;
```

**Deleting lakhs of rows:** in small portions, with a short pause, until nothing is left. One giant `DELETE` holds locks for a long time and leaves the replicas behind:

```sql
-- MySQL, repeat until 0 rows
DELETE FROM big_orders WHERE created_at < '2024-07-01' ORDER BY id LIMIT 10000;
```

```sql
-- PostgreSQL, repeat until 0 rows
DELETE FROM big_orders WHERE id IN (
  SELECT id FROM big_orders WHERE created_at < '2024-07-01' ORDER BY id LIMIT 10000
);
```

If you delete old data every month, use [partitions](#partitioning-one-table-in-pieces): 0.25 s instead of 5.8 s.

**Reading lakhs of rows** into your code: stream them, or page by ID. `findAll()` on 20 lakh rows fills the memory and kills the app. It's different for each driver:

| Driver | Reads in portions with |
|---|---|
| JDBC, PostgreSQL | `setFetchSize(1000)`, and auto-commit off |
| JDBC, MySQL | `setFetchSize(1000)`, and `useCursorFetch=true` in the URL |
| `mysql2` | `.stream()` |
| `pg` | `pg-query-stream` or `pg-cursor` |

**How to decide:**

| Rows | Way |
|---|---|
| Up to about 1,000 | One `INSERT` with many values |
| Up to a few lakh | Batches of 1,000 to 5,000 |
| More, or every night | `COPY` or `LOAD DATA` into a staging table |
| The whole table is new | A second table, then [swap the names](#case-2-refresh-2-crore-rows-while-the-app-runs) |

### Common mistakes

- `Promise.all` over 1 lakh inserts → takes every connection, and the rest of the app stands still
- One transaction for 1 crore rows → fine until it fails at the end. Then all the work is lost, and MySQL needs even longer to undo it. Commit in portions you can repeat
- Creating the indexes first → for a new, empty table it's faster to load first and create the indexes after that

________________________________________________________________________________

# Part 4: Many Users at Once

Code that's perfect for one user can sell the same seat twice. This part is the one an AI gets wrong most often, because the mistake never shows in a test with one user.

## Transactions and ACID

**The problem:** an order needs three writes: take the stock, save the order, save its items. The server crashes after the first one. Stock is gone, and nobody ordered anything.

A **transaction** makes many writes one: all of them happen, or none.

```sql
START TRANSACTION;
UPDATE products SET stock = stock - 2 WHERE id = 7 AND stock >= 2;
INSERT INTO orders (id, customer_id, status, total) VALUES (900, 1, 'NEW', 1398.00);
INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (900, 7, 2, 699.00);
COMMIT;                -- or ROLLBACK, and nothing happened
```

| Letter | Promise | In plain words |
|---|---|---|
| **A**tomic | All or nothing | No half orders |
| **C**onsistent | The rules hold before and after | No negative stock, no order without a customer |
| **I**solated | Others don't disturb you | As if you were alone, **more or less** (next topic) |
| **D**urable | After `COMMIT` it stays | Even if the power fails one second later |

**Two differences that surprise people:**

| | MySQL | PostgreSQL |
|---|---|---|
| `CREATE TABLE` or `ALTER TABLE` inside a transaction | **Commits** everything before it. No way back | Can be rolled back like any change |
| One statement fails, then you say `COMMIT` | The other statements **are saved** | The whole transaction is thrown away |

So in both: when something fails, your code must say `ROLLBACK`.

**How to decide:** put things into one transaction when a half result would be **wrong**. Keep it short: only database work inside.

```text
Wrong                                   Right
  BEGIN                                   BEGIN
  save the order                            save the order as NEW
  call the payment service (3 seconds)    COMMIT
  send an email                           call the payment service
  COMMIT                                  BEGIN, mark it as PAID, COMMIT
                                          send the email
```

For three seconds the left side holds a connection and all its locks. With ten connections in the pool, ten slow payments stop the whole shop.

### Common mistakes

- *"Single statements need no transaction."* → Right. One statement is always all or nothing, even if it changes a lakh of rows
- A web request inside a transaction → first commit, then call
- A transaction that somebody forgot to close → holds its locks, and in PostgreSQL it stops the clean-up. Look for it in [What to Watch](#what-to-watch)

________________________________________________________________________________

## What Two Users Can Do to Each Other

**The problem:** real isolation, one after the other, is slow. So databases let you choose how much they protect you. Most people never look, and get the default.

| Trouble | Story |
|---|---|
| **Dirty read** | You read a price that somebody is still changing. They roll back. You used a price that never existed |
| **Non-repeatable read** | You read a row twice in one transaction and get two answers |
| **Phantom** | You count the rows twice, and the second time there's one more |
| **Lost update** | Two people read "10", both write "9". One sale is gone |
| **Write skew** | Two doctors are on call. Both check "is there another one?", both say yes, both go home |

**What can still happen at each level?** Every case was typed into two open terminals:

| Level | Dirty read | Non-repeatable | Phantom | Lost update | Write skew |
|---|---|---|---|---|---|
| READ UNCOMMITTED | MySQL only | Yes | Yes | Yes | Yes |
| READ COMMITTED (**PostgreSQL's default**) | No | Yes | Yes | **Yes** | Yes |
| REPEATABLE READ (**MySQL's default**) | No | No | No* | **MySQL only** | Yes |
| SERIALIZABLE | No | No | No | No | No |

\* for normal reads. In MySQL an `UPDATE` inside the transaction still sees new rows of others.

At `REPEATABLE READ` PostgreSQL stops the second writer with an error. MySQL lets the write through and says nothing.

**Both defaults allow the lost update.** That's the most important line of this part. This code is broken in both databases, transaction or not:

```text
Asha's request                       Ravi's request
  SELECT stock ...        → 10
                                       SELECT stock ...        → 10
  UPDATE ... SET stock = 9
  COMMIT
                                       UPDATE ... SET stock = 9
                                       COMMIT                          2 sold, stock says 9
```

**How to decide:**

| Situation | Do this |
|---|---|
| Nearly everything | Keep the default, and put the check **into the write** ([The Last Item](#the-last-item-four-ways)) |
| A report that reads many tables and must fit together | `REPEATABLE READ`, read only |
| A rule across several rows ("at least one doctor") | Lock a row that both must take, or `SERIALIZABLE` |
| `SERIALIZABLE` | Only with code that **repeats** the transaction when the database says no |

```sql
-- PostgreSQL
BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY;
SELECT SUM(total) FROM orders;
SELECT COUNT(*) FROM orders;             -- both answers belong to the same moment
COMMIT;
```

```sql
-- MySQL: set it first, then start
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
START TRANSACTION;
SELECT COUNT(*) FROM employees WHERE department = 'support';
COMMIT;
```

### Common mistakes

- *"I use a transaction, so I'm safe."* → A transaction gives you all or nothing. It doesn't stop a lost update
- *"`REPEATABLE READ` means the same everywhere."* → In PostgreSQL the second writer gets an error, in MySQL the write goes through silently
- `SERIALIZABLE` for everything, without a retry → random errors as soon as many people use the app

________________________________________________________________________________

## How Reading and Writing Don't Block Each Other

**The problem:** a report reads the orders for two minutes. Should all customers wait until it's done?

No. Both databases keep **old versions** of a row. This is called **MVCC** (many versions at once). The report sees the rows as they were when it started, while others write new versions.

```mermaid
sequenceDiagram
    participant R as Report
    participant D as Database
    participant S as Shop
    R->>D: start, read product 4
    D-->>R: stock 10
    S->>D: UPDATE stock = 9, COMMIT
    Note over D: old version 10 is kept,<br/>new version 9 is current
    R->>D: read product 4 again
    D-->>R: still 10
```

**Readers never block writers, and writers never block readers.** Only two writers on the same row wait for each other.

How long does "still 10" last? In MySQL for the whole transaction. In PostgreSQL, at its default level, only for **one statement**: the second read would say 9. A report with several queries needs `REPEATABLE READ` there.

**The old versions must be thrown away one day,** and here the two differ:

| | MySQL | PostgreSQL |
|---|---|---|
| Where old versions live | In a separate place, the **undo log** | In the table itself |
| Who cleans up | The purge thread | **VACUUM**, by itself (autovacuum) |
| What goes wrong | The undo log grows | The table grows (**bloat**) |
| Always the same cause | A transaction that's open for hours | A transaction that's open for hours |

In a test, every row of a 381 MB table in PostgreSQL was changed once. The table had **762 MB** after that. `VACUUM` didn't make the file smaller, but the next change used the free space, and it stayed at 762 MB.

### Common mistakes

- *"Our table has 1 crore rows, but takes the space of 5 crore."* → Bloat. Find the old open transaction first, then let autovacuum work more often
- `VACUUM FULL` on a live table → it gives the space back, but it locks the table completely while it runs. PostgreSQL 19 has `REPACK (CONCURRENTLY)` for that, older versions the extension `pg_repack`
- A report of three hours on the main server → use a [replica](#replication-copies-of-the-data)

________________________________________________________________________________

## Locks

**The problem:** two writers want the same row. One has to wait. Usually you never notice. Then one day everything waits for one person.

| Lock | Who takes it | Who must wait |
|---|---|---|
| **Row lock** | Every `UPDATE`, `DELETE`, `SELECT ... FOR UPDATE` | Other writers of **that row** |
| **Shared row lock** (`FOR SHARE`) | "Nobody may change this while I look" | Writers |
| **Gap lock** (only MySQL) | Range changes at `REPEATABLE READ` | Inserts **into the range** |
| **Table lock** | `ALTER TABLE`, for a moment or for the whole time | Everybody |
| **Named lock** | Your code | Whoever asks for the same name |

**You can ask for a lock yourself:**

```sql
START TRANSACTION;
SELECT stock FROM products WHERE id = 4 FOR UPDATE;       -- others wait here
UPDATE products SET stock = stock - 1 WHERE id = 4;
COMMIT;                                                   -- now they go on, and see 9
```

| Add | If the row is taken |
|---|---|
| nothing | Wait. MySQL gives up after 50 seconds, PostgreSQL **never** |
| `NOWAIT` | An error at once |
| `SKIP LOCKED` | Take the next free row. This makes a simple job queue |

**A job queue in one table.** Ten workers can run this at the same time, and nobody gets the same job:

```sql
START TRANSACTION;
SELECT id FROM orders
WHERE status = 'NEW'
ORDER BY id
LIMIT 1
FOR UPDATE SKIP LOCKED;                                   -- first worker 7, second worker 10
UPDATE orders SET status = 'PAID' WHERE id = 7;
COMMIT;
```

**A lock with a name,** so that a nightly job runs only once, although three servers start it:

```sql
-- MySQL
SELECT GET_LOCK('nightly-report', 0);                     -- 1 = you have it, 0 = somebody else
SELECT RELEASE_LOCK('nightly-report');
```

```sql
-- PostgreSQL
SELECT pg_try_advisory_lock(42);                          -- t = you have it
SELECT pg_advisory_unlock(42);
```

**A MySQL trap: no index, all rows locked.** `UPDATE products SET price = 12 WHERE name = 'Pen'` locks **every** row it had to look at. Without an index on `name` that's the whole table, and a change of the mouse waits too.

**How to decide:**

| Situation | Use |
|---|---|
| The check fits into the `UPDATE` | No lock of your own. [Way 2](#the-last-item-four-ways) |
| Your code must look at the row first | `FOR UPDATE` |
| A person waits in front of the screen | `FOR UPDATE NOWAIT`, and "somebody is editing this" |
| Many workers share a list of jobs | `FOR UPDATE SKIP LOCKED` |
| A job must run only once at a time | A named lock |

**"Everything hangs. Who's blocking?"**

```sql
-- MySQL
SELECT waiting_pid, waiting_query, blocking_pid, wait_age FROM sys.innodb_lock_waits;
```

```sql
-- PostgreSQL
SELECT pid, pg_blocking_pids(pid) AS blocked_by, now() - query_start AS waiting, left(query, 40) AS query
FROM pg_stat_activity
WHERE cardinality(pg_blocking_pids(pid)) > 0;
```

Stop the blocking one with `KILL <pid>` (MySQL) or `SELECT pg_terminate_backend(<pid>)` (PostgreSQL). Look at what it is first.

### Common mistakes

- `FOR UPDATE` without a transaction → the lock is gone again at once
- No timeout → set `innodb_lock_wait_timeout` (MySQL) or `lock_timeout` (PostgreSQL) to a few seconds for web requests
- A named lock over a connection pool, never released → the connection goes back to the pool and keeps the lock

________________________________________________________________________________

## The Last Item: Four Ways

**The problem:** ten headphones, and 100 people press "Buy" in the same second. Here's exactly that, measured with 50 connections:

| Way | Sold | Time | Good for |
|---|---|---|---|
| 1. Read, check in code, write | **100** of 10, and the table says "9 left" | 108 ms | Nothing |
| 2. One `UPDATE` with the check inside | 10 | 28 ms | **Your first choice** |
| 3. `SELECT ... FOR UPDATE`, check, write | 10 | 40 to 83 ms | When the check needs real code |
| 4. A version number and retries | 10 | 120 ms, 490 retries | When somebody thinks for minutes between reading and writing |

**Way 1: wrong.** Looks right, passes every test with one user:

```js
const [[product]] = await db.query('SELECT stock FROM products WHERE id = ?', [id]);
if (product.stock < 1) throw new Error('sold out');
await db.query('UPDATE products SET stock = ? WHERE id = ?', [product.stock - 1, id]);   // everybody writes 9
```

**Way 2: let the database check.** It does one after the other for this row:

```js
const [result] = await db.query(
  'UPDATE products SET stock = stock - 1 WHERE id = ? AND stock > 0', [id]);
if (result.affectedRows === 0) throw new Error('sold out');
```

**Way 3: lock first** (called **pessimistic**: you expect trouble). Read with `FOR UPDATE`, then check anything you like in code, then write.

**Way 4: a version number** (called **optimistic**: you expect peace). Two people edit the same product in an admin screen. Nobody can hold a lock for five minutes:

```sql
ALTER TABLE products ADD COLUMN version INT NOT NULL DEFAULT 0;

UPDATE products
SET price = 2299.00, version = version + 1
WHERE id = 4 AND version = 0;            -- 1 row: saved. 0 rows: somebody was faster, show them the new data
```

Hibernate does this for you with `@Version`, Sequelize with `version: true`.

**How many sales can one row take?** All buyers of one product wait in one line, because it's one row. 50 buyers at once, on a laptop:

| The sales go to | MySQL | PostgreSQL |
|---|---|---|
| **1 row** | 412 a second | 2,022 a second |
| 10 rows | 2,326 | 9,820 |
| 1,000 rows | 6,971 | 39,060 |

400 sales of **one** product each second is a lot. If it's still not enough: split the stock over ten rows, or count in Redis first and write afterwards ([Redis patterns](https://github.com/berasumitdev/redis-design-patterns)).

**How to decide:** can the check be written in SQL? Way 2. Does it need code? Way 3. Does a human sit between reading and writing? Way 4.

### Common mistakes

- `if (stock > 0)` in code → always a race. Two requests can both pass the line
- A lock in the code (`synchronized`, a mutex) → works on one server. You have three
- Not looking at `affectedRows` → the update changed nothing, and the order is saved anyway

________________________________________________________________________________

## Deadlocks

**The problem:** Asha's order takes the headphones, then the mouse. Ravi's order takes the mouse, then the headphones. Each has what the other needs. Both would wait forever.

The database notices it and stops one of them:

```text
MySQL        ERROR 1213 (40001): Deadlock found when trying to get lock; try restarting transaction
PostgreSQL   ERROR: deadlock detected
```

The other one goes on as if nothing had happened. So a deadlock isn't a catastrophe. It's a sentence: **"please try again"**.

**1. Make them rare:**

- Always take rows in the **same order**: sort the product IDs before you update them.
- Keep transactions short.
- Have the right index, so fewer rows are locked.

**2. Be ready for the rest.** Run the whole transaction again:

```js
async function inTransaction(work, tries = 3) {
  for (let attempt = 1; ; attempt++) {
    const con = await pool.getConnection();
    try {
      await con.beginTransaction();
      const result = await work(con);
      await con.commit();
      return result;
    } catch (error) {
      await con.rollback();
      const temporary = ['ER_LOCK_DEADLOCK', 'ER_LOCK_WAIT_TIMEOUT'].includes(error.code);
      if (!temporary || attempt === tries) throw error;
    } finally {
      con.release();
    }
    await new Promise(done => setTimeout(done, Math.random() * 100 * attempt));
  }
}
```

Two orders that ran into each other on purpose needed one retry, and both were saved. In PostgreSQL the codes are `40P01` (deadlock) and `40001` (serialization failure). In Spring it's `@Retryable` around the `@Transactional` method, not inside it.

### Common mistakes

- Catching the error and repeating only the last statement → the whole transaction was rolled back. Start from the beginning
- An email or a payment inside the repeated part → it happens twice. See the next topic

________________________________________________________________________________

## Doing It Only Once

**The problem:** a customer taps "Pay", the phone loses the network, and the app sends it again. The server got both. Networks, queues and people repeat things. You can't stop that. You can make the second one **harmless**. The word is **idempotent**.

**Way 1: a natural unique rule.** One invoice for each order: `UNIQUE (order_id)` on `invoices`. The second insert fails, and that's good.

**Way 2: a key from the caller.** The app makes a UUID **once**, when the pay screen opens, and sends the same one with every tap and every retry:

```sql
CREATE TABLE payments (
  request_key VARCHAR(64)    PRIMARY KEY,
  order_id    BIGINT         NOT NULL,
  amount      DECIMAL(10, 2) NOT NULL,
  created_at  TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

```sql
-- PostgreSQL
INSERT INTO payments (request_key, order_id, amount) VALUES ('7f3c-tap-1', 7, 698.00)
ON CONFLICT (request_key) DO NOTHING;                     -- first time: 1 row, second time: 0 rows
```

```js
// MySQL: insert, and let the unique key say no
try {
  await con.query('INSERT INTO payments (request_key, order_id, amount) VALUES (?, ?, ?)', [key, orderId, amount]);
} catch (error) {
  if (error.code === 'ER_DUP_ENTRY') return paymentFor(key);      // already done: the same answer as before
  throw error;
}
```

Already done means: send the same answer as the first time, and do nothing else. Insert the key **in the same transaction** as the work.

**Way 3: a status that only moves forward:**

```sql
UPDATE orders SET status = 'PAID' WHERE id = 7 AND status = 'NEW';   -- the second call changes 0 rows
```

**Way 4: for messages from a queue,** save the ID of every message you handled in a table, in the same transaction as the result. Queues deliver "at least once", so doubles are normal.

**How to decide:** is there a natural rule ("one invoice for each order")? Way 1. A tap or a click? Way 2. A status that moves in one direction? Way 3. A message from a queue or a webhook? Way 4.

**Save and tell others, both or nothing (the outbox).** You save an order and must also send an event. If the app dies between the two, one is missing. So write the event into a table first:

```sql
CREATE TABLE outbox (
  id         BIGINT       PRIMARY KEY,
  topic      VARCHAR(100) NOT NULL,
  payload    VARCHAR(4000) NOT NULL,
  sent_at    TIMESTAMP    NULL
);

START TRANSACTION;
UPDATE orders SET status = 'PAID' WHERE id = 7;
INSERT INTO outbox (id, topic, payload) VALUES (1, 'order.paid', '{"orderId": 7}');
COMMIT;
```

A small worker reads the rows with `sent_at IS NULL`, sends them and marks them. It may send one twice, if it dies in between. That's fine, because the receiver uses way 4.

### Common mistakes

- A new key for every retry → then every retry is a new payment. One payment, one key
- *"MySQL says 1 row, so it was new."* → The drivers for Node.js and Java count rows that were **found**, not changed. With `ON DUPLICATE KEY UPDATE` you get 1 for the double too.
- `INSERT IGNORE` in MySQL → also hides other errors, like a text that's too long
- "First look whether the key exists, then insert" → the race again. Insert first, and let the unique key decide

________________________________________________________________________________

# Part 5: From Code to the Database

Between your `save()` and the disk sit four layers. When something is slow or wrong, you need to know which one it is.

## Four Layers Between Your Code and the Database

**The problem:** Hibernate, JDBC, HikariCP, Sequelize, mysql2, Flyway. Are they rivals? No. They sit on top of each other, and Java and JavaScript have the same four:

```mermaid
flowchart TD
    A["Your code"] --> B["4. ORM or query builder<br/>objects ↔ rows"]
    B --> C["3. Connection pool<br/>keeps connections open"]
    C --> D["2. Driver<br/>speaks the database's language"]
    D --> E[("1. Database<br/>only understands SQL")]
    F["Migrations<br/>change the tables"] --> E
```

| Layer | Job | Java | JavaScript |
|---|---|---|---|
| **ORM** | Turns rows into objects and back | Hibernate (the standard is called **JPA**), Spring Data JPA on top | Sequelize, Prisma, TypeORM |
| **Query builder** | Helps you write SQL, stays close to it | jOOQ, `JdbcClient` | Drizzle, Knex |
| **Pool** | Lends out open connections | HikariCP | `mysql.createPool`, `pg.Pool` |
| **Driver** | Sends SQL, brings back rows | JDBC driver | `mysql2`, `pg` |
| **Migrations** | Change tables step by step, with a history | Flyway, Liquibase | sequelize-cli, Prisma Migrate |
| **In the app itself** | A database in a file | SQLite JDBC | `node:sqlite`, `expo-sqlite` |

SQLite isn't an ORM. It's a whole database in one file ([SQLite](#sqlite-a-database-in-a-file)). JDBC isn't a library you choose either. It's the common language that every Java driver speaks.

**How to decide:**

| Work | Use |
|---|---|
| Save, load and change single things | ORM. It saves a lot of typing |
| A list with a filter and paging | ORM, but look at the SQL it writes |
| A report with groups and windows | SQL by hand. It's shorter and you can test it in the prompt |
| 1 lakh rows | SQL by hand: batches or `COPY` |
| A small service with ten queries | Only the driver and a pool |

You can mix them in one project. Every ORM lets you send your own SQL.

### Common mistakes

- *"With an ORM I don't need SQL."* → You need it more. The ORM writes the SQL, and **you** must see when it's bad
- `ddl-auto: update` or `sync({ alter: true })` on the live database → the first one adds things and never cleans up, the second one can drop a column with its data. Use migrations

________________________________________________________________________________

## The Driver

**The problem:** values from users go into SQL. If you glue them into the text, a user can write SQL too.

**SQL injection,** in one line. The "email" is `x' OR '1'='1`:

```js
await pool.query(`SELECT name FROM customers WHERE email = '${email}'`);       // all 6 customers
await pool.query('SELECT name FROM customers WHERE email = ?', [email]);       // 0 customers
```

With a **placeholder** the value travels separately and can never become SQL. In Java:

```java
List<OrderRow> paidOrdersOf(long customerId) throws SQLException {
    String sql = "SELECT id, total FROM orders WHERE customer_id = ? AND status = 'PAID' ORDER BY id";
    List<OrderRow> result = new ArrayList<>();
    try (Connection con = dataSource.getConnection();
         PreparedStatement ps = con.prepareStatement(sql)) {
        ps.setLong(1, customerId);
        try (ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                result.add(new OrderRow(rs.getLong("id"), rs.getBigDecimal("total")));
            }
        }
    }
    return result;
}
```

`try (...)` closes everything, also after an error. That's the whole of JDBC: connection, statement, result.

**The trap behind the placeholder (mysql2).** Express turns JSON into objects. Somebody sends `{"email": {"email": 1}}` instead of a text:

```js
await pool.query('SELECT name FROM customers WHERE email = ?', [{ email: 1 }]);     // all 6 customers!
await pool.execute('SELECT name FROM customers WHERE email = ?', [{ email: 1 }]);   // 0 customers
```

`query` turns the object into `` `email` = 1 ``, which is true for everybody. So check that a value **is** a text before you use it (with zod, Joi or `typeof`).

**A column name can't be a placeholder.** For "sort by", allow a fixed list:

```js
const SORT = { newest: 'created_at DESC', expensive: 'total DESC' };
const order = SORT[req.query.sort] ?? SORT.newest;
```

**Surprises in JavaScript,** all seen in the lab:

| You do | You get | Do this |
|---|---|---|
| Read a `DECIMAL` | Text: `"170.00" + 10` is `"170.0010"` | Calculate in SQL, or with a decimal library |
| Read a `BIGINT` above 9,007,199,254,740,991 | A **wrong** number, quietly | `supportBigNumbers: true`. `pg` gives you text anyway |
| Read a `DATETIME` | It's taken as the local time of your laptop | `timezone: 'Z'` |
| `execute('... IN (?)', [[1, 2]])` | 0 rows, no error | `query`, or one `?` for each value |
| `execute('... LIMIT ?', [2])` | An error | `query`, or `String(2)` |

### Common mistakes

- *"We use an ORM, so injection can't happen."* → `sequelize.query` with a glued text is just as open
- Escaping quotes by hand → placeholders
- Showing the database's error to the user → it tells strangers the names of your tables. Log it, answer with "something went wrong"

________________________________________________________________________________

## The Connection Pool

**The problem:** opening a connection costs time: network, login, and in PostgreSQL a whole process on the server. A new connection for each query took **4.3 ms**, a connection that was already open **0.26 ms**.

A **pool** opens a few at the start and lends them out.

```js
const pool = mysql.createPool({
  host: process.env.DB_HOST, user: process.env.DB_USER,
  password: process.env.DB_PASSWORD, database: 'shop',
  connectionLimit: 10,
  timezone: 'Z',
});
```

**How big? Much smaller than you think.** A query that needs the processor, on a laptop with 12 threads:

| Connections | Queries a second | Each one takes |
|---|---|---|
| 2 | 226 | 9 ms |
| 5 | 349 | 14 ms |
| **10** | **424** | **22 ms** |
| 20 | 402 | 45 ms |
| 50 | 441 | 105 ms |
| 150 | 452 | 113 ms, and the slowest ones 248 ms |

After 10 nothing gets faster, everybody just waits inside the database instead of outside. A known formula for the start: **(cores of the database server × 2) + disks**.

**Do the sum for all servers together:**

```text
8 app servers × 2 processes × pool of 10  =  160 connections
PostgreSQL allows 100 by default, MySQL 151                       → "too many connections"
```

More memory for more connections isn't the answer. A proxy in between is: PgBouncer, ProxySQL or [RDS Proxy](#connections-lambda-and-rds-proxy).

**The leak.** Somebody takes a connection and forgets to give it back. After ten times the app stands still, **without any error**:

```js
const con = await pool.getConnection();
try {
  await con.query('SELECT 1');
} finally {
  con.release();                  // always in finally
}
```

`pool.query(...)` borrows and returns by itself. You only need `getConnection` for a transaction. In HikariCP, `leakDetectionThreshold` writes the guilty line into the log.

**How to decide:**

1. Start with 10 for each process, and do the sum.
2. Set a time limit for waiting (HikariCP: `connectionTimeout`, 30 s by default. 3 s is better for a web app). In mysql2 set `queueLimit`.
3. Watch how many requests **wait** for a connection. Waiting usually means slow queries, not a small pool.

### Common mistakes

- *"Timeout while waiting for a connection, so let's make the pool bigger."* → First look for slow queries, a leak, or a web call inside a transaction
- A new pool for each request → one pool for the whole app
- `pool.query('START TRANSACTION')` → the next `pool.query` may use **another** connection. Take one and keep it

________________________________________________________________________________

## What an ORM Does

**The problem:** the database has rows and foreign keys, your code has objects and references. Somebody has to translate, thousands of times.

```java
@Entity
@Table(name = "orders")
class Order {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;
    BigDecimal total;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id")
    Customer customer;
}
```

```js
const Order = sequelize.define('Order', {
  customerId: DataTypes.BIGINT,
  status: DataTypes.STRING,
  total: DataTypes.DECIMAL(10, 2),
}, { tableName: 'orders', underscored: true });

Order.belongsTo(Customer, { foreignKey: 'customerId' });
```

| | Hibernate | Sequelize |
|---|---|---|
| Style | It **remembers** loaded objects. Change one inside a transaction, and it's saved at the end | You say it: `save()`, `update()` |
| An `UPDATE` contains | All columns (unless you add `@DynamicUpdate`) | Only what you changed |
| A related object | Loaded when you touch it (`LAZY`) | Only if you ask: `include` |
| Optimistic locking | `@Version` | `version: true` |
| Read more | [Hibernate notes](spring-boot-cohot/notes/03-hibernate-and-spring-data-jpa.md) | |

**Make the SQL visible while you develop.** This is the single most useful habit:

```properties
# Spring Boot
logging.level.org.hibernate.SQL=debug
```

```js
new Sequelize(url, { logging: console.log });
```

**Bulk work past the objects.** 1 lakh objects are slow to load and to compare. One statement isn't:

```js
await Product.update(
  { price: sequelize.literal('price * 1.10') },
  { where: { category: 'stationery' } },
);
```

**How to decide:** let the ORM do what's boring. As soon as you fight it for more than ten minutes, write the SQL.

### Common mistakes

- Loading whole objects for a list with three columns → `attributes: ['id', 'total']`, or a projection in Spring Data
- `findAll()` and then `filter()` in code → the database should filter. It has the index
- `@ManyToOne` without `LAZY` → JPA loads it **every time** by default

________________________________________________________________________________

## The N+1 Problem

**The problem:** the most common reason for a slow page with an ORM. One query for the list, and one more for each row:

```js
const orders = await Order.findAll();                       // 1 query
for (const order of orders) {
  const customer = await order.getCustomer();               // + 10 queries
  console.log(customer.name, order.total);
}
```

In the practice shop that's **11 queries** for 10 orders. With 200 orders on a page and 1 ms for each trip over the network: 0.2 seconds, only for waiting.

**The fix is one word:**

```js
const orders = await Order.findAll({ include: Customer });  // 1 query with a JOIN
```

```java
public interface OrderRepository extends JpaRepository<Order, Long> {
    @Query("select o from Order o join fetch o.customer")
    List<Order> findAllWithCustomer();                      // 6 queries became 1
}
```

Hibernate needed only 6 before, not 11. It remembers loaded objects, so each of the 5 customers was loaded once. With 200 different customers it would still be 201.

**When one has many** (customers with all their orders), a join repeats the customer in every row. With two such lists it multiplies: 50 orders × 20 notes = 1,000 rows for one customer. Then two queries are better than one:

```js
await Customer.findAll({ include: { model: Order, separate: true } });
// SELECT ... FROM customers
// SELECT ... FROM orders WHERE customer_id IN (1, 2, 3, 4, 5, 6)
```

In Hibernate it's `@BatchSize` or `hibernate.default_batch_fetch_size=50`.

**How to decide:**

| How to load | Use it when |
|---|---|
| A join (`include`, `join fetch`) | The related thing is **one**: order → customer |
| A second query with `IN` (`separate`, batch size) | The related things are **many**: customer → orders |
| Only when touched (lazy) | You usually don't need it |

**How to find it:** count the queries of one request. Ten times the same query with another ID is the sign. In the statistics of the database it's the query with a small time and a **huge** number of calls.

### Common mistakes

- `EAGER` to get rid of it → then every query loads everything, also where nobody needs it
- `await` inside a loop → that's the sign in JavaScript. Collect the IDs first, then ask once with `IN`
- GraphQL → each field loads for itself. You need a DataLoader that collects the IDs

________________________________________________________________________________

## Transactions in Code

**The problem:** a transaction belongs to **one connection**. Every statement in it must use that same one. In code that's easy to get wrong.

**Node.js with mysql2:** use the function from [Deadlocks](#deadlocks), it does begin, commit, rollback, release and retry:

```js
const orderId = await inTransaction(async con => {
  const [taken] = await con.query(
    'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?', [quantity, productId, quantity]);
  if (taken.affectedRows === 0) throw new Error('sold out');

  const [order] = await con.query(
    "INSERT INTO orders (customer_id, status, total) SELECT ?, 'NEW', price * ? FROM products WHERE id = ?",
    [customerId, quantity, productId]);
  return order.insertId;
});
```

**Sequelize:** pass the transaction to **every** call. Forget it once, and that call runs outside:

```js
await sequelize.transaction(async t => {
  await Order.create({ customerId: 6, status: 'NEW', total: 1 });                          // wrong: outside!
  await Order.create({ customerId: 6, status: 'NEW', total: 1 }, { transaction: t });      // right
  throw new Error('something broke');
});
```

In the lab the first order **was still there** after the rollback.

**Spring:** one annotation does begin, commit and rollback. Here with plain SQL, for PostgreSQL:

```java
@Service
class OrderService {
    private final JdbcClient db;

    OrderService(JdbcClient db) { this.db = db; }

    @Transactional
    public long placeOrder(long customerId, long productId, int quantity) {
        int changed = db.sql("UPDATE products SET stock = stock - :q WHERE id = :p AND stock >= :q")
                .param("q", quantity).param("p", productId).update();
        if (changed == 0) throw new IllegalStateException("sold out");

        return db.sql("INSERT INTO orders (customer_id, status, total) "
                        + "SELECT :c, 'NEW', price * :q FROM products WHERE id = :p RETURNING id")
                .param("c", customerId).param("q", quantity).param("p", productId)
                .query(Long.class).single();
    }
}
```

**Where `@Transactional` silently does nothing:**

| Situation | Why | Do this |
|---|---|---|
| A method of the same class calls it | Spring only steps in from outside | Put it into another class |
| The method is `private` | The same reason | `public` |
| It throws a **checked** exception | By default Spring then **commits** | `rollbackFor = Exception.class` |
| You catch the exception inside | Spring never sees it | Let it out |

More in [Caching and Transactions](spring-boot-cohot/notes/11-caching-and-transactions.md).

**How to decide where it starts:** at the **use case** ("place an order"), not at each little save. One request usually has one transaction.

### Common mistakes

- `Promise.all` inside a transaction → one connection does one thing at a time, so nothing gets faster. And after an error the others are still running
- A transaction around a whole import of 1 lakh rows **with** web calls → see [Transactions](#transactions-and-acid)

________________________________________________________________________________

## Checking Database Code an AI Wrote

**The problem:** the code runs, the test is green, the demo works. With 10 rows and one user everything works. Nobody asked what happens with 1 crore rows, two users and a bad network.

You don't have to write every line yourself. You have to **ask the right questions**. These twelve find nearly everything:

| | Question | Look for | Topic |
|---|---|---|---|
| 1 | Can a user's value become SQL? | `${...}` or `+` inside SQL | [The Driver](#the-driver) |
| 2 | Does a query run inside a loop? | `await` in `for`, a getter in a loop | [N+1](#the-n1-problem) |
| 3 | How many rows can this return in two years? | A list without `LIMIT` | [Paging](#paging-through-millions-of-rows) |
| 4 | Which index serves it? | `EXPLAIN` with real sizes | [Which Index](#which-index-do-i-create) |
| 5 | What if two people do it at the same moment? | Read, `if`, write | [The Last Item](#the-last-item-four-ways) |
| 6 | What if it runs twice? | No unique key, "check first, then insert" | [Only Once](#doing-it-only-once) |
| 7 | What if it dies in the middle? | Two writes without a transaction | [Transactions](#transactions-and-acid) |
| 8 | Is something slow inside the transaction? | A web call, an email, a file | [Transactions](#transactions-and-acid) |
| 9 | Does the database check the rule too? | Only an `if` in code | [Rules](#rules-the-database-checks-for-you) |
| 10 | Are the types right? | `FLOAT` for money, text for dates | [Tables and Types](#tables-and-types) |
| 11 | Does the migration block the table? | `ALTER` on a big table, no timeout | [Changing Tables](#changing-tables-while-people-use-them) |
| 12 | Can I go back? | No backup, no way to undo | [Backups](#backups) |

**Train your eye.** Each piece has at least one real problem. Find it, then open the answer.

**A.**

```js
app.get('/orders', async (req, res) => {
  const [rows] = await pool.query(`SELECT * FROM orders WHERE status = '${req.query.status}'`);
  res.json(rows);
});
```

<details>
<summary>Show answer</summary>

Injection (question 1). No `LIMIT`, so one day it returns 20 lakh rows (3). `SELECT *` also sends columns nobody needs, maybe private ones. And may this user see **all** orders?

</details>

**B.**

```js
for (const row of csvRows) {
  const existing = await Customer.findOne({ where: { email: row.email } });
  if (!existing) await Customer.create(row);
}
```

<details>
<summary>Show answer</summary>

Two queries for each line (2): 1 lakh lines are 2 lakh trips, many minutes. Check first, then insert: two imports at once create doubles (6). If it dies at line 60,000, nobody knows where it stopped (7). Better: a unique key on `email`, a staging table and one upsert.

</details>

**C.**

```js
const coupon = await Coupon.findOne({ where: { code } });
if (coupon.used < coupon.maxUses) {
  await coupon.update({ used: coupon.used + 1 });
  await applyDiscount(orderId, coupon);
}
```

<details>
<summary>Show answer</summary>

The last item again (5). 50 people use the last coupon at the same moment. Better: `UPDATE coupons SET used = used + 1 WHERE code = ? AND used < max_uses`, and look at the number of changed rows. Both writes belong into one transaction (7).

</details>

**D.**

```java
@Transactional
public void pay(long orderId) {
    Order order = orders.findById(orderId).orElseThrow();
    paymentClient.charge(order.getTotal());      // web call, 2 seconds
    order.setStatus("PAID");
}
```

<details>
<summary>Show answer</summary>

The connection is held during the web call (8). If the commit fails, the customer has paid and the order says NEW (7). If the request comes twice, they pay twice (6). Better: save "payment started" with a request key, commit, call, then save the result. The payment service gets the same key.

</details>

**E.**

```java
List<Order> open = orders.findAll().stream()
        .filter(o -> o.getStatus().equals("NEW"))
        .sorted(comparing(Order::getCreatedAt))
        .limit(20).toList();
```

<details>
<summary>Show answer</summary>

Loads the whole table into memory to show 20 rows (3). It works for months, then the app dies with "out of memory". Filter, sort and limit belong into the query, with an index on `(status, created_at)` (4).

</details>

**F.** A migration for PostgreSQL, on a table with 2 crore rows:

```text
ALTER TABLE orders ADD COLUMN region TEXT;
UPDATE orders SET region = 'east';
CREATE INDEX idx_region ON orders (region);
```

<details>
<summary>Show answer</summary>

The first line is fast, if it gets its lock (11). The `UPDATE` rewrites 2 crore rows in one go: long locks, a table twice as big, replicas far behind. Better in portions of 10,000. The index blocks all writes while it's built: `CREATE INDEX CONCURRENTLY`. And is an index on a column with five different values worth anything (4)?

</details>

**Better questions to the AI.** It answers what you ask. So ask for the hard part:

- "This table will have **2 crore rows**, 50 requests a second read it. Show me the query, the index and the `EXPLAIN` you expect."
- "Which **two requests at the same moment** break this code?"
- "List what you **assumed** about sizes, time zones and missing values."
- "Give me a test that **fails** if two people buy the last item."
- "What would a strict reviewer say about this migration?"

### Common mistakes

- Asking "is this code good?" → the answer is nearly always yes. Ask "what breaks first?"
- Trusting a number the AI gives you → let it give you the **command** that measures it, and run it
- Accepting a query you can't read → ask for an explanation line by line, until you could write it yourself

________________________________________________________________________________

# Part 6: Choosing the Database

One section for each family: what it does better than a relational database, and what you pay for it.

## Start with a Relational Database

**The problem:** at the start you know your questions badly. In a year somebody will ask something nobody planned. Which database forgives that?

A relational one. The data is stored by **what it is**, not by how one screen needs it. Any new question is just a new query, maybe with a new index.

**It also does more than people think:**

| You need | Before you add another system |
|---|---|
| Flexible fields | `JSONB` in PostgreSQL, `JSON` in MySQL |
| Search in texts | Full-text search in both |
| "Near me" | PostGIS, spatial indexes in MySQL |
| Similar texts for AI | pgvector |
| A job queue | One table and `SKIP LOCKED` |
| A cache for reports | A summary table, a materialized view |
| Key and value | A table with two columns. One laptop: 1.2 lakh reads a second |

**How far does one server go?** Further than most companies ever need. On a normal laptop PostgreSQL did 1.2 lakh small reads and 2,760 small write transactions a second. And the biggest servers in the cloud have tens of terabytes of disk and more than a hundred cores.

**How to decide:** start here, and leave only when you can **name the wall**: more writes than one server can take, crores of rows to sum up, a search that must forgive typos in three languages, or a phone without internet.

### Common mistakes

- *"We'll be big one day, so let's start with something that scales."* → You pay today, every day, for a day that may never come
- *"SQL databases can't store JSON."* → They have done so for ten years

________________________________________________________________________________

## MySQL or PostgreSQL?

**The problem:** both are free, fast and proven. The internet argues about it every week.

| | MySQL | PostgreSQL |
|---|---|---|
| Very good at | Simple reads and writes, easy to run | Complex queries, strict rules, special data |
| The table is stored | Sorted by the primary key | As a heap |
| A connection is | A thread (cheap) | A process (about 10 MB). A pooler is needed earlier |
| Wrong types | Often converted quietly | Refused with an error |
| Change tables in a transaction | No | **Yes**, a failed migration leaves nothing behind |
| Partial index, `EXCLUDE`, arrays, ranges | No | **Yes** |
| JSON with a fast index on any field | Only through calculated columns | **`JSONB` with GIN** |
| Extensions | Few | **PostGIS, pgvector, TimescaleDB, pg_trgm** |
| Many updates to the same rows | No bloat in the table | Needs a healthy autovacuum |
| Sharding | **Vitess**, proven at YouTube's size | Citus |
| Default isolation | `REPEATABLE READ` | `READ COMMITTED` |

**How to decide:**

1. The team runs one of them already → **take that one**. This beats every line of the table.
2. Maps, vectors, complex reports, strict rules → PostgreSQL.
3. A new project with no history → PostgreSQL. It forgives more questions later.
4. Simple rows, a lot of traffic, WordPress, an existing MySQL world → MySQL.

### Common mistakes

- Moving from one to the other because of a blog post → months of work for something an index would have solved
- *"MySQL is the simple one, it can't do windows and CTEs."* → Since 8.0 it can

________________________________________________________________________________

## MongoDB and Documents

**The problem:** a product page needs the product, its options, its pictures and its attributes. In tables that's five joins. And a shirt has other attributes than a laptop.

A document database stores the whole thing as **one JSON document**, the way the screen needs it:

```js
// mongosh
db.products.insertOne({
  name: 'Headphones',
  price: NumberDecimal('2499.00'),
  stock: 10,
  attributes: { color: 'black', battery_hours: 30 },
  pictures: ['front.webp', 'side.webp'],
});

db.products.createIndex({ 'attributes.color': 1, price: 1 });
db.products.find({ 'attributes.color': 'black' }).sort({ price: 1 }).limit(20);
```

**The one big question: inside or a reference?**

| Put it **inside** the document | Keep a **reference** (an ID) |
|---|---|
| It's always read together | It's read alone, too |
| A few of them: addresses of a customer | Many, or growing without an end: comments, log entries |
| It belongs to exactly one parent | Many parents share it: products in orders |
| Order items (also: the price of that day) | The customer of an order |

Two limits make this real: one document has at most **16 MB**, and the bigger it is, the more every read and every change costs. A list that grows forever will hit both.

**The same things in both worlds:**

| SQL | MongoDB |
|---|---|
| Table, row, column | Collection, document, field |
| `WHERE status = 'PAID'` | `find({ status: 'PAID' })` |
| `GROUP BY` | `aggregate([{ $group: ... }])` |
| `JOIN` | `$lookup`, better rarely |
| `UPDATE ... SET stock = stock - 1 WHERE stock > 0` | `updateOne({ _id: 4, stock: { $gt: 0 } }, { $inc: { stock: -1 } })` |
| Constraint | Validation rules on the collection, unique indexes |
| `EXPLAIN` | `.explain('executionStats')`: look for `COLLSCAN` (bad) and `IXSCAN` (good) |
| Transaction | Yes, over several documents, but the docs say it can't replace a good design |

Indexes work the same way as here: `=` first, then the sort, then the range.

**How to decide.** Documents are right when **most** of these are true:

- One document answers one screen.
- The fields really differ from row to row.
- There are few relations between the things.
- You'll need more servers for writing, and you already know the key to split by.

**And tables when:** money, stock or bookings are involved, when many things point at each other, or when people will ask questions you don't know yet.

### Common mistakes

- *"We take MongoDB because our data is JSON."* → Everything is JSON on its way through an API. Ask how it's **related**
- *"No schema, so no migrations."* → Old documents have old shapes forever. Your code must handle all of them, or you migrate after all
- Tables copied one to one into collections, with five `$lookup`s → the worst of both worlds
- A number for money → `NumberDecimal`

________________________________________________________________________________

## SQLite: A Database in a File

**The problem:** an app on a phone must work in a field without internet. A server database can't help there.

SQLite is no server. It's a small library inside your app, and the database is **one file**. It's in every phone, every browser and most apps you use.

```js
import { DatabaseSync } from 'node:sqlite';              // built into Node.js

const db = new DatabaseSync('phone.db');
db.exec(`
  PRAGMA journal_mode = WAL;      -- readers and the writer don't block each other
  PRAGMA foreign_keys = ON;       -- SQLite itself starts with them off
  CREATE TABLE IF NOT EXISTS notes (
    id         TEXT PRIMARY KEY,
    text       TEXT NOT NULL,
    updated_at TEXT NOT NULL
  ) STRICT;                       -- without it, a number column accepts the text 'abc'
`);
db.prepare('INSERT INTO notes (id, text, updated_at) VALUES (?, ?, ?)')
  .run(crypto.randomUUID(), 'Buy seeds', new Date().toISOString());
```

In React Native it's `expo-sqlite` or `op-sqlite`, with the same ideas.

| Good | Not good |
|---|---|
| Apps on phones and desktops | Several servers writing to one file |
| Tests, small tools, devices | Many writers at once: **one writer at a time** |
| A website with little traffic | Files on a network drive |
| Sending data around as a file | Data for many users that must be in one place |

**The commit rule holds here too:** 1,000 inserts with a commit each took 9 seconds. 1 lakh inserts in **one** transaction took 0.9 seconds.

**Backup:** never copy only the `.db` file while the app runs, because the newest changes are in a second file. Use `VACUUM INTO 'backup.db'`.

**How to decide:** the data belongs to one device or one process → SQLite. Several machines must see it → a server, with SQLite as the local copy ([offline app](#case-6-an-app-that-works-offline)).

### Common mistakes

- *"SQLite is a toy."* → It's the most used database in the world
- Passwords or tokens in the file → readable for anyone who gets the phone's files. Use the secure storage of the phone
- `AsyncStorage` for 5,000 records → that's one long text list without questions. SQLite

________________________________________________________________________________

## Key and Value: Redis and DynamoDB

**The problem:** sometimes the only question is "give me the thing with this key", but 50,000 times a second, or with no limit on the size.

**Redis** keeps everything in **memory**. An answer takes well under a millisecond.

| Use it for | Not for |
|---|---|
| A cache in front of the database | The only copy of money or orders |
| Sessions, login codes that expire | More data than memory |
| Rate limits, counters, rankings | Questions like "all users from Pune" |
| Short locks, queues | |

Every pattern with code is in the [Redis notes](https://github.com/berasumitdev/redis-design-patterns).

**DynamoDB** (AWS) keeps it on disk, on as many servers as needed, and you never see a server. The price: **you can only ask what the key allows.**

```text
Table "shop"        partition key (which server)     sort key (order inside)
                    CUSTOMER#1                       PROFILE
                    CUSTOMER#1                       ORDER#2026-05-09#6
                    CUSTOMER#1                       ORDER#2026-04-18#3

"The last 10 orders of customer 1"   → one request, always fast, also with 1,000 crore rows
"All orders above ₹ 2,000"           → reads the whole table. Nobody planned this question
```

So the work is turned around: with SQL you first model the **things**, with DynamoDB you first write down every **question**, and then build the keys.

| Limit | Value |
|---|---|
| One item | 400 KB |
| One partition, so also one hot key | 3,000 read units and 1,000 write units a second |
| A transaction | 100 items |
| A read | May be a moment old, unless you ask for a strong one |

**Cassandra and ScyllaDB** belong to the same way of thinking, on your own servers. They're made for **writing**: every write goes to the end of a log and into memory, sorted files are merged later (an **LSM tree**). Messages, sensor data, crores of rows a day. Reading by the planned key is fast, everything else isn't possible.

**How to decide:** Redis next to your database as soon as you have a measured reason. DynamoDB or Cassandra when **all** questions are known, the key spreads well, and one server really can't do it.

### Common mistakes

- Redis as the only place for data that matters → it can lose the last second, or everything without persistence
- DynamoDB "because it scales", then reports are needed → you copy everything into another system for that
- The status or the date as the partition key → everything of today lands on one partition

________________________________________________________________________________

## The Specialists: Search, Maps, Time, Vectors, Graphs

**The problem:** some questions are impossible with a normal index. "Words like this one." "Within 2 km." "Similar to this text."

**Search.** Try your database first. Words, word forms and ranking:

```sql
-- PostgreSQL
CREATE TABLE articles (
  id     BIGINT PRIMARY KEY,
  title  TEXT NOT NULL,
  body   TEXT NOT NULL,
  search TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('english', title), 'A') || to_tsvector('english', body)
  ) STORED
);
CREATE INDEX idx_articles_search ON articles USING gin (search);

INSERT INTO articles (id, title, body) VALUES
  (1, 'Growing rice in dry years', 'Rice needs water. These farmers grow it with less.'),
  (2, 'Database backups',          'A copy on another machine is not a backup.'),
  (3, 'Cooking with rice',         'Ten quick dinners for busy people.');

SELECT id, title
FROM articles, websearch_to_tsquery('english', 'rice -cooking') AS query
WHERE search @@ query
ORDER BY ts_rank(search, query) DESC;                     -- article 1
```

```sql
-- PostgreSQL: forgive typos
CREATE EXTENSION IF NOT EXISTS pg_trgm;
SELECT name FROM products WHERE name % 'hedphones';       -- Headphones
```

```sql
-- MySQL
CREATE TABLE articles (
  id    BIGINT       PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  body  TEXT         NOT NULL,
  FULLTEXT INDEX idx_articles (title, body)
);
INSERT INTO articles (id, title, body) VALUES
  (1, 'Growing rice in dry years', 'Rice needs water. These farmers grow it with less.'),
  (2, 'Database backups',          'A copy on another machine is not a backup.'),
  (3, 'Cooking with rice',         'Ten quick dinners for busy people.');

SELECT id, title FROM articles
WHERE MATCH (title, body) AGAINST ('+rice -cooking' IN BOOLEAN MODE);      -- article 1
```

OpenSearch or Elasticsearch come when search **is** the product: many languages, filters with counts, crores of documents. It's always a **second copy**. The truth stays in your database, and you must keep the two in step.

**Maps.** "Shops within 2 km" needs an index for places. PostGIS is the best tool there is:

```text
-- PostgreSQL with PostGIS (not run in the lab)
CREATE TABLE shops (id BIGINT PRIMARY KEY, name TEXT, place GEOGRAPHY(POINT, 4326));
CREATE INDEX idx_shops_place ON shops USING gist (place);

SELECT name FROM shops
WHERE ST_DWithin(place, ST_MakePoint(88.3639, 22.5726)::geography, 2000);      -- longitude first!
```

**Time.** Sensor values and metrics: only new rows, always asked by time. Start with a [partitioned table](#partitioning-one-table-in-pieces) and a summary for each hour. TimescaleDB (inside PostgreSQL) or InfluxDB when it's crores a day.

**Vectors.** An AI model turns a text into a list of about 1,000 numbers. Similar texts get similar numbers. "Which notes answer this question?" becomes "which vectors are closest?":

```text
-- PostgreSQL with pgvector (not run in the lab)
CREATE EXTENSION vector;
CREATE TABLE notes (id BIGINT PRIMARY KEY, text TEXT, embedding VECTOR(1024));
CREATE INDEX ON notes USING hnsw (embedding vector_cosine_ops);

SELECT text FROM notes ORDER BY embedding <=> $1 LIMIT 5;                      -- the five closest
```

Start here. Your rows, your permissions and your vectors are in one place. A vector database of its own pays off with many crores of vectors.

**Graphs.** "Friends of friends who bought this." Two or three steps are fine with joins and [recursive CTEs](#subqueries-and-ctes). Five steps through crores of connections (fraud, routes) are for Neo4j.

**How to decide:** first your own database, then an extension of it, then a managed special service. In that order.

### Common mistakes

- Elasticsearch as the main database → it's made for finding, not for being right
- Latitude and longitude swapped → Kolkata lands in the sea. Most tools want **longitude first**

________________________________________________________________________________

## Reports: OLTP and OLAP

**The problem:** the shop writes 100 orders a minute. At nine o'clock the boss opens "sales by product and month for three years", and the shop gets slow.

These are two different jobs:

| | **OLTP**: running the business | **OLAP**: understanding the business |
|---|---|---|
| One query touches | A few rows | Lakhs or crores of rows, two or three columns |
| Who | Customers, all day | A few people, sometimes |
| Writes | Small, constantly | Big loads, every hour or night |
| Stored | By **row**: everything about one order together | By **column**: all totals together |
| Examples | MySQL, PostgreSQL | BigQuery, Redshift, ClickHouse, DuckDB |

**Why columns?** To add up one column of 20 lakh rows, a row store reads whole rows, 100 bytes each, to use 8 of them. A column store reads only that column, and similar values next to each other shrink to a tenth.

**How to decide:** climb step by step.

| Step | When |
|---|---|
| 1. The right index on the main database | Always first |
| 2. A [summary table](#breaking-the-rule-on-purpose), filled every few minutes | The same report again and again: 8 s became 4 ms |
| 3. A [read replica](#reading-from-a-replica-safely) only for reports | Many different reports, and they disturb the app |
| 4. A warehouse | Crores of rows, data from several systems, analysts who ask freely |

Data gets to step 4 with a nightly job (**ETL**: take, change, load) or as a live stream of all changes (**CDC**).

In a warehouse people like the **star**: one long table with what happened (`sales`), around it small ones with who, what, where and when.

### Common mistakes

- A warehouse for 20 lakh rows → a summary table does it
- Reports on the main server at the busiest hour → step 2 or 3
- Two reports with two different numbers for "sales" → define the number **once**, in one view or one table

________________________________________________________________________________

## Which Database Do I Need?

```mermaid
flowchart TD
    A["New data to store"] --> B{"Only on one device<br/>or must it work offline?"}
    B -->|yes| S["SQLite"]
    B -->|no| C{"Can it be lost without harm?<br/>cache, session, counter"}
    C -->|yes| R["Redis"]
    C -->|no| D{"Sums over crores of rows,<br/>hardly any changes?"}
    D -->|yes| W["Warehouse or ClickHouse"]
    D -->|no| E{"More writes than one<br/>big server can take?"}
    E -->|"no (nearly always)"| P["PostgreSQL or MySQL"]
    E -->|yes| F{"All questions known,<br/>always by one key?"}
    F -->|yes| Y["DynamoDB or Cassandra"]
    F -->|no| V["Sharded SQL:<br/>Vitess, Citus, Aurora DSQL"]
```

| Situation | Take | Because |
|---|---|---|
| A shop, bookings, invoices, payments | PostgreSQL / MySQL | Transactions and rules |
| A new product, nobody knows the questions yet | PostgreSQL | Any question is possible later |
| A catalogue with different fields for each product | PostgreSQL with `JSONB`, or MongoDB | The core is equal, the rest is free |
| Articles and pages, each read as a whole | MongoDB or PostgreSQL | One document is one screen |
| Login sessions, rate limits, rankings | Redis | Fast, and it expires by itself |
| App for people without a good network | SQLite on the phone + PostgreSQL on the server | Offline first |
| Chat with crores of messages a day | Cassandra / DynamoDB, by conversation | Only writes and "the last 50" |
| Chat for a normal app | PostgreSQL | It's 20 lakh rows, not 2,000 crore |
| Values from 10,000 sensors | TimescaleDB, or PostgreSQL partitions | Only new rows, asked by time |
| Search with typos in a big shop | PostgreSQL first, OpenSearch later | A second system costs work every day |
| "Near me" | PostgreSQL with PostGIS | The best index for places |
| Questions to your own documents with AI | PostgreSQL with pgvector | Everything in one place |
| Sales reports over five years | Summary tables, then BigQuery or Redshift | Columns |
| Fraud rings, routes, recommendations over many steps | Neo4j | Connections are the question |
| Configuration, feature flags | A table, cached in the app | Small and rarely changed |
| Photos and PDFs | S3, and the link in the table | Cheap, and no database is built for it |

**One real app often ends up with three:** PostgreSQL for the truth, Redis for speed, S3 for files. That's enough for a very long time.

________________________________________________________________________________

# Part 7: Scaling

More users, more rows, more questions. The right order of steps saves most companies from ever needing the hard ones.

## Do the Numbers First

**The problem:** "We have a lot of data" isn't a number. Without numbers you either build far too much or wake up at night.

**1. Requests a second.** A day has 86,400 seconds. Say 100,000, and the sum gets easy:

| A day | Average a second | Peak (× 10) | That is |
|---|---|---|---|
| 1 lakh | 1 | 10 | A very small server |
| 10 lakh | 12 | 120 | A small server |
| 1 crore | 116 | 1,200 | One good server with the right indexes |
| 10 crore | 1,160 | 12,000 | Cache and replicas |
| 100 crore | 11,600 | 116,000 | Many servers |

People don't come evenly, so the **peak** counts: 5 to 10 times the average.

**2. Space.** Rows a day × bytes in a row × 365, then **× 2** for indexes:

```text
50,000 orders a day × 200 bytes                =  10 MB
150,000 order items × 80 bytes                 =  12 MB
                                          a day   22 MB
× 365 days                                     =   8 GB a year
× 2 for the indexes                            =  16 GB a year       fits on any laptop for 20 years
```

| One value | Bytes |
|---|---|
| `BIGINT`, a time, `DOUBLE` | 8 |
| `INT`, `DATE` | 3 to 4 |
| UUID | 16 |
| Short text | Its length + 1 |
| What the database adds to each row | About 20 to 30 |
| A photo from a phone | 3,000,000. That's why it doesn't belong in there |

**3. Busy connections = queries a second × time of one query.**

```text
500 queries a second × 5 ms     =  2.5 connections busy
500 queries a second × 200 ms   =  100 connections busy        ← same traffic, one missing index
```

This little sum explains most outages. Nothing grew, one query got slow.

**4. Memory.** The part of the data that's used every day, with its indexes, should fit into memory. Usually that's the newest months, not everything.

**What one server can take,** roughly: tens of thousands of small reads and a few thousand small writes a second, some terabytes, a billion rows in a table with good indexes.

**How to decide:** build for **ten times** today's numbers. Know what you'd do at a hundred times, and write it down. Don't build it.

### Common mistakes

- Sizing for the average → everybody comes at 9 o'clock
- *"We have crores of rows, we need big data tools."* → 5 crore rows × 200 bytes = 10 GB. That fits into the memory of one server

________________________________________________________________________________

## The Scaling Ladder

**The problem:** "How do you scale a database?" Many people answer "sharding". That's the **last** step, and the only one you can't easily take back.

**How to decide:** climb one step at a time, and only when the one before isn't enough:

| Step | Do | What it brings | What it costs |
|---|---|---|---|
| 1 | **Measure.** Find the query with the biggest total time | You work on the right thing | An hour |
| 2 | **Index and query** | Often **100 to 3,000 times** | Slower writes, some disk |
| 3 | **Fewer trips:** no N+1, batches, the right pool | 10 to 100 times | Some code |
| 4 | **Don't ask twice:** cache, summary tables | 10 to 1,000 times for reads | Old answers, and deciding when to throw them away |
| 5 | **A bigger server** | 2 to 10 times, no code | Money, and a minute of downtime |
| 6 | **Read replicas** | Reads × number of copies | Answers may be a moment old |
| 7 | **Smaller tables:** archive, partitions | Old data leaves in milliseconds | Rules for keys, a monthly job |
| 8 | **Split by feature:** one database for orders, one for chat | Each grows on its own | No joins and no transactions between them |
| 9 | **Sharding** | Writes × number of servers | Every question without the key gets hard, forever |

```mermaid
flowchart TD
    A["The database is too slow"] --> B{"Is one query<br/>eating the time?"}
    B -->|yes| C["Index, rewrite, batch"]
    B -->|no| D{"The same answers<br/>again and again?"}
    D -->|yes| E["Cache or summary table"]
    D -->|no| F{"Mostly reads?"}
    F -->|yes| G["Bigger server, then replicas"]
    F -->|no| H{"Is the table big because<br/>of old rows?"}
    H -->|yes| I["Archive, partitions"]
    H -->|no| J["Bigger server, split by feature,<br/>at the very end: shards"]
```

**Reads are easy to scale, writes are hard.** Any number of copies can answer a question. But every copy must also do **every** write, so more copies bring nothing for writing.

| Word | Meaning |
|---|---|
| **Scale up** (vertical) | A bigger server |
| **Scale out** (horizontal) | More servers |
| **Replica** | The **same** data again |
| **Partition** | One table in pieces, on **one** server |
| **Shard** | One table in pieces, on **many** servers |

**An example with numbers:** a list took 352 ms. 50 people open it each second, so it needs 18 CPU cores. Step 5 would have been a huge server. Step 2 was one line, and the list needs 0.1 ms.

### Common mistakes

- Step 6 before step 2 → you pay for three servers that all do the same full scan
- Jumping to microservices because the database is slow → now you have the same slow query **and** a network

________________________________________________________________________________

## Caching and Summary Tables

**The problem:** the start page asks the same 12 questions for each visitor. 1,000 visitors a minute, 12,000 times the same answer.

| Way | Good for | How old may it be? |
|---|---|---|
| **Cache in the app's memory** | Settings, small lists | Minutes. Each server has its own copy |
| **Redis** in front of the database | Product pages, profiles | Seconds to minutes, you decide |
| **Summary table** | Reports, dashboards, counters | Until the next run |
| **Materialized view** (PostgreSQL) | The same, with less code | Until `REFRESH` |
| **Cached in the browser or CDN** | Pictures, public pages | Hours to days |

**The usual way with Redis** ("cache-aside"): look in Redis. Nothing there? Ask the database, put the answer into Redis **with an end time**, return it. After a change: **delete** the key. Every step with code, also what happens when 1,000 visitors miss at the same moment, is in the [Redis notes](https://github.com/berasumitdev/redis-design-patterns).

**A summary table,** filled again for yesterday and today, every five minutes. It can run twice without harm. The practice data ends on 3 June 2026, so `2026-06-02` stands for "yesterday" (in real life `CURRENT_DATE` minus one day):

```sql
CREATE TABLE daily_sales (
  day    DATE           PRIMARY KEY,
  orders INT            NOT NULL,
  money  DECIMAL(14, 2) NOT NULL
);
```

```sql
-- PostgreSQL
INSERT INTO daily_sales (day, orders, money)
SELECT DATE(created_at), COUNT(*), SUM(total) FROM orders
WHERE status <> 'CANCELLED' AND created_at >= DATE '2026-06-02'
GROUP BY DATE(created_at)
ON CONFLICT (day) DO UPDATE SET orders = EXCLUDED.orders, money = EXCLUDED.money;
```

```sql
-- MySQL
INSERT INTO daily_sales (day, orders, money)
SELECT * FROM (
  SELECT DATE(created_at) AS day, COUNT(*) AS orders, SUM(total) AS money FROM orders
  WHERE status <> 'CANCELLED' AND created_at >= DATE '2026-06-02'
  GROUP BY DATE(created_at)
) AS fresh
ON DUPLICATE KEY UPDATE orders = fresh.orders, money = fresh.money;
```

**How to decide:** ask "what happens if this is five minutes old?" Nothing → cache it. Somebody loses money → don't.

### Common mistakes

- A cache against a slow query → the first visitor after each end time still waits. Repair the query first
- No end time → one forgotten delete, and the wrong price stays forever
- Caching "the orders of the user" without the user in the key → one person sees the orders of another

________________________________________________________________________________

## Replication: Copies of the Data

**The problem:** one server can die. One server can also only answer so many questions. Both get better with copies that are kept up to date all the time.

```mermaid
flowchart LR
    A["App"] -->|writes| P[("Main server<br/>primary")]
    P -->|log of all changes| R1[("Replica 1")]
    P -->|log of all changes| R2[("Replica 2")]
    A -->|reads| R1
    A -->|reads| R2
```

The main server writes every change into a log anyway. The replicas read that log and do the same.

| When does `COMMIT` say OK? | Name | If the main server dies | Price |
|---|---|---|---|
| As soon as it has the change itself | **Asynchronous** (the default) | The last moments are lost | None |
| When one replica **has** the change | **Semi-synchronous** (MySQL) | Nothing is lost | A network trip for each commit. If no replica answers for 10 seconds, it goes on **without** waiting |
| When a replica has **saved** it | **Synchronous** (PostgreSQL: `synchronous_standby_names`) | Nothing is lost | The same, and if that replica is gone, writing stops. Use at least two |

**What gets sent?**

| | Physical | Logical |
|---|---|---|
| Sends | Pages and bytes | Rows: "order 7 is now PAID" |
| The copy is | Exactly equal, the whole server | Only the tables you want, also another version |
| Use it for | Replicas, failover | Upgrades without downtime, moving, feeding other systems |
| Examples | PostgreSQL streaming | MySQL binlog, PostgreSQL publications |

**Who may write?**

| Form | How | Where |
|---|---|---|
| **One leader** | One server takes all writes | MySQL, PostgreSQL, MongoDB. Simple and right for nearly everybody |
| **Many leaders** | Several take writes, conflicts must be solved | Several continents, offline apps |
| **No leader** | Write to several, read from several, the newest wins | Cassandra, DynamoDB inside |

**What a replica gives you:** somebody who takes over, more reads, reports that disturb nobody, backups without load.

**What it doesn't give you:** faster writes. And **no backup**: if somebody deletes a table, the replica deletes it too, a millisecond later.

**How to decide:**

| You need | Take |
|---|---|
| A small app that may be down for an hour | One server and good backups |
| Back within a minute or two | One replica that takes over by itself |
| Not a single lost order | Semi-synchronous or synchronous, with two replicas |
| More reads | Asynchronous replicas, after indexes and cache |
| Reports that disturb nobody | One replica only for them |

You can build one yourself in [Part 8](#lab-a-replica-on-your-laptop).

### Common mistakes

- *"We have a replica, so we need no backup."* → The most expensive sentence of this document
- Two servers that both take writes "for safety" → two truths. Nobody can put them together again

________________________________________________________________________________

## Reading from a Replica Safely

**The problem:** Asha changes her address and presses Save. The page loads again, from the replica, and shows the **old** address. She saves again. Then she calls.

How old is a replica? Measured on one laptop, without any real network. Write on the main server, read at once from the replica:

| | Reads that were still old | Behind |
|---|---|---|
| PostgreSQL | 296 of 300 | 0.4 ms on average, 112 ms at worst under load |
| MySQL, through Sequelize | 98 of 100 | The same size |
| MySQL, while big indexes were built | All | More than **400 seconds** |

So it's nearly always old right after a write. It just doesn't matter for most questions.

**How to decide for each question:**

| Question | Where | Why |
|---|---|---|
| "Show me what I just saved" | Main server | The user knows the right answer |
| Stock, balance, "may this user do that?" | Main server | A wrong decision costs money |
| Anything inside a transaction that writes | Main server | It would mix two moments |
| Lists, search, product pages | Replica | A second old is fine |
| Reports, exports | Replica | They're heavy |

**Four ways to read your own writes:**

1. After a write, send **this user** to the main server for five seconds. Simple and good enough for nearly everything.
2. Use the answer of the write itself on the screen, and don't ask again.
3. Wait until the replica has it. MySQL: `SELECT WAIT_FOR_EXECUTED_GTID_SET('<position>', 1)`. PostgreSQL 19: `WAIT FOR LSN '<position>'`.
4. Important pages always read from the main server.

**Sequelize** sends `SELECT`s to the replica and everything else, also every transaction, to the main server:

```js
const sequelize = new Sequelize('shop', null, null, {
  dialect: 'mysql',
  replication: {
    write: { host: 'db-main',    username: 'app', password: process.env.DB_PASSWORD },
    read: [{ host: 'db-replica', username: 'app', password: process.env.DB_PASSWORD }],
  },
});

await Order.findAll();                          // replica
await Order.findByPk(7, { useMaster: true });   // main server: this must be fresh
```

**Spring** decides by the annotation: `@Transactional(readOnly = true)` goes to the replica.

```java
@Bean
DataSource dataSource(@Value("${app.primary}") String primary, @Value("${app.replica}") String replica) {
    var routing = new LazyConnectionDataSourceProxy(pool(primary));   // pool() builds a HikariDataSource
    routing.setReadOnlyDataSource(pool(replica));
    return routing;
}
```

Both were tested with two real servers.

### Common mistakes

- All reads to the replica from one day to the next → start with reports, then lists
- Nobody watches how far behind it is → a replica that's an hour old still answers politely. Set an alarm

________________________________________________________________________________

## Partitioning: One Table in Pieces

**The problem:** a table of events grows by 10 lakh rows a day. Nobody asks for last year's, but they slow down every index, every backup and every clean-up. Deleting a month takes hours.

**Partitioning** cuts one table into pieces, usually one for each month. To your code it still looks like one table.

```sql
-- PostgreSQL
CREATE TABLE events (
  id         BIGINT      GENERATED ALWAYS AS IDENTITY,
  created_at TIMESTAMPTZ NOT NULL,
  payload    JSONB       NOT NULL,
  PRIMARY KEY (id, created_at)                          -- the date must be part of the key
) PARTITION BY RANGE (created_at);

CREATE TABLE events_2026_11 PARTITION OF events FOR VALUES FROM ('2026-11-01') TO ('2026-12-01');
CREATE TABLE events_2026_12 PARTITION OF events FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');
CREATE INDEX ON events (created_at);                    -- created on every piece

INSERT INTO events (created_at, payload) VALUES ('2026-11-20', '{}'), ('2026-12-20', '{}');

ALTER TABLE events DETACH PARTITION events_2026_11 CONCURRENTLY;   -- still there, if you want to archive it
DROP TABLE events_2026_11;
```

```sql
-- MySQL
CREATE TABLE events (
  id         BIGINT   AUTO_INCREMENT,
  created_at DATETIME NOT NULL,
  payload    JSON     NOT NULL,
  PRIMARY KEY (id, created_at),
  KEY (created_at)
)
PARTITION BY RANGE COLUMNS (created_at) (
  PARTITION p2026_11 VALUES LESS THAN ('2026-12-01'),
  PARTITION p2026_12 VALUES LESS THAN ('2027-01-01'),
  PARTITION future   VALUES LESS THAN (MAXVALUE)
);

INSERT INTO events (created_at, payload) VALUES ('2026-11-20', '{}'), ('2026-12-20', '{}');

-- every month: a new piece, and the oldest one goes
ALTER TABLE events REORGANIZE PARTITION future INTO (
  PARTITION p2027_01 VALUES LESS THAN ('2027-02-01'),
  PARTITION future   VALUES LESS THAN (MAXVALUE)
);
ALTER TABLE events DROP PARTITION p2026_11;
```

**What it brings:**

| | MySQL | PostgreSQL |
|---|---|---|
| Delete a month with `DELETE` | 5.8 s | 402 ms |
| Drop the piece | **0.25 s** | **13 ms** |

And a question with the date in `WHERE` opens only the pieces it needs. In `EXPLAIN` you see just `events_2026_12`.

**What it doesn't bring:** a normal query by ID or customer isn't faster. The index had that covered already. Without the date in `WHERE` it's even slower, because every piece must be asked.

**How to decide:** all three should be true.

1. The table is bigger than the server's memory, or you delete old data regularly.
2. Nearly every question has the date (or the cutting column) in `WHERE`.
3. You can live with the rules: the column is part of every unique key, and in MySQL there are no foreign keys on this table.

### Common mistakes

- Nobody creates next month's piece → inserts fail on the first at midnight (`no partition of relation "events" found`). Create them six months ahead with a job (`pg_partman` in PostgreSQL)
- Partitions for 10 lakh rows → no. Think again above some crores
- Thousands of small pieces, one a day for ten years → planning gets slow. Months are usually right

________________________________________________________________________________

## Sharding: One Table on Many Servers

**The problem:** the biggest server you can buy is full of **writes**. Replicas don't help, every one of them has to do all writes too. Now the rows must be spread: customers 1 to 10 lakh here, the others there.

**The shard key** is the column that decides where a row lives. It's the most important decision in this whole document, and the hardest to change.

| A good key | Shop: `customer_id` | Shop: `created_at` | Shop: `status` |
|---|---|---|---|
| Many different values | Yes | Yes | **No**, four |
| The load spreads evenly | Yes, unless one customer is giant | **No**, today's server does everything | **No** |
| Nearly every question contains it | Yes: "my orders" | Sometimes | Rarely |
| Never changes | Yes | Yes | **No** |

**How the key finds its server:**

| Way | Example | Good | Bad |
|---|---|---|---|
| **Range** | 1 to 10 lakh → A | Easy, ranges stay together | New customers all land on the last server |
| **Hash** | `hash(id) % 4` | Even | A fifth server moves nearly everything |
| **Hash ring** | The next point on a circle | A new server moves only its share | More code |
| **Fixed buckets** | `hash(id) % 1024`, and a small table: bucket → server | Move one bucket at a time | A table you must keep safe |
| **Directory** | A table: customer → server | Any rule you like: a giant gets its own server | One more lookup |

What happens when a fifth server joins, measured with 10 lakh keys:

| | Keys that must move |
|---|---|
| `hash % 5` instead of `hash % 4` | **80%** |
| Hash ring | **20%** |

**In code,** with the customer as the key:

```js
const shardFor = customerId => shards[customerId % shards.length];

// one customer: one server answers
const ordersOf = async customerId => (await shardFor(customerId).execute(
  'SELECT id, total FROM orders WHERE customer_id = ? ORDER BY id', [customerId]))[0];

// a question without the key: ask everybody, then merge
async function biggestOrders(limit) {
  const parts = await Promise.all(shards.map(shard =>
    shard.query('SELECT id, total FROM orders ORDER BY total DESC LIMIT ?', [limit])));
  return parts.flatMap(([rows]) => rows).sort((a, b) => b.total - a.total).slice(0, limit);
}
```

**What you lose on that day:**

| Before | After |
|---|---|
| `JOIN` across everything | Only inside one shard. Small tables (products) are copied to each one |
| One transaction | Only inside one shard. Otherwise a [saga](#data-in-several-services) |
| `UNIQUE (email)` | Only inside one shard. You need an extra table: email → customer |
| Counting IDs | Each shard would count for itself. Use UUID v7 or Snowflake IDs |
| `ORDER BY ... LIMIT 20` over everything | Ask all, merge. Page 500 is impossible |
| One backup, one migration | One for each shard, at the same time |

**Moving to more shards while the app runs:** copy the buckets in the background → send new writes to the old **and** the new place → compare → switch reading → delete the old copy. Each step can be taken back.

**Don't write it yourself.** Let a system do it:

| System | What it is |
|---|---|
| **Vitess** | Sharded MySQL. Made at YouTube |
| **Citus** | Sharded PostgreSQL, an extension |
| **CockroachDB, YugabyteDB, TiDB, Aurora DSQL** | "Distributed SQL": many servers that look like one database |
| **MongoDB** | Sharding is built in |
| **DynamoDB, Cassandra** | Sharded from the first row, there's no other form |

**How to decide:** when one big server really can't take the writes any more, or the data doesn't fit (many terabytes), and steps 1 to 8 are done. If you sell to companies, the company is usually the perfect key ([one app, many companies](#case-7-one-app-many-companies)).

### Common mistakes

- *"A partition is a shard."* → Partition: pieces on **one** server, against old rows. Shard: pieces on **many** servers, against too many writes
- The date as the key → one hot server, the others sleep
- One customer with half of all orders → give them their own server, or split their key further

________________________________________________________________________________

## How Each Database Scales

| | More reads | More writes | What you do yourself |
|---|---|---|---|
| **PostgreSQL** | Replicas | Bigger server, partitions, Citus | Pooler (PgBouncer), failover tool (Patroni), or a managed service |
| **MySQL** | Replicas | Bigger server, Vitess | The same. InnoDB Cluster or a managed service |
| **MongoDB** | Read from secondaries in the replica set | Sharded cluster, built in | Choose the shard key well |
| **SQLite** | Nothing needed, it's local | One writer. One file for each user is a real answer | Copy the file: Litestream |
| **Redis** | Replicas | Redis Cluster: 16,384 slots spread over servers | Keys that belong together get the same `{tag}` |
| **DynamoDB** | By itself | By itself, if the key spreads well | Think about the keys. And the bill |
| **Cassandra** | More servers | More servers, nearly without a limit | One table for each question |

**How to decide:** "It scales" is never a property of a database alone. It always means "it scales **if** you ask by the key". With that rule, MySQL scales too.

### Common mistakes

- *"MongoDB scales and SQL doesn't."* → One MongoDB replica set has one server for writing, exactly like MySQL. Both need shards for more, and both need a good key
- Comparing the biggest company of one database with your smallest server of the other

________________________________________________________________________________

## CAP, Quorum and "Eventually"

**The problem:** two copies of the data, and the cable between them breaks. A user wants to write to one of them. What do you do?

**CAP** says: while the network is broken, you can keep only one of two things.

| Choose | You say | Example |
|---|---|---|
| **C**onsistency | "Sorry, I can't answer right now" | Bank account, stock, seats |
| **A**vailability | "Here's an answer, it may be old" | Likes, product texts, a timeline |

**P** is the broken network. You can't choose against it, it happens. And when nothing is broken, there's still a choice: wait for the other copy (slower, always right) or don't (faster, maybe old).

**Quorum: the majority decides.** With N copies, write to W and read from R. If **W + R > N**, at least one copy you read has the newest value:

| N | W | R | You get |
|---|---|---|---|
| 3 | 2 | 2 | Right answers, one server may die |
| 3 | 1 | 1 | Fast, but maybe old |
| 3 | 3 | 1 | Very fast reads, but one dead server stops all writes |

That's also why clusters have 3 or 5 servers, never 2. With two, after a break each side thinks the other one is dead, and both take writes (**split brain**).

**"Eventually consistent"** means: if nobody writes any more, all copies will be equal after a moment. Usually it's milliseconds. There's no promise how long.

| Guarantee | In plain words | Enough for |
|---|---|---|
| **Strong** | Everybody always sees the newest | Money, stock, logins |
| **Read your own writes** | **You** see your changes at once | Profiles, posts, settings |
| **Monotonic reads** | Never jumps back in time | Lists, chats |
| **Eventual** | It'll be right soon | Counters, recommendations, statistics |

**How to decide:** not once for the whole app, but **for each feature**. The number of likes may be ten seconds old. The question "is the seat still free?" may not.

### Common mistakes

- *"We choose CA."* → Works only with one server. As soon as there are two, the network can break
- *"Eventual is bad."* → Your bank card works that way in a plane, and everybody's happy

________________________________________________________________________________

## Data in Several Services

**The problem:** orders, payments and stock became three services with three databases. "All or nothing" in one transaction isn't possible any more.

**First the honest question: must they be separate?** One app with one database and clean modules is simpler, faster to build and correct by itself. Split when **teams** stand in each other's way, or when one part needs a very different size.

**If yes, four rules:**

1. **Each service owns its data.** Nobody else reads its tables. They ask, or listen to its events.
2. **Copies are allowed.** The order keeps the name and price of the product from that day.
3. **Save and tell in one step:** the [outbox](#doing-it-only-once).
4. **Every receiver can handle doubles.**

**A saga** replaces the big transaction with small ones. If a step fails, the ones before are **undone by a new action**:

| Step | Service | If a later step fails |
|---|---|---|
| 1. Save the order as PENDING | Orders | Set it to CANCELLED |
| 2. Reserve the stock | Stock | Give it back |
| 3. Charge the card | Payments | Pay it back |
| 4. Set the order to CONFIRMED | Orders | |

Between steps 1 and 4 the world is half done, and everybody can see it. So the screen must be able to say "we're working on it".

**Feeding other systems** (search, reports, cache): read the log of the database and turn each change into an event. That's **CDC** (change data capture), for example with Debezium. Nothing in your code can forget it.

**How to decide:**

| You need | Take |
|---|---|
| Always correct, no waiting | One database, one transaction |
| Two or three steps over services | Saga, one service leads |
| Many listeners, steps don't matter | Events with an outbox |
| Two databases that must commit together (two-phase commit) | Avoid it. If one hangs, both are locked |

### Common mistakes

- Two services write to the same table → that isn't two services. It's one with two deployments
- *"Save, then send the event"* without an outbox → one day the app dies exactly in between

________________________________________________________________________________

# Part 8: Copies, Backups and Daily Care

The part you only miss on the worst day. Do these labs once, calmly, so the real day isn't your first time.

## Lab: A Replica on Your Laptop

**The problem:** "We have a replica" is easy to say. After you've built one yourself, you know what it can and can't do.

Add these to your `compose.yaml` from [Part 0](#your-practice-lab):

```yaml
  postgres-replica:
    image: postgres:18
    user: postgres
    environment:
      PGPASSWORD: replpass
    command: >
      bash -c '[ -s "$$PGDATA/PG_VERSION" ] || pg_basebackup -h postgres -U repl -D "$$PGDATA" -R -c fast;
      chmod 700 "$$PGDATA"; exec postgres'
    ports: ["127.0.0.1:5434:5432"]
  mysql-replica:
    image: mysql:8.4
    command: --server-id=2 --gtid-mode=ON --enforce-gtid-consistency=ON
    environment:
      MYSQL_ROOT_PASSWORD: secret
    ports: ["127.0.0.1:3308:3306"]
```

**PostgreSQL:** a user for copying, the permission to connect, start:

```bash
docker compose exec postgres psql -U postgres -c "CREATE ROLE repl LOGIN REPLICATION PASSWORD 'replpass'"
docker compose exec postgres bash -c 'echo "host replication repl all scram-sha-256" >> "$PGDATA/pg_hba.conf"'
docker compose exec postgres psql -U postgres -c "SELECT pg_reload_conf()"
docker compose up -d postgres-replica

# does it follow?
docker compose exec postgres psql -U postgres -c "SELECT client_addr, state, sync_state, replay_lag FROM pg_stat_replication"
```

`pg_basebackup` copies the whole server once. `-R` writes down where to continue, and from then on it streams the log.

**MySQL:** the replica reads the log of changes (binlog) from the start:

```bash
docker compose up -d mysql-replica
docker compose exec mysql mysql -uroot -psecret -e "
  CREATE USER 'repl'@'%' IDENTIFIED BY 'replpass';
  GRANT REPLICATION SLAVE ON *.* TO 'repl'@'%'"
docker compose exec mysql-replica mysql -uroot -psecret -e "
  CHANGE REPLICATION SOURCE TO SOURCE_HOST='mysql', SOURCE_USER='repl', SOURCE_PASSWORD='replpass',
    SOURCE_AUTO_POSITION=1, GET_SOURCE_PUBLIC_KEY=1;
  START REPLICA;
  SET PERSIST super_read_only = ON"

# does it follow? Both must say Yes
docker compose exec mysql-replica mysql -uroot -psecret -e "SHOW REPLICA STATUS\G" | grep -E "Running:|Behind|Error:"
```

**Play with it:**

1. Change a price on the main server, read it on the replica.
2. Try to write on the replica. PostgreSQL: `cannot execute UPDATE in a read-only transaction`. MySQL: error 1290.
3. Drop a table on the main server. Look at the replica. It's gone there too.

**MongoDB:** three servers decide together who leads. Start three with `mongod --replSet rs0 --bind_ip_all`, then once:

```js
// mongosh on the first one
rs.initiate({ _id: 'rs0', members: [
  { _id: 0, host: 'mongo1:27017' }, { _id: 1, host: 'mongo2:27017' }, { _id: 2, host: 'mongo3:27017' },
] });
rs.status().members.map(m => `${m.name} ${m.stateStr}`);
```

### Common mistakes

- A replica that can be written to → sooner or later somebody does, and it's different forever. `super_read_only` in MySQL
- A running server with data gets a new MySQL replica → first load a backup (`mysqldump --set-gtid-purged=ON`), then start. The old logs are usually gone already

________________________________________________________________________________

## Lab: When the Main Server Dies

**The problem:** it's 2 a.m. and the main server doesn't answer. The replica has everything. How does it take over?

```bash
docker compose stop postgres                                                        # the disaster
docker compose exec postgres-replica psql -U postgres -c "SELECT pg_promote()"      # you are the main server now
docker compose exec postgres-replica psql -U postgres shop -c "UPDATE products SET stock = 1 WHERE id = 4"
```

In MySQL: `STOP REPLICA; RESET REPLICA ALL; SET PERSIST super_read_only = OFF; SET PERSIST read_only = OFF;`

The switch itself took **0.13 seconds**. What really takes time: noticing it, being sure, choosing the freshest replica, and telling all apps the new address.

**Now the dangerous part.** Start the old server again:

```bash
docker compose start postgres
for server in postgres postgres-replica; do
  docker compose exec $server psql -U postgres shop -c "SELECT pg_is_in_recovery() AS replica, stock FROM products WHERE id = 4"
done
```

| | Says "I'm a replica" | Stock of product 4 |
|---|---|---|
| `postgres` (the old one) | No | 10 |
| `postgres-replica` (the new one) | No | 1 |

**Two main servers with two truths.** That's **split brain**. An app that still knows the old address writes there happily, and nobody can join the two again. So the old one must never come back by itself. Delete its data and make it a new replica.

| Who does this for you? | |
|---|---|
| PostgreSQL | Patroni, or a managed service |
| MySQL | InnoDB Cluster, Orchestrator, or a managed service |
| MongoDB | Built in: the others vote, usually done within 12 seconds |
| AWS | Multi-AZ: 60 to 120 seconds, the address stays the same |

**Your app has work, too:** after a failover all old connections are dead. The pool must throw them away and connect again, and a write that failed in the middle needs a retry ([only once](#doing-it-only-once)).

### Common mistakes

- Automatic failover with two servers → you need a third vote, otherwise a broken cable gives you two main servers
- Never tested → do it once a year, at a quiet hour, on purpose

________________________________________________________________________________

## Backups

**The problem:** a colleague runs `DELETE FROM customers` without `WHERE`. A bug writes nonsense for three days. Somebody steals the password and deletes everything. No replica helps, it copies every one of these mistakes within a millisecond.

| What happens | Replica | Multi-AZ | Backup | Backup **+ log** |
|---|---|---|---|---|
| The server dies | **Yes** | **Yes** | Yes, slowly, data since the backup is lost | Yes, slowly |
| Somebody deletes a table | No | No | Yes, back to last night | **Yes, to the second before** |
| A bug destroys data for days | No | No | Yes | **Yes** |
| The whole data center burns | If it's somewhere else | Yes | If it's somewhere else | If it's somewhere else |
| The account is stolen | No | No | Only if it's in **another account** | The same |

**Two numbers decide everything.** The business must say them, not you:

| | Question | Cheap | Expensive |
|---|---|---|---|
| **RPO** | How much may be **lost**? | One day: a backup every night | Minutes or seconds: backup + log |
| **RTO** | How long may it take to be **back**? | Hours: restore from a file | Minutes: a replica takes over |

**Rule 3-2-1:** three copies, two kinds of storage, one far away and out of reach of the normal account.

**Two ways to copy:**

| | Logical | Physical |
|---|---|---|
| What | SQL commands or rows | The files of the server |
| Tools | `mysqldump`, `pg_dump`, `mongodump` | XtraBackup, `pg_basebackup`, pgBackRest, disk snapshots |
| Restore | Slow: every index is built again | Fast |
| Good for | Up to some tens of GB, one table, another version | Big databases, point-in-time restore |

**The commands:**

```bash
# PostgreSQL
pg_dump -Fc -d shop -f shop.dump                              # one file, compressed, consistent
pg_restore --create --clean --if-exists -d postgres shop.dump
pg_restore -d shop -t orders shop.dump                        # only one table

# MySQL
mysqldump --single-transaction --routines --events --databases shop > shop.sql
mysql < shop.sql

# MongoDB
mongodump --db shop --archive=shop.archive --gzip
mongorestore --archive=shop.archive --gzip
```

`--single-transaction` is important: without it, `mysqldump` **locks** the tables while it runs.

SQLite: `VACUUM INTO 'backup.db'`. Redis: copy the `dump.rdb`. DynamoDB: switch on point-in-time recovery, then any second of the last 35 days.

**A backup that was never restored isn't a backup.** Once a month, let a script restore the newest one into an empty server, count the rows and compare them with yesterday. Write down how long it took. That's your real RTO.

**How to decide:**

| You have | Do |
|---|---|
| A managed service (RDS) | Switch on automatic backups, 14 to 35 days. Plus a copy in another account |
| Your own server, some GB | `pg_dump` every night to S3, with a lifecycle rule |
| Your own server, important data | pgBackRest or XtraBackup, plus the log all the time |

### Common mistakes

- The backup lies on the same server → it dies together with it
- *"The job is green every night."* → In one lab run, not a single log file was saved, because the folder belonged to the wrong user. The database went on without a word. Check the **result**: `SELECT archived_count, failed_count FROM pg_stat_archiver`
- The backup isn't encrypted → it contains everything your database protects

________________________________________________________________________________

## Lab: Back to One Minute Before the Accident

**The problem:** the backup is from 3 a.m. The table was deleted at 14:32. You want everything until 14:31:59. This is called **point-in-time recovery** (PITR).

**The idea:** an old full copy **plus** the log of every change since then. Copy back, replay the log, stop just before the mistake.

**PostgreSQL.** The server must save its log files all the time. Change the service in `compose.yaml`:

```yaml
  postgres:
    image: postgres:18
    command: >
      postgres -c shared_preload_libraries=pg_stat_statements
      -c archive_mode=on -c archive_command='test ! -f /archive/%f && cp %p /archive/%f'
    environment:
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: shop
    volumes: ["archive:/archive"]
    ports: ["127.0.0.1:5433:5432"]

volumes:
  archive:
```

```bash
docker compose up -d postgres
docker compose exec -u root postgres chown postgres /archive          # it must be allowed to write there

# 1. the full copy of last night
docker compose exec -u postgres postgres pg_basebackup -U postgres -D /archive/base -c fast

# 2. a normal day: a new order comes in. Remember this moment
docker compose exec postgres psql -U postgres shop -c "INSERT INTO orders (customer_id, status, total) VALUES (6, 'PAID', 2499.00)"
docker compose exec postgres psql -U postgres -c "SELECT now()"

# 3. the accident
docker compose exec postgres psql -U postgres shop -c "DROP TABLE order_items, orders"
docker compose exec postgres psql -U postgres -c "SELECT pg_switch_wal()"      # hand over the last piece of the log

# 4. a second server: the old copy, then the log until your moment (put in your own time)
docker compose run -d --name restored -u postgres postgres bash -c '
  mkdir -p "$PGDATA" && cp -r /archive/base/. "$PGDATA" && chmod 700 "$PGDATA" && touch "$PGDATA/recovery.signal" &&
  exec postgres -c "restore_command=cp /archive/%f %p" -c "recovery_target_time=2026-12-20 14:31:59+00" -c recovery_target_action=promote'

docker exec restored psql -U postgres shop -c "SELECT COUNT(*) FROM orders"    # 11: also the order after the backup

# 5. only the two lost tables go back into the real server
docker exec restored pg_dump -U postgres -t orders -t order_items shop | docker compose exec -T postgres psql -U postgres shop
```

Step 5 matters: you don't throw away what other people did after the accident. You bring back only what was lost.

**MySQL.** A nice trick without any extra program: a restored copy becomes a **replica that stops just before** the bad command.

```bash
# on the main server: which log files are there, and what's the number of the bad command?
docker compose exec mysql mysql -uroot -psecret -e "SHOW BINARY LOGS"
docker compose exec mysql mysql -uroot -psecret -e "SHOW BINLOG EVENTS IN 'binlog.000002'" | grep -B 1 "DROP TABLE"
```

```text
Gtid    SET @@SESSION.GTID_NEXT= 'cd62194a-fc1b-11f1-b4a1-9009df162d6c:91103'     ← this number
Query   use `shop`; DROP TABLE `order_items`,`orders`
```

```text
-- on an empty second server
RESET BINARY LOGS AND GTIDS;                         (before MySQL 8.4: RESET MASTER)
load the last backup, made with mysqldump --single-transaction --set-gtid-purged=ON
CHANGE REPLICATION SOURCE TO SOURCE_HOST='mysql', SOURCE_USER='repl', SOURCE_PASSWORD='replpass',
  SOURCE_AUTO_POSITION=1, GET_SOURCE_PUBLIC_KEY=1;
START REPLICA UNTIL SQL_BEFORE_GTIDS = 'cd62194a-fc1b-11f1-b4a1-9009df162d6c:91103';
```

Then copy the lost tables back with `mysqldump shop orders order_items`. The other way is `mysqlbinlog --stop-datetime='2026-12-20 14:31:59'`, a program that the small Docker image may not contain. Both ways were tested.

**On RDS** it's one command or a few clicks: "restore to point in time". It always creates a **new** instance, and step 5 stays your job.

### Common mistakes

- Restoring over the live database in panic → restore **next to it**, look, then copy what's missing
- Nobody knows the exact moment → write it down at once, and stop the app from writing if the damage goes on

________________________________________________________________________________

## Changing Tables While People Use Them

**The problem:** `ALTER TABLE` on your laptop takes a millisecond. On a live table with 2 crore rows it can stop the whole app.

**What's fast and what isn't,** measured with 20 lakh rows:

| Change | MySQL 8 | PostgreSQL 18 |
|---|---|---|
| Add a column | 0.1 s | 2 to 5 ms |
| A longer `VARCHAR` | 0.03 s | About the same |
| `DECIMAL(10, 2)` → `DECIMAL(12, 2)` | **45 s, copies the table** | 2.5 ms |
| `BIGINT` → text | Copies the table | **13 s, locks everybody out** |
| Create an index | 5 s, reads and writes go on | 1.3 s, **blocks writes** |
| `CREATE INDEX CONCURRENTLY` | Not needed | 1.9 s, writes go on |

**Even a fast change can stop everything.** It needs the table for itself, for a moment. If a long report is running, the `ALTER` waits for it, **and everybody who comes later waits behind the `ALTER`**. So always set a limit, and try again later:

```sql
-- PostgreSQL
SET lock_timeout = '2s';
ALTER TABLE customers ADD COLUMN full_name TEXT;
```

```sql
-- MySQL: with ALGORITHM it refuses, instead of secretly copying the table
SET SESSION lock_wait_timeout = 2;
ALTER TABLE customers ADD COLUMN full_name VARCHAR(100), ALGORITHM = INSTANT;
```

**Renaming or changing something: grow first, shrink later.** During a rollout the old and the new version of your app run **at the same time**. Both must work with the table:

| Step | Table | App |
|---|---|---|
| 1. Grow | Add `full_name`, may be empty | Old: knows nothing about it |
| 2. Write both | | New: writes `name` **and** `full_name` |
| 3. Fill | Old rows in portions of 10,000 | |
| 4. Read the new one | | Newer: reads `full_name` |
| 5. Stop the old one | | Newest: writes only `full_name` |
| 6. Shrink | Drop `name`, a week later | |

Each step can be taken back. `ALTER TABLE ... RENAME COLUMN` in one step can't: the old app crashes in the same second.

**Rules on a big table, without a long lock** (PostgreSQL): first for new rows only, then check the old ones calmly:

```sql
-- PostgreSQL
UPDATE customers SET full_name = name WHERE id BETWEEN 1 AND 10000 AND full_name IS NULL;    -- in portions

ALTER TABLE customers ADD CONSTRAINT full_name_set CHECK (full_name IS NOT NULL) NOT VALID;
ALTER TABLE customers VALIDATE CONSTRAINT full_name_set;
ALTER TABLE customers ALTER COLUMN full_name SET NOT NULL;
ALTER TABLE customers DROP CONSTRAINT full_name_set;
```

`NOT VALID` and then `VALIDATE` work for foreign keys in the same way.

**For MySQL changes that copy the table,** use **gh-ost** or **pt-online-schema-change**. They fill a new table in the background and swap the names at the end.

**How to decide,** before every migration:

1. How many rows does the table have **on the live system**?
2. Does the change rewrite the table? Try it on a copy of that size.
3. Does the old version of the app still work after it?
4. Is there a time limit for the lock?
5. How do I go back?

### Common mistakes

- Migration and new code in the same second → first the table grows, then the code comes
- Changing the live database by hand → a migration file in Git, always. Otherwise the test system and the live system drift apart
- Editing a migration that already ran → write a new one

________________________________________________________________________________

## What to Watch

**The problem:** customers shouldn't be the ones who tell you that the disk is full.

| Watch | Alarm when | Because |
|---|---|---|
| **Free disk** | Below 20% | A full disk stops everything. The worst and most avoidable outage |
| **Slowest 5% of the queries** (p95) | Twice the normal value | The average hides trouble |
| **Connections** | Above 80% of the maximum | Then new ones are refused |
| **Waiting for a connection** in the app | More than a few ms | Slow queries or a leak |
| **Replica behind** | More than 10 seconds | Users see old data |
| **Oldest open transaction** | Older than 5 minutes | Holds locks, stops the clean-up |
| **Pages from memory** | Below 95 to 99% | Memory is too small, or an index is missing |
| **Last good backup** | Older than a day | You know why |

```sql
-- PostgreSQL
SELECT round(100.0 * sum(blks_hit) / sum(blks_hit + blks_read), 2) AS from_memory FROM pg_stat_database;

SELECT pid, state, now() - xact_start AS open_for, left(query, 60) AS query
FROM pg_stat_activity WHERE xact_start IS NOT NULL ORDER BY xact_start;

SELECT relname, n_live_tup AS alive, n_dead_tup AS dead, last_autovacuum
FROM pg_stat_user_tables ORDER BY n_dead_tup DESC LIMIT 5;
```

```sql
-- MySQL
SHOW GLOBAL STATUS LIKE 'Threads_connected';

SELECT trx_mysql_thread_id AS pid, TIMESTAMPDIFF(SECOND, trx_started, NOW()) AS seconds, trx_state
FROM information_schema.innodb_trx ORDER BY trx_started;

SELECT table_name, table_rows, ROUND((data_length + index_length) / 1024 / 1024) AS mb
FROM information_schema.tables WHERE table_schema = 'shop' ORDER BY mb DESC;
```

In PostgreSQL set `idle_in_transaction_session_timeout` (say 60 s). It throws out connections that started a transaction and fell asleep.

### Common mistakes

- 40 alarms a day → nobody reads them any more. Eight good ones are enough
- Watching only the processor → the disk and the waiting tell more

________________________________________________________________________________

## The Database Is Slow: First 15 Minutes

**The problem:** the phone rings, the app hangs, everybody has an idea. Follow a list instead.

**Minute 0 to 2: what changed?** A deployment, a migration, a nightly job, an advert on TV? Half of all cases end here: roll the deployment back.

**Minute 2 to 5: what's running right now?**

```sql
-- PostgreSQL
SELECT pid, state, wait_event_type, now() - query_start AS runs_for, left(query, 60) AS query
FROM pg_stat_activity
WHERE backend_type = 'client backend' AND state <> 'idle'
ORDER BY query_start;
```

```sql
-- MySQL
SELECT id, time, state, LEFT(info, 60) AS query
FROM performance_schema.processlist
WHERE command <> 'Sleep' AND info IS NOT NULL
ORDER BY time DESC;
```

**Minute 5 to 10: which picture is it?**

| You see | Probably | Do now |
|---|---|---|
| Many sessions wait for a **lock** | One transaction blocks all | Find it ([Locks](#locks)), end it |
| The same query many times, each slow | A missing index, or a plan that changed | `EXPLAIN`. Create the index online, or `ANALYZE` |
| Few queries, but the app says "no connection" | A leak, or web calls inside transactions | Restart the app, then search the code |
| Processor at 100%, thousands of small queries | N+1, or a cache that's empty | Switch off the feature, refill the cache |
| The disk is busy all the time | A big import, an export, a backup | Stop it, repeat at night |
| The disk is full | Logs, a forgotten replica slot | Make it bigger first, clean up after |

**Minute 10 to 15: stop the bleeding.** End the one query (`pg_cancel_backend(pid)`, `KILL QUERY id`), switch off the one feature, or roll back. Looking for the real reason comes **after** the app is back.

**The next day: write it down.** What happened, how did we notice, what will stop it from happening again? No names, no blame.

### Common mistakes

- Restarting the database first → the memory is empty afterwards, everything gets slower, and the traces are gone
- Three people change three things at the same time → one does, one writes down, one talks to the others

________________________________________________________________________________

## Security

**The problem:** the app logs in as `root`. One hole in the app, and a stranger owns everything, backups included.

**1. The app gets its own user, with only what it needs:**

```sql
-- PostgreSQL
CREATE ROLE app LOGIN PASSWORD 'change-me';
GRANT USAGE ON SCHEMA public TO app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app;
```

```sql
-- MySQL
CREATE USER 'app'@'%' IDENTIFIED BY 'change-me';
GRANT SELECT, INSERT, UPDATE, DELETE ON shop.* TO 'app'@'%';
```

Now `DROP TABLE` from the app fails with "command denied". Migrations get a second user, reports a third one that can only read.

**2. The list for every project:**

| | Do |
|---|---|
| **Network** | The database has no public address. Only the app servers can reach it |
| **On the way** | TLS, also inside your own network |
| **On the disk** | Encryption switched on, also for backups and replicas |
| **Passwords of users** | Never stored. Only a slow hash: Argon2 or bcrypt |
| **Password of the database** | In a secret store, not in Git. Change it when somebody leaves |
| **Private data** | Store less. Then mask it: the test system never gets real names and phone numbers |
| **Who did what** | An audit trail for access to private data |
| **Deleting on request** | Know every table, every backup and every other system where a person appears |

### Common mistakes

- Port 3306 or 5432 open to the internet → found by robots within hours
- *"It's only the test system."* → With a copy of the live data. Then it's a live system without protection
- Secrets in `docker-compose.yml` in Git → they stay in the history forever. Change them

________________________________________________________________________________

# Part 9: Databases on AWS

Everything from Part 7 and Part 8 as a service. You pay AWS to do the copying, the failover and the backups. The **decisions** stay with you. (Facts from the AWS docs, December 2026. Not run in the lab.)

## Which AWS Service?

**The problem:** AWS has more than ten databases. The exam asks for all of them, real projects need two or three.

| You need | Service | It is |
|---|---|---|
| A normal relational database | **RDS** | MySQL, PostgreSQL, MariaDB, SQL Server, Oracle, Db2, run for you |
| The same, but faster failover and more replicas | **Aurora** | MySQL or PostgreSQL on AWS's own storage |
| A database that sleeps when nobody comes | **Aurora Serverless** | Aurora that changes its size by itself |
| SQL in several regions, all of them writing | **Aurora DSQL** | Serverless distributed SQL, speaks PostgreSQL |
| Key and value without any servers | **DynamoDB** | Scales by itself, if the key is good |
| A cache | **ElastiCache** | Redis, Valkey or Memcached |
| Redis as the main database, nothing lost | **MemoryDB** | Like Redis, with a safe log |
| Documents with MongoDB drivers | **DocumentDB** | Understands most of MongoDB's language |
| Cassandra | **Keyspaces** | The same language, no servers |
| Connections and graphs | **Neptune** | Graph database |
| Time series | **Timestream for InfluxDB** | Managed InfluxDB |
| Reports over crores of rows | **Redshift** | Warehouse, by column |
| Questions to files in S3 | **Athena** | SQL on files, paid by the amount read |
| Search | **OpenSearch Service** | Words, typos, logs |
| Moving or copying a database | **DMS** | Moves data, then keeps copying the changes |

```mermaid
flowchart TD
    A["Data on AWS"] --> B{"Tables and relations?"}
    B -->|yes| C{"Failover in seconds,<br/>many replicas, or over 64 TB?"}
    C -->|no| D["RDS"]
    C -->|yes| E["Aurora"]
    B -->|"no, always by key"| F["DynamoDB"]
    B -->|"no, reports"| G["Redshift, or Athena on S3"]
    B -->|"no, a cache"| H["ElastiCache"]
```

**Managed or on your own EC2 server?**

| | RDS | Your own on EC2 |
|---|---|---|
| Backups, patches, failover | Done for you | You, also at 2 a.m. |
| Access to the server itself | No | Yes |
| Any extension, any version | Only the listed ones | Yes |
| Price for the same machine | Higher | Lower, plus your time |

**How to decide:** RDS for PostgreSQL or MySQL, until you can name what's missing. EC2 only if you need something RDS doesn't allow.

### Common mistakes

- *"Managed means I have nothing to do."* → Tables, indexes, slow queries, users and the restore test are still yours
- DynamoDB for a shop with reports, because it's "serverless" → see [Part 6](#key-and-value-redis-and-dynamodb)

________________________________________________________________________________

## RDS or Aurora?

**The problem:** they speak the same SQL, your code doesn't change. What do you pay more for?

**RDS** is a normal database on a normal server with a normal disk. **Aurora** keeps the SQL part and replaces the disk: all servers of a cluster share **one storage that writes six copies in three data centers**. A replica doesn't have to repeat the writes, it only reads the same storage.

| | RDS | Aurora |
|---|---|---|
| Storage | A disk you choose, up to 64 TB | Grows by itself, up to 256 TB (depends on the version) |
| Read replicas | Up to 15, each with its own copy | Up to 15, all on the same storage |
| Replica behind | Seconds, sometimes more | Usually well below 100 ms |
| Failover | Typically 60 to 120 s | Usually below 60 s, often below 30 s |
| Addresses | One for each instance | One for writing, one that spreads reads |
| Small, quiet database | **Cheaper** | Starts higher, or Serverless |
| A lot of reading and writing to disk | Paid with the disk | Paid for each million of I/Os, or the "I/O-Optimized" price |

**How to decide:**

1. A small or normal app → RDS.
2. Very uneven load, or test systems that sleep at night → Aurora Serverless. It can go down to zero.
3. Many replicas, fast failover, many terabytes → Aurora.
4. Compare the **bill** with your own numbers of reads and writes, not the price of the machine.

### Common mistakes

- *"Aurora is always faster."* → A missing index is just as slow there
- Aurora with only one instance for a live system → without a replica, a failover means building a new one: up to about 10 minutes

________________________________________________________________________________

## Multi-AZ or Read Replica?

**The problem:** both are "a second copy", and nearly everybody mixes them up.

| | **Multi-AZ** (standby) | **Read replica** |
|---|---|---|
| Made for | **Surviving** | **Reading more** |
| Copying | Synchronous: nothing is lost | Asynchronous: a moment behind |
| Can you read from it? | No | Yes |
| When the main server dies | Takes over by itself, 60 to 120 s, **same address** | Nothing happens. You must promote it, with a new address |
| Where | Another data center, same region | Same region or another one |
| Protects against a deleted table | **No** | **No** |

There's a third form, the **Multi-AZ cluster**: one for writing and **two you can read from**, in three data centers, with a faster failover.

**How to decide:**

- A live system that people depend on → Multi-AZ, always.
- The reads are too much, **after** indexes and cache → plus read replicas.
- A whole region could fail, and the business can't wait → a read replica in another region.
- A test system → neither.

### Common mistakes

- *"We have Multi-AZ, so we can read from the standby."* → Only in the cluster form
- Your app remembers the IP address of the database → after a failover the same **name** points to a new address. In Java, look at the DNS cache setting

________________________________________________________________________________

## Backups on AWS

**The problem:** "AWS does the backups" is true, if somebody switched on the right number of days.

| | What it does | Remember |
|---|---|---|
| **Automatic backup** | A snapshot every day, plus the log every 5 minutes | 0 to 35 days. **0 means off** |
| **Point-in-time restore** | Any second, up to about 5 minutes ago | Always makes a **new** instance |
| **Manual snapshot** | Stays until you delete it | Before every big change |
| **Copy to another region or account** | Against fire and theft | AWS Backup does it on a plan |
| **DynamoDB** | Point-in-time recovery, up to 35 days | Must be switched on for each table |

```bash
# bring back yesterday afternoon, next to the live database
aws rds restore-db-instance-to-point-in-time \
  --source-db-instance-identifier shop \
  --target-db-instance-identifier shop-restored \
  --restore-time 2026-12-20T14:31:59Z
```

Then copy only the lost rows back, as in the [lab](#lab-back-to-one-minute-before-the-accident).

**Four settings for every live database:** automatic backups for at least 14 days, **deletion protection** on, storage encryption on (afterwards it only works through a copy), and no public access.

### Common mistakes

- Deleting an instance without a final snapshot → the automatic backups can go with it
- The app still talks to the old instance after a restore → the new one has a new address. Change the address, or rename both

________________________________________________________________________________

## Connections, Lambda and RDS Proxy

**The problem:** a Lambda function runs once for each request. 1,000 visitors at once are 1,000 functions with 1,000 connections. The database allows a few hundred.

**RDS Proxy** stands in between. It keeps a small pool of real connections and lends them out for each transaction. During a failover it holds the requests back for a moment instead of breaking them.

```mermaid
flowchart LR
    L["1,000 functions"] --> P["RDS Proxy<br/>shares connections"]
    P -->|"50 connections"| D[("RDS")]
```

**How to decide:**

| Your app | Take |
|---|---|
| Containers or servers with their own pool | No proxy. Do the [sum](#the-connection-pool) |
| Many small containers that come and go | RDS Proxy or PgBouncer |
| Lambda with a relational database | RDS Proxy |
| Lambda, always by key | DynamoDB. It has no connections at all |

In Lambda, create the connection **outside** the handler, so the next call uses it again.

### Common mistakes

- `SET` commands, temporary tables and named locks through a proxy → they tie your session to one connection, and the sharing is gone
- The function outside the private network, the database open to the world → put the function into the VPC

________________________________________________________________________________

## Moving a Database to AWS

**The problem:** 500 GB on a server in your office, and only ten minutes of downtime are allowed.

**How to decide:** by the minutes you may be down.

| Way | Downtime | For |
|---|---|---|
| **Dump and load** | Hours | Small databases, or a free Sunday |
| **Replica, then switch** | Minutes | The same database: RDS becomes a replica of your server |
| **DMS** | Minutes | Also between different databases. It loads everything, then follows the changes |

**The steps of a calm move:**

1. Create the tables on the new side, load the data, keep it following.
2. **Compare**: row counts, sums, a few hundred random rows.
3. Let the app **read** from the new side for a few days, for lists that don't matter.
4. The switch: stop writing, wait until nothing is behind, change the address, start writing. Minutes.
5. Keep the old side following for a week, so there's a way back.

**A new version of the same database** (MySQL 8.0 ended, for example) works the same way inside RDS: a **blue/green deployment** builds a copy with the new version, keeps it in step, and switches in typically less than a minute.

### Common mistakes

- Forgetting that DMS brings the **data**, not always indexes, triggers, defaults and counters → create the tables yourself first
- No way back → the plan is finished when it also says how to return

________________________________________________________________________________

## What You Pay For

**The problem:** the machine is only one line of the bill.

| You pay for | Surprise | Save |
|---|---|---|
| **The instance**, by the hour | Multi-AZ doubles it. Each replica costs a full one | Reserved for a year, if it runs anyway. Graviton types |
| **Storage**, by GB | It grows by itself, and making it smaller is hard | Archive old data to S3 |
| **I/O** | On Aurora, every missing index is on the bill | Indexes |
| **Backups** | Free up to the size of the database, then by GB | Delete old manual snapshots |
| **Traffic** | Between data centers and out of AWS | App and main database in the same zone |
| **Old versions** | RDS takes extra money for versions after their end: MySQL 8.0 since August 2026 | Upgrade in time |

**How to decide between sizes:** start small. Changing the size takes a few minutes (with Multi-AZ only a failover). Look at free memory and at the waiting, not only at the processor.

**For learning:** a small instance, stop it when you're done. It starts again by itself after 7 days. Set a budget alarm **before** you create anything.

### Common mistakes

- A test database that runs for a year → the most usual waste of all
- Bigger instead of better → one index saved more than one size up costs in a year

________________________________________________________________________________

# Part 10: Real Problems, Worked Through

Eleven situations you'll meet. Each one goes the same way: **the situation, the numbers, the options, the decision, and what can still go wrong.** Cover the decision with your hand first and make your own.

## Case 1: An Excel File with 1 Lakh Rows

**Situation.** Every Monday an office worker uploads a file with 1 lakh customers. Today the request runs for minutes and ends with a timeout. Nobody knows which half was saved.

**Numbers.** One insert and one commit for each row: 18 minutes. In batches: a few seconds. So the database isn't the problem, the **way** is.

| Option | Good | Bad |
|---|---|---|
| A. Loop in the request | Ten lines of code | Timeout, half saved, N+1 |
| B. Batches in the request | Fast enough up to a few thousand rows | The browser must wait, one mistake stops all |
| C. Upload, answer at once, a worker does the rest | Any size, a report with every bad line | A worker and a status page |

**Decision: C.**

1. Save the file in S3 and a row in `imports`: status `NEW`, the user, and a **hash of the file** with a unique key. The same file twice? "You uploaded this on Monday."
2. Answer at once: "Import 812 started." The page asks for the status every two seconds.
3. The worker reads the file **as a stream** into a [staging table](#loading-and-changing-lakhs-of-rows) in batches of 5,000. Every column is plain text there.
4. SQL marks the bad lines: missing name, strange phone number, double in the file.
5. **One** statement moves the good ones over, as an upsert in a transaction.
6. The status becomes `DONE`: 99,120 saved, 880 bad. The user downloads the bad lines with the reason, repairs them, and uploads only those.

**The questions you must ask the business:** take the good lines although some are bad, or all or nothing? What wins if the customer exists already, the file or the database? May an empty cell delete a value?

**What can still go wrong:** the worker dies in the middle. Nothing is lost, because the staging rows have the import's number: delete them and start again. The upsert can run twice without harm.

________________________________________________________________________________

## Case 2: Refresh 2 Crore Rows While the App Runs

**Situation.** Every night a partner sends the complete price list, 2 crore rows. The app reads it all day and all night.

**Numbers.** 2 crore rows at about 1 lakh a second are 3 to 5 minutes, plus the indexes.

| Option | Good | Bad |
|---|---|---|
| A. Update row by row | Simple | Hours |
| B. `TRUNCATE`, then load | Fast | For ten minutes the app sees an **empty** table |
| C. Load a second table, then swap the names | Nobody notices, and there's a way back | Twice the space |
| D. Write only what changed | Little writing | You need to find the changes |

**Decision: C if most rows change, D if only a few percent do.**

**C in SQL.** The swap takes about a millisecond:

```sql
-- PostgreSQL
CREATE TABLE prices (product_id BIGINT PRIMARY KEY, price DECIMAL(10, 2) NOT NULL);
INSERT INTO prices SELECT id, price FROM products;                 -- yesterday

CREATE TABLE prices_new (LIKE prices INCLUDING ALL);
INSERT INTO prices_new SELECT id, price + 1 FROM products;         -- in real life: COPY prices_new FROM ...
ANALYZE prices_new;

BEGIN;
SET LOCAL lock_timeout = '2s';
ALTER TABLE prices     RENAME TO prices_old;
ALTER TABLE prices_new RENAME TO prices;
COMMIT;
```

```sql
-- MySQL
CREATE TABLE prices (product_id BIGINT PRIMARY KEY, price DECIMAL(10, 2) NOT NULL);
INSERT INTO prices SELECT id, price FROM products;

CREATE TABLE prices_new LIKE prices;
INSERT INTO prices_new SELECT id, price + 1 FROM products;
RENAME TABLE prices TO prices_old, prices_new TO prices;           -- both at the same moment
```

**Before the swap, a check:** does the new table have at least 95% of yesterday's rows? If not, stop and call somebody. A broken file must never replace good data. Keep `prices_old` for a day. The way back is the same swap.

**D in SQL:** rows with the same price aren't written at all.

```sql
-- PostgreSQL
CREATE TABLE price_list (product_id BIGINT PRIMARY KEY, price DECIMAL(10, 2) NOT NULL);
INSERT INTO price_list SELECT id, price FROM products;

INSERT INTO price_list (product_id, price)
SELECT id, CASE WHEN id = 1 THEN 99.00 ELSE price END FROM products
ON CONFLICT (product_id) DO UPDATE SET price = EXCLUDED.price
WHERE price_list.price IS DISTINCT FROM EXCLUDED.price;                -- 1 row written, not 8
```

**What can still go wrong:**

- In PostgreSQL a **view** or a **foreign key** holds on to the table itself, not to its name. After the swap a view still showed the **old** prices. In MySQL the view followed the name. So create such views again in the same transaction.
- Somebody writes into `prices` during the night → those changes are gone after the swap. This way is only for tables that have **one** source.

________________________________________________________________________________

## Case 3: The List Page That Got Slow

**Situation.** The admin page "Orders" has a search field, three filters, a total count and page numbers. A year ago it took 0.2 seconds. Now there are 20 lakh orders, and it takes 8.

**Don't guess. Write down every query of one page view.** Typically you find all of these at once:

| Found | Why it's slow | Fix | Before → after |
|---|---|---|---|
| 20 extra queries for the customer names | [N+1](#the-n1-problem) | A join | 21 queries → 1 |
| A filter and `ORDER BY created_at` without a fitting index | Reads 20 lakh rows and sorts | One index for filter **and** sort | 352 ms → 0.1 ms |
| `LIKE '%meera%'` on the email | Reads every row | A trigram index | 238 ms → 6 ms |
| `COUNT(*)` for "page 1 of 100,000" | Counts everything, each time | "More than 1,000", or count every few minutes | 150 ms → 0 |
| `OFFSET 1000000` | Reads and throws away | Keyset, or no jump to page 50,000 | 139 ms → 0.1 ms |
| `SELECT *` with a big JSON column | Moves megabytes | Name the columns | |

**Decision.** Start with the fix that **saves the most time**, and stop when the page is fast. Talk to the people who use it: nobody opens page 50,000. They look for **one** order. A good search field is worth more than perfect paging.

**What can still go wrong:** filters in any combination. Three filters are eight combinations, and you can't have an index for each. Make one for the filter that's always used, let the database filter the rest, and watch the slow query log.

________________________________________________________________________________

## Case 4: The Dashboard That Slows Everything

**Situation.** The start page for managers shows sales by month, orders by status and the best products. At nine o'clock 30 people open it, and the shop gets slow.

**Numbers.** One query adds up 20 lakh orders: **8 seconds** in MySQL, 1.3 in PostgreSQL. 30 people, three numbers each: 12 minutes of work for the database at nine o'clock.

| Option | Time for the page | How old | Cost |
|---|---|---|---|
| An index | Hardly better. It really needs all rows | Fresh | |
| Cache the result for 10 minutes | 8 s for the first one, then 0 | 10 min | Little |
| A replica for reports | 8 s, but the shop isn't disturbed | 1 s | A server |
| **A summary table for each day** | **4 ms** | 5 min | A small job |
| A warehouse | 1 s | An hour | A whole system |

**Decision: the summary table.** 20 lakh rows become about 1,000. Days that are over come from the summary, today comes live:

```sql
CREATE TABLE daily_sales (day DATE PRIMARY KEY, orders INT NOT NULL, money DECIMAL(14, 2) NOT NULL);
INSERT INTO daily_sales
SELECT DATE(created_at), COUNT(*), SUM(total) FROM orders WHERE status <> 'CANCELLED' GROUP BY DATE(created_at);

SELECT day, orders, money FROM daily_sales WHERE day < '2026-06-03'
UNION ALL
SELECT DATE(created_at), COUNT(*), SUM(total) FROM orders
WHERE status <> 'CANCELLED' AND created_at >= '2026-06-03'
GROUP BY DATE(created_at)
ORDER BY day;
```

**What can still go wrong:**

- An order from last week is cancelled today → the summary is wrong. So the job recalculates the last few days each time, and once a night the last 60.
- **"Different customers this month" can't be added up from days.** Somebody who came on three days would count three times. Such numbers need their own calculation for each period.

________________________________________________________________________________

## Case 5: The Table That Never Stops Growing

**Situation.** An audit table gets 10 lakh rows a day. People look at the last week. The law says: keep two years.

**Numbers.** 10 lakh × 300 bytes = 300 MB a day, with indexes 600 MB. That's **220 GB a year** that nobody reads, in every backup and every restore.

| Option | Good | Bad |
|---|---|---|
| Keep everything in one table | Nothing to do | Backups of hours, slow indexes |
| `DELETE` every night | Easy | Constant load, and the space isn't given back |
| **One partition for each month**, old ones to S3 | A month leaves in milliseconds | Rules for keys, a monthly job |
| A special system for logs | Made for it | One more system |

**Decision:** partitions. Three months stay in the database. Older months go as files to S3 and can still be asked with Athena.

**Turning a full table into a partitioned one** without copying it. PostgreSQL can take the old table as the first piece. With 20 lakh rows the lock lasted about **4 ms**:

```sql
-- PostgreSQL
CREATE TABLE logs (id BIGINT GENERATED ALWAYS AS IDENTITY, created_at TIMESTAMPTZ NOT NULL, text TEXT NOT NULL);
INSERT INTO logs (created_at, text) VALUES ('2026-12-20', 'an old row');

-- calmly, while people work: prove that all old rows are before 2027
ALTER TABLE logs ADD CONSTRAINT old_only CHECK (created_at < '2027-01-01') NOT VALID;
ALTER TABLE logs VALIDATE CONSTRAINT old_only;

-- then the quick part
BEGIN;
ALTER TABLE logs ALTER COLUMN id DROP IDENTITY;
ALTER TABLE logs RENAME TO logs_old;
CREATE TABLE logs (
  id         BIGINT      GENERATED ALWAYS AS IDENTITY (START WITH 1000000000),    -- above the highest old ID
  created_at TIMESTAMPTZ NOT NULL,
  text       TEXT        NOT NULL
) PARTITION BY RANGE (created_at);
ALTER TABLE logs ATTACH PARTITION logs_old FOR VALUES FROM (MINVALUE) TO ('2027-01-01');
CREATE TABLE logs_2027_01 PARTITION OF logs FOR VALUES FROM ('2027-01-01') TO ('2027-02-01');
COMMIT;
```

In MySQL the table must be copied: `gh-ost`, or a new table and the swap from case 2.

**What can still go wrong:** nobody makes the piece for February. Let a job create six months ahead and alarm when fewer than two are left.

________________________________________________________________________________

## Case 6: An App That Works Offline

**Situation.** People in villages collect data on a phone. For hours there's no network. Nothing may be lost, and nothing may arrive twice.

**Decision.** The phone is a real database, not a cache. The app **always** reads and writes SQLite. The network is only a messenger in the background.

```mermaid
flowchart LR
    U["Screen"] <--> L[("SQLite<br/>on the phone")]
    L --> O["Outbox"]
    O -->|"when there's a network"| S["Server"]
    S --> P[("PostgreSQL")]
    S -->|"what's new since number 4711?"| L
```

**1. Save the note and the job to send it together, both or nothing.** `db` and the table `notes` are from [SQLite](#sqlite-a-database-in-a-file):

```js
db.exec(`
  CREATE TABLE IF NOT EXISTS outbox (
    id      INTEGER PRIMARY KEY,
    action  TEXT NOT NULL,
    payload TEXT NOT NULL
  ) STRICT;
`);

function saveNote(text) {
  const note = { id: crypto.randomUUID(), text, updated_at: new Date().toISOString() };
  db.exec('BEGIN');
  try {
    db.prepare('INSERT INTO notes (id, text, updated_at) VALUES (?, ?, ?)').run(note.id, note.text, note.updated_at);
    db.prepare('INSERT INTO outbox (action, payload) VALUES (?, ?)').run('note.save', JSON.stringify(note));
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
  return note;
}
```

**2. When the network is back:** oldest first. Delete a job only after the server said OK:

```js
async function sync(send) {
  for (const job of db.prepare('SELECT * FROM outbox ORDER BY id').all()) {
    if (!(await send(job.action, JSON.parse(job.payload)))) return;     // try again later
    db.prepare('DELETE FROM outbox WHERE id = ?').run(job.id);
  }
}
```

**3. The server must survive doubles.** The answer "OK" can get lost, then the phone sends again. The ID comes from the phone, so the second time changes nothing:

```sql
-- PostgreSQL
CREATE TABLE notes (
  id         UUID        PRIMARY KEY,             -- made on the phone, best as UUID v7
  user_id    BIGINT      NOT NULL,
  text       TEXT        NOT NULL,
  version    INT         NOT NULL DEFAULT 1,
  deleted_at TIMESTAMPTZ
);

INSERT INTO notes (id, user_id, text) VALUES ('019b3a00-0000-7000-8000-000000000001', 1, 'Buy seeds')
ON CONFLICT (id) DO NOTHING;

UPDATE notes SET text = 'Buy rice seeds', version = version + 1
WHERE id = '019b3a00-0000-7000-8000-000000000001' AND user_id = 1 AND version = 1;   -- 0 rows = conflict
```

**4. Getting what others changed.** Every row on the server gets a number that goes up with each change. The phone remembers the highest number it has seen, and asks "what's new since 4711?". One trap: two changes run at the same moment, and the one with the **smaller** number is saved last. The phone has already seen the bigger one and never asks again. So ask with a small overlap, the last minute once more. Doubles do no harm, the ID sorts them out.

**5. Two phones changed the same thing. Who wins?** Decide it for each kind of data:

| Rule | For |
|---|---|
| The last one wins | Settings, notes of one person |
| The version must fit, otherwise ask the user | Texts that several people edit |
| Both stay | Photos, measurements, comments: there's nothing to merge |
| The server decides | Money, stock, permissions |

**What can still go wrong:**

- **The clock of the phone is wrong.** Never decide by the phone's time who was first. Use a version, or a number from the server.
- Deleted things come back from the other phone → don't delete, set `deleted_at`.
- An old app version sends old fields → the server must understand at least the last few versions.

________________________________________________________________________________

## Case 7: One App, Many Companies

**Situation.** You sell one app to 300 companies. No company may ever see a row of another one. The biggest has 200 times more data than the smallest.

| Option | Good | Bad |
|---|---|---|
| **A. One database, `company_id` on every table** | Cheap, one migration, easy reports over all | One forgotten `WHERE` shows foreign data |
| B. One schema for each company | Better separated | 300 migrations, thousands of tables |
| C. One database for each company | Best separated, restore one company alone | Expensive, 300 of everything |

**Decision: A,** and C for the two or three customers who pay for it. Then make the forgotten `WHERE` harmless: let the **database** filter. In PostgreSQL that's **row level security**:

```sql
-- PostgreSQL
CREATE TABLE documents (
  company_id BIGINT NOT NULL,
  id         BIGINT GENERATED ALWAYS AS IDENTITY,
  title      TEXT   NOT NULL,
  PRIMARY KEY (company_id, id)                    -- the company comes first in every key and index
);
INSERT INTO documents (company_id, title) VALUES (1, 'Plan A'), (1, 'Plan B'), (2, 'Secret');

CREATE ROLE web LOGIN PASSWORD 'change-me';
GRANT USAGE ON SCHEMA public TO web;
GRANT SELECT, INSERT, UPDATE, DELETE ON documents TO web;

ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_company ON documents
  USING (company_id = NULLIF(current_setting('app.company_id', true), '')::BIGINT);

SET ROLE web;                                     -- from now on as the app's user
BEGIN;
SELECT set_config('app.company_id', '1', true);   -- at the start of every request, from the login
SELECT title FROM documents ORDER BY id;          -- Plan A, Plan B. No WHERE, and still right
COMMIT;
SELECT COUNT(*) FROM documents;                   -- 0: forgotten means nothing, not everything
RESET ROLE;
```

`true` at the end means "only for this transaction". That's important with a pool, where the next request gets the same connection.

**In MySQL** there's no such thing. Put the filter into **one** place in the code (a scope in Sequelize, a filter in Hibernate), and write a test that logs in as company 1 and tries to read everything of company 2.

**What can still go wrong:**

- The owner of the table and superusers **go around** the rule. The app must use its own user, or add `FORCE ROW LEVEL SECURITY`.
- One giant makes it slow for everybody → limits for each company, or their own database. With `company_id` everywhere, the [shard key](#sharding-one-table-on-many-servers) is already there.
- Unique rules: `UNIQUE (company_id, email)`, not `UNIQUE (email)`.

________________________________________________________________________________

## Case 8: A Chat

**Situation.** Groups and private chats. The screen shows the list of chats, the number of unread messages, and the last 50 messages.

**Numbers.** 10,000 users × 30 messages = 3 lakh a day, 11 crore a year, 300 bytes each: 30 GB. One PostgreSQL does that calmly. WhatsApp's size is another world, and not your problem.

```sql
CREATE TABLE conversations (
  id              BIGINT       PRIMARY KEY,
  title           VARCHAR(100),
  last_message_id BIGINT                                  -- a copy on purpose: sorts the list of chats
);
CREATE TABLE members (
  conversation_id BIGINT NOT NULL,
  user_id         BIGINT NOT NULL,
  last_read_id    BIGINT NOT NULL DEFAULT 0,              -- one number instead of "read" on each message
  PRIMARY KEY (conversation_id, user_id)
);
CREATE TABLE messages (
  id              BIGINT        PRIMARY KEY,
  conversation_id BIGINT        NOT NULL,
  sender_id       BIGINT        NOT NULL,
  text            VARCHAR(4000) NOT NULL,
  created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_messages     ON messages (conversation_id, id);
CREATE INDEX idx_members_user ON members (user_id);

INSERT INTO conversations VALUES (1, 'Farm visit', 103), (2, 'Lunch', 201);
INSERT INTO members VALUES (1, 1, 101), (1, 2, 103), (2, 1, 201);
INSERT INTO messages (id, conversation_id, sender_id, text) VALUES
  (101, 1, 2, 'Are you coming?'), (102, 1, 2, 'Hello?'), (103, 1, 2, 'We start at 9'), (201, 2, 1, 'Pizza!');

-- the last 50 of one chat. Scrolling up: AND id < the oldest one on the screen
SELECT id, sender_id, text FROM messages WHERE conversation_id = 1 ORDER BY id DESC LIMIT 50;

-- my chats with the number of unread messages: Lunch 0, Farm visit 2
SELECT c.id, c.title,
       (SELECT COUNT(*) FROM messages x WHERE x.conversation_id = c.id AND x.id > m.last_read_id) AS unread
FROM members m JOIN conversations c ON c.id = m.conversation_id
WHERE m.user_id = 1
ORDER BY c.last_message_id DESC
LIMIT 20;
```

**Decision for later.** Every question contains `conversation_id`. So this table can grow in peace: first partitions by month, and one day shards by conversation, or Cassandra with the same key.

**What can still go wrong:**

- A row for each reader of each message → a group with 200 people makes 200 rows for every "ok". `last_read_id` is one.
- A group with 5,000 unread messages → show "99+" and stop counting there.
- The message arrives live over a WebSocket, but the phone was asleep → on opening, always ask "what's new since my last ID?". The database is the truth, the live channel is only fast.

________________________________________________________________________________

## Case 9: A Wallet

**Situation.** Users have money in the app. They top up, pay, and send to each other. Every rupee must be explained, also in three years.

**The decision that matters:** a balance alone is a number without a story. Store **every movement**, and never change or delete one. It's how accountants have done it for 500 years: every movement has **two sides**, and together they're zero.

```sql
CREATE TABLE accounts (
  id      BIGINT       PRIMARY KEY,
  owner   VARCHAR(100) NOT NULL,
  balance BIGINT       NOT NULL DEFAULT 0,                -- in paise. A copy, for speed
  CHECK (balance >= 0 OR id = 1)                          -- 1 is the world outside
);
CREATE TABLE transfers (
  id          BIGINT      PRIMARY KEY,
  request_key VARCHAR(64) NOT NULL UNIQUE,                -- the same tap never counts twice
  created_at  TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE entries (
  transfer_id BIGINT NOT NULL,
  account_id  BIGINT NOT NULL,
  amount      BIGINT NOT NULL,                            -- minus: goes out, plus: comes in
  PRIMARY KEY (transfer_id, account_id),
  FOREIGN KEY (transfer_id) REFERENCES transfers (id),
  FOREIGN KEY (account_id)  REFERENCES accounts (id)
);

INSERT INTO accounts VALUES (1, 'outside world', -50000), (2, 'Asha', 50000), (3, 'Ravi', 0);
INSERT INTO transfers (id, request_key) VALUES (1, 'top-up-1');
INSERT INTO entries VALUES (1, 1, -50000), (1, 2, 50000);

-- Asha sends Ravi 200 rupees
START TRANSACTION;
INSERT INTO transfers (id, request_key) VALUES (2, 'tap-77');
UPDATE accounts SET balance = balance - 20000 WHERE id = 2 AND balance >= 20000;   -- 0 rows: not enough, ROLLBACK
UPDATE accounts SET balance = balance + 20000 WHERE id = 3;
INSERT INTO entries VALUES (2, 2, -20000), (2, 3, 20000);
COMMIT;

-- every night: both must be empty or zero
SELECT SUM(amount) FROM entries;                                                    -- 0
SELECT a.id FROM accounts a JOIN entries e ON e.account_id = a.id
GROUP BY a.id, a.balance HAVING a.balance <> SUM(e.amount);                         -- no rows
```

| Part | Protects against |
|---|---|
| `request_key` unique | The same tap twice |
| The check inside `UPDATE` | Two payments at once, balance below zero |
| `CHECK (balance >= 0 ...)` | A mistake in the code |
| Two sides | Money that appears from nowhere |
| The nightly check | Everything you didn't think of |

**What can still go wrong:**

- Asha pays Ravi while Ravi pays Asha → [deadlock](#deadlocks). Always change the account with the smaller ID first, and repeat on error.
- A wrong transfer → never correct the row. Make a **new** one in the other direction.
- The payment provider answers late → the transfer is `PENDING` until their message arrives. Compare your list with theirs every day.

________________________________________________________________________________

## Case 10: A Catalogue Where Every Product Is Different

**Situation.** Headphones have battery hours, backpacks have litres, rice has a harvest year. 500 different attributes, and people want to filter by them.

| Option | Good | Bad |
|---|---|---|
| A. A column for each attribute | Types and rules | 500 columns, nearly all empty |
| B. A table `(product, name, value)` | Any attribute | Each filter is one more join. Every value is text |
| C. **Common fields as columns, the rest as JSON** | Fast, flexible, one database | The JSON part has no rules by itself |
| D. MongoDB | The same freedom | A second database next to the one for orders |

**Decision: C,** if the rest of the shop lives in PostgreSQL anyway. Name, price, stock and category are columns. One index serves **all** attributes:

```sql
-- PostgreSQL
ALTER TABLE products ADD COLUMN details JSONB NOT NULL DEFAULT '{}';
UPDATE products SET details = '{"color": "black", "battery_hours": 30, "tags": ["music", "travel"]}' WHERE id = 4;
UPDATE products SET details = '{"litres": 25, "tags": ["travel"]}' WHERE id = 3;

CREATE INDEX idx_details ON products USING gin (details jsonb_path_ops);

SELECT name FROM products WHERE details @> '{"color": "black"}';                       -- Headphones
SELECT name FROM products WHERE details @> '{"tags": ["travel"]}' ORDER BY id;         -- Backpack, Headphones
SELECT name FROM products WHERE (details ->> 'battery_hours')::INT > 20;               -- Headphones
```

`@>` means "contains" and uses the index. The comparison with `> 20` doesn't. If people filter by battery hours all day, give it an index of its own, or make it a column.

**What can still go wrong:** `"colour"`, `"color"` and `"Color"` → keep a table with the allowed attributes of each category, and check it in the code before saving.

________________________________________________________________________________

## Case 11: From 100 Users to 1 Crore

**Situation.** The question from every system design interview. The trick is to **not** jump to the last line.

| Users | Requests a second (peak) | What you have | What you add at this step |
|---|---|---|---|
| **100** | 1 | One small server, the app and PostgreSQL on it | Backups. Really |
| **10,000** | 20 | A managed database, two app servers | Indexes, a pool, Multi-AZ, monitoring |
| **1 lakh** | 200 | The same, one size bigger | N+1 is gone, slow query log, photos in S3 and a CDN |
| **10 lakh** | 2,000 | Redis, 1 or 2 read replicas | Cache for the hot pages, summary tables, queues for slow work |
| **50 lakh** | 10,000 | More replicas, partitions for the big tables | Search in its own system, reports in a warehouse |
| **1 crore** | 20,000 | Databases split by feature | Shards for the **one** table that needs them. Perhaps |

Two things people forget: at **every** step the first move is measuring. And most products stay happily in line three.

**How to say it in an interview,** in five minutes:

1. "What are the numbers?" Users, requests, size, how old may an answer be.
2. Start with one database, name the tables and the keys.
3. Say **which query** gets slow first, and why.
4. Take one step of [the ladder](#the-scaling-ladder), say what it brings **and what it costs**.
5. Say what you would measure to know when the next step is due.

Nobody is impressed by the word "sharding". People are impressed by "I'd wait with sharding, because one server takes this load, and here's the sum".

________________________________________________________________________________

## Decide Yourself: 12 Small Situations

Now without help. Say your decision **and its price** aloud, then open the answer. There's often more than one good answer. What counts is the reason.

**1.** A school with 800 pupils wants an attendance app. A developer proposes a MongoDB cluster with three servers.

<details>
<summary>Show answer</summary>

One small PostgreSQL. 800 rows a day are nothing: 3 lakh in a year. Pupils, classes and days are relations, and the rule "once a day for each pupil" is a unique key. The price of the cluster would be three servers to look after, for no gain.

Review: [How to Decide](#how-to-decide-seven-questions)

</details>

**2.** `phone` is a `BIGINT`. Now customers from other countries come.

<details>
<summary>Show answer</summary>

It must become text: `+`, leading zeros. Grow first, shrink later: a new column, write both, fill the old rows, switch reading, drop the old one. Never change the type in place on a big live table.

Review: [Changing Tables](#changing-tables-while-people-use-them)

</details>

**3.** `WHERE status = 'DONE'` takes 3 seconds. 95% of the rows are `DONE`. A colleague wants an index on `status`.

<details>
<summary>Show answer</summary>

That index won't help, nearly all rows match. Ask what the page really needs. Probably the newest 20: an index on `(status, created_at)` with `LIMIT 20` stops after 20 rows.

Review: [Which Index](#which-index-do-i-create)

</details>

**4.** The nightly job sends every report twice since you run two servers.

<details>
<summary>Show answer</summary>

Both start the job. Either a named lock, so only one works, or better a unique key `(report, day)`: the second insert fails, and nothing is sent. The key also helps after a crash in the middle.

Review: [Only Once](#doing-it-only-once)

</details>

**5.** A game with 20 lakh players shows the best 100 and "your place", live.

<details>
<summary>Show answer</summary>

A sorted set in Redis is made for both questions. The scores themselves stay in the database, so the ranking can be built again if Redis loses it.

Review: [Key and Value](#key-and-value-redis-and-dynamodb)

</details>

**6.** The disk is 90% full. 70% of it is the table `logs`. What today, what this month?

<details>
<summary>Show answer</summary>

Today: make the disk bigger. A `DELETE` wouldn't give the space back, and creates even more log. This month: partitions by month, old months to S3, and an alarm at 80%.

Review: [Case 5](#case-5-the-table-that-never-stops-growing)

</details>

**7.** Every night at two the replica is 40 minutes behind.

<details>
<summary>Show answer</summary>

A big job runs in one piece: a giant `UPDATE`, `DELETE` or an index. Cut it into portions with pauses. Until then, no reports from the replica at that time, and an alarm for the delay.

Review: [Reading from a Replica](#reading-from-a-replica-safely)

</details>

**8.** The boss says: "We may never lose a single order, and it shouldn't cost anything."

<details>
<summary>Show answer</summary>

No loss at all means a synchronous copy: a second server, and every order waits a little for the network. Show two prices: that, and a backup with the log, where up to five minutes can be lost. Ask what five minutes of orders are worth. Then the boss decides, not you.

Review: [Backups](#backups)

</details>

**9.** "Find similar questions" over 50,000 old support messages.

<details>
<summary>Show answer</summary>

pgvector in the PostgreSQL you already have. 50,000 vectors are small. A special vector database would be one more system to run, pay and keep in step.

Review: [The Specialists](#the-specialists-search-maps-time-vectors-graphs)

</details>

**10.** The AI gave all MySQL tables a random UUID (v4) as the primary key, "for security".

<details>
<summary>Show answer</summary>

A hidden ID isn't a permission: the server must check who may see the row. And random keys make a big InnoDB table slow. A number as the key, plus a random `public_id` for links. Or UUID v7.

Review: [Keys and IDs](#keys-and-ids)

</details>

**11.** `orders` has 12 crore rows and 40 GB. Everything takes 2 ms. A colleague wants to shard "before it's too late".

<details>
<summary>Show answer</summary>

No. Nothing is slow. Write down the numbers at which you'd think again: writes a second, size, growth a month. The next step would be archiving old years, not shards.

Review: [The Ladder](#the-scaling-ladder)

</details>

**12.** After a deployment: "too many connections". Nobody changed the database.

<details>
<summary>Show answer</summary>

Probably more containers than before: containers × processes × pool. Make the pool smaller, or put a proxy in between. Raising the maximum only moves the problem into the database.

Review: [The Pool](#the-connection-pool)

</details>

________________________________________________________________________________

# Part 11: Revision Sheet

For the last evening before an interview, or the five minutes before a decision.

## Which Tool Do I Need?

| You hear | Think of | Read |
|---|---|---|
| "The query is slow" | `EXPLAIN`, then an index | [Fixing a Slow Page](#fixing-a-slow-page-step-by-step) |
| "The page is slow, but every query is fast" | N+1 | [N+1](#the-n1-problem) |
| "Page 1 is fast, page 10,000 is slow" | Keyset paging | [Paging](#paging-through-millions-of-rows) |
| "The import takes an hour" | Batches, staging table, `COPY` | [Loading](#loading-and-changing-lakhs-of-rows) |
| "Sold twice" | The check inside the `UPDATE` | [The Last Item](#the-last-item-four-ways) |
| "Charged twice" | A unique request key | [Only Once](#doing-it-only-once) |
| "Deadlock found" | Same order, and repeat the transaction | [Deadlocks](#deadlocks) |
| "Too many connections" | Pool × servers, a proxy | [The Pool](#the-connection-pool) |
| "The report slows the shop" | Summary table, then a replica | [Case 4](#case-4-the-dashboard-that-slows-everything) |
| "I saved it, and it shows the old value" | Read from the main server after a write | [Replica](#reading-from-a-replica-safely) |
| "Only the last month is interesting" | Partitions | [Partitioning](#partitioning-one-table-in-pieces) |
| "One server can't take the writes" | Sharding, after everything else | [Sharding](#sharding-one-table-on-many-servers) |
| "Somebody deleted the table" | Backup + log, restored **next to** the live one | [The lab](#lab-back-to-one-minute-before-the-accident) |
| "The server is gone" | Replica or Multi-AZ takes over | [Failover](#lab-when-the-main-server-dies) |
| "We can't stop for the migration" | Grow first, shrink later | [Changing Tables](#changing-tables-while-people-use-them) |
| "Every product has other fields" | `JSONB` | [Case 10](#case-10-a-catalogue-where-every-product-is-different) |
| "It must work without internet" | SQLite and an outbox | [Case 6](#case-6-an-app-that-works-offline) |
| "Customers must never see each other's data" | `company_id` and row level security | [Case 7](#case-7-one-app-many-companies) |

________________________________________________________________________________

## Numbers to Remember

| | |
|---|---|
| A day | 86,400 seconds. Take 100,000 |
| 1 crore requests a day | 116 a second on average, about 1,000 at the peak |
| Read from memory / from an SSD | 0.0001 ms / 0.1 ms |
| A trip over the network in one data center | 0.5 ms |
| Query with a good index | 0.1 to 1 ms |
| Full scan of 20 lakh rows | 100 to 350 ms |
| One commit | One real write to the disk |
| Insert 1 lakh rows one by one / in batches | 18 minutes / 2 seconds |
| A good batch | 1,000 to 5,000 rows |
| Depth of an index for 6 crore rows | 3 pages |
| An index helps, if the query wants | Less than about 10% of the rows |
| A pool | About 10 for each process. Cores × 2 + disks for the server |
| Default maximum of connections | MySQL 151, PostgreSQL 100 |
| One page | MySQL 16 KB, PostgreSQL 8 KB |
| Memory for the cache on its own server | MySQL 75%, PostgreSQL 25% |
| `INT` ends at | 2,147,483,647 |
| One hot row | A few hundred to 2,000 changes a second |
| One MongoDB document / DynamoDB item | 16 MB / 400 KB |
| DynamoDB, one partition | 3,000 read and 1,000 write units a second |
| RDS failover with Multi-AZ | 60 to 120 seconds |
| RDS automatic backups | Up to 35 days |

________________________________________________________________________________

## Commonly Confused Pairs

| | The first | The second |
|---|---|---|
| **SQL / MySQL** | The language | One program that speaks it |
| **JPA / Hibernate** | The rules on paper | The library that does it |
| **JDBC / Hibernate** | Sends SQL, gives back rows | Turns rows into objects, uses JDBC |
| **SQLite / Sequelize** | A database in a file | An ORM for JavaScript |
| **Primary key / unique key** | One per table, never `NULL` | As many as you like, may be `NULL` |
| **Index / constraint** | For speed | For correctness. A unique index is both |
| **`WHERE` / `HAVING`** | Filters rows | Filters groups |
| **`UNION` / `UNION ALL`** | Removes doubles, slower | Keeps everything |
| **View / materialized view** | A saved question | A saved answer |
| **Lock / transaction** | Others must wait | All or nothing |
| **Optimistic / pessimistic** | Check at the end with a version | Lock at the beginning |
| **MVCC / lock** | Readers see an old version, nobody waits | Writers of the same row wait |
| **Replica / backup** | The same data now, with every mistake | The data from before the mistake |
| **Replica / shard** | All rows again | Only a part of the rows |
| **Partition / shard** | Pieces on one server | Pieces on many servers |
| **Multi-AZ / read replica** | To survive | To read more |
| **RPO / RTO** | How much may be lost | How long may it take |
| **OLTP / OLAP** | Many small changes | Few giant questions |
| **C in ACID / C in CAP** | The rules of the data hold | All copies show the same |
| **Scale up / scale out** | A bigger server | More servers |
| **Cache / summary table** | May vanish at any time | A real table, filled by a job |

________________________________________________________________________________

## The Same Command in Three Databases

| | MySQL | PostgreSQL (`psql`) | MongoDB (`mongosh`) |
|---|---|---|---|
| All databases | `SHOW DATABASES;` | `\l` | `show dbs` |
| Switch | `USE shop;` | `\c shop` | `use shop` |
| All tables | `SHOW TABLES;` | `\dt` | `show collections` |
| One table | `SHOW CREATE TABLE orders;` | `\d orders` | `db.orders.findOne()` |
| Indexes | `SHOW INDEX FROM orders;` | `\d orders` | `db.orders.getIndexes()` |
| The plan, with real times | `EXPLAIN ANALYZE ...` | `EXPLAIN (ANALYZE, BUFFERS) ...` | `.explain('executionStats')` |
| New statistics | `ANALYZE TABLE orders;` | `ANALYZE orders;` | |
| What's running? | `SHOW FULL PROCESSLIST;` | `SELECT * FROM pg_stat_activity;` | `db.currentOp()` |
| Stop one query | `KILL QUERY 42;` | `SELECT pg_cancel_backend(42);` | `db.killOp(42)` |
| Close a connection | `KILL 42;` | `SELECT pg_terminate_backend(42);` | |
| Load a CSV | `LOAD DATA LOCAL INFILE ...` | `\copy orders FROM 'x.csv' CSV HEADER` | `mongoimport` |
| Insert or update | `ON DUPLICATE KEY UPDATE` | `ON CONFLICT ... DO UPDATE` | `updateOne(..., { upsert: true })` |
| Back up | `mysqldump --single-transaction` | `pg_dump -Fc` | `mongodump` |
| State of the replica | `SHOW REPLICA STATUS\G` | `SELECT * FROM pg_stat_replication;` | `rs.status()` |
| Version | `SELECT VERSION();` | `SELECT version();` | `db.version()` |

________________________________________________________________________________

## Interview Questions

Say the answer aloud first, then open it. A good answer has three parts: **what it is, when you'd use it, what it costs.**

**SQL and tables**

**1.** What do `WHERE` and `HAVING` filter?

<details>
<summary>Show answer</summary>

`WHERE` filters rows before grouping and can use an index. `HAVING` filters groups after it. A condition on a normal column belongs in `WHERE`.

Review: [Grouping](#grouping)

</details>

**2.** `INNER JOIN` or `LEFT JOIN`? What's the trap?

<details>
<summary>Show answer</summary>

`INNER` keeps only pairs. `LEFT` keeps all rows on the left, with `NULL` where nothing fits. The trap: a condition on the right table in `WHERE` throws the `NULL` rows away. It belongs after `ON`.

Review: [Joins](#joins)

</details>

**3.** Why can `NOT IN (SELECT ...)` return nothing?

<details>
<summary>Show answer</summary>

One `NULL` in the list is enough. Then "not in" is unknown for every row. Use `NOT EXISTS`.

Review: [NULL](#null)

</details>

**4.** `ROW_NUMBER`, `RANK`, `DENSE_RANK`?

<details>
<summary>Show answer</summary>

For 180, 150, 150, 120 they give 1 2 3 4, then 1 2 2 4, then 1 2 2 3. For "the newest row of each group" take `ROW_NUMBER`, for "the second highest salary" `DENSE_RANK`.

Review: [Window Functions](#window-functions)

</details>

**5.** `DELETE`, `TRUNCATE`, `DROP`?

<details>
<summary>Show answer</summary>

`DELETE` removes chosen rows, one by one, and can be rolled back. `TRUNCATE` empties the table at once. `DROP` removes the table itself. In MySQL the last two commit immediately.

Review: [Insert, Update, Delete](#insert-update-delete)

</details>

**6.** What are the first three normal forms? When do you break them?

<details>
<summary>Show answer</summary>

One value in a cell, every column depends on the whole key, and on nothing but the key. I break it when I've measured that reading is too slow, I know who keeps the copy right, and I can rebuild it.

Review: [Normalization](#normalization)

</details>

**7.** Number or UUID as the primary key?

<details>
<summary>Show answer</summary>

A number: small and in order. UUID v7 when the ID is made before the server, for example offline. Not v4 as the key of a big MySQL table: random places, 450 s instead of 10 s in a test.

Review: [Keys and IDs](#keys-and-ids)

</details>

**8.** The code checks the email already. Why a unique key too?

<details>
<summary>Show answer</summary>

Two requests can both check before either one writes. Only the database sees both.

Review: [Rules](#rules-the-database-checks-for-you)

</details>

**Speed**

**9.** How does an index work, and what does it cost?

<details>
<summary>Show answer</summary>

A sorted tree (B+ tree) with pointers to the rows. Three or four pages lead to one row out of crores. Every index makes every insert slower and takes space and memory.

Review: [How an Index Works](#how-an-index-works)

</details>

**10.** How does InnoDB store a table, and how does PostgreSQL?

<details>
<summary>Show answer</summary>

InnoDB: the table **is** the tree of the primary key, other indexes store the primary key. PostgreSQL: a heap, all indexes point to the place of the row. So in MySQL a big or random primary key hurts everything.

Review: [How an Index Works](#how-an-index-works)

</details>

**11.** In which order do you put the columns of an index?

<details>
<summary>Show answer</summary>

First the ones compared with `=`, then the one for the range or the sort. `(customer_id, created_at)` serves "the last ten orders of a customer" without sorting.

Review: [Which Index](#which-index-do-i-create)

</details>

**12.** There's an index, but it isn't used. Why?

<details>
<summary>Show answer</summary>

A function around the column, another type (text compared with a number), `LIKE '%x'`, the wrong column order, old statistics, or the query wants too many rows, and then reading all is right.

Review: [Why the Index Isn't Used](#why-the-index-isnt-used)

</details>

**13.** How do you find and fix a slow query?

<details>
<summary>Show answer</summary>

Take the query with the biggest total time from the statistics. Read `EXPLAIN ANALYZE` with real sizes. Fix: fewer rows, better index, fewer columns, saved result. Measure again.

Review: [Fixing a Slow Page](#fixing-a-slow-page-step-by-step)

</details>

**14.** Yesterday fast, today slow, no deployment. What do you check?

<details>
<summary>Show answer</summary>

Is something blocked by a lock? Did the plan change because the statistics are old or the data grew? Is another job busy with the disk? Is the cache empty? What runs right now tells most of it.

Review: [First 15 Minutes](#the-database-is-slow-first-15-minutes)

</details>

**15.** What's wrong with `OFFSET 1000000`?

<details>
<summary>Show answer</summary>

The database reads a million rows and throws them away. Keyset paging remembers the last row and continues after it. The price: no jump to page 500.

Review: [Paging](#paging-through-millions-of-rows)

</details>

**16.** How do you import 1 lakh rows?

<details>
<summary>Show answer</summary>

File to storage, answer at once, a worker loads it in batches into a staging table, SQL marks the bad lines, one upsert moves the good ones. Never one insert and one commit for each row.

Review: [Case 1](#case-1-an-excel-file-with-1-lakh-rows)

</details>

**Many users**

**17.** Explain ACID.

<details>
<summary>Show answer</summary>

All or nothing, the rules hold, others don't disturb you, and what's committed stays, even after a power cut. The isolation is a choice, and the default isn't the strongest.

Review: [Transactions](#transactions-and-acid)

</details>

**18.** Which isolation levels are the defaults, and what can still go wrong?

<details>
<summary>Show answer</summary>

PostgreSQL: `READ COMMITTED`, MySQL: `REPEATABLE READ`. Both allow the lost update when code reads, calculates and writes back. At `REPEATABLE READ` PostgreSQL reports an error, MySQL doesn't.

Review: [Two Users](#what-two-users-can-do-to-each-other)

</details>

**19.** 100 people buy the last 10 items. How do you do it?

<details>
<summary>Show answer</summary>

`UPDATE ... SET stock = stock - 1 WHERE id = ? AND stock > 0`, and look at the number of changed rows. If the check needs code: `SELECT ... FOR UPDATE`. If one row gets too hot: split the stock, or count in Redis.

Review: [The Last Item](#the-last-item-four-ways)

</details>

**20.** Optimistic or pessimistic locking?

<details>
<summary>Show answer</summary>

Optimistic: a version number, checked when writing. For rare conflicts and long thinking times. Pessimistic: lock first. For frequent conflicts and short transactions.

Review: [The Last Item](#the-last-item-four-ways)

</details>

**21.** What's a deadlock, and what do you do?

<details>
<summary>Show answer</summary>

Two transactions wait for each other. The database ends one of them. I take rows in the same order, keep transactions short, and repeat the whole transaction on that error.

Review: [Deadlocks](#deadlocks)

</details>

**22.** What's MVCC?

<details>
<summary>Show answer</summary>

The database keeps old versions of a row. Readers see the state from their start, so readers and writers don't wait for each other. The old versions must be cleaned up, and a forgotten open transaction prevents that.

Review: [MVCC](#how-reading-and-writing-dont-block-each-other)

</details>

**23.** How do you make a payment request safe to repeat?

<details>
<summary>Show answer</summary>

The client makes one key for each payment, before the first try. The server inserts it under a unique constraint in the same transaction as the payment. The second time the insert fails, and it answers with the first result.

Review: [Only Once](#doing-it-only-once)

</details>

**Code**

**24.** What's the N+1 problem?

<details>
<summary>Show answer</summary>

One query for a list and one more for each row. I see it in the query log or the statistics: a tiny query with a giant number of calls. Fix: a join for one related thing, a second query with `IN` for many.

Review: [N+1](#the-n1-problem)

</details>

**25.** How big should a connection pool be?

<details>
<summary>Show answer</summary>

Small. About cores × 2 for the database server, shared by all app servers. With 12 threads, 10 connections did as much as 150, and each query was five times faster.

Review: [The Pool](#the-connection-pool)

</details>

**26.** ORM or SQL?

<details>
<summary>Show answer</summary>

The ORM for saving and simple lists, SQL for reports and bulk work. In both cases I look at the SQL that's really sent.

Review: [Four Layers](#four-layers-between-your-code-and-the-database)

</details>

**27.** How do you prevent SQL injection?

<details>
<summary>Show answer</summary>

Placeholders for every value, a fixed list for column names, and checking that a value really is a text. The app's user also has only the rights it needs.

Review: [The Driver](#the-driver)

</details>

**28.** How do you check database code that an AI wrote?

<details>
<summary>Show answer</summary>

I ask: injection, queries in loops, missing limits, the index, two users at once, running twice, dying in the middle, slow work inside the transaction, the right types, a migration that locks, and the way back.

Review: [Checking AI Code](#checking-database-code-an-ai-wrote)

</details>

**Choosing and scaling**

**29.** SQL or NoSQL?

<details>
<summary>Show answer</summary>

Relational first: transactions, rules and any question later. A document database when one document is one screen and the fields differ a lot. Key-value when every question is by key and one server can't do it.

Review: [Which Database](#which-database-do-i-need)

</details>

**30.** MongoDB: inside the document or a reference?

<details>
<summary>Show answer</summary>

Inside: read together, few, belongs to one parent. Reference: many, growing without an end, or shared. The limit is 16 MB for a document.

Review: [MongoDB](#mongodb-and-documents)

</details>

**31.** How do you scale a database?

<details>
<summary>Show answer</summary>

Step by step: measure, index, fewer trips, cache and summaries, a bigger server, replicas for reads, partitions for old data, split by feature, and shards for writes at the very end.

Review: [The Ladder](#the-scaling-ladder)

</details>

**32.** Synchronous or asynchronous replication?

<details>
<summary>Show answer</summary>

Asynchronous is fast, but the last moments can be lost. Synchronous loses nothing, costs a network trip for every commit, and needs a second replica so that writing doesn't stop.

Review: [Replication](#replication-copies-of-the-data)

</details>

**33.** The user saves and sees the old value. Why?

<details>
<summary>Show answer</summary>

The read came from a replica that was a moment behind. For a few seconds after a write, read from the main server, or wait until the replica has reached that position.

Review: [Replica](#reading-from-a-replica-safely)

</details>

**34.** Partitioning or sharding?

<details>
<summary>Show answer</summary>

Partitioning: one table in pieces on one server, good for dropping old data. Sharding: pieces on many servers, for writes one server can't take. You lose joins, transactions and unique rules across shards.

Review: [Sharding](#sharding-one-table-on-many-servers)

</details>

**35.** How do you choose a shard key?

<details>
<summary>Show answer</summary>

Many values, an even load, part of nearly every question, never changes. For companies as customers it's usually the company. Never the date.

Review: [Sharding](#sharding-one-table-on-many-servers)

</details>

**36.** Why consistent hashing?

<details>
<summary>Show answer</summary>

With `hash % n`, a new server moves about 80% of the keys (from 4 to 5). On a ring only its fair share moves, about 20%.

Review: [Sharding](#sharding-one-table-on-many-servers)

</details>

**37.** Explain CAP with an example.

<details>
<summary>Show answer</summary>

When the network between two copies is broken: a seat booking refuses (consistency), a like counter answers with an old number (availability). It's decided for each feature, not for the whole app.

Review: [CAP](#cap-quorum-and-eventually)

</details>

**38.** How do several services change data together?

<details>
<summary>Show answer</summary>

A saga: small local transactions, and for each step an action that undoes it. The outbox makes "save and tell" one step, and every receiver can handle doubles.

Review: [Several Services](#data-in-several-services)

</details>

**Running it**

**39.** Replica or backup?

<details>
<summary>Show answer</summary>

Both. The replica takes over when a server dies. But it copies a wrong `DELETE` in a millisecond. Only a backup plus the log brings back the moment before.

Review: [Backups](#backups)

</details>

**40.** What are RPO and RTO?

<details>
<summary>Show answer</summary>

How much data may be lost, and how long may it take to be back. The business says the numbers, and they decide between a nightly dump, the log every few minutes, and a standby.

Review: [Backups](#backups)

</details>

**41.** How do you change a column of a big live table?

<details>
<summary>Show answer</summary>

Add the new one, let the app write both, fill the old rows in portions, switch reading, drop the old one later. With a lock timeout, because one waiting `ALTER` blocks everybody behind it.

Review: [Changing Tables](#changing-tables-while-people-use-them)

</details>

**42.** Multi-AZ or read replica on AWS?

<details>
<summary>Show answer</summary>

Multi-AZ: a synchronous standby for surviving, you can't read from it, the address stays. Read replica: asynchronous, for reading. A live system gets Multi-AZ first.

Review: [Multi-AZ](#multi-az-or-read-replica)

</details>

**43.** When Aurora instead of RDS?

<details>
<summary>Show answer</summary>

When failover must be faster, when many replicas with little delay are needed, or for a very uneven load with Serverless. For a small steady app RDS is cheaper.

Review: [RDS or Aurora](#rds-or-aurora)

</details>

________________________________________________________________________________

## Where to Go Deeper

| | What you get |
|---|---|
| [Use The Index, Luke](https://use-the-index-luke.com/) | The best free book about indexes, for every SQL database |
| [PostgreSQL Exercises](https://pgexercises.com/) | More SQL tasks in the browser |
| [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) | The official guide to reading a plan |
| [MySQL: Optimization](https://dev.mysql.com/doc/refman/8.4/en/optimization.html) and [InnoDB Locking](https://dev.mysql.com/doc/refman/8.4/en/innodb-locking.html) | How MySQL decides, and every kind of lock |
| [Don't Do This](https://wiki.postgresql.org/wiki/Don%27t_Do_This) | Common mistakes, from the PostgreSQL community |
| [MongoDB: Data Modeling](https://www.mongodb.com/docs/manual/data-modeling/) | Inside or a reference, with examples |
| [When to use SQLite](https://sqlite.org/whentouse.html) | An honest page that also says when not to |
| [About Pool Sizing](https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing) | Why small pools are faster |
| [AWS: Choosing a database](https://docs.aws.amazon.com/decision-guides/latest/databases-on-aws-how-to-choose/databases-on-aws-how-to-choose.html) | The official decision guide |
| *Designing Data-Intensive Applications*, Martin Kleppmann | The book behind Part 7. Read it after this document, one chapter a week |

**What to do tomorrow:** take the last piece of database code you or an AI wrote, and go through the [twelve questions](#checking-database-code-an-ai-wrote). You'll find something. Everybody does.
