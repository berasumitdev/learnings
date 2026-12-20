# Module 1: Spring and Spring Boot Basics

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, Spring Framework 7.1  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Next:** [Module 2: Spring MVC and REST APIs](02-spring-mvc-and-rest-apis.md)

**How to read this doc**

Everything in Spring stands on one idea: **you don't create your objects, Spring does, and it hands them to each other.** If this module is clear, the other 19 feel like adding parts. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

The example in every module is the same small app, a **Bookshop**. Here it only sends receipts. By Module 17 it runs on Kubernetes.

| Lecture | Read here |
|---|---|
| 1.1 Introduction to Spring Framework | [Why Spring Exists](#why-spring-exists) |
| 1.2 Setting up a project | [Setting Up a Project](#setting-up-a-project) |
| 1.3 Beans | [The Container and Beans](#the-container-and-beans), [Two Ways to Make a Bean](#two-ways-to-make-a-bean), [Bean Scopes](#bean-scopes), [The Life of a Bean](#the-life-of-a-bean) |
| 1.4 Dependency injection | [Three Ways to Inject](#three-ways-to-inject), [Choosing Between Two Beans](#choosing-between-two-beans), [When Injection Fails](#when-injection-fails) |
| 1.5 Spring Boot vs Spring Framework | [Spring Framework vs Spring Boot](#spring-framework-vs-spring-boot) |
| 1.6 Auto-configuration and internal working | [Auto-Configuration](#auto-configuration), [What Happens When the App Starts](#what-happens-when-the-app-starts), [Reading Settings](#reading-settings) |
| 1.7 Maven | [Maven](#maven), [The Runnable Jar](#the-runnable-jar) |

## Contents

- **[Part 1: The Big Idea](#part-1-the-big-idea)**
  - [Why Spring Exists](#why-spring-exists)
  - [Setting Up a Project](#setting-up-a-project)
- **[Part 2: Beans](#part-2-beans)**
  - [The Container and Beans](#the-container-and-beans)
  - [Two Ways to Make a Bean](#two-ways-to-make-a-bean)
  - [Bean Scopes](#bean-scopes)
  - [The Life of a Bean](#the-life-of-a-bean)
- **[Part 3: Dependency Injection](#part-3-dependency-injection)**
  - [Three Ways to Inject](#three-ways-to-inject)
  - [Choosing Between Two Beans](#choosing-between-two-beans)
  - [When Injection Fails](#when-injection-fails)
- **[Part 4: Spring Boot](#part-4-spring-boot)**
  - [Spring Framework vs Spring Boot](#spring-framework-vs-spring-boot)
  - [Auto-Configuration](#auto-configuration)
  - [What Happens When the App Starts](#what-happens-when-the-app-starts)
  - [Reading Settings](#reading-settings)
- **[Part 5: Maven and the Jar](#part-5-maven-and-the-jar)**
  - [Maven](#maven)
  - [The Runnable Jar](#the-runnable-jar)
- **[Part 6: Practice and Revision](#part-6-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: The Big Idea

## Why Spring Exists

**The problem:** in plain Java, a class that needs another class creates it with `new`.

```java
class OrderService {
    private final EmailReceiptSender sender = new EmailReceiptSender();   // glued together
}
```

This one line causes three problems:

| Problem | Example |
|---|---|
| **Hard to change** | To send an SMS instead, you must edit `OrderService`, and every other class that did the same |
| **Hard to test** | Every test of `OrderService` sends a real email |
| **Hard to build** | `EmailReceiptSender` needs a mail client, which needs settings, which need a file… and each class has to know all of it |

The answer has two names:

- **Inversion of Control (IoC)** is the idea: your class no longer controls how its helpers are made. Somebody outside does.
- **Dependency Injection (DI)** is how it's done: the helpers are passed in, usually through the constructor.

```java
class OrderService {
    private final ReceiptSender sender;                 // an interface
    OrderService(ReceiptSender sender) { this.sender = sender; }
}
```

You could do this by hand. Spring does it for a few hundred classes at once.

**What "Spring" means today**

| Name | What it is |
|---|---|
| **Spring Framework** | The core: container, DI, MVC, transactions, AOP |
| **Spring Boot** | Makes the framework easy to start: ready settings, starters, a built-in server |
| **Spring Data, Security, AI, Cloud, Kafka…** | Separate projects for one job each. You add the ones you need |

A short history helps to read old code: Spring 1 (2004) was configured in XML, Spring 3 (2009) allowed Java configuration, Spring Boot 1 (2014) removed most of the configuration, Boot 3 (2022) moved from `javax.*` to `jakarta.*` packages, and Boot 4 (2025) split Boot into smaller modules.

### Common mistakes

- *"Spring is a library."* → **It's a framework.** You call a library. A framework calls you: Spring calls your controller, not the other way round.
- Copying old code with `import javax.persistence…` → **since Boot 3 it's `jakarta.…`**. `javax.sql` and a few others stay, because they belong to Java itself.

________________________________________________________________________________

## Setting Up a Project

**The problem:** a Java web app needs a build file, a folder structure, a server and 30 libraries whose versions fit together.

[start.spring.io](https://start.spring.io) makes all of it. Choose Maven, Java, the newest stable Boot version (not SNAPSHOT or M1), **Jar**, and your dependencies. IntelliJ has the same screen built in.

```
bookshop/
├── pom.xml                          the build file: dependencies and plugins
├── mvnw, mvnw.cmd, .mvn/            Maven itself, so nobody has to install it
└── src/
    ├── main/
    │   ├── java/com/example/bookshop/
    │   │   └── BookshopApplication.java    the main class, in the TOP package
    │   └── resources/
    │       ├── application.yaml            settings (or application.properties)
    │       ├── static/                     files served as they are
    │       └── templates/                  HTML templates, if you render pages
    └── test/java/…                  tests, same packages as main
```

```java
@SpringBootApplication
public class BookshopApplication {
    public static void main(String[] args) {
        SpringApplication.run(BookshopApplication.class, args);
    }
}
```

`@SpringBootApplication` is three annotations in one:

| Part | Meaning |
|---|---|
| `@SpringBootConfiguration` | This class may define beans (it's a `@Configuration`) |
| `@EnableAutoConfiguration` | Look at the classpath and set up what's needed |
| `@ComponentScan` | Find my classes in **this package and below** |

**Run it:** the green arrow in the IDE, or `./mvnw spring-boot:run`.

**Group by feature, not by type.** `book/`, `order/`, `customer/` with everything of that feature inside is easier to live with than `controllers/`, `services/`, `repositories/` with 40 files each.

### Common mistakes

- A class with `@Service` isn't found → **it's outside the main class's package.** `com.example.other` isn't below `com.example.bookshop`. Keep the main class in the top package.
- The main class has no package at all → **Spring then scans every jar.** Always use a package.

> **2026 note:** Boot 4 renamed some starters. `spring-boot-starter-web` still works but is now called `spring-boot-starter-webmvc`, and `spring-boot-starter-aop` is `spring-boot-starter-aspectj`. See [the full list](../README.md#course-version-vs-today).

________________________________________________________________________________

# Part 2: Beans

## The Container and Beans

**The problem:** somebody has to create all the objects, in the right order, and keep them.

- The **container** is that somebody. In code it's the `ApplicationContext`.
- A **bean** is any object the container made and looks after.
- A normal object you create with `new` is **not** a bean. Spring doesn't know it exists, so nothing is injected into it.

```mermaid
flowchart LR
    A["Your classes<br/>@Component, @Service…"] --> C
    B["Your @Configuration<br/>with @Bean methods"] --> C
    D["Boot's<br/>auto-configuration"] --> C
    C["ApplicationContext<br/>creates, connects, keeps"] --> E["Running app<br/>about 70 beans in an empty one"]
```

| | `BeanFactory` | `ApplicationContext` |
|---|---|---|
| What it is | The basic container | The full one. This is what you always use |
| Creates beans | When somebody asks | At start-up, so mistakes show at once |
| Extras | None | Events, settings, message files, AOP support |

### Common mistakes

- `new OrderService(...)` in your own code, and then `@Autowired` fields inside are `null` → **you made that object, not Spring.** Inject it instead.
- Calling `context.getBean(...)` everywhere → **that brings back the old problem in a new form.** Use the constructor. `getBean` is for `main` methods and tests.

________________________________________________________________________________

## Two Ways to Make a Bean

**The problem:** you can put an annotation on your own class, but not on a class from a library.

**1. Put an annotation on your class**

```java
@Component("sms")                       // the bean's name; without it: "smsReceiptSender"
public class SmsReceiptSender implements ReceiptSender {
    @Override
    public void send(String customer, String text) {
        System.out.println("SMS to " + customer + ": " + text);
    }
}
```

| Annotation | Where | Anything extra? |
|---|---|---|
| `@Component` | General | No |
| `@Service` | Business rules | No, it only tells the reader |
| `@Repository` | Database access | **Yes:** database errors become Spring's `DataAccessException` types |
| `@Controller` / `@RestController` | Web | **Yes:** its methods can answer HTTP requests |
| `@Configuration` | Holds `@Bean` methods | **Yes:** see below |

**2. Write a method that returns the object**, for classes you didn't write or that need some setup:

```java
@Configuration
public class ClockConfiguration {

    @Bean                               // the bean's name is the method's name: "clock"
    public Clock clock() {
        return Clock.system(ZoneId.of("Asia/Kolkata"));
    }
}
```

**The trick inside `@Configuration`.** Here two methods call `clock()`:

```java
@Bean Clock clock() { System.out.println("clock() body runs"); return new Clock(); }
@Bean Till tillA()  { return new Till(clock()); }
@Bean Till tillB()  { return new Till(clock()); }
```

It looks like three clocks. I ran it, and the line prints **once**. Spring makes a subclass of your configuration class (a proxy) and answers later calls with the bean it already has. This works only inside `@Configuration`. In a plain `@Component` you would get three clocks.

It's clearer not to depend on it. Ask for the bean as a parameter: `@Bean Till tillA(Clock clock)`.

### Common mistakes

- Two beans with the same name → **start-up fails** in Boot (`bean 'x' … could not be registered … overriding is disabled`). Rename one.
- Making the configuration class `final` → **start-up fails**, because Spring has to make a subclass of it.

________________________________________________________________________________

## Bean Scopes

**The problem:** should everybody share one object, or get their own?

| Scope | How many | Use it for |
|---|---|---|
| **singleton** (default) | One for the whole container | Almost everything: services, repositories, controllers |
| **prototype** | A new one each time somebody asks | Objects that hold state, for example a builder |
| **request** | One per HTTP request | Data about the current request |
| **session** | One per HTTP session | A shopping basket in a server-rendered site |
| **application** | One per web app | Rare |

**Singletons are shared by all threads.** A hundred requests use the same `OrderService` at the same time. So a service must not keep request data in its fields:

```java
@Service
class CheckoutService {
    private BigDecimal total;           // WRONG: customer A can see customer B's total
}
```

Fields with other beans and settings are fine, because they never change.

**The prototype trap.** Injection happens once. A prototype bean inside a singleton is created once and then stays the same forever. Ask for a new one each time with `ObjectProvider`:

```java
@Component
class Till {
    private final ObjectProvider<Basket> baskets;
    Till(ObjectProvider<Basket> baskets) { this.baskets = baskets; }

    Basket next() { return baskets.getObject(); }     // a new Basket on every call
}
```

### Common mistakes

- *"Spring singletons are the Singleton pattern."* → **Not quite.** The pattern means one per class loader, enforced by the class itself. Spring's means one **per container and bean name**. You can have two beans of the same class.
- *"Spring beans are thread-safe."* → **No.** They're safe only if they have no changing fields.
- Expecting `@PreDestroy` on a prototype → **Spring never calls it.** It creates prototypes and forgets them.

________________________________________________________________________________

## The Life of a Bean

**The problem:** some work must happen after the dependencies are there (load a file), and some before the app stops (close a connection).

I put a print line in every step. This is the real order:

```
1 constructor
2 dependencies set (setters and @Autowired fields)
3 BeanPostProcessor before init
4 @PostConstruct
5 BeanPostProcessor after init      ← proxies are made here
6 runner, the context is ready
7 @PreDestroy
```

```java
@Component
class PriceList {
    @PostConstruct void load()  { /* dependencies are ready, fill the cache */ }
    @PreDestroy    void close() { /* the app is stopping, tidy up */ }
}
```

**Step 5 explains half of Spring's magic.** `@Transactional`, `@Cacheable`, `@Async` and `@PreAuthorize` all work because Spring swaps your object for a **proxy**, an object in front of yours that does extra work. You'll meet it again in [Module 10](10-aspect-oriented-programming.md#how-spring-makes-the-proxy).

| I want to run code… | Use |
|---|---|
| When one bean is ready | `@PostConstruct` |
| When the **whole app** is ready | `ApplicationRunner`, or `@EventListener(ApplicationReadyEvent.class)` |
| Before stopping | `@PreDestroy` |
| For a library class with its own close method | `@Bean(destroyMethod = "shutdown")`. Methods called `close` or `shutdown` are found without it |
| Only when first needed | `@Lazy` on the bean |

### Common mistakes

- Using a dependency in the constructor when it's injected into a field → **it's still `null`** (step 1 comes before step 2). Use constructor injection.
- Calling a `@Transactional` or `@Async` method from `@PostConstruct` of the same bean → **the proxy doesn't exist yet** (4 comes before 5), so the annotation does nothing. Use a runner.
- `kill -9` and then wondering why `@PreDestroy` didn't run → **only a normal stop runs it** (`Ctrl+C` or `SIGTERM`).

________________________________________________________________________________

# Part 3: Dependency Injection

## Three Ways to Inject

**The problem:** Spring has the helper ready. How does it get into your class?

```java
@Service
public class OrderService {

    private final ReceiptSender receiptSender;

    public OrderService(ReceiptSender receiptSender) {   // one constructor: @Autowired isn't needed
        this.receiptSender = receiptSender;
    }

    public void placeOrder(String customer, String bookTitle) {
        receiptSender.send(customer, "You bought " + bookTitle);
    }
}
```

| | Constructor | Setter | Field (`@Autowired` on the field) |
|---|---|---|---|
| Field can be `final` | Yes | No | No |
| Object is always complete | Yes | No | No |
| Test without Spring | `new OrderService(fake)` | Yes | Only with reflection tricks |
| Too many helpers are easy to see | Yes, a constructor with 9 parameters looks wrong | No | No |
| Use it | **Always** | Optional helpers | Only in test classes |

**This is why it matters.** The service is tested with one line and no Spring:

```java
var sent = new ArrayList<String>();
new OrderService((customer, text) -> sent.add(customer + ": " + text)).placeOrder("Asha", "Dune");
assertThat(sent).containsExactly("Asha: You bought Dune");
```

With Lombok, `@RequiredArgsConstructor` writes the constructor for all `final` fields. Know what it does before you use it.

### Common mistakes

- Two constructors and no `@Autowired` → **Spring looks for the one without parameters.** Put `@Autowired` on the right one.
- `@Autowired` on a `static` field → **ignored.** Static things don't belong to a bean.

________________________________________________________________________________

## Choosing Between Two Beans

**The problem:** `ReceiptSender` has two implementations, email and SMS. Which one goes in?

Without help, the app doesn't start:

```
Parameter 0 of method … required a single bean, but 2 were found: a, b

Action: Consider marking one of the beans as @Primary, updating the consumer to accept
multiple beans, or using @Qualifier to identify the bean that should be consumed
```

| Tool | Meaning |
|---|---|
| `@Primary` on one bean | "Use me when nobody says more" |
| `@Qualifier("sms")` on the parameter | "Exactly this one". It beats `@Primary` |
| The parameter's **name** equals the bean's name | Works as a last try. Easy to break by renaming |
| `List<ReceiptSender>` | All of them, sorted by `@Order` |
| `Map<String, ReceiptSender>` | All of them, by bean name |
| `@ConditionalOnProperty` / `@Profile` on the bean | Only one of them exists in this environment |

The `Map` is the most useful. It's the **strategy pattern** without any `if`:

```java
@Service
public class ReceiptRouter {

    private final ReceiptSender sms;                  // exactly this one
    private final List<ReceiptSender> all;            // every implementation, sorted by @Order
    private final Map<String, ReceiptSender> byName;  // bean name -> bean

    public ReceiptRouter(@Qualifier("sms") ReceiptSender sms,
                         List<ReceiptSender> all,
                         Map<String, ReceiptSender> byName) {
        this.sms = sms;
        this.all = all;
        this.byName = byName;
    }

    public void send(String channel, String customer, String text) {
        byName.getOrDefault(channel, sms).send(customer, text);
    }
}
```

To add WhatsApp, write one new class. `ReceiptRouter` doesn't change.

### Common mistakes

- `@Primary` on two beans of the same type → **start-up fails again**: "more than one 'primary' bean found".
- *"`@Order` decides which bean is injected."* → **No.** It only sorts lists.

________________________________________________________________________________

## When Injection Fails

**The problem:** the app stops at start-up with 60 lines of red text. Only four lines matter: **Description** and **Action** at the end.

| The message says | Meaning | Fix |
|---|---|---|
| "required a bean of type '…' that could not be found" | No such bean | Missing `@Component`? Outside the scanned package? Missing starter? A condition or profile that's off? |
| "required a single bean, but 2 were found" | Too many | `@Primary` or `@Qualifier` |
| "The dependencies of some of the beans … form a cycle" | A needs B and B needs A | See below |
| "Failed to bind properties under '…'" | A setting is missing or has the wrong type | Check `application.yaml` |

**Circular dependency.** `OrderService` needs `CustomerService`, which needs `OrderService`. With constructors nobody can be first. Boot refuses it:

```
The dependencies of some of the beans in the application context form a cycle:
┌─────┐
|  orderService
↑     ↓
|  customerService
└─────┘
Relying upon circular references is discouraged and they are prohibited by default.
```

Fix the design, in this order:

1. Move the shared part to a **third** class that both use.
2. Turn one direction into an **event**: `OrderService` publishes `OrderPlaced`, `CustomerService` listens.
3. As a last way out, `@Lazy` on one parameter.

**Optional helpers.** If a bean may be missing, ask for `Optional<X>` or `ObjectProvider<X>` (then `getIfAvailable()`).

### Common mistakes

- Setting `spring.main.allow-circular-references=true` → **it hides the design problem** and only works with field or setter injection.
- Reading the first line of the stack trace → **read the last "Caused by" or the Description block.** The first line is only the outermost wrapper.

________________________________________________________________________________

# Part 4: Spring Boot

## Spring Framework vs Spring Boot

**The problem:** with only the framework, a small web app needed a page of XML, a separately installed Tomcat and an afternoon to find library versions that fit together.

| | Spring Framework | Spring Boot |
|---|---|---|
| Configuration | You write all of it | Sensible defaults, you change what you want |
| Libraries | You choose each version | **Starters** bring a tested set |
| Server | You install one and deploy a WAR | Tomcat is inside your jar |
| Running | Server start scripts | `java -jar app.jar` |
| Production features | Build them | Actuator (health, metrics) |

**Boot isn't a replacement.** It's the framework plus four things: **starters, auto-configuration, an embedded server, and production features.**

### Common mistakes

- *"Spring Boot generates code."* → **No.** It decides at start-up which beans to create. There are no generated source files.

________________________________________________________________________________

## Auto-Configuration

**The problem:** you add a PostgreSQL driver and Spring Data, and suddenly a connection pool exists. Who made it?

Each Boot module ships ready-made `@Configuration` classes with **conditions**. Their names are listed in a file inside the jar:

```
META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports
```

At start-up Boot reads all of them and asks each one its questions:

| Condition | The question |
|---|---|
| `@ConditionalOnClass` | Is this library on the classpath? |
| `@ConditionalOnMissingBean` | Did the developer **not** define their own? |
| `@ConditionalOnProperty` | Is this setting on? |
| `@ConditionalOnBean` | Does this other bean exist? |
| `@ConditionalOnWebApplication` | Is it a web app? |

`@ConditionalOnMissingBean` is the important one: **your bean always wins.** Your own beans are registered first, then the auto-configurations look at what's missing.

**Write one and it stops being magic.** This is a complete auto-configuration, and I tested all four cases in the table:

```java
@AutoConfiguration
@ConditionalOnClass(Greeter.class)
@ConditionalOnProperty(name = "greeting.enabled", matchIfMissing = true)
@EnableConfigurationProperties(GreetingProperties.class)
public class GreetingAutoConfiguration {

    @Bean
    @ConditionalOnMissingBean
    Greeter greeter(GreetingProperties properties) {
        return new Greeter(properties.text());
    }
}

@ConfigurationProperties("greeting")
public record GreetingProperties(@DefaultValue("Hello") String text) { }
```

| Situation | Result |
|---|---|
| Nothing set | `Greeter("Hello")` |
| `greeting.text=Namaste` | `Greeter("Namaste")` |
| `greeting.enabled=false` | No `Greeter` bean |
| The app defines its own `Greeter` | The app's own one is used |

**See what Boot decided:** start the app with `--debug` and read the **CONDITIONS EVALUATION REPORT**. It lists what matched, what didn't, and why. With Actuator the same list is at `/actuator/conditions`.

**Switch one off:**

```java
@SpringBootApplication(exclude = DataSourceAutoConfiguration.class)
```

### Common mistakes

- "Failed to configure a DataSource: 'url' attribute is not specified" → **the JPA starter is there but no database settings are.** Add the settings. Excluding the auto-configuration only hides it.
- Defining a bean "to change one small thing" → **you replace all of Boot's setup for it.** Look for a `spring.…` property first, then for a *customizer* bean.

________________________________________________________________________________

## What Happens When the App Starts

**The problem:** "explain the internal working of Spring Boot" is the most common first interview question.

```mermaid
flowchart TD
    A["main() calls SpringApplication.run"] --> B["Work out the type of app<br/>servlet, reactive or no web"]
    B --> C["Build the Environment<br/>yaml, env variables, arguments, profiles"]
    C --> D["Create the ApplicationContext"]
    D --> E["Find bean definitions<br/>component scan + auto-configuration"]
    E --> F["Create the singletons<br/>constructor, inject, init, proxy"]
    F --> G["Start Tomcat on port 8080"]
    G --> H["Run ApplicationRunner and CommandLineRunner"]
    H --> I["ApplicationReadyEvent<br/>the app takes traffic"]
```

In one breath: *"`run` creates the context, reads the settings, scans my packages, applies the auto-configurations whose conditions match, creates all singleton beans, starts the embedded server and then runs the runners."*

**Runners** are the place for start-up work:

```java
@Component
class DemoData implements ApplicationRunner {
    @Override public void run(ApplicationArguments args) {
        if (args.containsOption("demo")) { /* java -jar app.jar --demo */ }
    }
}
```

### Common mistakes

- Long work in a runner → **the app isn't "ready" until it's finished**, so a load balancer or Kubernetes waits, or kills it. Start long work in the background.
- An exception in a runner → **the whole app stops.** Catch what isn't fatal.

________________________________________________________________________________

## Reading Settings

**The problem:** the database address is different on your laptop, in testing and in production. It can't be in the code.

**One value:** `@Value("${shop.name:My Shop}")`. After the colon is the default.

**A group of values, better:**

```java
@ConfigurationProperties("shop")
public record ShopProperties(
        String name,
        @DefaultValue("INR") String currency,
        @DefaultValue("30m") Duration cartTimeout,
        @DefaultValue List<String> supportEmails) {
}
```

```yaml
shop:
  name: The Corner Bookshop
  support-emails:
    - help@example.com
```

Switch it on once with `@ConfigurationPropertiesScan` on the main class. Then inject `ShopProperties` like any bean.

| | `@Value` | `@ConfigurationProperties` |
|---|---|---|
| Good for | One value | A group |
| `support-emails` in YAML → `supportEmails` in Java | You must write the exact name | Yes, and `SHOP_SUPPORTEMAILS` too |
| Types like `30m`, `10MB`, lists | Partly | Yes |
| Checking with `@Validated` + `@NotBlank` | No | Yes, the app won't start with bad settings |

**Who wins when a value is set twice?** I started the app with `--shop.name=FromArgs` while the YAML had another name. The argument won. Highest first:

1. Command line: `--server.port=9000`
2. Java system properties: `-Dserver.port=9000`
3. Environment variables: `SERVER_PORT=9000`
4. `application-{profile}.yaml`
5. `application.yaml`
6. Defaults in the code

**Environment variable names:** replace dots with underscores, remove dashes, use capitals. `spring.datasource.url` → `SPRING_DATASOURCE_URL`, `shop.cart-timeout` → `SHOP_CARTTIMEOUT`. (`SHOP_CART_TIMEOUT` works too, I tested it.)

Profiles and secrets are in [Module 8](08-deployment-and-cicd.md#profiles).

### Common mistakes

- Password in `application.yaml` and pushed to GitHub → **use `${DB_PASSWORD}`** and change the leaked password. Deleting the line doesn't remove it from Git's history.
- A typo in a property name → **Boot says nothing about unknown names.** Check spelling first when "the setting doesn't work". The IDE underlines wrong ones.
- A tab character in YAML → **only spaces are allowed.**

________________________________________________________________________________

# Part 5: Maven and the Jar

## Maven

**The problem:** your app uses a library, which uses 10 others, and all of them need versions that fit.

```xml
<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>4.2.0</version>
</parent>

<properties>
  <java.version>21</java.version>
</properties>

<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>   <!-- no version: the parent knows it -->
  </dependency>
</dependencies>
```

| Word | Meaning |
|---|---|
| **groupId : artifactId : version** | The full address of a library |
| **Transitive dependency** | A library that came along with another one |
| **Starter** | A jar with almost no code and a good list of dependencies |
| **BOM** (bill of materials) | A list of versions that were tested together. The parent includes Boot's |
| **Local repository** | `~/.m2`, where downloaded jars are kept |
| **Wrapper** (`./mvnw`) | Downloads the right Maven version for this project |

**Phases.** Each one runs all the phases before it:

`validate → compile → test → package → verify → install → deploy`

| Command | Use |
|---|---|
| `./mvnw spring-boot:run` | Run the app |
| `./mvnw test` | Unit tests |
| `./mvnw verify` | Unit + integration tests. Use this one in CI |
| `./mvnw clean package -DskipTests` | Only build the jar |
| `./mvnw dependency:tree` | Where does this library come from? |
| `./mvnw versions:display-dependency-updates` | What's outdated? |

| Scope | On the classpath when… | Example |
|---|---|---|
| `compile` (default) | Always | Spring |
| `runtime` | Running and testing, not compiling | Database driver |
| `test` | Testing only | JUnit |
| `provided` | Compiling, but the server brings it | Servlet API in a WAR |

**When two versions of one library meet, Maven takes the one nearest to your project**, not the newest. That can give `NoSuchMethodError` while the app is running. Look at `dependency:tree`, then set the version in `<properties>` or `<dependencyManagement>`.

### Common mistakes

- Adding a version to a library the parent already manages → **you leave the tested set.** Only do it on purpose, for a security fix for example.
- `mvn install` on every build → **`verify` is enough.** `install` is for a library that another local project needs.

________________________________________________________________________________

## The Runnable Jar

**The problem:** a normal jar has only your classes. It can't run without its libraries.

`./mvnw package` makes two files. My small app gave:

| File | Size | Inside |
|---|---|---|
| `bookshop.jar` | 9.2 MB | Your classes, **all libraries**, and Boot's loader |
| `bookshop.jar.original` | 14.6 KB | Only your classes |

```
bookshop.jar
├── BOOT-INF/classes/        your code and application.yaml
├── BOOT-INF/lib/            every library as a jar
├── META-INF/MANIFEST.MF     Main-Class: …JarLauncher, Start-Class: com.example.bookshop.BookshopApplication
└── org/springframework/boot/loader/    code that can load jars from inside a jar
```

This is called a **fat jar** or uber jar. `java -jar bookshop.jar` is all a server needs.

### Common mistakes

- "no main manifest attribute" when running the jar → **the `spring-boot-maven-plugin` is missing** from the `pom.xml`.
- Using this jar as a library in another project → **its classes are in `BOOT-INF/classes`, so they can't be found.** Build a normal jar for shared code.

________________________________________________________________________________

# Part 6: Practice and Revision

## Build It Yourself

Do these without looking at the notes. Each one takes 15 to 40 minutes.

1. **Receipts.** Make `ReceiptSender` with email and SMS versions, and an `OrderService` that uses one of them. Switch between them in three ways: `@Primary`, `@Qualifier`, and a setting in `application.yaml` with `@ConditionalOnProperty`.
2. **Break it on purpose.** Remove `@Component` from the only sender. Then make two without `@Primary`. Then make a circle. Read the Description block each time. You'll recognise these errors for years.
3. **Life of a bean.** Print a line in the constructor, `@PostConstruct`, a runner and `@PreDestroy`. Guess the order first, then run it.
4. **Settings.** Make `ShopProperties` with a name, a currency and a timeout. Override the name from the command line and from an environment variable.
5. **Your own auto-configuration.** Copy the `Greeter` example into a second Maven project, add the `.imports` file and use the jar in the bookshop.

## Revision Tables

**Annotations of this module**

| Annotation | One line |
|---|---|
| `@SpringBootApplication` | Configuration + auto-configuration + component scan |
| `@Component`, `@Service`, `@Repository`, `@RestController` | "Make a bean of this class" |
| `@Configuration` + `@Bean` | "Make a bean from this method's result" |
| `@Autowired` | "Inject here". Not needed with one constructor |
| `@Primary` / `@Qualifier` | Default choice / exact choice |
| `@Order` | Position in an injected list |
| `@Scope("prototype")` | A new object each time |
| `@Lazy` | Create it on first use |
| `@PostConstruct` / `@PreDestroy` | After injection / before stopping |
| `@Value` / `@ConfigurationProperties` | One setting / a group of settings |
| `@ConditionalOn…` | Only if the condition is true |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| IoC / DI | The idea / the way to do it |
| Bean / object | Managed by Spring / made by you |
| `@Component` / `@Bean` | On your class / on a method, for other people's classes |
| `@Primary` / `@Qualifier` | Set on the bean / set where it's used, and it wins |
| `@PostConstruct` / `ApplicationRunner` | This bean is ready / the whole app is ready |
| Starter / auto-configuration | Brings libraries / configures them |
| `package` / `install` | Jar in `target/` / also copied to `~/.m2` |

## Interview Questions

**1. What is dependency injection, and why is it useful?**

<details>
<summary>Show answer</summary>

A class gets its helpers from outside, usually in the constructor, instead of creating them. So the class depends on an interface, not on one implementation. You can swap the implementation without touching the class, and test it with a fake. In Spring the container creates the beans and passes them in.

Review: [Why Spring Exists](#why-spring-exists)

</details>

**2. Why is constructor injection better than field injection?**

<details>
<summary>Show answer</summary>

The fields can be `final`, the object is never half-built, a plain `new` works in unit tests, circular dependencies show up at start-up, and a long constructor tells you the class does too much.

Review: [Three Ways to Inject](#three-ways-to-inject)

</details>

**3. Are singleton beans thread-safe?**

<details>
<summary>Show answer</summary>

No. One object serves all requests at the same time. It's safe only when it keeps no changing state in its fields. Keep request data in local variables and parameters.

Review: [Bean Scopes](#bean-scopes)

</details>

**4. What does `@SpringBootApplication` do?**

<details>
<summary>Show answer</summary>

It joins three annotations: `@SpringBootConfiguration` (may define beans), `@EnableAutoConfiguration` (set up what the classpath suggests) and `@ComponentScan` (find my classes in this package and below).

Review: [Setting Up a Project](#setting-up-a-project)

</details>

**5. How does auto-configuration work, and how do you override it?**

<details>
<summary>Show answer</summary>

Boot reads a list of configuration classes from `AutoConfiguration.imports` files in the jars. Each class has conditions, such as `@ConditionalOnClass` and `@ConditionalOnMissingBean`. Matching ones create beans. Override it with a property, or define your own bean of that type, because `@ConditionalOnMissingBean` then steps back. `--debug` prints why each one matched or not.

Review: [Auto-Configuration](#auto-configuration)

</details>

**6. You have two beans of the same type. What happens, and what can you do?**

<details>
<summary>Show answer</summary>

Start-up fails with "required a single bean, but 2 were found", unless the parameter's name matches a bean name. Use `@Primary` for a default, `@Qualifier` for an exact choice, or inject a `List` or `Map` of all of them.

Review: [Choosing Between Two Beans](#choosing-between-two-beans)

</details>

**7. What's the difference between `@Component` and `@Bean`?**

<details>
<summary>Show answer</summary>

`@Component` goes on a class you wrote, and Spring finds it by scanning. `@Bean` goes on a method in a configuration class, and the method's return value becomes the bean. Use `@Bean` for library classes or when creation needs logic.

Review: [Two Ways to Make a Bean](#two-ways-to-make-a-bean)

</details>

**8. You inject a prototype bean into a singleton. How many prototype objects exist?**

<details>
<summary>Show answer</summary>

One, because injection happens once, when the singleton is created. To get a new one each time, inject `ObjectProvider<T>` and call `getObject()`.

Review: [Bean Scopes](#bean-scopes)

</details>

**9. What happens between `SpringApplication.run` and the first request?**

<details>
<summary>Show answer</summary>

It works out the application type, builds the environment from all settings, creates the context, finds bean definitions by scanning and auto-configuration, creates the singletons, starts the embedded server, runs the runners and publishes `ApplicationReadyEvent`.

Review: [What Happens When the App Starts](#what-happens-when-the-app-starts)

</details>

**10. The same property is in `application.yaml`, in an environment variable and on the command line. Which one is used?**

<details>
<summary>Show answer</summary>

The command line. The order is: command line, system properties, environment variables, the profile's file, then `application.yaml`.

Review: [Reading Settings](#reading-settings)

</details>

________________________________________________________________________________

**Next:** [Module 2: Spring MVC and REST APIs](02-spring-mvc-and-rest-apis.md) · [Back to the main page](../README.md)
