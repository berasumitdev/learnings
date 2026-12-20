# Project 2: LinkedIn Clone with Microservices

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, Spring Cloud 2026.0.1, PostgreSQL 17, Neo4j 5. The connection graph, likes, notifications, the feed, uploads and the gateway check all ran, each in its own small project. Kafka, Docker and Kubernetes were tested in their modules.  
> **Not tested:** the real Cloudinary and Google Cloud Storage (I used fake servers), Google's Kubernetes (GKE), and all services together at once.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Project 1: Airbnb Clone](project-1-airbnb-clone.md) · **Next:** [Revision Sheet](revision-sheet.md)

**How to read this doc**

This project puts modules 12 to 17 together. Three things in it are new: a **graph database** for "people you may know", a **feed**, and **image uploads**. They get the most space here. For the rest there are links to the modules.

The code is my own version. **Build yours first, then compare.**

| Live class | Read here |
|---|---|
| 1. System design | [The System](#the-system), [Which Database for What](#which-database-for-what) |
| 2. Setup of the services | [The System](#the-system), [Posts and Likes](#posts-and-likes) |
| 3. Connections service, gateway | [The Connection Graph](#the-connection-graph) |
| 4. Login with a gateway filter | [Login](#login) |
| 5. Notifications with Kafka | [Notifications](#notifications) |
| 6. Docker | [Running It](#running-it) |
| 7 and 8. Kubernetes on GKE, full deployment | [Running It](#running-it), [When One Service Is Down](#when-one-service-is-down) |
| 9. Image uploads | [Image Uploads](#image-uploads) |

## Contents

- **[Part 1: The Design](#part-1-the-design)**
  - [The System](#the-system)
  - [Which Database for What](#which-database-for-what)
- **[Part 2: The Services](#part-2-the-services)**
  - [Login](#login)
  - [Posts and Likes](#posts-and-likes)
  - [The Connection Graph](#the-connection-graph)
  - [Notifications](#notifications)
  - [The Feed](#the-feed)
  - [Image Uploads](#image-uploads)
- **[Part 3: All Together](#part-3-all-together)**
  - [Running It](#running-it)
  - [When One Service Is Down](#when-one-service-is-down)
- **[Part 4: Build It and Talk About It](#part-4-build-it-and-talk-about-it)**
  - [Build Plan](#build-plan)
  - [What to Test](#what-to-test)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: The Design

## The System

```mermaid
flowchart LR
    B["Browser"] --> G["API gateway<br/>checks the token"]
    G --> U["user-service<br/>PostgreSQL"]
    G --> P["post-service<br/>PostgreSQL"]
    G --> C["connection-service<br/>Neo4j"]
    G --> N["notification-service<br/>PostgreSQL"]
    P -->|"who are my connections?"| C
    P --> M["media-service<br/>cloud storage"]
    P -->|"PostLiked"| K[["Kafka"]]
    C -->|"RequestAccepted"| K
    U -->|"UserCreated"| K
    K --> N
    K --> C
```

| Service | Owns | Tells the others |
|---|---|---|
| user-service | Name, email, password hash, photo | `UserCreated` |
| post-service | Posts, likes, comments | `PostCreated`, `PostLiked` |
| connection-service | Who knows whom | `RequestSent`, `RequestAccepted` |
| notification-service | Notifications | Nothing |
| media-service | Nothing, only the way to the storage | Nothing |

**HTTP or event?**

| Call | Way | Why |
|---|---|---|
| Browser → gateway → service | HTTP | Somebody is waiting for the answer |
| post-service → connection-service: "who are my connections?" | HTTP | The feed needs it now |
| "Asha likes your post" | Event | Nobody waits for it |
| "There's a new user" | Event | connection-service needs a small copy: ID and name |

**One repository or many?** For learning: one repository, one folder per service, each with its own `pom.xml`. You see everything, and the pipeline still builds only what has changed.

### Common mistakes

- Starting with eight services → **you'll fight with ports and settings for a week.** Build users and posts first, let them run, then add one service after the other.
- One shared library with all DTOs → then all services must be released together. Copy the three fields you need.

________________________________________________________________________________

## Which Database for What

| Data | Database | Why |
|---|---|---|
| Users, posts, likes, notifications | PostgreSQL | Tables, transactions, unique keys |
| Connections | **Neo4j** | "Friends of friends" is a walk through a graph |
| Images | Object storage | Files don't belong in a database |
| Feed, sessions | Redis, later | Only if it's too slow without |

**Why not SQL for connections?** It works: a table with two IDs and one `join` per step. For the first two steps it's fine. With each further step the query gets longer and slower. A graph database stores the relation itself and simply follows it.

**Honest answer:** for a small network, PostgreSQL would be enough. The graph database is here because the questions ("how do I know this person?") are graph questions, and because you learn something.

________________________________________________________________________________

# Part 2: The Services

## Login

**The problem:** five services, and each wants to know who's calling.

```mermaid
sequenceDiagram
    participant B as Browser
    participant G as Gateway
    participant U as user-service
    participant P as post-service
    participant C as connection-service
    B->>G: POST /api/v1/auth/login
    G->>U: email, password
    U-->>B: JWT
    B->>G: GET /api/v1/feed + JWT
    G->>G: signature good? ID = 42
    G->>P: X-User-Id: 42
    P->>C: X-User-Id: 42
```

1. **user-service** checks the password and makes the JWT: [Making and Reading Tokens](05-spring-security-fundamentals.md#making-and-reading-tokens).
2. **The gateway** checks it and writes the ID into a header: [Checking the User at the Door](13-microservices-advanced.md#checking-the-user-at-the-door). It must also **remove** a header that comes from outside.
3. **Each service** reads the header: `@RequestHeader("X-User-Id") Long userId`.
4. **From service to service** it must go along. With Feign:

```java
/** Sends the user's ID along with every call to another service. */
@Component
class UserHeaderInterceptor implements RequestInterceptor {
    @Override
    public void apply(RequestTemplate template) {
        if (RequestContextHolder.getRequestAttributes() instanceof ServletRequestAttributes current) {
            String userId = current.getRequest().getHeader("X-User-Id");
            if (userId != null) template.header("X-User-Id", userId);
        }
    }
}
```

**Tested:**

| How the call is made | The other service sees |
|---|---|
| Normal | 42 |
| With Feign's circuit breaker, which uses its own thread | 42, Feign takes the request along |
| Inside `CompletableFuture.supplyAsync(…)` | **Nothing.** In the new thread there's no current request |

### Common mistakes

- The ID is read in the service layer from a `ThreadLocal`, and then comes `@Async` → **`null`**, or with a thread pool even the ID of somebody else. Read it in the controller and pass it on as a parameter. It's boring, and it always works.

________________________________________________________________________________

## Posts and Likes

**The problem:** somebody clicks ten times on the heart. And a thousand people click at the same moment.

```sql
create table post_likes (
    post_id bigint not null references posts on delete cascade,
    user_id bigint not null,
    primary key (post_id, user_id)          -- one person, one like
);
```

```java
@Transactional
public void like(Long postId, Long userId) {
    Long authorId = posts.findById(postId).orElseThrow().getAuthorId();
    if (posts.insertLike(postId, userId) == 0) return;             // a double click: nothing happens
    posts.countLike(postId);                                       // likes = likes + 1, done by the database
    events.publishEvent(new PostLiked(UUID.randomUUID(), postId, authorId, userId));
}
```

```java
@Modifying
@Query(value = "insert into post_likes (post_id, user_id) values (:postId, :userId) on conflict do nothing", nativeQuery = true)
int insertLike(Long postId, Long userId);
```

| Part | Protects from |
|---|---|
| Primary key on both columns + `on conflict do nothing` | Double clicks |
| `likes = likes + 1` in SQL | Two people reading 7 and both writing 8 |
| Event after the commit, or an [outbox](14-apache-kafka.md#the-outbox-pattern) | "Asha likes your post", although the database rolled back |

**Tested:** ten clicks of one person at the same moment made 1 like and 1 event. Then 299 more people at once made 300.

Why a number in the post **and** a table? Counting the rows for each post in the feed would be slow. The table is the truth, the number is for reading.

________________________________________________________________________________

## The Connection Graph

```java
/** Only what the graph needs. Photo and password stay in the user service. */
@Node("Person")
public record Person(@Id Long userId, String name) { }
```

```java
public interface PersonRepository extends Neo4jRepository<Person, Long> {

    @Query("MATCH (:Person {userId: $id})-[:CONNECTED_TO]-(p:Person) RETURN p ORDER BY p.name")
    List<Person> firstDegree(Long id);

    /** Friends of friends, without me and without people I already know. */
    @Query("""
           MATCH (me:Person {userId: $id})-[:CONNECTED_TO]-(friend)-[:CONNECTED_TO]-(p:Person)
           WHERE p <> me AND NOT (me)-[:CONNECTED_TO]-(p)
           RETURN p, count(friend) AS mutual ORDER BY mutual DESC, p.name LIMIT 20
           """)
    List<Person> secondDegree(Long id);

    @Query("""
           MATCH (a:Person {userId: $from}), (b:Person {userId: $to})
           WHERE a <> b AND NOT (a)-[:CONNECTED_TO]-(b) AND NOT (a)-[:REQUESTED]-(b)
           MERGE (a)-[:REQUESTED {at: datetime()}]->(b)
           RETURN count(*) > 0
           """)
    boolean request(Long from, Long to);

    /** Only the person who got the request can accept it. */
    @Query("""
           MATCH (a:Person {userId: $from})-[r:REQUESTED]->(b:Person {userId: $to})
           DELETE r
           MERGE (a)-[:CONNECTED_TO {since: datetime()}]->(b)
           RETURN count(*) > 0
           """)
    boolean accept(Long from, Long to);

    /** How far is it from me to this person? */
    @Query("""
           MATCH path = shortestPath((a:Person {userId: $from})-[:CONNECTED_TO*..6]-(b:Person {userId: $to}))
           RETURN length(path)
           """)
    Integer degreesBetween(Long from, Long to);
}
```

**Reading Cypher.** The query looks like the picture:

| Cypher | Meaning |
|---|---|
| `(p:Person)` | A person, I call it `p` |
| `{userId: $id}` | With this value |
| `-[:REQUESTED]->` | An arrow to somebody |
| `-[:CONNECTED_TO]-` | Either direction. A connection has no "from" |
| `*..6` | One to six steps |
| `MERGE` | Make it, if it isn't there |

**Tested** with six people:

| Case | Result |
|---|---|
| Request, then the same again | `true`, `false` |
| Request in the other direction, or to myself | `false` |
| Request to somebody who's already connected | `false` |
| The **sender** tries to accept | `false` |
| The receiver accepts, then again | `true`, `false` |
| Friends of friends | The right people, most mutual friends first |
| The way between two people | 3 steps |

Make user IDs unique. That's also the index:

```
CREATE CONSTRAINT person_id IF NOT EXISTS FOR (p:Person) REQUIRE p.userId IS UNIQUE
```

**New users** come as an event. The listener writes `MERGE (p:Person {userId: $id}) SET p.name = $name`, so it doesn't matter if the event comes twice or the name changes.

### Common mistakes

- `accept` takes both IDs from the request body → **anybody accepts for others.** The receiver is always the signed-in user.
- `*` without an upper limit → **the query walks through the whole network.** Write `*..3`.
- Email, photo and job title also in the graph → now you keep everything in two places. ID and name are enough.

________________________________________________________________________________

## Notifications

**The problem:** 300 people like a post. Nobody wants 300 messages. And Kafka may deliver each of them twice.

```java
@KafkaListener(topics = "post.liked", groupId = "notification-service")
@Transactional
public void on(PostLiked event) {
    if (event.authorId().equals(event.likedBy())) return;              // I like my own post
    if (notifications.insertEvent(event.eventId()) == 0) return;       // the same message came twice
    notifications.addLike(event.authorId(), event.postId(), event.likedBy());
}
```

```sql
create unique index uq_open_notification on notifications (user_id, kind, post_id) where not seen;
```

```java
/** The first like makes a row. As long as it's unread, all others only raise the number. */
@Modifying
@Query(value = """
       insert into notifications (user_id, kind, post_id, last_actor)
       values (:userId, 'LIKE', :postId, :actor)
       on conflict (user_id, kind, post_id) where not seen
       do update set actors = notifications.actors + 1, last_actor = excluded.last_actor, updated_at = now()
       """, nativeQuery = true)
void addLike(Long userId, Long postId, Long actor);
```

On the screen: **"Farah and 299 others like your post."** (`last_actor` and `actors - 1`)

**Tested:**

| Case | Result |
|---|---|
| 300 events, each handed to this method twice, from five threads | One row with `actors = 300` |
| The user has read it, then one more like | A new row with 1. The old one stays |
| My own like | Nothing |

| Question | Answer |
|---|---|
| How does the browser hear of it? | Ask every 30 seconds, or [server-sent events](20-webflux-and-virtual-threads.md#controllers) |
| On the phone | A push message through Firebase or Apple |
| A new post, 5,000 connections | One event. The service asks for the connections in pages and writes many rows with one statement |

________________________________________________________________________________

## The Feed

**The problem:** the newest posts of the people I know, 20 at a time, without end.

```java
/** The newest posts of these people, older than the last one I've seen. */
@Query("select p from Post p where p.authorId in :authors and p.id < :before order by p.id desc")
List<Post> feed(Collection<Long> authors, long before, Limit limit);
```

```java
/** GET /feed, then GET /feed?before=<next> */
@GetMapping("/feed")
FeedPage feed(@RequestParam(defaultValue = "" + Long.MAX_VALUE) long before) {
    List<FeedItem> items = posts.feed(connections.myConnections(), before, Limit.of(20)).stream()
            .map(FeedItem::of).toList();
    return new FeedPage(items, items.size() < 20 ? null : items.getLast().id());
}
```

**Why not `page=5`?** Two reasons. While I'm scrolling, three new posts arrive, everything moves down by three, and I see three posts again. And it gets slow:

| 2 million posts | Measured |
|---|---|
| First page | 0.02 ms |
| Page 10,000 with `offset 200000` | **21.6 ms**, because the database reads 200,000 rows and throws them away |
| The same place with `id < …` | 0.03 ms |

**Two ways to build a feed:**

| | When reading (this one) | When writing |
|---|---|---|
| How | My connections, then their newest posts | Each new post goes into the feed of all connections |
| Reading | 2 ms for 300 connections in my test | Very fast |
| Writing | Nothing to do | 5,000 rows for a person with 5,000 connections |
| A star with 10 million followers | No problem | **10 million rows for one post** |

Big networks mix both. Start with reading, then cache the list of connections.

### Common mistakes

- For each post one call to user-service for the name → **20 posts, 20 calls**, the [N+1 problem](03-hibernate-and-spring-data-jpa.md#the-n1-problem) over HTTP. Ask once with all IDs: `GET /users?ids=2,3,4`.

________________________________________________________________________________

## Image Uploads

**The problem:** a user sends `photo.png`, and it's a script. Or 2 GB.

**Never trust the name or the type.** Both come from the sender. Look at the first bytes:

```java
public enum ImageType {
    JPEG("image/jpeg", "jpg"), PNG("image/png", "png"), WEBP("image/webp", "webp");

    public final String contentType, extension;
    ImageType(String contentType, String extension) { this.contentType = contentType; this.extension = extension; }

    public static Optional<ImageType> of(byte[] b) {
        if (b.length < 12) return Optional.empty();
        if ((b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) return Optional.of(JPEG);
        if ((b[0] & 0xFF) == 0x89 && b[1] == 'P' && b[2] == 'N' && b[3] == 'G') return Optional.of(PNG);
        if (b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F'
                && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P') return Optional.of(WEBP);
        return Optional.empty();
    }
}
```

```java
@PostMapping(value = "/images", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
@ResponseStatus(HttpStatus.CREATED)
Map<String, String> upload(@RequestParam MultipartFile file) throws IOException {
    byte[] bytes = file.getBytes();
    ImageType type = ImageType.of(bytes).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "Only JPEG, PNG and WebP images"));
    return Map.of("url", storage.save(bytes, type));
}
```

```yaml
spring:
  servlet:
    multipart:
      max-file-size: 5MB          # default: 1 MB
      max-request-size: 6MB
```

**Two clouds, one interface.** The rest of the app doesn't know which one it is:

```java
public interface ImageStorage {
    /** Saves the image and returns its public address. */
    String save(byte[] image, ImageType type);
}

@Component
@ConditionalOnProperty(name = "media.storage", havingValue = "cloudinary")
class CloudinaryStorage implements ImageStorage {
    private final Cloudinary cloudinary;
    CloudinaryStorage(Cloudinary cloudinary) { this.cloudinary = cloudinary; }

    public String save(byte[] image, ImageType type) {
        try {
            Map<?, ?> answer = cloudinary.uploader().upload(image,
                    Map.of("folder", "posts", "public_id", UUID.randomUUID().toString()));
            return (String) answer.get("secure_url");
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }
}

@Component
@ConditionalOnProperty(name = "media.storage", havingValue = "google")
class GoogleStorage implements ImageStorage {
    private final Storage storage;
    private final String bucket;
    GoogleStorage(Storage storage, @Value("${media.bucket}") String bucket) { this.storage = storage; this.bucket = bucket; }

    public String save(byte[] image, ImageType type) {
        String name = "posts/" + UUID.randomUUID() + "." + type.extension;
        storage.create(BlobInfo.newBuilder(bucket, name).setContentType(type.contentType).build(), image);
        return "https://storage.googleapis.com/" + bucket + "/" + name;
    }
}
```

**Tested** (with fake servers instead of the clouds):

| Upload | Answer |
|---|---|
| A PNG | 201 and the address |
| A script with the name `photo.png` | 415, nothing is sent to the cloud |
| 6 MB with a limit of 5 MB | 413, nothing is sent to the cloud |

| | Cloudinary | Google Cloud Storage, Amazon S3 |
|---|---|---|
| Is | A service for images and videos | Storage for any file |
| Smaller versions, other formats | In the address: `/w_400,f_auto/` | You do it yourself |
| Good for | Profile photos, posts | PDFs, backups, big amounts |

**The better way for big files: the browser sends them straight to the storage.** Your server only gives out the permission:

```mermaid
sequenceDiagram
    participant B as Browser
    participant M as media-service
    participant S as Storage
    B->>M: I want to upload a PNG
    M-->>B: a link for one file, good for 10 minutes
    B->>S: PUT the file
    B->>M: done, the name is …
```

```java
URL uploadLink(String name, String contentType) {
    return storage.signUrl(BlobInfo.newBuilder(bucket, name).setContentType(contentType).build(),
            10, TimeUnit.MINUTES,
            Storage.SignUrlOption.httpMethod(HttpMethod.PUT),
            Storage.SignUrlOption.withExtHeaders(Map.of("Content-Type", contentType)),
            Storage.SignUrlOption.withV4Signature());
}
```

The link has the signature in it (`X-Goog-Expires=600`). No password leaves your server, and the 50 MB video doesn't go through it either. With S3 the same thing is called a **presigned URL**.

### Common mistakes

- The user's file name as the name in the storage → **two people with `photo.png`, and one is lost.** Use a UUID.
- Photos from a phone contain the place where they were taken (EXIF data) → **remove it** before others can download the photo.
- With a signed link nobody has looked at the bytes → check the file after the upload, before you show it to others.
- A bucket that everybody may list → they see all files of all users. Allow reading single objects only.

________________________________________________________________________________

# Part 3: All Together

## Running It

1. **On the laptop with Compose:** [Many Services in Compose](15-docker.md#many-services-in-compose). Only the gateway has a port. Start with the databases and Kafka in Docker, and the service you're working on in the IDE.
2. **Kubernetes:** a Deployment and a Service for each app: [Module 16](16-kubernetes-basics.md). One entrance, settings and secrets: [Module 17](17-kubernetes-advanced.md).
3. **Eureka isn't needed there**, because Services have names: [From Eureka to Kubernetes](17-kubernetes-advanced.md#from-eureka-to-kubernetes).
4. **Databases:** StatefulSets are good for learning. For real users take managed ones.
5. **Pipeline:** build only the service that has changed:

```yaml
on:
  push:
    branches: [main]
    paths: ['post-service/**']
```

**How much memory?** Each Java service took 200 to 300 MB in [my test](15-docker.md#many-services-in-compose). With Kafka, Neo4j and PostgreSQL, plan 4 to 6 GB for this project.

________________________________________________________________________________

## When One Service Is Down

The best question to ask about any system with many services. Go through your own project with this table:

| Down | What the user sees | Why |
|---|---|---|
| notification-service | Nothing. The messages come later | Kafka keeps them, and the group remembers its place |
| connection-service | The feed is empty or fails | It's an HTTP call. Add a fallback: show popular posts |
| user-service | Nobody can sign in. **Those who are signed in go on** | The gateway checks the token itself, without asking |
| media-service | Posts without new pictures still work | Old pictures come straight from the storage |
| Kafka | Likes work, the messages come later | Only if the event is first saved in an [outbox](14-apache-kafka.md#the-outbox-pattern) |
| Gateway | Everything is down | So run two copies of it |

Then try it: `docker compose stop connection-service`, and click around. For the fallback: [Resilience4j](12-microservices-basics.md#resilience4j).

________________________________________________________________________________

# Part 4: Build It and Talk About It

## Build Plan

1. user-service with sign-up and login. Gateway with the token check.
2. post-service: write, read, like. First test: ten clicks, one like.
3. connection-service with Neo4j. Go through the table of tests from above.
4. Kafka: `UserCreated` and `PostLiked`. Then notification-service. Send one event twice by hand.
5. The feed with `before`. Then stop connection-service and add the fallback.
6. Image upload with the byte check.
7. [Tracing](13-microservices-advanced.md#distributed-tracing): follow one "like" from the gateway to the notification.
8. Compose for everything, then Kubernetes on the laptop.
9. The cloud once, for a day. Take screenshots for your README, **and delete the cluster**.

**What you can leave out:** comments, chat, job offers, search. They're more of the same. Better finish these nine steps well.

________________________________________________________________________________

## What to Test

| Test | Kind |
|---|---|
| `ImageType.of` with real and fake files | Unit |
| Requests and accepting, each forbidden case | Neo4j in [Testcontainers](07-testing.md#testcontainers) |
| Ten clicks at once | Whole service, PostgreSQL |
| The same event twice | Whole service, PostgreSQL |
| No token, a bad token, a fake `X-User-Id` | Gateway |
| The feed, when connection-service doesn't answer | Whole service, with a fake server |

________________________________________________________________________________

## Interview Questions

**1. Tell me about this project.**

<details>
<summary>Show answer</summary>

*"It's a small social network with five services. Requests come through a gateway that checks the token. Things where the user waits go over HTTP, everything else as events through Kafka. Connections are in a graph database, because questions like 'people you may know' are walks through a graph. What I liked most: 300 likes become one notification, also when Kafka delivers every message twice."*

Then they'll ask about one of these parts. Know each of them well.

</details>

**2. Why a graph database for connections?**

<details>
<summary>Show answer</summary>

Questions like "friends of friends" or "how are we connected" are walks over relations. In SQL each step is another join. A graph database stores the relations directly, and the query looks like the picture. For first-degree connections only, PostgreSQL would be enough.

Review: [Which Database for What](#which-database-for-what)

</details>

**3. Which calls are HTTP and which are events?**

<details>
<summary>Show answer</summary>

HTTP when the user waits for the answer. Events when something has only to be reported, like a like or a new user. Then the notification service may be down for an hour, and nothing is lost.

Review: [The System](#the-system)

</details>

**4. Kafka delivers the same event twice. What do you do?**

<details>
<summary>Show answer</summary>

Each event has its own ID. The listener first saves the ID in a table with a unique key, in the same transaction as the notification. If the ID is already there, it stops.

Review: [Notifications](#notifications), [Exactly Once?](14-apache-kafka.md#exactly-once)

</details>

**5. How do you build the feed?**

<details>
<summary>Show answer</summary>

When reading: first my connections, then their newest posts with an index on author and ID. For the next page I send the ID of the last post instead of a page number, so it stays fast and nothing appears twice. If reading gets too slow, I'd write new posts into the feeds of the connections, but not for people with millions of followers.

Review: [The Feed](#the-feed)

</details>

**6. How do you check an uploaded image?**

<details>
<summary>Show answer</summary>

Limit the size, look at the first bytes instead of the name, give it a new random name, and remove the place from photos. For big files a signed link, so the browser sends it straight to the storage.

Review: [Image Uploads](#image-uploads)

</details>

**7. The user service is down. Who can still work?**

<details>
<summary>Show answer</summary>

Everybody who's signed in, because the gateway checks the signature of the token itself. New logins fail until it's back. So tokens must not live only for a minute, and the user service should run twice.

Review: [When One Service Is Down](#when-one-service-is-down), [Login](#login)

</details>

**8. Would you start a real product like this?**

<details>
<summary>Show answer</summary>

No. I'd start with one app with clean parts inside, and cut out a service when there's a reason: another team, very different load, or very different data. Here I did it to learn the problems that come with it.

Review: [Monolith or Microservices](12-microservices-basics.md#monolith-or-microservices)

</details>

________________________________________________________________________________

**Next:** [Revision Sheet](revision-sheet.md) · [Back to the main page](../README.md)
