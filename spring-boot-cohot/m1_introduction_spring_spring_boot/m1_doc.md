introduction to spring framework
```
class OrderService{
  private PaymentService paymentService =new PaymentService(); // tightly coupled
}
```
practical problem we encounter in production
1. impossible unit testing (no mocking)
if we wanto test orderservice in isolation , test attempt will execute real payment service logic (e.g., trying to charge a real credit card, hitting actual stripe key, modify real datbase)

2.inflexcibilitu to switch providers
if business decide to swich providers paypal to razorpay we haveto redeply rewrite code of orderservice because it tied directly to payment service 

3.cascading code changes
if the constructor of PaymentService changes like new PaymentService(api_key,timeout) orderservice breaks and must be updated even though its core bisness logic not chages

4.violation of SOLID principles:
it violates the s single responsibility responsibility principle (srp) (orderservice should not worry about managing payment service lifecycle) and the Dependency Inversion principle (DIP) high level modules should depend on abstruction not concrete details

5.Scattered Object Creation

every class crete its own object using new keyword it hard to manage lifecycecl of each object


# how to make it loosely coupled

to make this system loosely couples?

to make a system loosely couples we apply 2 main conceps :DEPENDENCY INVRESION (Interfaces) and DEPENDENCY INJECTION (DI)

step 1 extract an interface (abstruction)

define a contract for what a payment service do ? without specifying how it does it
```
public interface PaymentGateway{
  boolean processPayment(double amount); 
}
```
step 2 implement concrete classes
Implement one or more payment providers adhering to the interface.

```
public class StripePaymentGateway implements PaymentGateway{
  @Override
  public boolean processPayment(double amount){
    System.out.println("Processing payment via stripe: $"+amount);
    return true;
  }
}

public class PaypalPaymentGateway implements PaymentGateway {
        @Override
        public boolean processPayment(double amount) {
            System.out.println("Processing payment via PayPal: $" + amount);
            return true;
        }
    }
```

step 3 inject the dependency (constructor injection)
instead of creating PaymentGateway inside OrderService, pass (inject) it via the constructor
```
public class OrderService{
  private final PaymentGateway paymentGateway;  // depend on abstruction


// dependency is injected from outside
  public OrderService (PaymentGateway paymentGateway){
    this.paymentGateway =paymentGateway; 
  }

  public void placeOrder(double ammount){
    boolean success = paymentGateway.processPayment(amount);

    if(success){
      system.out.println("oredr places successfully!");
    }
  }

}
```

how we call loosely couple system

PaymentGateway mockGateway = amount -> true// fake succesful payment 

OrderService orderService=new OrderService(mockGateway);
orderService.placeOrder(100.00) // fast relaible test


earlier java enterprise edison code habd more issue like:

- insufficient jdbc orm inegration
- scattered configuration
- deplymant complexcity
- varbose repeatative code
- devlopers manually wired dependency  makeing testingand maintenance hard

spring framework modules
------------------------
data access/integration - jdbc,orm,oxm,jms,transactions
aop
web - web,servlet,portiet,websocket
aspects,
instruments
core container - beans, core, context, expression language
test

spring ecosystem
----------------
spring framework, spring cloud, spring data, spring boot, auth, kafka,sequrity,statemachine

history of spring boot
----------------------
early 2000s java ee app - complex heavyweight, difficult to maintain and test

in 2004 rod johnson opn source the spring farmework - ioc ,DI, addopted by enterprise

2009 - vmware sold

2014 - spring boot release -auto config/starter dependency/embeded server/production ready features(health checks, metrics)

spring boot = spring framework +auto configuration +convestions+tools


before spring boot we need understand some core conceps of spring

- IOC and Dependency Injection @Component /@Autowired /constructor injection
- bean management @Configuration @Bean
- spring context: what is ApplicationContext
- spring mvc basics @controller @RestController @RequestMapping

once done with move the spring boot topics
- sb auto-configuration
- starter dependency
- properties and yaml configuration
- spring boot cli
- spring boot DevTools and Actuator



pom file -> project object model file

This is actually one of the **most important questions** in Spring. If you understand this, you'll understand **why Spring exists**.

## Without Spring

A Java object is just a normal object. **You** are responsible for its entire lifecycle.

Let's say we have these classes:

```java
public class UserRepository {

    public UserRepository() {
        System.out.println("Repository Created");
    }

    public void save() {
        System.out.println("Saving user...");
    }
}
```

```java
public class UserService {

    private UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
        System.out.println("Service Created");
    }

    public void registerUser() {
        repository.save();
    }
}
```

Now your `main()` method:

```java
public class Main {

    public static void main(String[] args) {

        // Create Repository
        UserRepository repository = new UserRepository();

        // Create Service
        UserService service = new UserService(repository);

        // Use object
        service.registerUser();

        // Object becomes eligible for GC
        service = null;
        repository = null;
    }
}
```

### Lifecycle here

```
You create object
        ↓
Constructor executes
        ↓
Object is used
        ↓
You stop using it
        ↓
Garbage Collector destroys it
```

Everything is controlled by **you**.

---

# Now imagine 500 classes...

```
Controller
↓

Service

↓

Repository

↓

EmailService

↓

PaymentService

↓

NotificationService

↓

SecurityService

↓

CacheService
```

Now you'll have code like:

```java
EmailService email = new EmailService();

PaymentService payment = new PaymentService(email);

NotificationService notification =
        new NotificationService(payment);

UserRepository repo =
        new UserRepository();

UserService service =
        new UserService(repo, notification);

UserController controller =
        new UserController(service);
```

This quickly becomes difficult to maintain.

---

# Spring says...

> "Don't create objects yourself."

Instead of:

```java
UserRepository repo = new UserRepository();
```

You simply write:

```java
@Repository
public class UserRepository {

}
```

and

```java
@Service
public class UserService {

    private final UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }
}
```

No `new UserRepository()`.

No `new UserService()`.

Spring creates them for you.

---

# What Spring Does Internally

When your application starts:

```
Application Starts
        ↓
Spring scans classes
        ↓
Finds @Component
Finds @Service
Finds @Repository
Finds @Controller
        ↓
Creates objects
        ↓
Stores them in IoC Container
        ↓
Injects dependencies
        ↓
Application Runs
```

Think of the IoC container as a **warehouse of objects**.

```
+-----------------------------+
|       Spring Container      |
|-----------------------------|
| UserRepository   ✔          |
| UserService      ✔          |
| EmailService     ✔          |
| PaymentService   ✔          |
| UserController   ✔          |
+-----------------------------+
```

Whenever some class needs a `UserRepository`, Spring hands over the **same managed object** (for singleton beans).

---

# Without Spring

You control:

* Object creation ✔
* Dependency creation ✔
* Object wiring ✔
* Object destruction ✔

Example:

```java
UserRepository repo = new UserRepository();

UserService service =
        new UserService(repo);
```

---

# With Spring

Spring controls:

* Object creation ✔
* Dependency injection ✔
* Lifecycle ✔
* Configuration ✔

Example:

```java
@Service
public class UserService {

    private final UserRepository repository;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }
}
```

You never call:

```java
new UserRepository();
```

Spring does it for you.

---

## Why is this called a Bean?

A **Bean** is simply:

> **A Java object whose lifecycle is created, managed, and injected by the Spring IoC Container.**

Not every Java object is a bean.

```java
User user = new User();
```

This is **not** a Spring bean because **you** created it.

```java
@Service
public class UserService {

}
```

This **is** a Spring bean because **Spring** created and manages it.

---


* what happen whn we wants to inject muiple bean in dependeny injection get ambiguaty erro
look into thismatter

@primary annotaion

condition on property -bean creted or not

debug true in application porperty

env> property file NOTIFICATION_TYPE=


we can get all bean instances useing MAP

comparison betwen spring farmework vs

important topic
auto_configuration

i dont understnt too mucc ioc contaion applictaion context part