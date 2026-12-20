# Module 6: Spring Security Advanced

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, Spring Security 7.2  
> **Not tested:** the last step of the Google login. My test stops where the app sends the user to Google, because the rest needs a real Google account.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 5: Security Fundamentals](05-spring-security-fundamentals.md) · **Next:** [Module 7: Testing](07-testing.md)

**How to read this doc**

Module 5 gave every user a 15-minute ticket. This module answers what users ask next: *Why must I log in again? Can I use Google? Can I sign out my lost phone? Why can an editor do this and I can't?* Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 6.1 Refresh and access tokens | [Access and Refresh Tokens](#access-and-refresh-tokens), [Rotation](#rotation), [Where the Client Keeps Tokens](#where-the-client-keeps-tokens) |
| 6.2 Google OAuth2 | [OAuth2 and OpenID Connect](#oauth2-and-openid-connect), [Login with Google](#login-with-google) |
| 6.3 User sessions | [Sessions and Devices](#sessions-and-devices) |
| 6.4 Roles | [Roles and Permissions](#roles-and-permissions) |
| 6.5 Authorities and permissions | [Roles and Permissions](#roles-and-permissions) |
| 6.6 @Secured and @PreAuthorize | [Rules on Methods](#rules-on-methods) |

## Contents

- **[Part 1: Staying Signed In](#part-1-staying-signed-in)**
  - [Access and Refresh Tokens](#access-and-refresh-tokens)
  - [Rotation](#rotation)
  - [Sessions and Devices](#sessions-and-devices)
  - [Where the Client Keeps Tokens](#where-the-client-keeps-tokens)
- **[Part 2: Login with Google](#part-2-login-with-google)**
  - [OAuth2 and OpenID Connect](#oauth2-and-openid-connect)
  - [Login with Google](#login-with-google)
- **[Part 3: Who May Do What](#part-3-who-may-do-what)**
  - [Roles and Permissions](#roles-and-permissions)
  - [Rules on Methods](#rules-on-methods)
  - [The Owner Rule](#the-owner-rule)
- **[Part 4: Less Code, Better Tests](#part-4-less-code-better-tests)**
  - [The Resource Server Way](#the-resource-server-way)
  - [Testing Security](#testing-security)
- **[Part 5: Practice and Revision](#part-5-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: Staying Signed In

## Access and Refresh Tokens

**The problem:** a token that lives long is dangerous when it's stolen. A token that lives short annoys the user.

The answer is two tokens:

| | Access token | Refresh token |
|---|---|---|
| Lives | 5 to 15 minutes | Days or weeks |
| Sent | With **every** request | Only to `/api/auth/refresh` |
| What it is | A JWT, checked without a database | A random text, looked up in the database |
| Can be cancelled | No, it just runs out | **Yes**, delete the row |
| Kept in | Memory | An `HttpOnly` cookie (web), the phone's secure storage (app) |

```mermaid
sequenceDiagram
    participant C as Client
    participant A as API
    C->>A: login
    A-->>C: access token + refresh cookie
    C->>A: GET /orders with the access token
    A-->>C: 200
    Note over C,A: 15 minutes later
    C->>A: GET /orders
    A-->>C: 401
    C->>A: POST /auth/refresh with the cookie
    A-->>C: new access token + new refresh cookie
    C->>A: GET /orders again
    A-->>C: 200
```

### Common mistakes

- The refresh token is also a JWT, and nothing is stored → **you can't sign anybody out.** Then the second token brings nothing.
- Ten requests get a 401 at once and all ten refresh → **with rotation, nine of them fail.** The client must refresh once and let the others wait.

________________________________________________________________________________

## Rotation

**The problem:** if a refresh token is stolen, the thief stays signed in for 30 days.

**Rotation:** every refresh token works **once**. The answer brings the next one. If an old one comes back, two people have it, so something is wrong and **all** sessions of this user end.

```java
@Service
@RequiredArgsConstructor
public class SessionService {

    private static final Duration REFRESH_TTL = Duration.ofDays(30);
    private static final int MAX_DEVICES = 3;
    private static final SecureRandom RANDOM = new SecureRandom();

    private final UserSessionRepository sessions;

    public record Issued(AppUser user, String refreshToken) { }

    @Transactional
    public Issued start(AppUser user, String device) {
        List<UserSession> open = sessions.findByUserOrderByLastUsedAtAsc(user);
        if (open.size() >= MAX_DEVICES) sessions.delete(open.getFirst());          // sign out the oldest device
        String token = newToken();
        sessions.save(new UserSession(user, hash(token), Instant.now().plus(REFRESH_TTL), device));
        return new Issued(user, token);
    }

    /** Every refresh token works once. The answer carries the next one. */
    @Transactional(noRollbackFor = BadCredentialsException.class)
    public Issued rotate(String token) {
        String hash = hash(token);

        sessions.findByPreviousHash(hash).ifPresent(stolen -> {                    // an old token came back
            sessions.deleteByUser(stolen.getUser());                               // sign out everywhere
            throw new BadCredentialsException("Refresh token was used twice");
        });

        UserSession session = sessions.findByTokenHash(hash)
                .filter(s -> s.getExpiresAt().isAfter(Instant.now()))
                .orElseThrow(() -> new BadCredentialsException("Session expired"));

        String next = newToken();
        session.setPreviousHash(hash);
        session.setTokenHash(hash(next));
        session.setLastUsedAt(Instant.now());
        return new Issued(session.getUser(), next);
    }

    @Transactional
    public void end(String token) {
        sessions.findByTokenHash(hash(token)).ifPresent(sessions::delete);
    }
}
```

```java
private static String newToken() {                         // 256 random bits
    byte[] bytes = new byte[32];
    RANDOM.nextBytes(bytes);
    return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
}

private static String hash(String token) {
    byte[] digest = MessageDigest.getInstance("SHA-256").digest(token.getBytes(StandardCharsets.UTF_8));
    return HexFormat.of().formatHex(digest);               // (catch NoSuchAlgorithmException in real code)
}
```

**What I saw in the test:**

| Step | Answer |
|---|---|
| Refresh with token 1 | 200, token 2 |
| Token 1 again (the thief, or a copy) | 401 |
| Token 2, the honest user | **401 too.** All sessions were ended, the user logs in again |

**Two details that matter:**

- **Only the hash is stored.** Whoever steals the table can't use it. SHA-256 is fine here, because the token is already random. Slow bcrypt is only needed for passwords people invent.
- **`noRollbackFor`.** The method deletes the sessions and then throws. Without this setting the exception would roll back the delete, and the thief would stay.

### Common mistakes

- `Math.random()` or a UUID from a weak source for tokens → **use `SecureRandom`.**
- A slow network: the client never got the answer and tries again with the old token → **it looks like theft.** Many systems allow the previous token for a few seconds.

________________________________________________________________________________

## Sessions and Devices

**The problem:** "sign out my lost phone", "at most three devices", "show where I'm signed in".

One row per signed-in device gives you all of it:

```java
@Entity
@Table(name = "user_sessions")
public class UserSession {

    @Id private UUID id;
    @ManyToOne(optional = false, fetch = FetchType.LAZY) private AppUser user;

    @Column(nullable = false, unique = true) private String tokenHash;      // never the token itself
    private String previousHash;                                            // to notice a stolen, reused token
    private Instant expiresAt;
    private Instant lastUsedAt;
    private String device;                                                  // from the User-Agent header
}
```

| Wish | Query |
|---|---|
| Show my devices | `findByUser` |
| Sign out this one | Delete the row |
| Sign out everywhere, or after a password change | `deleteByUser` |
| At most 3 devices | Delete the oldest one at login. I logged in 6 times and 3 sessions were left |

**The access token still works for up to 15 minutes** after the session is gone. If that's too long: shorter tokens, or put the session ID into the token and check it in Redis on each request.

### Common mistakes

- `LazyInitializationException` on `session.getUser()` → load the user in the query: `@EntityGraph(attributePaths = {"user", "user.roles"})`. **An entity graph makes everything you don't name lazy**, also fields marked `EAGER`. I ran into exactly this with `user.roles`.
- Expired rows stay forever → delete them with a nightly job ([Module 18](18-threads-async-and-scheduling.md#scheduled-jobs)).

________________________________________________________________________________

## Where the Client Keeps Tokens

| Place | JavaScript can read it (XSS) | Sent by itself (CSRF) | Verdict |
|---|---|---|---|
| `localStorage` | **Yes** | No | Easy, but one XSS hole steals it |
| Memory (a variable) | Only while the page is open | No | Good for the access token |
| Cookie with `HttpOnly` | **No** | Yes | Good for the refresh token, with `SameSite` |
| Keychain / Keystore (mobile) | No | No | For mobile apps |

```java
ResponseCookie.from("refresh_token", value)
        .httpOnly(true)            // JavaScript can't read it
        .secure(true)              // only over HTTPS
        .sameSite("Strict")        // never sent from another site
        .path("/api/auth")         // sent only to these URLs, not with every request
        .maxAge(Duration.ofDays(30))
        .build();
```

The real header: `refresh_token=…; Path=/api/auth; Max-Age=2592000; Secure; HttpOnly; SameSite=Strict`

**Sign out** = delete the row **and** send the same cookie with `Max-Age=0`.

________________________________________________________________________________

# Part 2: Login with Google

## OAuth2 and OpenID Connect

**The problem:** people don't want one more password. And you don't want to keep passwords.

- **OAuth2** is about **permission**: "this app may read my calendar".
- **OpenID Connect (OIDC)** adds **identity**: "this is asha@gmail.com". Login buttons use OIDC.

| Role | In our case |
|---|---|
| Resource owner | The user |
| Client | Your app |
| Authorization server | Google's login |
| Resource server | An API with the data |

**The authorization code flow:**

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Your app
    participant G as Google
    B->>S: GET /oauth2/authorization/google
    S-->>B: go to Google, with state and code_challenge
    B->>G: user signs in and agrees
    G-->>B: back to /login/oauth2/code/google?code=…
    B->>S: the code
    S->>G: code + client secret + code_verifier
    G-->>S: ID token and access token
    S-->>B: your own session or tokens
```

| Word | Why it exists |
|---|---|
| **code** | Short-lived. The browser sees only this, never the tokens |
| **state** | Random value that comes back. Stops a foreign login from being slipped in |
| **PKCE** (`code_challenge`) | A stolen code is useless without the secret verifier |
| **scope** | What you ask for: `openid email profile` |
| **redirect URI** | Must be registered at Google, letter by letter |

________________________________________________________________________________

## Login with Google

1. In the Google Cloud console make an **OAuth client ID** (web application), with the redirect URI `http://localhost:8080/login/oauth2/code/google`.
2. Add `spring-boot-starter-security-oauth2-client` (called `spring-boot-starter-oauth2-client` before Boot 4).
3. Settings:

```yaml
spring:
  security:
    oauth2:
      client:
        registration:
          google:
            client-id: ${GOOGLE_CLIENT_ID}
            client-secret: ${GOOGLE_CLIENT_SECRET}
            scope: openid,email,profile
```

4. A second chain only for these URLs, and what to do after the login:

```java
@Bean
@Order(1)                                                       // checked before the API chain
SecurityFilterChain googleLogin(HttpSecurity http, AuthenticationSuccessHandler onGoogleLogin) {
    return http
            .securityMatcher("/oauth2/**", "/login/oauth2/**")  // this chain only handles these paths
            .authorizeHttpRequests(auth -> auth.anyRequest().permitAll())
            .oauth2Login(o -> o.successHandler(onGoogleLogin))
            .build();
}

@Bean
AuthenticationSuccessHandler onGoogleLogin(AppUserRepository users, SessionService sessions) {
    return (request, response, authentication) -> {
        OidcUser google = (OidcUser) authentication.getPrincipal();
        AppUser user = users.findByEmailIgnoreCase(google.getEmail())
                .orElseGet(() -> users.save(new AppUser(google.getEmail(), null, Role.CUSTOMER)));
        var issued = sessions.start(user, request.getHeader("User-Agent"));
        response.addHeader(HttpHeaders.SET_COOKIE, ResponseCookie.from("refresh_token", issued.refreshToken())
                .httpOnly(true).secure(true).sameSite("Lax").path("/api/auth").build().toString());
        response.sendRedirect("https://shop.example.com/signed-in");   // the page then calls /api/auth/refresh
    };
}
```

Opening `/oauth2/authorization/google` really answers 302 to `accounts.google.com` with `state`, `nonce` and `code_challenge_method=S256`. Spring adds all of them.

**After Google, the user is a normal user of your app**, with your own tokens. Google's token is only needed if you call Google's APIs.

### Common mistakes

- `redirect_uri_mismatch` → **the URI isn't registered exactly like this.** `http` or `https`, the port and a trailing slash all count. Behind a load balancer Spring may think it's `http`: set `server.forward-headers-strategy=framework` (renamed in Boot 4.2 to `server.request.header.forwarded.strategy`).
- The token in the redirect URL (`?token=…`) → **it ends up in the browser history and in logs.** Use the cookie and let the page call refresh.
- Joining accounts by email without checking → only do it when `email_verified` is true. Otherwise somebody can take over an account.

________________________________________________________________________________

# Part 3: Who May Do What

## Roles and Permissions

**The problem:** `if (role == ADMIN || role == EDITOR || role == MANAGER)` in forty places. Then a new role comes.

- A **role** is who you are: `EDITOR`.
- A **permission** (authority) is one thing you can do: `BOOK_WRITE`.

**Check permissions in the code, give roles to people.** A new role then needs no code change in the controllers.

```java
public enum Permission { BOOK_READ, BOOK_WRITE, BOOK_DELETE, USER_MANAGE }

public enum Role {
    CUSTOMER(BOOK_READ),
    EDITOR(BOOK_READ, BOOK_WRITE),
    ADMIN(BOOK_READ, BOOK_WRITE, BOOK_DELETE, USER_MANAGE);

    private final Set<Permission> permissions;

    Role(Permission... permissions) { this.permissions = Set.of(permissions); }

    /** ROLE_EDITOR + BOOK_READ + BOOK_WRITE */
    public Stream<GrantedAuthority> authorities() {
        return Stream.concat(Stream.of("ROLE_" + name()), permissions.stream().map(Enum::name))
                .map(SimpleGrantedAuthority::new);
    }
}
```

For Spring both are the same: a `GrantedAuthority`, which is only a text. `hasRole("ADMIN")` adds `ROLE_` and looks for `ROLE_ADMIN`.

**Role hierarchy:** "an admin can do everything an editor can":

```java
@Bean
static RoleHierarchy roleHierarchy() {
    return RoleHierarchyImpl.withDefaultRolePrefix()
            .role("ADMIN").implies("EDITOR")
            .role("EDITOR").implies("CUSTOMER").build();
}
```

### Common mistakes

- `.hasRole("ROLE_ADMIN")` in the URL rules → **start-up error**: "ROLE_ADMIN should not start with ROLE_ since ROLE_ is automatically prepended". Use `hasRole("ADMIN")` or `hasAuthority("ROLE_ADMIN")`.
- Your enum is called `Role` and there's a strange compile error → **Spring has an annotation `@Role` too**, and `import ….*` takes the wrong one. Import your class by its name.

________________________________________________________________________________

## Rules on Methods

**The problem:** URL rules are far away from the code. Somebody adds a new endpoint and forgets the rule.

Switch it on with `@EnableMethodSecurity(securedEnabled = true)`, then:

```java
@PostMapping("/api/books")
@PreAuthorize("hasAuthority('BOOK_WRITE')")
String create() { … }

@DeleteMapping("/api/books/{id}")
@Secured("ROLE_ADMIN")
String delete(@PathVariable long id) { … }
```

| Annotation | Can do | On by default |
|---|---|---|
| `@PreAuthorize` | Expressions, also with the method's parameters. **Use this one** | Yes, with `@EnableMethodSecurity` |
| `@PostAuthorize` | Looks at the **result**: `returnObject.ownerId == principal.id` | Yes |
| `@PreFilter`, `@PostFilter` | Remove items from a list | Yes |
| `@Secured` | Only a list of role names | `securedEnabled = true` |
| `@RolesAllowed` | The Java standard, like `@Secured` | `jsr250Enabled = true` |

| | URL rules | Method rules |
|---|---|---|
| Where | One place, all at a glance | Next to the code |
| Know the parameters | Only the path | Everything |
| Also protect calls from jobs and other services | No | Yes |
| Use for | The rough rule: public, signed in, admin area | The exact rule |

**Use both.** URLs as the outer fence, methods for the details.

### Common mistakes

- The annotation does nothing → **`@EnableMethodSecurity` is missing**, or the method is called from inside the same class. It works with a proxy, so a self-call goes around it ([Module 10](10-aspect-oriented-programming.md#the-self-call-trap)).
- `@PostAuthorize` on a method that changes data → **the change has already happened** when the check says no. A transaction around it rolls back, but an email is gone.
- `@PostFilter` on `findAll()` → **loads the whole table** and throws most of it away. Put the condition in the query.

________________________________________________________________________________

## The Owner Rule

**The problem:** an editor may change only their **own** books. A role can't express that.

```java
@Component("bookSecurity")
public class BookSecurity {
    private final BookRepository books;
    BookSecurity(BookRepository books) { this.books = books; }

    public boolean isOwner(long bookId, AppUser user) {
        return books.existsByIdAndOwnerId(bookId, user.getId());
    }
}

@PutMapping("/api/books/{id}")
@PreAuthorize("hasRole('ADMIN') or @bookSecurity.isOwner(#id, principal)")
BookResponse update(@PathVariable long id, …) { … }
```

`@bookSecurity` calls a bean, `#id` is the parameter, `principal` is the signed-in user. Tested: the owner gets 200, for another book the same user gets 403.

**The other way: put it in the query.**

```java
Optional<Order> findByIdAndCustomerId(Long id, Long customerId);    // not yours = not found
```

This can't be forgotten later, and it doesn't tell a stranger that order 6 exists. For private things answer **404**, not 403.

________________________________________________________________________________

# Part 4: Less Code, Better Tests

## The Resource Server Way

**The problem:** your own JWT filter is 60 lines that you must keep correct.

Spring Security has it built in. Add `spring-boot-starter-security-oauth2-resource-server`:

```java
@Bean
SecurityFilterChain api(HttpSecurity http) {
    return http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                    .requestMatchers(HttpMethod.GET, "/api/books/**").permitAll()
                    .anyRequest().authenticated())
            .oauth2ResourceServer(rs -> rs.jwt(Customizer.withDefaults()))     // reads and checks Bearer tokens
            .build();
}

@Bean JwtDecoder jwtDecoder() { return NimbusJwtDecoder.withSecretKey(key).build(); }
@Bean JwtEncoder jwtEncoder() { return NimbusJwtEncoder.withSecretKey(key).build(); }

@Bean
JwtAuthenticationConverter jwtAuthenticationConverter() {       // "roles": ["EDITOR"] -> ROLE_EDITOR
    var roles = new JwtGrantedAuthoritiesConverter();
    roles.setAuthoritiesClaimName("roles");
    roles.setAuthorityPrefix("ROLE_");
    var converter = new JwtAuthenticationConverter();
    converter.setJwtGrantedAuthoritiesConverter(roles);
    return converter;
}
```

Tokens from Google, Keycloak or Auth0 need only one line and no decoder bean:

```yaml
spring.security.oauth2.resourceserver.jwt.issuer-uri: https://login.example.com/realms/shop
```

A broken token gives a standard answer: `401` with `WWW-Authenticate: Bearer error="invalid_token", error_description="… Invalid signature"`.

| | Own filter | Resource server |
|---|---|---|
| Code | Filter + errors + registration | A few lines |
| Public keys, key change | You | Built in |
| Principal | Your `AppUser` | A `Jwt` object (`@AuthenticationPrincipal Jwt jwt`) |
| Learn from it | **Yes** | Use it at work |

**Should you write your own login at all?** For a learning project, yes. In a company look first at Keycloak, Auth0, Cognito or Spring Authorization Server.

________________________________________________________________________________

## Testing Security

Add `spring-boot-starter-security-test`:

```java
@Test @WithMockUser(authorities = "BOOK_WRITE")
void editorCanCreate() {
    assertThat(mvc.post().uri("/api/books").contentType(APPLICATION_JSON).content(json)).hasStatus(201);
}

@Test void anonymousIsStopped() {
    assertThat(mvc.post().uri("/api/books").contentType(APPLICATION_JSON).content(json)).hasStatus(401);
}

// With the resource server
mvc.put().uri("/api/books/3").with(jwt().authorities(new SimpleGrantedAuthority("ROLE_ADMIN")))
```

For each endpoint test **three** cases: nobody, the wrong user, the right user. The second one finds the real holes.

### Common mistakes

- `@WithMockUser` and `@AuthenticationPrincipal AppUser` is `null` → **the mock user is Spring's own `User` class.** Use `.with(user(new AppUser(…)))`.

________________________________________________________________________________

# Part 5: Practice and Revision

## Build It Yourself

1. **Two tokens.** Add refresh tokens to the bookshop, with rotation. Write a test that uses an old token twice and expects all sessions to be gone.
2. **My devices.** `GET /api/me/sessions` and `DELETE /api/me/sessions/{id}`. Make sure nobody can delete somebody else's session.
3. **Two devices at most.** Change the limit, log in on three "devices" (different `User-Agent`) and check which one is out.
4. **Google login.** Make a client ID and let a real Google user in. What happens when the email already exists with a password?
5. **Permissions.** Add a role `SUPPORT` that can read all orders but change nothing. How many lines of controller code did you touch? It should be zero.
6. **A table of rights.** Write a list "endpoint × role → status code", and turn it into one parameterized test.

## Revision Tables

**Annotations and beans of this module**

| Name | One line |
|---|---|
| `@EnableMethodSecurity` | Switches on rules on methods |
| `@PreAuthorize` | Check before the method |
| `@PostAuthorize` | Check the result |
| `@AuthenticationPrincipal` | The signed-in user as a parameter |
| `securityMatcher` | Which URLs a chain is for |
| `@Order` on chains | Which chain is asked first |
| `JwtDecoder` | Checks a token |
| `@WithMockUser` | A pretend user in tests |

**Numbers**

| What | Value |
|---|---|
| Access token | 5 to 15 minutes |
| Refresh token | 7 to 30 days |
| Random token | 32 bytes from `SecureRandom` |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| OAuth2 / OpenID Connect | Permission / identity |
| Access / refresh token | For every request / only to get a new access token |
| Role / permission | Who you are / what you can do |
| `@Secured` / `@PreAuthorize` | Role names / expressions |
| `securityMatcher` / `requestMatchers` | Which chain / which rule inside the chain |
| OAuth2 client / resource server | Sends users to a login / checks tokens that come in |
| Hash for passwords / for tokens | Slow (bcrypt) / fast is fine (SHA-256), tokens are random already |

## Interview Questions

**1. Why two tokens?**

<details>
<summary>Show answer</summary>

The access token goes with every request and is checked without a database, so it must be short-lived. The refresh token lives long, goes only to one endpoint and is stored, so it can be cancelled. You get speed and control.

Review: [Access and Refresh Tokens](#access-and-refresh-tokens)

</details>

**2. What's refresh token rotation and what does it find?**

<details>
<summary>Show answer</summary>

Each refresh token works once and is replaced. If a used token comes back, two people have it. The server then ends all sessions of that user, so the thief is out.

Review: [Rotation](#rotation)

</details>

**3. How do you sign out a user who has a JWT?**

<details>
<summary>Show answer</summary>

You can't cancel the JWT itself. Delete the refresh token, so no new ones come, and keep the access token short. If it must work at once, check a session ID or a block list in Redis on each request.

Review: [Sessions and Devices](#sessions-and-devices)

</details>

**4. Explain the login with Google step by step.**

<details>
<summary>Show answer</summary>

Your app sends the browser to Google with a client ID, a redirect URI, a scope, a state and a PKCE challenge. The user agrees. Google sends the browser back with a short code. Your server swaps the code plus its secret for tokens, reads the user's email from the ID token, finds or creates the user, and gives out its own session.

Review: [OAuth2 and OpenID Connect](#oauth2-and-openid-connect)

</details>

**5. What do `state` and PKCE protect against?**

<details>
<summary>Show answer</summary>

`state` makes sure that the answer belongs to a login this browser started (CSRF). PKCE makes a stolen code useless, because the thief doesn't have the verifier.

Review: [OAuth2 and OpenID Connect](#oauth2-and-openid-connect)

</details>

**6. Where should a web app keep its tokens?**

<details>
<summary>Show answer</summary>

The refresh token in an `HttpOnly`, `Secure`, `SameSite` cookie limited to the auth path, so scripts can't read it. The access token in memory. `localStorage` can be read by any script on the page.

Review: [Where the Client Keeps Tokens](#where-the-client-keeps-tokens)

</details>

**7. Role or authority?**

<details>
<summary>Show answer</summary>

Technically both are a `GrantedAuthority`. A role is a text with the prefix `ROLE_`. In design, a role is a group for people, an authority is one action. Check authorities in the code and map roles to them.

Review: [Roles and Permissions](#roles-and-permissions)

</details>

**8. How do you let users change only their own data?**

<details>
<summary>Show answer</summary>

Either put the owner into the query (`findByIdAndCustomerId`) and answer 404 when nothing is found, or use `@PreAuthorize("@bookSecurity.isOwner(#id, principal)")`.

Review: [The Owner Rule](#the-owner-rule)

</details>

**9. Why does `@PreAuthorize` sometimes do nothing?**

<details>
<summary>Show answer</summary>

`@EnableMethodSecurity` is missing, the object isn't a Spring bean, or the method is called from inside the same class, so the call doesn't go through the proxy.

Review: [Rules on Methods](#rules-on-methods)

</details>

________________________________________________________________________________

**Next:** [Module 7: Testing](07-testing.md) · [Back to the main page](../README.md)
