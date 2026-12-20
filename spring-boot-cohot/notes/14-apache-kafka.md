# Module 14: Apache Kafka

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, Spring Kafka 4.2, Kafka 4.4. Groups, offsets, retries, dead letters, outbox and Avro ran against a real broker.  
> **Not tested:** the Schema Registry server (I used its test version) and a cluster with three brokers  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 13: Advanced Microservices](13-microservices-advanced.md) · **Next:** [Module 15: Docker](15-docker.md)

**How to read this doc**

Kafka isn't a queue, it's a **logbook**. Messages are written at the end and stay there. Each reader remembers on which line it stopped. Nearly every question ("why did I get it twice?", "why does nobody get it?", "can I read it again?") is answered by this picture. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 14.1 Introduction | [Why Events](#why-events), [The Words](#the-words) |
| 14.2 Architecture | [Partitions and Keys](#partitions-and-keys), [Consumer Groups](#consumer-groups), [Brokers and Copies](#brokers-and-copies) |
| 14.3 Installation and UI tool | [Kafka on Your Computer](#kafka-on-your-computer) |
| 14.4 Kafka with Spring Boot | [Sending](#sending), [Receiving](#receiving) |
| 14.5 Advanced configuration | [When a Message Fails](#when-a-message-fails), [Exactly Once?](#exactly-once), [The Outbox Pattern](#the-outbox-pattern), [Settings Worth Knowing](#settings-worth-knowing) |
| 14.6 Schema Registry | [Schemas with Avro](#schemas-with-avro) |

## Contents

- **[Part 1: The Idea](#part-1-the-idea)**
  - [Why Events](#why-events)
  - [The Words](#the-words)
  - [Partitions and Keys](#partitions-and-keys)
  - [Consumer Groups](#consumer-groups)
  - [Brokers and Copies](#brokers-and-copies)
  - [Kafka on Your Computer](#kafka-on-your-computer)
- **[Part 2: With Spring Boot](#part-2-with-spring-boot)**
  - [Sending](#sending)
  - [Receiving](#receiving)
  - [When a Message Fails](#when-a-message-fails)
- **[Part 3: Making It Reliable](#part-3-making-it-reliable)**
  - [Exactly Once?](#exactly-once)
  - [The Outbox Pattern](#the-outbox-pattern)
  - [Schemas with Avro](#schemas-with-avro)
  - [Settings Worth Knowing](#settings-worth-knowing)
- **[Part 4: Practice and Revision](#part-4-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: The Idea

## Why Events

**The problem:** placing an order calls stock, email, points and statistics, one after the other. The customer waits for all four, and if the email server is down, the order fails.

With events, orders only says **"this happened"**. Who's interested, listens.

```mermaid
flowchart LR
    O["Orders"] -->|"OrderPlaced"| K[["Kafka<br/>orders.placed"]]
    K --> S["Stock"]
    K --> M["Email"]
    K --> P["Points"]
```

| | HTTP call | Event |
|---|---|---|
| The sender waits | Yes | No |
| The receiver is down | Error | It reads later |
| A new receiver | Change the sender | Change nothing |
| You get an answer | **Yes** | No |
| Follow what happened | Easy | Harder |

**Use a call when you need the answer now** ("is the card valid?"). **Use an event when you report something** ("order placed").

**Kafka or RabbitMQ?**

| | Kafka | RabbitMQ |
|---|---|---|
| Picture | Logbook | Letterbox |
| After reading | The message stays (7 days by default) | It's deleted |
| Read again from the start | Yes | No |
| Order | Guaranteed within a partition | Only with one receiver |
| Strong at | Huge amounts, many readers, history | Jobs, complex routing, priorities |

### Common mistakes

- Kafka for three emails a day → **a table and a scheduled job are enough.**

________________________________________________________________________________

## The Words

| Word | Meaning |
|---|---|
| **Broker** | One Kafka server. Several make a **cluster** |
| **Topic** | A named logbook: `orders.placed` |
| **Partition** | One of the books a topic is divided into |
| **Record** | One entry: key, value, time, headers |
| **Offset** | The line number in a partition |
| **Producer / consumer** | Writes / reads |
| **Consumer group** | Readers that share the work |
| **Lag** | How many lines a group is behind. **The number to watch** |
| **KRaft** | Kafka looks after itself |

> **2026 note:** in older courses Kafka needs a second server, **ZooKeeper**. It's gone since Kafka 4.0.

________________________________________________________________________________

## Partitions and Keys

**The problem:** one book can only be written by one hand at a time. With many partitions, many can write and read.

**The price: order is only kept within one partition.**

The **key** decides: same key → same partition → right order. I sent two rounds with six keys:

```
k0 → 2   k1 → 2   k2 → 0   k3 → 1   k4 → 1   k5 → 0        the same in both rounds
```

So take the **order's ID** as the key, and "placed", "paid", "sent" of one order stay in order.

| Key | Good? |
|---|---|
| Order ID, customer ID | Yes |
| None | Good distribution, no order |
| Country, with 90% in one country | No, one partition gets nearly everything (**hot partition**) |

**How many partitions?** At least as many as the consumers you'll ever want in one group. 3 to 12 is a normal start.

### Common mistakes

- *"Without a key, records go to the partitions in turn."* → **Not any more.** The producer fills a batch for one partition, then goes to the next. In my test 30 slow records without a key all went to partition 0.
- Adding partitions later → **the keys land somewhere else**, and the order of old and new records is lost. Think about it at the start.

________________________________________________________________________________

## Consumer Groups

**The problem:** one reader is too slow. But two readers mustn't both send the email.

**Within a group, each partition has exactly one reader. Each group gets everything.**

I started four consumers in the group `stock` and one in the group `mail`, on a topic with three partitions:

```
stock-1  nothing          ← one too many
stock-2  partition 1
stock-3  partition 2
stock-4  partition 0
mail-1   partitions 0, 1, 2

records read: stock 24, mail 24
```

| You want | Do |
|---|---|
| Share the work | The same group ID |
| Everybody gets everything | Different group IDs |
| More speed | More consumers, **but never more than partitions** |

When a consumer comes or goes, Kafka divides the partitions again (**rebalance**). For a moment, reading stops.

**The offset is saved per group.** After a restart, `stock` got 0 old records, because it goes on where it stopped. After jumping back to the beginning, it got all 24 again. That's useful after a bug: repair the code, read again.

**A new group** has no saved offset. `auto.offset.reset` decides: `latest` (default, only new ones) or `earliest` (all from the start).

### Common mistakes

- "My consumer gets nothing" → **the group is new and starts at `latest`.** Or there are more consumers than partitions. Or the group ID is also used by a colleague on the same Kafka.
- Work that takes longer than 5 minutes → **Kafka thinks you're dead** (`max.poll.interval.ms`), gives the partition to another one, and the message is done twice.

________________________________________________________________________________

## Brokers and Copies

**The problem:** the server with your partition burns down.

Each partition has copies on several brokers. One is the **leader** (everybody talks to it), the others are **followers**. Those that are up to date are the **in-sync replicas** (ISR).

| Producer setting | Waits for | Risk |
|---|---|---|
| `acks=0` | Nothing | Lost without a sound |
| `acks=1` | The leader | Lost if it dies before copying |
| **`acks=all`** (default) | All in-sync copies | Slowest, safest |

**The usual setting for important data:** 3 copies, `acks=all`, `min.insync.replicas=2`. Then one broker may fail without loss, and writing goes on.

### Common mistakes

- `replicas(3)` on a laptop → **"replication factor larger than available brokers".** With one broker only 1 is possible.
- `acks=all` with only one in-sync copy → **"all" is then one.** That's what `min.insync.replicas=2` is for.

________________________________________________________________________________

## Kafka on Your Computer

```yaml
# compose.yaml
services:
  kafka:
    image: apache/kafka:4.4.0
    ports:
      - "9092:9092"
    environment:
      KAFKA_NODE_ID: 1
      KAFKA_PROCESS_ROLES: broker,controller                     # KRaft: no ZooKeeper
      KAFKA_LISTENERS: HOST://:9092,DOCKER://:29092,CONTROLLER://:9093
      KAFKA_ADVERTISED_LISTENERS: HOST://localhost:9092,DOCKER://kafka:29092
      KAFKA_LISTENER_SECURITY_PROTOCOL_MAP: HOST:PLAINTEXT,DOCKER:PLAINTEXT,CONTROLLER:PLAINTEXT
      KAFKA_INTER_BROKER_LISTENER_NAME: DOCKER
      KAFKA_CONTROLLER_LISTENER_NAMES: CONTROLLER
      KAFKA_CONTROLLER_QUORUM_VOTERS: 1@kafka:9093
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1                  # one broker, so one copy

  kafka-ui:
    image: ghcr.io/kafbat/kafka-ui
    ports:
      - "8090:8080"
    environment:
      KAFKA_CLUSTERS_0_NAME: local
      KAFKA_CLUSTERS_0_BOOTSTRAPSERVERS: kafka:29092             # the Docker address, not localhost
```

`docker compose up -d`, then open `http://localhost:8090` (**Kafbat UI**): topics, records, groups and lag.

**Why two addresses?** The first answer of a broker is: "From now on, call me at *this* address" (`ADVERTISED_LISTENERS`). Your app on the laptop needs `localhost:9092`. For a container, `localhost` is the container itself, so it needs `kafka:29092`.

```bash
docker compose exec kafka bash           # then, inside:
cd /opt/kafka/bin

./kafka-topics.sh --bootstrap-server localhost:9092 --list
./kafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders.placed --partitions 3
./kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders.placed
./kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders.placed --from-beginning
./kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group inventory       # offset and lag
```

With a key: add `--reader-property parse.key=true --reader-property key.separator=:` to the producer and type `o1:{"id":1}`.

I wrote three records, read two of them as the group `inventory`, and asked for the state:

```
GROUP      TOPIC          PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG
inventory  orders.placed  0          0               0               0
inventory  orders.placed  1          1               2               1        ← one record is waiting
inventory  orders.placed  2          1               1               0
```

**Read everything again** (the group must be stopped for that): `… --group inventory --topic orders.placed --reset-offsets --to-earliest --execute`.

### Common mistakes

- The app connects, then `Connection to node 1 (localhost/127.0.0.1:9092) could not be established` → **the advertised address is wrong for where you are.** The first contact worked, the second one didn't.

________________________________________________________________________________

# Part 2: With Spring Boot

## Sending

```java
@Configuration
class Topics {
    static final String ORDERS = "orders.placed";

    @Bean
    NewTopic ordersTopic() {
        return TopicBuilder.name(ORDERS).partitions(3).replicas(1).build();   // replicas(3) in production
    }
}
```

```java
public record OrderPlaced(UUID eventId, String orderId, String isbn, int quantity, BigDecimal total) { }
```

```java
@Component
public class OrderEvents {

    private final KafkaTemplate<String, OrderPlaced> kafka;

    public void publish(OrderPlaced event) {
        kafka.send(Topics.ORDERS, event.orderId(), event)             // key = order id, so one order stays in order
             .whenComplete((result, error) -> {
                 if (error != null) {
                     log.error("Order {} was not published", event.orderId(), error);
                 } else {
                     var meta = result.getRecordMetadata();
                     log.info("Order {} -> partition {} offset {}", event.orderId(), meta.partition(), meta.offset());
                 }
             });
    }
}
```

```yaml
# spring-boot-starter-kafka
spring:
  kafka:
    bootstrap-servers: localhost:9092
    producer:
      value-serializer: org.springframework.kafka.support.serializer.JacksonJsonSerializer
      acks: all
```

**Naming events:** something that **happened**, in the past: `OrderPlaced`, not `SendEmail`. Always add an `eventId`, you'll need it for duplicates.

### Common mistakes

- `send()` without looking at the result → **it returns at once, errors come later.** Without `whenComplete` you never see them.
- "Class … is not in the trusted packages" → `spring.json.trusted.packages`.

> **2026 note:** the classes are called `JacksonJsonSerializer` and `JacksonJsonDeserializer` now. `JsonSerializer` is the old one for Jackson 2.

________________________________________________________________________________

## Receiving

```java
@Component
public class StockListener {

    @KafkaListener(topics = "orders.placed", groupId = "inventory", concurrency = "3")    // 3 threads for 3 partitions
    void on(OrderPlaced event, @Header(KafkaHeaders.RECEIVED_PARTITION) int partition) {
        if (alreadyDone(event.eventId())) return;                       // see "Exactly Once?"
        stock.reserve(event.isbn(), event.quantity());
    }
}
```

```yaml
spring:
  kafka:
    consumer:
      auto-offset-reset: earliest
      value-deserializer: org.springframework.kafka.support.serializer.ErrorHandlingDeserializer
      properties:
        spring.deserializer.value.delegate.class: org.springframework.kafka.support.serializer.JacksonJsonDeserializer
        spring.json.trusted.packages: com.example.bookshop.orders
```

**What's `ErrorHandlingDeserializer` for?** Somebody writes text that isn't JSON into the topic. The normal deserializer fails **before** your code, again and again at the same record, forever. It's called a **poison pill**. The wrapper catches it and passes it to the error handler.

**When is the offset saved?** Spring does it after your method has finished without an exception. So after a crash in the middle, the message comes again.

### Common mistakes

- Two services share one record class from a library → **they must be released together.** Each should have its own class with only the fields it needs.

________________________________________________________________________________

## When a Message Fails

**The problem:** one broken message. Try again forever, and everything behind it waits. Skip it, and an order is lost.

**Way 1: try a few times, then move it aside** to a **dead letter topic** (DLT):

```java
/** Try 3 more times, then move the record to "orders.placed-dlt" and carry on. */
@Bean
DefaultErrorHandler kafkaErrorHandler(KafkaOperations<?, ?> template) {
    var backOff = new ExponentialBackOffWithMaxRetries(3);
    backOff.setInitialInterval(200);
    backOff.setMultiplier(2);
    return new DefaultErrorHandler(new DeadLetterPublishingRecoverer(template), backOff);
}
```

```java
@KafkaListener(topics = "orders.placed-dlt", groupId = "inventory-dlt")
void on(OrderPlaced event, @Header(KafkaHeaders.DLT_EXCEPTION_MESSAGE) String why) { … }     // save it, raise an alarm
```

**Way 2: wait in extra topics**, so the others can pass:

```java
@RetryableTopic(attempts = "3", backOff = @BackOff(delay = 300, multiplier = 2))
@KafkaListener(topics = "orders.placed", groupId = "billing")
void on(OrderPlaced event) { … }

@DltHandler
void dead(OrderPlaced event) { … }
```

Measured: the message went through `orders.placed` → `…-retry-300` → `…-retry-600` → `…-dlt`.

| | Error handler (way 1) | Retry topics (way 2) |
|---|---|---|
| While waiting | The partition stands still | The others go on |
| Order is kept | **Yes** | No |
| Good for | Short waits, order matters | Long waits, for example "service is down" |

### Common mistakes

- Nobody looks at the dead letter topic → **it's a bin, not a safety net.** Add an alarm and a way to send the messages again.
- Retrying what can't get better (quantity is 0) → `handler.addNotRetryableExceptions(IllegalArgumentException.class)`.

________________________________________________________________________________

# Part 3: Making It Reliable

## Exactly Once?

**The problem:** your listener reserves the stock, then the server dies before the offset is saved. After the restart the message comes again.

| Promise | Meaning | How |
|---|---|---|
| At most once | May be lost | Save the offset first, then work |
| **At least once** | May come twice. **The normal case** | Work first, then save the offset |
| Exactly once | | Kafka can do it only from Kafka to Kafka (transactions) |

With a database or an email at the end, plan for "at least once", and make your work **idempotent**: doing it twice has the same effect as once.

```java
@Transactional
void on(OrderPlaced event) {
    if (processed.insertIfNew(event.eventId()) == 0) return;       // insert … on conflict do nothing
    stock.reserve(event.isbn(), event.quantity());                 // same transaction
}
```

The unique key in the table and the work are in **one** transaction. Either both or none.

The **producer** is also safe: `enable.idempotence=true` is the default. If it sends again after a network error, the broker drops the copy.

### Common mistakes

- Remembering the IDs in a `Set` in memory → **gone after a restart**, and the second copy of the app doesn't know them.

________________________________________________________________________________

## The Outbox Pattern

**The problem:** two systems, no common transaction.

```java
orders.save(order);          // 1. database
kafka.send(…);               // 2. Kafka. The app dies between 1 and 2: the order exists, nobody knows
```

The other way round is worse: the event is out and the order is rolled back.

**The solution:** write the event into a **table**, in the same transaction. A second step sends it.

```mermaid
flowchart LR
    S["place()"] -->|"one transaction"| D[("orders + outbox")]
    D --> P["Publisher<br/>every 500 ms"]
    P --> K[["Kafka"]]
    P -->|"delete after the yes"| D
```

```java
@Transactional
public void place(String id, int quantity) {
    orders.save(new CustomerOrder(id, quantity));
    outbox.save(new OutboxMessage("orders.placed", id, json.writeValueAsString(new OrderPlaced(id, quantity))));
}
```

```java
/** "skip locked": a second copy of the app takes other rows instead of waiting. */
@Query(value = "select * from outbox order by id limit 100 for update skip locked", nativeQuery = true)
List<OutboxMessage> nextBatch();
```

```java
@Scheduled(fixedDelay = 500)
@Transactional
public void publish() throws Exception {
    List<OutboxMessage> batch = outbox.nextBatch();
    for (OutboxMessage m : batch) {
        kafka.send(m.getTopic(), m.getMessageKey(), m.getPayload()).get(5, TimeUnit.SECONDS);   // wait for Kafka's "yes"
    }
    outbox.deleteAllInBatch(batch);                      // only now
}
```

**Tested:** a good order arrived. A failed one left no row and no message. 20 orders gave exactly 20 messages and an empty table.

It's still "at least once": a crash after sending and before deleting sends it again. So the receiver must be idempotent. Two publishers with `skip locked` may also mix up the order of two events of one order. If that matters, let only one copy publish.

**Debezium** is the ready-made big version: it reads the database's own log and sends it to Kafka.

________________________________________________________________________________

## Schemas with Avro

**The problem:** team A renames `quantity` to `count`. On Monday five other teams have a problem.

A **schema** is a contract for the message. A **Schema Registry** keeps all versions and refuses changes that would break others.

```json
{
  "type": "record",
  "name": "OrderPlacedEvent",
  "namespace": "com.example.bookshop.avro",
  "fields": [
    {"name": "orderId", "type": "string"},
    {"name": "quantity", "type": "int"},
    {"name": "coupon", "type": ["null", "string"], "default": null}
  ]
}
```

The Avro Maven plugin makes the Java class. The message contains only the values and the number of the schema, so it's small and fast.

```yaml
spring:
  kafka:
    producer:
      value-serializer: io.confluent.kafka.serializers.KafkaAvroSerializer
    consumer:
      value-deserializer: io.confluent.kafka.serializers.KafkaAvroDeserializer
    properties:
      schema.registry.url: http://localhost:8081
      specific.avro.reader: true                    # give me my class, not a general record
```

**Which changes are safe? Tested with Avro's own check:**

| Change | New code reads old events | Old code reads new events |
|---|---|---|
| **Add a field with a default** | Yes | Yes |
| Add a field without a default | **No** | Yes |
| Remove a field without a default | Yes | **No** |
| `int` → `long` | Yes | **No** |
| Rename a field | **No** | **No** |
| Rename, with the old name as an alias | Yes | **No** |
| `int` → `string` | **No** | **No** |

| Mode of the registry | Means | Update first |
|---|---|---|
| `BACKWARD` (default) | New code reads old events | The consumers |
| `FORWARD` | Old code reads new events | The producers |
| `FULL` | Both | Doesn't matter |

**Rule: every new field gets a default, and nothing is renamed.** Then you're always safe.

### Common mistakes

- `Forbidden com.example…` when reading → **since Avro 1.12 your packages must be allowed:** start Java with `-Dorg.apache.avro.SERIALIZABLE_PACKAGES=com.example.bookshop.avro`.
- "Unknown magic byte" → **the message wasn't written with the registry's serializer**, for example it's plain JSON.

**Do you need it?** With two services and one team, JSON is fine, if you only add fields. With many teams, a registry is worth it.

________________________________________________________________________________

## Settings Worth Knowing

| Setting | Default | Meaning |
|---|---|---|
| `acks` | `all` | Wait for all in-sync copies |
| `enable.idempotence` | `true` | No duplicates from the producer |
| `linger.ms` | 5 | Wait a little to fill a batch |
| `batch.size` | 16 KB | Size of a batch |
| `compression.type` | `none` | `lz4` or `zstd` save a lot |
| `max.poll.records` | 500 | Records per read |
| `max.poll.interval.ms` | 5 min | Longest time for one batch of work |
| `session.timeout.ms` | 45 s | Without a heartbeat: dead |
| `auto.offset.reset` | `latest` | Where a new group starts |
| `log.retention.hours` | 168 (7 days) | How long records stay |

**Compaction** (`cleanup.policy=compact`): keep only the newest record for each key. Good for "the current price of each book".

**Watch the lag.** If it grows, the consumers are too slow: more consumers (up to the number of partitions), or faster work.

________________________________________________________________________________

# Part 4: Practice and Revision

## Build It Yourself

1. **Look at it.** Start Kafka and the UI. Create a topic with 3 partitions, send records with and without keys, and find them in the UI.
2. **Orders and stock.** `POST /orders` publishes `OrderPlaced`, the stock service reserves.
3. **Groups.** Start the stock service three times, then a fourth. Who gets which partition? Stop one and watch.
4. **Twice.** Send the same event twice. The stock may only go down once, also after a restart.
5. **Poison.** Write `hello` into the topic by hand. Does your service survive it? Where does the message end up?
6. **Outbox.** Stop Kafka, place 5 orders, start Kafka again. All 5 events must arrive.
7. **Rewind.** Set the group back to the beginning with `kafka-consumer-groups.sh --reset-offsets`. What happens to your stock?

## Revision Tables

| Part | One line |
|---|---|
| `KafkaTemplate.send(topic, key, value)` | Send |
| `@KafkaListener(topics, groupId, concurrency)` | Receive |
| `NewTopic` bean | Creates the topic at the start |
| `DefaultErrorHandler` + `DeadLetterPublishingRecoverer` | Try again, then put aside |
| `@RetryableTopic` + `@DltHandler` | Waiting topics |
| `ErrorHandlingDeserializer` | Survives unreadable messages |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| Partition / replica | Divides the data / copies it |
| Topic / group | Where it's written / who reads together |
| Offset / lag | My line / how many lines behind |
| `earliest` / `latest` | Only for a group **without** a saved offset |
| `acks=all` / `min.insync.replicas` | Wait for all in sync / how many must be in sync |
| Retry topic / DLT | Comes again later / given up |
| Event / command | "It happened" / "do it" |

## Interview Questions

**1. What's the difference between Kafka and a normal queue?**

<details>
<summary>Show answer</summary>

In a queue a message is deleted after it was read. In Kafka it stays in a log for a set time, and each consumer group remembers its own position. So many groups can read the same data, and you can read it again.

Review: [Why Events](#why-events)

</details>

**2. How does Kafka guarantee order?**

<details>
<summary>Show answer</summary>

Only within one partition. Records with the same key go to the same partition. So choose a key like the order's ID for things that must stay in order.

Review: [Partitions and Keys](#partitions-and-keys)

</details>

**3. A topic has 3 partitions and your group has 5 consumers. What happens?**

<details>
<summary>Show answer</summary>

Three of them get one partition each, two do nothing. They take over if another one fails.

Review: [Consumer Groups](#consumer-groups)

</details>

**4. A message is processed twice. Why, and what do you do?**

<details>
<summary>Show answer</summary>

Kafka delivers at least once: the consumer crashed or was too slow after the work and before saving the offset. Make the work idempotent: save the event's ID with a unique key in the same transaction as the work.

Review: [Exactly Once?](#exactly-once)

</details>

**5. One message always fails. How do you keep the others going?**

<details>
<summary>Show answer</summary>

A few tries with growing waits, then move it to a dead letter topic with the error, and an alarm. For long waits use retry topics, so the partition isn't blocked. Unreadable messages need the `ErrorHandlingDeserializer`.

Review: [When a Message Fails](#when-a-message-fails)

</details>

**6. How do you save to the database and publish an event safely?**

<details>
<summary>Show answer</summary>

With an outbox: the event is written into a table in the same transaction as the data. A publisher reads the table, sends to Kafka, and deletes the row after the confirmation. Or Debezium reads the database log.

Review: [The Outbox Pattern](#the-outbox-pattern)

</details>

**7. How do you avoid losing messages?**

<details>
<summary>Show answer</summary>

Producer: `acks=all` and check the result. Topic: 3 replicas and `min.insync.replicas=2`. Consumer: save the offset only after the work is done.

Review: [Brokers and Copies](#brokers-and-copies)

</details>

**8. What's a schema registry for?**

<details>
<summary>Show answer</summary>

It keeps the versions of the message formats and refuses changes that would break readers. Messages contain only the schema's number. New fields need a default value.

Review: [Schemas with Avro](#schemas-with-avro)

</details>

________________________________________________________________________________

**Next:** [Module 15: Docker](15-docker.md) · [Back to the main page](../README.md)
