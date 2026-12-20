# Module 8: Deployment and CI/CD

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, Flyway 12, PostgreSQL 17 (profiles, migrations and their error messages)  
> **Not tested:** the AWS parts. I checked them against the AWS docs in December 2026, but didn't create anything in an AWS account.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 7: Testing](07-testing.md) · **Next:** [Module 9: Spring AI and RAG](09-spring-ai-and-rag.md)  
> **Related notes:** [AWS Developer Associate guide](../../AWS%20Certified%20Developer%20Associate%20%28DVA-C03%29/study-guide.md), for every AWS service named here

**How to read this doc**

Your app runs on your laptop. This module brings it to a server in a way you can repeat without thinking: one jar, settings from outside, a database that changes step by step, and a pipeline that does the rest. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 8.1 Amazon RDS | [A Database on RDS](#a-database-on-rds) |
| 8.2 Profiles | [Profiles](#profiles), [Secrets](#secrets) |
| 8.3 Elastic Beanstalk with load balancer and autoscaling | [The Pieces on AWS](#the-pieces-on-aws), [Elastic Beanstalk](#elastic-beanstalk) |
| 8.4 CodePipeline and CodeBuild | [CI/CD](#cicd), [A Pipeline on AWS](#a-pipeline-on-aws) |
| 8.5 Flyway | [Flyway](#flyway), [Changing Tables Without Stopping](#changing-tables-without-stopping) |

## Contents

- **[Part 1: One Jar, Many Places](#part-1-one-jar-many-places)**
  - [Profiles](#profiles)
  - [Secrets](#secrets)
- **[Part 2: The Database Changes Too](#part-2-the-database-changes-too)**
  - [Flyway](#flyway)
  - [Changing Tables Without Stopping](#changing-tables-without-stopping)
- **[Part 3: On AWS](#part-3-on-aws)**
  - [The Pieces on AWS](#the-pieces-on-aws)
  - [A Database on RDS](#a-database-on-rds)
  - [Elastic Beanstalk](#elastic-beanstalk)
- **[Part 4: Automatic Releases](#part-4-automatic-releases)**
  - [CI/CD](#cicd)
  - [A Pipeline on AWS](#a-pipeline-on-aws)
  - [Ways to Release](#ways-to-release)
- **[Part 5: Practice and Revision](#part-5-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: One Jar, Many Places

## Profiles

**The problem:** the database is `localhost` on your laptop and something else in production. Changing the file before each release ends badly.

A **profile** is a named set of settings. Build **one** jar and choose the profile when you start it.

```yaml
# application.yaml: for everybody
spring:
  application:
    name: bookshop
  profiles:
    default: dev                       # used when nobody chooses a profile
  jpa:
    open-in-view: false
    hibernate:
      ddl-auto: validate               # Flyway changes the tables, Hibernate only checks them
```

```yaml
# application-dev.yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/bookshop
    username: bookshop
    password: bookshop
```

```yaml
# application-prod.yaml
spring:
  datasource:
    url: ${DB_URL}                     # no default: the app must not start without it
    username: ${DB_USERNAME}
    password: ${DB_PASSWORD}
```

**Choose it:**

| Way | Example |
|---|---|
| Command line | `java -jar app.jar --spring.profiles.active=prod` |
| Environment variable | `SPRING_PROFILES_ACTIVE=prod` (servers, Docker, Kubernetes) |
| IntelliJ | "Active profiles" in the run configuration |
| Tests | `@ActiveProfiles("test")` |

**Beans for one profile:**

```java
@Component @Profile("!prod")          // everywhere except production
class ConsoleReceiptSender implements ReceiptSender { … }
```

The profile's file wins over `application.yaml`. With several profiles, the last one wins.

### Common mistakes

- Nobody chooses a profile on the server → **it runs as `dev`** and looks for a database on `localhost`. Set `SPRING_PROFILES_ACTIVE` there. Boot prints the active profile in the first lines of the log, so you can check it.
- Forgetting `DB_URL` in production: I tried it, and the app stops with `'url' must start with "jdbc"`. **That's good.** A missing setting should stop the start, not wait for the first customer.
- Building a different jar for each environment → **then you never tested what you release.**
- `if (profile.equals("prod"))` in the code → **use a setting** (`shop.receipts.enabled`) with a clear name.

________________________________________________________________________________

## Secrets

**The problem:** a password in Git is public to everybody who ever gets the repository, forever.

| Place | Good for |
|---|---|
| Environment variables | Simple servers, containers |
| AWS Secrets Manager, Parameter Store, Google Secret Manager, Vault | Teams. Access rights, history, automatic change |
| Kubernetes Secret | Apps in a cluster ([Module 17](17-kubernetes-advanced.md#configmap-and-secret)) |
| `.env` file | Only your laptop, and listed in `.gitignore` |

### Common mistakes

- The secret was pushed, and the next commit deletes it → **it's still in the history.** Change the password first, then clean up.
- Printing all settings at start → **they land in the logs.**

________________________________________________________________________________

# Part 2: The Database Changes Too

## Flyway

**The problem:** version 2 of your app needs a new column. Who adds it on five machines, in the right order, exactly once?

**Flyway** runs numbered SQL files and writes down what it has done. They live next to your code, in Git:

```
src/main/resources/db/migration/
├── V1__create_books.sql
├── V2__add_published_year.sql
└── R__book_statistics_view.sql
```

```sql
-- V1__create_books.sql
create sequence books_seq start with 1 increment by 50;      -- 50, because Hibernate takes 50 at once

create table books (
    id     bigint primary key,
    isbn   varchar(255)  not null unique,
    title  varchar(255)  not null,
    price  numeric(38, 2) not null,
    stock  integer       not null default 0
);
```

```sql
-- V2__add_published_year.sql
alter table books add column published_year integer;
create index idx_books_title on books (lower(title));
```

Dependencies: `spring-boot-starter-flyway`, and for PostgreSQL also `org.flywaydb:flyway-database-postgresql` (for MySQL `flyway-mysql`).

**The name:** `V` + number + **two** underscores + description + `.sql`.

| Kind | Runs |
|---|---|
| `V…` versioned | Once, in order |
| `R__…` repeatable | Again whenever the file changes. For views and functions |

**At each start** Flyway compares the folder with the table `flyway_schema_history` and runs what's missing:

| installed_rank | version | description | type | checksum | success |
|---|---|---|---|---|---|
| 1 | 1 | create books | SQL | 325061035 | true |
| 2 | 2 | add published year | SQL | 678465604 | true |

When two copies of the app start together, one takes a lock and the other waits.

**The two errors you'll meet.** I caused both:

| I did | Flyway says |
|---|---|
| Changed `V1` after it had run | `Migration checksum mismatch for migration version 1` |
| Added `V2` after `V3` had run | `Detected resolved migration not applied to database: 2` |

The first is the golden rule: **never change a migration that has run anywhere else than on your laptop.** Write a new one. The second happens when two people work on two branches. Use the date as the number: `V20261219_1430__add_cover.sql`.

**An existing database:** `spring.flyway.baseline-on-migrate=true` tells Flyway to accept what's there as version 1.

| | Flyway | Liquibase |
|---|---|---|
| You write | SQL | XML, YAML or SQL |
| Undo | Write a new migration | Can be described with each change |
| Feels | Simple | More powerful |

### Common mistakes

- `ddl-auto: update` together with Flyway → **two tools change the tables.** Use `validate`.
- One underscore: `V1_create.sql` → **the file is ignored.**
- A failed migration on MySQL → **half of it stays**, because MySQL can't roll back table changes. Repair by hand, then `flyway repair`. PostgreSQL rolls back the whole file.
- Migrations don't run in Boot 4 → **`flyway-core` alone isn't enough any more.** Use the starter.

________________________________________________________________________________

## Changing Tables Without Stopping

**The problem:** during a release the old and the new version run side by side for a few minutes. If you rename a column, the old one crashes.

**Expand, then contract.** Rename `name` to `full_name` in four small releases:

| Release | Database | App |
|---|---|---|
| 1 | Add `full_name` (may be empty) | Writes both, reads `name` |
| 2 | Copy old values into `full_name` | Reads `full_name`, still writes both |
| 3 | | Uses only `full_name` |
| 4 | Drop `name` | |

**The rule:** each migration must fit the version that is running **now** as well as the new one.

### Common mistakes

- `create index` on a big busy table → **it blocks all writes.** PostgreSQL has `create index concurrently` (it needs a migration without a transaction).
- `add column … not null` on a table with rows and without a default → **fails.**

________________________________________________________________________________

# Part 3: On AWS

## The Pieces on AWS

**The problem:** one server is not enough. It can fail, it can be too slow, and somebody has to update it.

```mermaid
flowchart LR
    U["Users"] --> LB["Load balancer<br/>HTTPS, health checks"]
    LB --> A["EC2 with your jar<br/>zone A"]
    LB --> B["EC2 with your jar<br/>zone B"]
    A --> DB[("RDS<br/>PostgreSQL")]
    B --> DB
    ASG["Auto Scaling group<br/>adds and removes servers"] -.-> A
    ASG -.-> B
```

| Piece | Job |
|---|---|
| **EC2** | A virtual server |
| **Load balancer (ALB)** | One address for many servers. Sends traffic only to healthy ones |
| **Auto Scaling group** | Keeps 2 to 6 servers running, replaces broken ones |
| **RDS** | A managed database: backups, updates, a copy in a second zone |
| **Security group** | A firewall: who may reach which port |
| **IAM role** | What a server may do in AWS, without stored keys |

**What this asks of your app:** several copies run at once. So no sessions in memory, no files on the local disk, and scheduled jobs run on every copy ([how to stop that](18-threads-async-and-scheduling.md#scheduled-jobs)).

________________________________________________________________________________

## A Database on RDS

**The problem:** a database needs backups, security updates and a second machine. You don't want to do it at night.

Steps in the console:

1. **Create database** → PostgreSQL, the same main version as on your laptop.
2. Template **Free tier** or **Dev/Test** for learning. Production: **Multi-AZ**, a standby copy in another zone.
3. **Public access: No.**
4. The security group allows port **5432** only **from the security group of your app**.
5. Give the app `DB_URL=jdbc:postgresql://<endpoint>:5432/bookshop`, the user and the password as environment variables.

| | Multi-AZ | Read replica |
|---|---|---|
| For | Surviving a failure | More reading speed |
| Copy is | In step (synchronous) | Slightly behind |
| Can you read from it | No (classic Multi-AZ) | Yes |

More in the AWS notes: [RDS, Aurora and RDS Proxy](../../AWS%20Certified%20Developer%20Associate%20%28DVA-C03%29/study-guide.md#relational-databases-from-code-rds-aurora-and-rds-proxy).

### Common mistakes

- "Connection timed out" → **the security group.** "Password authentication failed" means you've reached the database, so the network is fine.
- `0.0.0.0/0` on port 5432 "for a test" → **bots find it within hours.**
- 10 copies × a pool of 10 = 100 connections → **a small RDS instance allows fewer than you think.** Make the pool smaller, or use RDS Proxy.

________________________________________________________________________________

## Elastic Beanstalk

**The problem:** you want load balancer, servers, scaling and updates, without building each piece by hand.

**Elastic Beanstalk** takes your jar and makes all of them. You pay only for the pieces.

| Word | Meaning |
|---|---|
| **Application** | The project |
| **Version** | One uploaded jar |
| **Environment** | A running version: `bookshop-prod`, `bookshop-test` |
| **Platform** | Java SE with Corretto 25, 21, 17… on Amazon Linux 2023, or with Tomcat for a WAR |

**Port 5000.** nginx on the server takes port 80 and passes it to your app on port **5000**. Spring Boot listens on 8080. That's the reason for the most common first error, **502 Bad Gateway**. Tell the app: `SERVER_PORT=5000`.

Settings can live in your project:

```yaml
# .ebextensions/app.config
option_settings:
  aws:elasticbeanstalk:application:environment:
    SERVER_PORT: 5000
    SPRING_PROFILES_ACTIVE: prod
  aws:elasticbeanstalk:environment:process:default:
    HealthCheckPath: /actuator/health
  aws:autoscaling:asg:
    MinSize: 2
    MaxSize: 4
```

```
# Procfile: how to start. The line must be called "web"
web: java -XX:MaxRAMPercentage=75 -jar target/bookshop.jar
```

**Should the database be created inside the environment?** Only for playing. If you delete the environment, the database goes too. Create RDS separately and connect it.

**Where to look when it fails:** Environment → Logs → "Last 100 lines". `web.stdout.log` is your app, `eb-engine.log` is the deployment.

### Common mistakes

- The health check answers 401 → **all servers are "unhealthy" and get replaced again and again.** Allow `/actuator/health` without a login.
- 502 although the app runs → **port, or the start takes longer than the health check waits.**
- Forgetting it after practice → **the load balancer and RDS cost money every hour**, also with no visitors. Terminate the environment, delete the database, and set a budget alarm first.

________________________________________________________________________________

# Part 4: Automatic Releases

## CI/CD

**The problem:** a release by hand has 15 steps. On a Friday somebody forgets step 9.

| Name | Means |
|---|---|
| **CI**, continuous integration | Every push is built and tested |
| **Continuous delivery** | Every good build **can** go to production, a person presses the button |
| **Continuous deployment** | Every good build **goes** to production |

A good pipeline:

1. Build **once**, and move the same file through all stages.
2. Tests run before anything is published.
3. The version is the Git commit, so you can see what's running.
4. Database changes are part of the release (Flyway).
5. Going back is one click, and you've tried it.

________________________________________________________________________________

## A Pipeline on AWS

```mermaid
flowchart LR
    A["GitHub<br/>push to main"] --> B["CodePipeline<br/>the conductor"]
    B --> C["CodeBuild<br/>mvnw verify"]
    C --> D["S3<br/>the built files"]
    D --> E["Elastic Beanstalk<br/>rolls out"]
```

| Service | Job |
|---|---|
| **CodePipeline** | The order of the steps. Starts through a connection to GitHub |
| **CodeBuild** | A clean machine that runs your commands |
| **CodeDeploy** | Brings new versions to EC2, Lambda or ECS. Beanstalk has its own way |

`buildspec.yml` in the root of the project tells CodeBuild what to do:

```yaml
version: 0.2
phases:
  install:
    runtime-versions:
      java: corretto21
  build:
    commands:
      - ./mvnw -B verify
artifacts:
  files:
    - target/bookshop.jar
    - Procfile
    - .ebextensions/**/*
  discard-paths: no
cache:
  paths:
    - /root/.m2/**/*
reports:
  unit-tests:
    files: ["**/*.xml"]
    base-directory: target/surefire-reports
```

With `<finalName>bookshop</finalName>` in the `pom.xml` the jar always has the same name.

**Always name the Java version.** The default of a CodeBuild image can change (17 on one image, 25 on the next).

**GitHub Actions** is the other common way. A complete workflow is in [Module 17](17-kubernetes-advanced.md#cicd-with-github-actions). More on the AWS side: [CI/CD with CodePipeline, CodeBuild and CodeDeploy](../../AWS%20Certified%20Developer%20Associate%20%28DVA-C03%29/study-guide.md#cicd-with-codepipeline-codebuild-and-codedeploy).

### Common mistakes

- Testcontainers fails in CodeBuild → **switch on "Privileged"**, because Docker runs inside.
- `./mvnw: Permission denied` → `git update-index --chmod=+x mvnw`, then commit.
- Access keys in the buildspec → **give the CodeBuild role the rights it needs.**

________________________________________________________________________________

## Ways to Release

**The problem:** replace the running version without anybody noticing, and go back fast.

| Way | How | Cost | Going back |
|---|---|---|---|
| **All at once** | Stop all, start all | Nobody is served for a minute | Slow |
| **Rolling** | One group after the other | Less power during the release | Slow |
| **Rolling with extra batch** | First add new servers, then replace | A little more | Slow |
| **Immutable** | A complete second set of servers | Double for a short time | Fast |
| **Blue/green** | A second environment, then swap the address | Double | **Very fast**, swap back |
| **Canary** | 5% of the traffic first | Needs good monitoring | Fast |

**Graceful shutdown** is the app's part: it finishes open requests before it stops. Since Boot 3.4 it's on by default, for up to 30 seconds (`spring.lifecycle.timeout-per-shutdown-phase`). I checked the log: "Graceful shutdown complete".

________________________________________________________________________________

# Part 5: Practice and Revision

## Build It Yourself

1. **Profiles.** `dev`, `test` and `prod` for the bookshop. Start production without `DB_URL` and read the error.
2. **Flyway.** Delete `ddl-auto: update`. Write `V1` to `V4` for all your tables, and set `validate`. Then change `V1` on purpose and fix the mess without deleting the database.
3. **Rename a column** in four steps, as in the table above, with a running app.
4. **On paper first.** Draw your own AWS picture: which security group allows what? Where are the secrets? What happens when zone A fails?
5. **Beanstalk.** Deploy the jar by hand, then with the pipeline. Break the health check and find the reason in the logs. **Delete everything on the same day.**
6. **Write a runbook.** One page: how to release, how to go back, where the logs are.

## Revision Tables

**Commands and settings**

| Name | One line |
|---|---|
| `SPRING_PROFILES_ACTIVE` | Chooses the profile |
| `@Profile("prod")` | This bean only there |
| `spring.jpa.hibernate.ddl-auto=validate` | Only check the tables |
| `flyway_schema_history` | What has run |
| `spring.flyway.baseline-on-migrate` | Start with an existing database |
| `SERVER_PORT=5000` | For Elastic Beanstalk |
| `buildspec.yml` / `Procfile` / `.ebextensions` | Build / start / settings |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| `profiles.active` / `profiles.default` | Chosen / only when nothing is chosen |
| Versioned / repeatable migration | Once / when it changes |
| Delivery / deployment | Can be released / is released |
| Multi-AZ / read replica | Survive / read faster |
| Rolling / blue-green | Replace piece by piece / swap two sets |
| CodePipeline / CodeBuild | The order / the work |
| Beanstalk / EC2 | Manages servers for you / one server |

## Interview Questions

**1. How do you handle different settings for development and production?**

<details>
<summary>Show answer</summary>

One jar. Common settings in `application.yaml`, differences in `application-{profile}.yaml`, and secrets from environment variables or a secret manager. The profile is chosen outside, with `SPRING_PROFILES_ACTIVE`.

Review: [Profiles](#profiles)

</details>

**2. How does Flyway know what to run?**

<details>
<summary>Show answer</summary>

It compares the files in `db/migration` with the table `flyway_schema_history`. Files with a higher version that aren't there run in order, each with its checksum saved. If an old file was changed, the checksum doesn't fit and the start fails.

Review: [Flyway](#flyway)

</details>

**3. You found a mistake in a migration that already ran in production. What now?**

<details>
<summary>Show answer</summary>

Write a new migration that corrects it. Never edit the old one: databases that already ran it would differ from new ones, and Flyway would refuse to start.

Review: [Flyway](#flyway)

</details>

**4. How do you rename a column without downtime?**

<details>
<summary>Show answer</summary>

Expand and contract: add the new column, write to both, copy the old data, read from the new one, stop using the old one, and drop it in a later release. At each moment the old and the new version of the app work with the tables.

Review: [Changing Tables Without Stopping](#changing-tables-without-stopping)

</details>

**5. Your app on Elastic Beanstalk answers 502. Where do you look?**

<details>
<summary>Show answer</summary>

First the port: nginx forwards to 5000, Boot listens on 8080, so set `SERVER_PORT=5000`. Then the app's log: did it start at all, can it reach the database? Then the health check path, which must answer 200 without a login.

Review: [Elastic Beanstalk](#elastic-beanstalk)

</details>

**6. What must an app fulfil to run in several copies?**

<details>
<summary>Show answer</summary>

It keeps nothing important in its own memory or on its disk: sessions in Redis or tokens, files in S3, caches shared or allowed to differ. Scheduled jobs need a lock. Database changes fit the old and the new version. It shuts down gracefully and has a health check.

Review: [The Pieces on AWS](#the-pieces-on-aws)

</details>

**7. Rolling, blue/green or canary?**

<details>
<summary>Show answer</summary>

Rolling is cheap, but two versions run together and going back is slow. Blue/green needs double the servers, but you swap back in seconds. Canary shows the new version to a few users first and needs good metrics.

Review: [Ways to Release](#ways-to-release)

</details>

________________________________________________________________________________

**Next:** [Module 9: Spring AI and RAG](09-spring-ai-and-rag.md) · [Back to the main page](../README.md)
