projection in spring data jpa
-----------------------------
Projection is one of the most useful features in **Spring Data JPA**. It improves **performance** by fetching **only the columns you need** instead of the entire entity.

---

# Problem Without Projection

Suppose you have this entity:

```java
@Entity
public class User {

    @Id
    private Long id;

    private String name;

    private String email;

    private String password;

    private String address;

    private String phone;

    private LocalDateTime createdAt;
}
```

Now you call:

```java
List<User> users = userRepository.findAll();
```

Hibernate generates SQL similar to:

```sql
SELECT
id,
name,
email,
password,
address,
phone,
created_at
FROM users;
```

Even if your UI only needs:

* name
* email

the database still sends **every column**.

---

# What is Projection?

Projection means:

> **Fetch only the fields you need.**

Instead of:

```text
User
-------------
id
name
email
password
address
phone
createdAt
```

You fetch only:

```text
name
email
```

Less data is transferred from the database.

---

# Interface-Based Projection (Most Common)

Create an interface:

```java
public interface UserProjection {

    String getName();

    String getEmail();
}
```

Repository:

```java
public interface UserRepository
        extends JpaRepository<User, Long> {

    List<UserProjection> findAllBy();
}
```

Now Spring automatically creates an implementation of this interface.

When you call:

```java
List<UserProjection> users =
        userRepository.findAllBy();
```

Hibernate generates SQL similar to:

```sql
SELECT
name,
email
FROM users;
```

Not:

```sql
SELECT *
FROM users;
```

---

# How does Spring do this?

You only wrote:

```java
public interface UserProjection {

    String getName();

    String getEmail();
}
```

Spring creates a **proxy object** behind the scenes.

Imagine:

```text
Database Row

name = Sumit
email = sumit@gmail.com
```

Spring creates something conceptually like:

```java
class UserProjectionImpl
        implements UserProjection {

    public String getName() {
        return "Sumit";
    }

    public String getEmail() {
        return "sumit@gmail.com";
    }
}
```

You never write this class.

Spring generates it dynamically.

---

# DTO Projection

Instead of an interface, use a DTO.

```java
public class UserDTO {

    private String name;
    private String email;

    public UserDTO(
            String name,
            String email) {

        this.name = name;
        this.email = email;
    }
}
```

Repository:

```java
@Query("""
SELECT new com.example.dto.UserDTO(
u.name,
u.email)
FROM User u
""")
List<UserDTO> getUsers();
```

Spring creates:

```java
new UserDTO(
        "Sumit",
        "sumit@gmail.com");
```

---

# Entity vs Projection

## Entity

```java
User user =
        repository.findById(1L).get();
```

Loads:

```text
id
name
email
password
address
phone
createdAt
```

---

## Projection

```java
UserProjection user =
        repository.findProjectedById(1L);
```

Loads:

```text
name
email
```

Only.

---

# Why Use Projection?

### 1. Better Performance

Instead of:

```sql
SELECT *
```

You do:

```sql
SELECT name,email
```

Less data = faster queries.

---

### 2. Smaller API Response

Your frontend doesn't receive unnecessary fields.

---

### 3. Improved Security

Don't accidentally expose:

* password
* salary
* internal IDs

---

# Projection vs DTO

Many beginners confuse these.

### Projection

* Fetches selected columns directly from the database.
* Can be interface-based or DTO-based.
* Improves query performance.

### DTO

* A general-purpose object for transferring data between layers.
* Doesn't automatically optimize database queries unless used in a projection query.

You can think of it like this:

```text
Projection
      ↓
Fetch only required columns

DTO
      ↓
Transfer required data
```

A DTO **can** be used as a projection, but not every DTO is a database projection.

---

# Real Project Example

Suppose you're building LinkedIn.

Database:

```text
User

id
name
email
password
bio
profilePhoto
followers
lastLogin
```

Home page only needs:

```text
name
profilePhoto
```

Create:

```java
public interface UserCard {

    String getName();

    String getProfilePhoto();
}
```

Repository:

```java
List<UserCard> findAllBy();
```

Generated SQL:

```sql
SELECT
name,
profile_photo
FROM users;
```

Instead of fetching every column.

---

## Interview Definition

> **Projection in Spring Data JPA is a mechanism to retrieve only the required fields from the database instead of the entire entity. It improves performance, reduces memory usage, and minimizes unnecessary data transfer. It can be implemented using interface-based projections or DTO (class-based) projections.**
