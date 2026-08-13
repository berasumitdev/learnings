# Module 14: Apache Kafka in Spring Boot

## 1. Introduction to Apache Kafka
Apache Kafka is a distributed event streaming platform used for building real-time data pipelines and streaming applications.

### Key Concepts:
- **Producer**: Sends messages/events to Kafka topics.
- **Consumer**: Reads messages/events from Kafka topics.
- **Broker**: A Kafka server that stores data and serves clients.
- **Cluster**: A collection of one or more Kafka brokers working together.
- **Topic**: A category or feed name to which records are published.
- **Partition**: Topics are divided into partitions for parallelism and scalability.
- **Consumer Group**: A group of consumers working together to consume messages from a topic.
- **Zookeeper / KRaft**: Manages and coordinates Kafka brokers.

---

## 2. Kafka Architecture Overview
```text
[ Producer ] ---> [ Kafka Topic (Partitions 0, 1, 2) ] ---> [ Consumer Group ]
                                                              ├── Consumer 1
                                                              └── Consumer 2
```

---

## 3. Integrating Kafka with Spring Boot

### Dependencies (`pom.xml`)
```xml
<dependency>
    <groupId>org.springframework.kafka</groupId>
    <artifactId>spring-kafka</artifactId>
</dependency>
```

### Configuration (`application.yml`)
```yaml
spring:
  kafka:
    bootstrap-servers: localhost:9092
    producer:
      key-serializer: org.apache.kafka.common.serialization.StringSerializer
      value-serializer: org.apache.kafka.common.serialization.StringSerializer
    consumer:
      group-id: my-group
      auto-offset-reset: earliest
      key-deserializer: org.apache.kafka.common.serialization.StringDeserializer
      value-deserializer: org.apache.kafka.common.serialization.StringDeserializer
```

---

## 4. Producer & Consumer Example

### Kafka Producer
```java
@Service
public class KafkaProducerService {

    @Autowired
    private KafkaTemplate<String, String> kafkaTemplate;

    public void sendMessage(String topic, String message) {
        kafkaTemplate.send(topic, message);
    }
}
```

### Kafka Consumer
```java
@Service
public class KafkaConsumerService {

    @KafkaListener(topics = "my-topic", groupId = "my-group")
    public void listen(String message) {
        System.out.println("Received Message: " + message);
    }
}
```

---

## 5. Key Use Cases
- Event-Driven Microservices Architecture
- Real-time Analytics & Data Streaming
- Log Aggregation & Metrics Collection
- Message Queuing & Decoupling Services


# INTERNAL WORKING OF APACHE KAFKA
Yes. This is the right next step. To understand Kafka deeply, don't start with Spring annotations. First understand **what happens inside Kafka when a producer sends a message and a consumer reads it**.

## 1. Big picture

At a high level:

```text
Producer
   │
   │ send(message)
   ▼
Kafka Broker
   │
   ├── Topic
   │     ├── Partition 0
   │     ├── Partition 1
   │     └── Partition 2
   │
   ▼
Consumer Group
   │
Consumer
```

But internally, Kafka is doing quite a lot:

```text
Producer
   ↓
Partition selection
   ↓
Leader broker
   ↓
Append to log
   ↓
Replication
   ↓
Acknowledgment
   ↓
Consumer fetch
   ↓
Offset management
```

---

# 2. Kafka stores messages as a log

This is the **most important Kafka concept**.

A Kafka partition is basically an **append-only log**.

Imagine:

```text
Topic: order-created
Partition 0

offset     message
  0        Order A
  1        Order B
  2        Order C
  3        Order D
  4        Order E
```

Kafka doesn't think:

> "Here's a message sitting in a queue waiting to be removed."

It thinks more like:

> "Here's a durable sequence of records."

That's why Kafka can replay old messages.

---

# 3. Topic → Partition

Suppose:

```text
Topic = orders
```

You configure 3 partitions:

```text
orders
 ├── Partition 0
 ├── Partition 1
 └── Partition 2
```

Kafka distributes records among those partitions.

For example:

```text
Order 101 → P0
Order 102 → P2
Order 103 → P1
Order 104 → P0
```

A partition is the basic unit of **parallelism and ordering**.

---

# 4. How does Kafka decide the partition?

When the producer sends:

```text
key = customerId
value = OrderCreated
```

Kafka's partitioner uses the key to determine the partition.

Conceptually:

```text
customerId
    ↓
hash
    ↓
partition number
```

For example:

```text
customerId = 101
      ↓
hash
      ↓
Partition 1
```

This matters because messages with the same key generally go to the same partition.

So:

```text
customer 101
   ↓
P1
   ↓
OrderCreated
PaymentStarted
PaymentCompleted
```

Their ordering can be preserved **within that partition**.

---

# 5. Kafka brokers

Kafka usually runs as a **cluster of brokers**.

For example:

```text
Kafka Cluster

Broker 1
Broker 2
Broker 3
```

Partitions are distributed across these brokers.

For example:

```text
Topic: orders

Partition 0 → Broker 1
Partition 1 → Broker 2
Partition 2 → Broker 3
```

This gives Kafka horizontal scalability.

---

# 6. Leader and replicas ⭐

Kafka doesn't just store one copy of a partition.

Suppose replication factor = 3:

```text
Partition 0

Leader → Broker 1
Replica → Broker 2
Replica → Broker 3
```

The leader handles normal client reads/writes for that partition.

Replicas maintain copies.

```text
Producer
   ↓
Partition 0 Leader
   ↓
Replica 1
Replica 2
```

If Broker 1 fails, Kafka can elect another suitable replica as the leader.

That's how Kafka provides fault tolerance.

---

# 7. What happens when producer sends a message?

Suppose Spring Boot executes:

```java
kafkaTemplate.send(
    "order-created",
    "101",
    event
);
```

Conceptually:

```text
Spring Boot
    ↓
Kafka Producer
    ↓
Find topic/partition
    ↓
Find partition leader
    ↓
Send record to leader
```

Suppose:

```text
order-created
Partition 1
Leader = Broker 2
```

The producer sends to Broker 2.

---

# 8. Broker appends the message

The broker doesn't search through millions of records to find where to put the message.

It **appends** it to the end of the partition log.

Before:

```text
0 A
1 B
2 C
```

New message:

```text
0 A
1 B
2 C
3 D  ← new
```

That's one of the reasons Kafka can achieve very high write throughput.

---

# 9. What is an offset?

That `3` above is the **offset**.

```text
Partition 0

offset 0 → A
offset 1 → B
offset 2 → C
offset 3 → D
```

The offset identifies a record's position **within a partition**.

Important:

> Offset `3` in Partition 0 has nothing to do with offset `3` in Partition 1.

Offsets are partition-specific.

---

# 10. Replication

Suppose the leader receives:

```text
Order 101
```

The followers replicate the record.

Conceptually:

```text
             Order 101
                 ↓
          Leader Broker 1
             /       \
            ↓         ↓
       Broker 2    Broker 3
       Replica     Replica
```

Kafka tracks replication state so it knows which replicas are sufficiently caught up.

---

# 11. What does `acks` mean?

The producer can decide how much confirmation it wants.

### `acks=0`

Producer doesn't wait for broker acknowledgment.

```text
Producer
   ↓
send
   ↓
continue
```

Fastest, but weakest delivery guarantee.

### `acks=1`

Leader acknowledges after accepting the record.

```text
Producer
   ↓
Leader
   ↓
ACK
```

### `acks=all`

Leader waits for the required in-sync replicas to acknowledge according to the configured replication settings.

```text
Producer
   ↓
Leader
   ↓
Replicas
   ↓
ACK
```

This generally provides stronger durability than `acks=1`, at the cost of additional latency.

---

# 12. Now the consumer

Suppose Kafka has:

```text
Partition 0

0 Order A
1 Order B
2 Order C
3 Order D
```

Consumer starts at:

```text
offset = 0
```

It asks Kafka:

> "Give me records starting from offset 0."

Kafka sends:

```text
A B C D
```

The consumer processes them.

---

# 13. Consumer doesn't delete the message

This is one of the biggest differences from a traditional queue.

After consumer reads:

```text
Order A
```

Kafka doesn't necessarily remove it.

It remains:

```text
0 A
1 B
2 C
3 D
```

The consumer tracks its position:

```text
Processed:
0
1
2

Next:
3
```

That position is represented by the consumer's **offset**.

---

# 14. Consumer groups ⭐

Suppose you have:

```text
Topic: orders
Partitions: 3
```

And:

```text
Consumer Group: payment-service
```

You have 3 consumers:

```text
Payment Consumer 1
Payment Consumer 2
Payment Consumer 3
```

Kafka can assign:

```text
P0 → Consumer 1
P1 → Consumer 2
P2 → Consumer 3
```

Now processing happens in parallel.

```text
         orders
        /  |  \
       P0  P1  P2
       ↓   ↓   ↓
      C1  C2  C3
```

This is one of Kafka's primary scaling mechanisms.

---

# 15. What if you have 5 consumers but only 3 partitions?

Then:

```text
Partitions = 3
Consumers  = 5
```

Only 3 consumers can actively own partitions in that consumer group at one instant:

```text
P0 → C1
P1 → C2
P2 → C3

C4 → idle
C5 → idle
```

That's why **partition count determines the maximum useful consumer parallelism within a single consumer group**.

---

# 16. Multiple consumer groups

Suppose:

```text
orders topic
```

has:

```text
Payment Group
Inventory Group
Notification Group
```

All three groups can independently consume the same records.

```text
                  orders
                     │
        ┌────────────┼────────────┐
        ↓            ↓            ↓
    Payment       Inventory   Notification
     Group          Group        Group
```

So the same `OrderCreated` event can be processed by several independent business capabilities.

This is a core reason Kafka works well for event-driven architectures.

---

# 17. How consumer offset works

Imagine:

```text
Partition 0

0 → A
1 → B
2 → C
3 → D
```

Consumer processes A and B.

Its committed position might be around:

```text
next offset = 2
```

If the consumer crashes, it can restart from its last committed offset.

```text
Crash
 ↓
Restart
 ↓
Read from committed offset
```

This is a major part of Kafka's delivery semantics.

---

# 18. `@KafkaListener` in Spring Boot

When you write:

```java
@KafkaListener(
    topics = "order-created",
    groupId = "payment-service"
)
public void consume(OrderCreatedEvent event) {
    processPayment(event);
}
```

Spring Kafka is managing a consumer under the hood.

Conceptually:

```text
@KafkaListener
      ↓
Spring Kafka Listener Container
      ↓
Kafka Consumer
      ↓
Consumer Group
      ↓
Kafka Broker
```

Your method is essentially the business callback when records are delivered.

---

# 19. What happens when processing fails?

Suppose:

```text
Kafka
  ↓
OrderCreated
  ↓
Consumer
  ↓
processPayment()
  ↓
❌ exception
```

What happens next depends on your Spring Kafka acknowledgment/error-handler configuration.

You can have:

```text
Retry
Dead Letter Topic
Error Handler
Backoff
```

For example:

```text
Payment Consumer
     ↓
Processing fails
     ↓
Retry
     ↓
Retry
     ↓
Still fails
     ↓
Dead Letter Topic
```

A DLT is commonly used to isolate records that could not be processed successfully.

---

# 20. Kafka doesn't normally push messages like HTTP

A subtle but important point:

Kafka consumers generally **poll/fetch records** from Kafka.

Conceptually:

```text
Consumer
   ↓
"Give me records from P0 starting at offset 100"
   ↓
Kafka Broker
   ↓
records
```

Spring's listener container handles that polling loop for you, so your application code feels more like:

```java
@KafkaListener(...)
public void consume(...) {
}
```

But underneath, a Kafka consumer is continuously fetching records.

---

# 21. Kafka storage

Kafka writes partition data to disk.

Conceptually:

```text
Kafka Broker

orders/
  partition-0/
    log files
  partition-1/
    log files
  partition-2/
    log files
```

Kafka is designed around sequential log appends and efficient filesystem I/O.

It can also use the OS page cache heavily rather than needing to load the entire dataset into application heap memory.

---

# 22. Retention

Because Kafka doesn't immediately delete consumed records, it needs a retention policy.

For example:

```text
retention = 7 days
```

Then records older than the retention policy can be removed according to Kafka's log retention rules.

So:

```text
Day 1 → Order A
Day 2 → Order B
...
Day 8 → A eligible for removal
```

This is why consumers can replay old events while the records are still retained.

---

# 23. Compaction

Kafka also supports **log compaction**.

Suppose:

```text
key = user-101

user-101 → name=Sumit
user-101 → name=Rahul
user-101 → name=Ankit
```

With compaction, Kafka can eventually retain the latest value for a key rather than keeping every historical record indefinitely, subject to compaction rules.

This is useful for things like:

```text
Current user state
Configuration
Entity snapshots
```

---

# 24. Why Kafka is so scalable

Several ideas work together:

```text
                     Kafka
                       │
      ┌────────────────┼────────────────┐
      ↓                ↓                ↓
 Partitions        Replication       Sequential
 parallelize        reliability        writes
      │                │                │
      └────────────────┼────────────────┘
                       ↓
                High throughput
```

You don't make one giant Kafka queue.

You split the workload across partitions and brokers.

---

# 25. The complete internal flow

Now put everything together.

### Producer side

```text
Spring Boot
   ↓
KafkaTemplate
   ↓
Kafka Producer
   ↓
Choose partition
   ↓
Find leader
   ↓
Send record
   ↓
Leader appends to log
   ↓
Replicas replicate
   ↓
ACK
```

### Consumer side

```text
Kafka Consumer
   ↓
Join consumer group
   ↓
Get partition assignment
   ↓
Poll records
   ↓
Process record
   ↓
Commit offset
```

So the complete picture is:

```text
             PRODUCER
                │
                ▼
        ┌────────────────┐
        │ Kafka Cluster  │
        │                │
        │ Topic: orders  │
        │                │
        │ P0 ── Broker 1 │
        │ P1 ── Broker 2 │
        │ P2 ── Broker 3 │
        └───────┬────────┘
                │
          Consumer Group
          ┌─────┼─────┐
          ↓     ↓     ↓
         C1    C2    C3
          │     │     │
          └─────┼─────┘
                ↓
          Business Logic
```

## The 8 things I'd memorize first

```text
1. Topic       → logical stream
2. Partition   → parallel ordered log
3. Offset      → position in partition
4. Broker      → Kafka server
5. Leader      → broker handling partition writes/normal reads
6. Replica     → copy of partition data
7. Producer    → writes records
8. Consumer    → reads records
9. Consumer Group → consumers sharing work
```

And the single most important mental model:

> **Kafka is a distributed, replicated, partitioned append-only log.**

Once that sentence makes sense, **consumer groups, offsets, replay, ordering, scaling, replication, and Spring Kafka** all become much easier to understand.

# kafka bat

# advanced kafka
for complex dta use json serializer

If you're talking about **advanced Kafka in Spring Boot**, using a JSON serializer for complex objects is a common approach.

The idea is simple:

> Kafka sends bytes. A serializer converts your Java object into bytes before sending it.

### Simple data

For a string:

```java
kafkaTemplate.send("orders", "Order created");
```

You can use a `StringSerializer`.

For a complex Java object:

```java
public class OrderCreatedEvent {

    private Long orderId;
    private Long userId;
    private BigDecimal amount;
    private String status;
}
```

you don't want to manually convert it every time. You can use `JsonSerializer`.

```text
Java Object
    ↓
JsonSerializer
    ↓
JSON bytes
    ↓
Kafka
```

Conceptually:

```json
{
  "orderId": 101,
  "userId": 55,
  "amount": 4999.00,
  "status": "CREATED"
}
```

---

## Producer configuration

In Spring Kafka, a typical producer configuration looks like:

```yaml
spring:
  kafka:
    producer:
      key-serializer: org.apache.kafka.common.serialization.StringSerializer
      value-serializer: org.springframework.kafka.support.serializer.JsonSerializer
```

Then:

```java
kafkaTemplate.send(
    "order-created",
    new OrderCreatedEvent(101L, 55L, amount, "CREATED")
);
```

Spring converts the object to JSON and sends it.

---

## Consumer side

The consumer needs to convert those JSON bytes back into a Java object.

```yaml
spring:
  kafka:
    consumer:
      key-deserializer: org.apache.kafka.common.serialization.StringDeserializer
      value-deserializer: org.springframework.kafka.support.serializer.JsonDeserializer
```

Then:

```java
@KafkaListener(
    topics = "order-created",
    groupId = "payment-service"
)
public void consume(OrderCreatedEvent event) {
    System.out.println(event.getOrderId());
}
```

So the complete flow is:

```text
Producer
   ↓
OrderCreatedEvent
   ↓
JsonSerializer
   ↓
JSON bytes
   ↓
Kafka Topic
   ↓
JsonDeserializer
   ↓
OrderCreatedEvent
   ↓
Consumer
```

### But JSON isn't always the best choice

For simple systems, JSON is convenient because it's:

* Human-readable
* Easy to debug
* Easy to integrate with Node.js, Python, Go, etc.
* Simple to develop with

But at large scale, you should learn **Avro, Protobuf, and schema registries**.

For example:

```text
JSON
  ↓
easy + flexible
but larger payloads

Avro / Protobuf
  ↓
smaller + schema-driven
better for strong contracts
```

This becomes especially important when you have:

```text
100 microservices
        ↓
many event producers
        ↓
many consumers
        ↓
events evolving over time
```

Then **schema evolution and backward/forward compatibility** become major concerns.

One more important point: **don't put arbitrary Java serialized objects into Kafka**. JSON/Avro/Protobuf are preferred because they give you language-independent event formats.

For your "advanced Kafka" learning path, the next step after `JsonSerializer` is **JSON type headers → trusted packages → schema evolution → Avro/Protobuf → Schema Registry**.


# Kafka Schema Registry

## What it is

Schema Registry is a separate service (originally from Confluent, now also available in open-source forms) that sits alongside your Kafka cluster and stores **schemas** — formal definitions of the structure of the data (fields, types) that producers write and consumers read. It typically supports **Avro**, **Protobuf**, or **JSON Schema**.

Instead of embedding the full schema in every message, producers register the schema once with the registry and get back a small **schema ID**. That ID is stored in the message; the actual schema lives centrally.

## Why it's used / what problem it solves

Kafka itself treats messages as raw bytes — it doesn't know or care what's inside them. That causes real problems in practice:

1. **No contract between producers and consumers**
   Without a shared schema, a producer could change a field's type or rename it, and every downstream consumer silently breaks or misinterprets data — often discovered only in production.

2. **Wasted bandwidth/storage**
   If you tried to solve the above by sending the full schema (e.g., Avro schema) with every message, you'd bloat every message unnecessarily. The registry solves this by sending just a 4-byte schema ID instead of the whole schema definition.

3. **Uncontrolled schema evolution**
   Systems evolve — fields get added, removed, renamed. Without governance, these changes can break compatibility silently.

4. **Data quality / validation**
   There's no built-in way to reject malformed or incompatible data before it lands in Kafka.

## How it works

**Registration & Serialization (producer side):**
1. Producer defines a schema (e.g., an Avro `.avsc` file).
2. When producing a message, the Avro serializer checks with Schema Registry:
   - If this schema is already registered, it gets the existing schema ID.
   - If not, it registers the new schema (registry validates it against **compatibility rules**) and gets a new ID.
3. The message sent to Kafka contains: `[magic byte][schema ID][serialized payload]` — not the full schema.

**Consumption (consumer side):**
1. Consumer reads the message, extracts the schema ID from the header.
2. It queries (and caches) the schema from the Schema Registry using that ID.
3. Deserializes the payload using the retrieved schema.

**Compatibility enforcement:**
The registry enforces evolution rules per subject (usually `<topic>-value` or `<topic>-key`), such as:
- **BACKWARD** — new schema can read data written with the old schema (e.g., adding an optional field, removing a field with a default)
- **FORWARD** — old schema can read data written with the new schema
- **FULL** — both backward and forward compatible
- **NONE** — no checks (not recommended)

If a producer tries to register a schema that violates the configured compatibility mode, the registration is **rejected**, preventing a breaking change from ever reaching the topic.

## Summary table

| Without Schema Registry | With Schema Registry |
|---|---|
| Schema embedded per message (bloat) or assumed (risky) | Small schema ID per message |
| No validation on schema changes | Compatibility checks before publishing |
| Producer/consumer mismatches discovered at runtime | Mismatches caught at registration/serialization time |
| Manual coordination between teams | Centralized, versioned schema contracts |

If you're working with a specific stack (Confluent, Redpanda, Apicurio, AWS Glue Schema Registry, etc.) or a specific format (Avro vs Protobuf vs JSON Schema), I can go deeper into the setup or code examples — just let me know.

# CODE
Here's a complete Spring Boot + Kafka + Avro + Confluent Schema Registry setup.

## 1. Dependencies (`pom.xml`)

```xml
<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.kafka</groupId>
        <artifactId>spring-kafka</artifactId>
    </dependency>

    <!-- Confluent Avro serializer + Schema Registry client -->
    <dependency>
        <groupId>io.confluent</groupId>
        <artifactId>kafka-avro-serializer</artifactId>
        <version>7.6.0</version>
    </dependency>
    <dependency>
        <groupId>org.apache.avro</groupId>
        <artifactId>avro</artifactId>
        <version>1.11.3</version>
    </dependency>
</dependencies>

<!-- Confluent repo (needed for kafka-avro-serializer) -->
<repositories>
    <repository>
        <id>confluent</id>
        <url>https://packages.confluent.io/maven/</url>
    </repository>
</repositories>

<!-- Avro maven plugin to generate Java classes from .avsc -->
<build>
    <plugins>
        <plugin>
            <groupId>org.apache.avro</groupId>
            <artifactId>avro-maven-plugin</artifactId>
            <version>1.11.3</version>
            <executions>
                <execution>
                    <phase>generate-sources</phase>
                    <goals><goal>schema</goal></goals>
                    <configuration>
                        <sourceDirectory>${project.basedir}/src/main/resources/avro</sourceDirectory>
                        <outputDirectory>${project.basedir}/src/main/java</outputDirectory>
                    </configuration>
                </execution>
            </executions>
        </plugin>
    </plugins>
</build>
```

## 2. Avro Schema (`src/main/resources/avro/user.avsc`)

```json
{
  "type": "record",
  "name": "User",
  "namespace": "com.example.avro",
  "fields": [
    { "name": "id", "type": "string" },
    { "name": "name", "type": "string" },
    { "name": "email", "type": "string" },
    { "name": "age", "type": ["null", "int"], "default": null }
  ]
}
```

Running `mvn generate-sources` generates a `User.java` class in `com.example.avro`.

## 3. `application.yml`

```yaml
spring:
  kafka:
    bootstrap-servers: localhost:9092
    producer:
      key-serializer: org.apache.kafka.common.serialization.StringSerializer
      value-serializer: io.confluent.kafka.serializers.KafkaAvroSerializer
      properties:
        schema.registry.url: http://localhost:8081
    consumer:
      group-id: user-service-group
      key-deserializer: org.apache.kafka.common.serialization.StringDeserializer
      value-deserializer: io.confluent.kafka.serializers.KafkaAvroDeserializer
      properties:
        schema.registry.url: http://localhost:8081
        specific.avro.reader: true   # deserialize into generated User class, not GenericRecord
      auto-offset-reset: earliest
```

## 4. Producer Config

```java
@Configuration
public class KafkaProducerConfig {

    @Value("${spring.kafka.bootstrap-servers}")
    private String bootstrapServers;

    @Value("${spring.kafka.producer.properties.schema.registry.url}")
    private String schemaRegistryUrl;

    @Bean
    public ProducerFactory<String, User> producerFactory() {
        Map<String, Object> config = new HashMap<>();
        config.put(ProducerConfig.BOOTSTRAP_SERVERS_CONFIG, bootstrapServers);
        config.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, StringSerializer.class);
        config.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, KafkaAvroSerializer.class);
        config.put("schema.registry.url", schemaRegistryUrl);
        return new DefaultKafkaProducerFactory<>(config);
    }

    @Bean
    public KafkaTemplate<String, User> kafkaTemplate() {
        return new KafkaTemplate<>(producerFactory());
    }
}
```

## 5. Producer Service

```java
@Service
@RequiredArgsConstructor
public class UserProducer {

    private final KafkaTemplate<String, User> kafkaTemplate;
    private static final String TOPIC = "users-topic";

    public void sendUser(User user) {
        kafkaTemplate.send(TOPIC, user.getId().toString(), user);
    }
}
```

## 6. Consumer Config

```java
@Configuration
@EnableKafka
public class KafkaConsumerConfig {

    @Value("${spring.kafka.bootstrap-servers}")
    private String bootstrapServers;

    @Value("${spring.kafka.consumer.properties.schema.registry.url}")
    private String schemaRegistryUrl;

    @Bean
    public ConsumerFactory<String, User> consumerFactory() {
        Map<String, Object> config = new HashMap<>();
        config.put(ConsumerConfig.BOOTSTRAP_SERVERS_CONFIG, bootstrapServers);
        config.put(ConsumerConfig.GROUP_ID_CONFIG, "user-service-group");
        config.put(ConsumerConfig.KEY_DESERIALIZER_CLASS_CONFIG, StringDeserializer.class);
        config.put(ConsumerConfig.VALUE_DESERIALIZER_CLASS_CONFIG, KafkaAvroDeserializer.class);
        config.put("schema.registry.url", schemaRegistryUrl);
        config.put("specific.avro.reader", true);
        return new DefaultKafkaConsumerFactory<>(config);
    }

    @Bean
    public ConcurrentKafkaListenerContainerFactory<String, User> kafkaListenerContainerFactory() {
        ConcurrentKafkaListenerContainerFactory<String, User> factory =
                new ConcurrentKafkaListenerContainerFactory<>();
        factory.setConsumerFactory(consumerFactory());
        return factory;
    }
}
```

## 7. Consumer Listener

```java
@Component
public class UserConsumer {

    @KafkaListener(topics = "users-topic", groupId = "user-service-group")
    public void consume(User user) {
        System.out.println("Received user: " + user);
    }
}
```

## 8. Test Controller (to trigger a produce)

```java
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/users")
public class UserController {

    private final UserProducer userProducer;

    @PostMapping
    public ResponseEntity<String> publish(@RequestBody UserRequest req) {
        User user = User.newBuilder()
                .setId(UUID.randomUUID().toString())
                .setName(req.name())
                .setEmail(req.email())
                .setAge(req.age())
                .build();
        userProducer.sendUser(user);
        return ResponseEntity.ok("Published: " + user.getId());
    }
}
```

## Prerequisites (local setup)

You need Kafka + Schema Registry running. Quick docker-compose:

```yaml
services:
  zookeeper:
    image: confluentinc/cp-zookeeper:7.6.0
    environment:
      ZOOKEEPER_CLIENT_PORT: 2181

  kafka:
    image: confluentinc/cp-kafka:7.6.0
    depends_on: [zookeeper]
    ports: ["9092:9092"]
    environment:
      KAFKA_BROKER_ID: 1
      KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
      KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://localhost:9092
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1

  schema-registry:
    image: confluentinc/cp-schema-registry:7.6.0
    depends_on: [kafka]
    ports: ["8081:8081"]
    environment:
      SCHEMA_REGISTRY_HOST_NAME: schema-registry
      SCHEMA_REGISTRY_KAFKASTORE_BOOTSTRAP_SERVERS: kafka:9092
      SCHEMA_REGISTRY_LISTENERS: http://0.0.0.0:8081
```

Run `docker compose up -d`, then `mvn spring-boot:run`. Hit `POST /api/users` with a JSON body, and watch the console print the consumed Avro-deserialized `User`.

### A couple of notes
- **`specific.avro.reader: true`** is what makes the consumer deserialize into your generated `User` class instead of a generic `GenericRecord` — easy to forget and a common source of `ClassCastException`.
- If you prefer **Protobuf or JSON Schema** instead of Avro, swap `kafka-avro-serializer`/`kafka-avro-deserializer` for `kafka-protobuf-serializer` or `kafka-json-schema-serializer` — the Spring wiring stays almost identical.

Want me to add schema evolution examples (e.g., adding a field and testing backward compatibility) or a `docker-compose` with a Kafka UI for visual inspection?