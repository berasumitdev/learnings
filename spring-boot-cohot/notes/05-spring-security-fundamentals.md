# Module 5: Spring Security Fundamentals

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, Spring Security 7.2, jjwt 0.13.0. The answers and the filter list are real output.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 4: Production Ready Features](04-production-ready-features.md) · **Next:** [Module 6: Spring Security Advanced](06-spring-security-advanced.md)

**How to read this doc**

Spring Security feels like magic because most of it happens before your controller. The whole subject becomes small with one sentence: **it's a chain of filters, and each filter asks one question about the request.** Learn the chain first, then JWT is only one more filter. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 5.1 CSRF, XSS, SQL injection | [SQL Injection](#sql-injection), [XSS](#xss), [CSRF](#csrf), [Other Attacks](#other-attacks) |
| 5.2 Internal working, part 1 | [The Filter Chain](#the-filter-chain), [What You Get Without Any Code](#what-you-get-without-any-code) |
| 5.3 Internal working, part 2, core components | [Who Checks the Password](#who-checks-the-password), [Users in Your Database](#users-in-your-database), [Storing Passwords](#storing-passwords) |
| 5.4 Configuring the SecurityFilterChain | [Writing the Rules](#writing-the-rules), [CORS](#cors) |
| 5.5 Understanding JWT | [What a JWT Is](#what-a-jwt-is) |
| 5.6 Sign-up and login | [Sign-Up and Login](#sign-up-and-login) |
| 5.7 Authenticating requests | [The JWT Filter](#the-jwt-filter) |
| 5.8 Exception handling | [Errors in the Filter Chain](#errors-in-the-filter-chain) |

## Contents

- **[Part 1: What You Defend Against](#part-1-what-you-defend-against)**
  - [SQL Injection](#sql-injection)
  - [XSS](#xss)
  - [CSRF](#csrf)
  - [Other Attacks](#other-attacks)
- **[Part 2: How Spring Security Works](#part-2-how-spring-security-works)**
  - [Two Questions](#two-questions)
  - [The Filter Chain](#the-filter-chain)
  - [What You Get Without Any Code](#what-you-get-without-any-code)
  - [Who Checks the Password](#who-checks-the-password)
- **[Part 3: Setting It Up](#part-3-setting-it-up)**
  - [Writing the Rules](#writing-the-rules)
  - [Users in Your Database](#users-in-your-database)
  - [Storing Passwords](#storing-passwords)
  - [CORS](#cors)
- **[Part 4: Login with JWT](#part-4-login-with-jwt)**
  - [What a JWT Is](#what-a-jwt-is)
  - [Making and Reading Tokens](#making-and-reading-tokens)
  - [Sign-Up and Login](#sign-up-and-login)
  - [The JWT Filter](#the-jwt-filter)
  - [Errors in the Filter Chain](#errors-in-the-filter-chain)
- **[Part 5: Practice and Revision](#part-5-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: What You Defend Against

## SQL Injection

**The problem:** text from a user becomes part of a command.

```java
"select * from users where email = '" + email + "'"
```

Somebody types `' or '1'='1` and the condition is always true. Other text can read or delete whole tables.

**The defence: parameters.** The command and the value travel separately, so a value can never become a command.

```java
@Query("select u from AppUser u where u.email = :email")      // safe
jdbcClient.sql("select * from users where email = :email").param("email", email)   // safe
```

Derived queries and JPQL with parameters are safe. Joining strings is never safe, also not in JPQL or native queries.

### Common mistakes

- `order by " + sortColumn` → **column names can't be parameters.** Compare with a fixed list of allowed names.

________________________________________________________________________________

## XSS

**The problem:** somebody writes a review with the text `<script>send(document.cookie)</script>`. If your page shows it as it is, **their code runs in every reader's browser**, with the reader's login. This is **cross-site scripting**.

| Defence | Who does it |
|---|---|
| Escape text when showing it | React, Angular, Vue and Thymeleaf do it by default |
| Never use `dangerouslySetInnerHTML` or `th:utext` with user text | You |
| `Content-Security-Policy` header: only scripts from my own site | You, once |
| Login cookies with `HttpOnly`, so scripts can't read them | You |

An API that only sends JSON is a small target, but it **stores** the text that a page shows later.

________________________________________________________________________________

## CSRF

**The problem:** you're signed in to your bank. In another tab you open a bad page with a hidden form that sends `POST bank.com/transfer`. **The browser adds the bank's cookies by itself.** The bank sees a signed-in user. This is **cross-site request forgery**.

| How the login travels | Can CSRF happen? |
|---|---|
| Session cookie | **Yes** |
| JWT in the `Authorization` header | **No.** The browser never adds this header by itself |
| JWT in a cookie | **Yes**, it's a cookie like any other |

**The defences:**

- A **CSRF token**: a secret value in the page that a foreign site can't read. Spring Security checks it for every `POST`, `PUT`, `PATCH`, `DELETE` by default.
- **`SameSite` cookies**: `Strict` means the browser never sends the cookie from another site.

```java
.csrf(csrf -> csrf.disable())                 // only when no cookie logs the user in
.csrf(csrf -> csrf.spa())                     // Security 7: for a single-page app with cookies
```

### Common mistakes

- `csrf.disable()` copied into an app with session login → **you opened the door this feature keeps closed.** Say why it's safe before you write it.
- Every `POST` gives 403 in a new project, `GET` works → **that's the CSRF check.**

________________________________________________________________________________

## Other Attacks

| Attack | What happens | Defence |
|---|---|---|
| **Broken object access** (IDOR) | I change `/orders/5` to `/orders/6` and see somebody else's order | Check the **owner**, not only the login. The most common hole in real APIs |
| **Mass assignment** | The client adds `"role": "ADMIN"` to the JSON | DTOs |
| **Brute force** | A million passwords per hour | Rate limit, slow password hash, lock or delay |
| **Credential stuffing** | Passwords leaked from another site | Check against leaked lists, two-factor login |
| **SSRF** | Your server opens a URL the user gave, like an internal address | Allow only known hosts. Boot 4.1 has an `InetAddressFilter` |
| **Secrets in Git** | Keys in `application.yaml` | Environment variables, a secret manager |
| **Old libraries** | A known hole in a dependency | Update. Use Dependabot or OWASP Dependency-Check |

________________________________________________________________________________

# Part 2: How Spring Security Works

## Two Questions

| | Authentication | Authorization |
|---|---|---|
| Question | Who are you? | May you do this? |
| Happens | First | After |
| Fails with | **401** | **403** |
| Example | Wrong password, expired token | A customer opens the admin page |

________________________________________________________________________________

## The Filter Chain

**The problem:** security must run before every controller, and you must not be able to forget it.

```mermaid
flowchart TD
    R["Request"] --> D["DelegatingFilterProxy<br/>a servlet filter that calls a Spring bean"]
    D --> P["FilterChainProxy<br/>picks the first chain that fits the URL"]
    P --> S["SecurityFilterChain<br/>about 13 small filters"]
    S --> C["DispatcherServlet and your controller"]
```

These are the filters of the bookshop API, printed at start-up:

| # | Filter | Its question or job |
|---|---|---|
| 1 | `DisableEncodeUrlFilter` | Never put a session ID into URLs |
| 2 | `WebAsyncManagerIntegrationFilter` | Keep the user in async requests |
| 3 | `SecurityContextHolderFilter` | Put the user of this request in its place, and clean up at the end |
| 4 | `HeaderWriterFilter` | Add safe headers (`X-Content-Type-Options`, HSTS…) |
| 5 | `CorsFilter` | Is this website allowed to call me? |
| 6 | `LogoutFilter` | Is this `/logout`? |
| 7 | **`JwtAuthFilter`** | Mine: is there a valid token? |
| 8 | `RequestCacheAwareFilter` | Continue with the page that was asked for before the login |
| 9 | `SecurityContextHolderAwareRequestFilter` | Makes `request.getUserPrincipal()` work |
| 10 | `AnonymousAuthenticationFilter` | Nobody so far? Then it's "anonymous" |
| 11 | `SessionManagementFilter` | Session rules |
| 12 | `ExceptionTranslationFilter` | Turns security exceptions into 401 and 403 |
| 13 | `AuthorizationFilter` | **Is this user allowed to open this URL?** |

Print your own list with `logging.level.org.springframework.security.web.DefaultSecurityFilterChain=debug`. When something is blocked and you don't know why, use `logging.level.org.springframework.security=trace`. It names the filter that said no.

**Where the user is kept:** the `SecurityContextHolder`. It's bound to the **thread** of the request.

```
SecurityContextHolder → SecurityContext → Authentication
                                            ├── principal      who (your AppUser)
                                            ├── credentials    the password, removed after login
                                            └── authorities    what they may do
```

Get the user in a controller: `@AuthenticationPrincipal AppUser user`.

### Common mistakes

- The user is `null` in an `@Async` method → **another thread, another holder.** See [Module 18](18-threads-async-and-scheduling.md#async-in-spring).
- *"Filters and interceptors are the same here."* → **Security is in filters**, before Spring MVC. Your `@RestControllerAdvice` doesn't see its errors.

________________________________________________________________________________

## What You Get Without Any Code

Add `spring-boot-starter-security` and, with no code at all:

- Every URL needs a login.
- There's one user called `user`, with a password in the start-up log ("Using generated security password: …").
- There's a login page at `/login`, and HTTP Basic works too.
- CSRF protection, session fixation protection and safe headers are on.

With your own `SecurityFilterChain` bean, the rules and the login page are up to you. With your own `UserDetailsService` bean, the generated user is gone.

### Common mistakes

- "I added Security and all my requests are 401" → **that's the plan: closed until you open it.**

________________________________________________________________________________

## Who Checks the Password

**The problem:** password, Google, token, one-time code. How can one system handle them all?

```mermaid
flowchart LR
    A["Email and password"] --> B["AuthenticationManager<br/>(ProviderManager)"]
    B --> C["DaoAuthenticationProvider"]
    C --> D["UserDetailsService<br/>loads the user"]
    C --> E["PasswordEncoder<br/>compares the hash"]
    C --> F["Authentication<br/>signed in, with authorities"]
```

| Part | Job | Do you write it? |
|---|---|---|
| `AuthenticationManager` | Takes a login try, asks its providers one by one | No |
| `AuthenticationProvider` | Knows one way to log in | Only for something special |
| `UserDetailsService` | "Give me the user with this name" | **Yes** |
| `UserDetails` | A user as Spring sees it: name, hash, authorities, locked? | Yes, or use your entity |
| `PasswordEncoder` | Makes and compares hashes | Choose one |
| `Authentication` | Before: the try. After: the proof | No |

### Common mistakes

- A `StackOverflowError` at login → **a circle:** your own service is the `UserDetailsService` and also calls the `AuthenticationManager`. Split them into two classes.

________________________________________________________________________________

# Part 3: Setting It Up

## Writing the Rules

**The problem:** books are public, orders need a login, statistics are for admins.

```java
@Configuration
@EnableMethodSecurity
public class SecurityConfig {

    @Bean
    SecurityFilterChain api(HttpSecurity http, JwtAuthFilter jwtAuthFilter, ProblemAuthHandler problems) {
        return http
                .csrf(csrf -> csrf.disable())                      // safe here: the token is in a header, not a cookie
                .cors(cors -> { })                                 // uses the CorsConfigurationSource bean
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth                // the first matching rule wins
                        .requestMatchers("/api/auth/**", "/error").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/books/**").permitAll()
                        .requestMatchers("/api/admin/**").hasRole("ADMIN")
                        .anyRequest().authenticated())
                .exceptionHandling(e -> e
                        .authenticationEntryPoint(problems)        // 401
                        .accessDeniedHandler(problems))            // 403
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }
}
```

| Pattern | Matches |
|---|---|
| `/api/books` | Exactly this |
| `/api/books/*` | One more part: `/api/books/7` |
| `/api/books/**` | Everything below, also `/api/books` itself |

| Rule | Meaning |
|---|---|
| `permitAll()` | Everybody |
| `authenticated()` | Any signed-in user |
| `hasRole("ADMIN")` | Has the authority `ROLE_ADMIN` |
| `hasAuthority("BOOK_WRITE")` | Has exactly this text |
| `denyAll()` | Nobody |

**Session policy `STATELESS`:** Spring keeps nothing about the user between requests. Each request brings its own proof.

> **2026 note:** Security 7 allows only this lambda style. `authorizeRequests()`, `antMatchers()`, `and()` and `WebSecurityConfigurerAdapter` from older tutorials are gone.

### Common mistakes

- `anyRequest()` before the special rules → **start-up error**, nothing can come after it.
- `/api/**` `permitAll` above `/api/admin/**` `hasRole` → **the first match wins**, so the admin area is open. Put exact rules first.
- `/error` isn't permitted → **a 400 turns into a 401**, because Spring forwards errors to `/error`, and that's a request too.
- *"`permitAll` switches the filters off."* → **No, all filters still run.** A broken token on a public URL can still give 401 if your filter says so.

________________________________________________________________________________

## Users in Your Database

**The problem:** Spring wants a `UserDetails`. You have a `users` table.

```java
@Entity
@Table(name = "users")
public class AppUser implements UserDetails {

    @Id @GeneratedValue(strategy = GenerationType.SEQUENCE)
    private Long id;

    @Column(nullable = false, unique = true)
    private String email;

    private String passwordHash;                       // null for people who only use Google

    @ElementCollection(fetch = FetchType.EAGER)
    @Enumerated(EnumType.STRING)
    private Set<Role> roles = new HashSet<>();

    @Override public String getUsername() { return email; }
    @Override public String getPassword() { return passwordHash; }
    @Override public Collection<? extends GrantedAuthority> getAuthorities() {
        return roles.stream().flatMap(Role::authorities).collect(Collectors.toSet());
    }
}
```

```java
@Bean
UserDetailsService userDetailsService(AppUserRepository users) {
    return email -> users.findByEmailIgnoreCase(email)
            .orElseThrow(() -> new UsernameNotFoundException("No user " + email));
}
```

### Common mistakes

- A table called `user` → **a reserved word in PostgreSQL.** Use `users`.
- Returning this entity as JSON → **it has the password hash.** Use a DTO.
- `Asha@x.com` and `asha@x.com` are two accounts → **save emails in lower case**, and search without case.

________________________________________________________________________________

## Storing Passwords

**The problem:** databases get stolen. Nobody must be able to read the passwords, not even you.

| Way | Verdict |
|---|---|
| Plain text | Never |
| Encrypted | No. Whoever has the key can read all of them |
| SHA-256 | No. Too **fast**: billions of tries per second |
| **bcrypt, Argon2, scrypt** | **Yes.** Slow on purpose, and with a **salt** |

A **salt** is random text mixed into each password, so two users with the same password have different hashes. It's stored inside the hash.

```java
@Bean
PasswordEncoder passwordEncoder() {
    return PasswordEncoderFactories.createDelegatingPasswordEncoder();   // stores {bcrypt}$2a$10$...
}

passwordEncoder.encode("correct horse battery");          // when signing up
passwordEncoder.matches(raw, stored);                     // when logging in
```

The `{bcrypt}` at the front says which method was used. So you can move to a better one later, user by user, at their next login.

### Common mistakes

- Comparing hashes with `equals` → **always false**, because each `encode` uses a new salt. Use `matches`.
- "each password must have a password encoding prefix" (older versions: "There is no PasswordEncoder mapped for the id "null"") → **the stored value has no `{bcrypt}`.** You saved plain text, or the hash comes from a bare `BCryptPasswordEncoder`.
- "password cannot be more than 72 bytes" → **that's bcrypt's limit.** Older versions silently ignored the rest. Limit the length (I use `@Size(max = 64)`).

________________________________________________________________________________

## CORS

**The problem:** your page is on `https://shop.example.com`, your API on `https://api.example.com`. The browser blocks the answer: "blocked by CORS policy".

An **origin** is scheme + host + port. `http://localhost:3000` and `http://localhost:8080` are two origins. By default a page may only read answers from its own origin. **CORS** is how the server says "this other site may read them".

```java
@Bean
CorsConfigurationSource corsConfigurationSource() {
    var config = new CorsConfiguration();
    config.setAllowedOrigins(List.of("https://shop.example.com"));
    config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE"));
    config.setAllowedHeaders(List.of("Authorization", "Content-Type"));
    config.setAllowCredentials(true);                          // needed for the refresh cookie
    var source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/api/**", config);
    return source;
}
```

Before a `POST` with JSON, the browser first sends an `OPTIONS` request, the **preflight**: "may I?" I tested both cases: the right origin gets 200, another one gets 403 "Invalid CORS request".

### Common mistakes

- *"CORS protects my API."* → **No. It protects users, in browsers.** `curl`, Postman and mobile apps ignore it.
- CORS set with `@CrossOrigin`, but it still fails with Security → **the security chain answers the `OPTIONS` request first.** Add `.cors(…)` there.
- `allowedOrigins("*")` with `allowCredentials(true)` → **not allowed**, an exception at runtime. Name the origins.
- "It works in Postman" → **Postman isn't a browser**, so it never checks CORS.

________________________________________________________________________________

# Part 4: Login with JWT

## What a JWT Is

**The problem:** with sessions the server remembers who is signed in. With five servers, all five must know.

A **JWT** (JSON Web Token) turns it around: the **client** carries a signed note, "this is user 1, a customer, valid until 14:15". Any server with the key can check it without asking a database.

```
eyJhbGciOiJIUzI1NiJ9 . eyJzdWIiOiIxIiwicm9sZXMi… . 3x9Kq…
       header                    payload             signature
```

The decoded parts of a real token from the bookshop:

```json
{ "alg": "HS256" }
{ "sub": "1", "roles": ["CUSTOMER"], "iat": 1797686973, "exp": 1797687873 }
```

| Claim | Meaning |
|---|---|
| `sub` | Subject: the user's ID |
| `iat` / `exp` | Made at / valid until (seconds) |
| `iss` / `aud` | Who made it / for whom |
| `jti` | The token's own ID |

**It's signed, not secret.** Anybody can read the payload on jwt.io. But if one letter changes, the signature is wrong.

| | HS256 | RS256 / ES256 |
|---|---|---|
| Keys | One shared secret | A private key signs, a public key checks |
| Who can make tokens | Everybody who can check them | Only the owner of the private key |
| Use | One app | Several services, Google, Keycloak |

| | Session | JWT |
|---|---|---|
| Kept on | The server | The client |
| Sign out at once | Easy, delete it | **Hard.** The token stays valid until `exp` |
| Many servers | Need a shared store (Redis) | Nothing to share |
| Size in each request | Small | Larger |

**That's why access tokens are short** (5 to 15 minutes), and a second, longer **refresh token** gets new ones ([Module 6](06-spring-security-advanced.md#access-and-refresh-tokens)).

### Common mistakes

- Password or private data in the payload → **everybody can read it.**
- *"JWT is safer than sessions."* → **No, it's different.** For one website with one server, a session is simpler and easier to switch off.
- A token with `alg: none` → an old attack. Use a library that fixes the key and the method, and it fails.

________________________________________________________________________________

## Making and Reading Tokens

```java
@Service
public class JwtService {

    private final SecretKey key;
    private final Duration accessTtl;

    public JwtService(@Value("${jwt.secret}") String secret,
                      @Value("${jwt.access-ttl:15m}") Duration accessTtl) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));   // at least 32 bytes
        this.accessTtl = accessTtl;
    }

    public String createAccessToken(AppUser user) {
        Instant now = Instant.now();
        return Jwts.builder()
                .subject(user.getId().toString())
                .claim("roles", user.getRoles().stream().map(Enum::name).toList())
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plus(accessTtl)))
                .signWith(key)
                .compact();
    }

    /** Checks the signature and the expiry. Throws a JwtException if anything is wrong. */
    public Long readUserId(String token) {
        String subject = Jwts.parser().verifyWith(key).build()
                .parseSignedClaims(token).getPayload().getSubject();
        return Long.valueOf(subject);
    }
}
```

Dependencies: `io.jsonwebtoken:jjwt-api`, and with `runtime` scope `jjwt-impl` and `jjwt-jackson`, all 0.13.0. Make a secret with `openssl rand -base64 48` and give it to the app as `JWT_SECRET`.

### Common mistakes

- `WeakKeyException` → **the secret is shorter than 32 bytes.**
- A different secret after each restart → **all users are signed out.** Keep it outside the app.

________________________________________________________________________________

## Sign-Up and Login

```java
public record SignUp(@NotBlank @Email String email, @NotNull @Size(min = 10, max = 64) String password) { }
public record Login(@NotBlank String email, @NotBlank String password) { }
public record TokenResponse(String accessToken) { }

@PostMapping("/signup")
@ResponseStatus(HttpStatus.CREATED)
public void signUp(@Valid @RequestBody SignUp request) {
    if (users.existsByEmailIgnoreCase(request.email()))
        throw new ResponseStatusException(HttpStatus.CONFLICT, "This email is already registered");
    users.save(new AppUser(request.email().toLowerCase(), passwordEncoder.encode(request.password()), Role.CUSTOMER));
}

@PostMapping("/login")
public TokenResponse login(@Valid @RequestBody Login request) {
    Authentication result = authenticationManager.authenticate(      // loads the user, checks the password
            UsernamePasswordAuthenticationToken.unauthenticated(request.email(), request.password()));
    return new TokenResponse(jwtService.createAccessToken((AppUser) result.getPrincipal()));
}
```

You need the manager as a bean:

```java
@Bean
AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) {
    return configuration.getAuthenticationManager();
}
```

**The same answer for both mistakes.** A wrong password and an unknown email both give exactly this:

```json
{ "title": "Unauthorized", "status": 401, "detail": "Email or password is wrong, or the session ended" }
```

Otherwise anybody could find out who has an account. Spring helps: it turns "user not found" into `BadCredentialsException`, and it even hashes a dummy password, so both cases take the same time.

### Common mistakes

- The role comes from the request → **everybody signs up as admin.** Set it on the server.
- No limit on tries → add a rate limit per email and per IP address. The [Redis patterns repo](https://github.com/berasumitdev/redis-design-patterns) has a tested limiter.

________________________________________________________________________________

## The JWT Filter

**The problem:** on each request somebody must read the token and tell Spring who it is.

```java
@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    // constructor with JwtService, AppUserRepository and AuthenticationEntryPoint

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        String header = request.getHeader(HttpHeaders.AUTHORIZATION);
        if (header == null || !header.startsWith("Bearer ")) {
            chain.doFilter(request, response);         // no token: stay anonymous, the rules decide later
            return;
        }
        try {
            Long userId = jwtService.readUserId(header.substring(7));
            AppUser user = users.findById(userId)
                    .orElseThrow(() -> new BadCredentialsException("Unknown user"));
            var authentication = UsernamePasswordAuthenticationToken.authenticated(user, null, user.getAuthorities());
            SecurityContext context = SecurityContextHolder.createEmptyContext();
            context.setAuthentication(authentication);
            SecurityContextHolder.setContext(context);
        } catch (JwtException | AuthenticationException ex) {
            SecurityContextHolder.clearContext();
            entryPoint.commence(request, response, new InsufficientAuthenticationException("Invalid token", ex));
            return;                                    // stop here: don't call the rest of the chain
        }
        chain.doFilter(request, response);
    }
}
```

**Load the user from the database each time?** It costs one query, and a blocked user is out at once. Without it (roles from the token) it's faster, but changes count only when the token ends. Both are fine. Know which one you chose.

**The trap almost every tutorial has.** The filter is a `@Component`, so Boot **also** registers it as a normal servlet filter. It then runs for every URL of the app, outside the security chain too. Switch that off:

```java
@Bean
FilterRegistrationBean<JwtAuthFilter> jwtFilterOnlyInSecurity(JwtAuthFilter filter) {
    var registration = new FilterRegistrationBean<>(filter);
    registration.setEnabled(false);
    return registration;
}
```

**What the bookshop answers** (all tested):

| Request | Answer |
|---|---|
| `GET /api/books`, no token | 200, it's public |
| `GET /api/me`, no token | 401 |
| `GET /api/me`, good token | 200, `asha@example.com` |
| `GET /api/me`, last three letters of the token changed | 401 |
| Customer creates a book | 403 |
| Customer opens `/api/admin/stats` | 403 |

> **There's a shorter way.** Spring Security can do all of this itself as an **OAuth2 resource server**, without your own filter: [Module 6](06-spring-security-advanced.md#the-resource-server-way). Write the filter once to understand it. Use the built-in way at work.

### Common mistakes

- `chain.doFilter` is missing when there's no token → **an empty 200 answer.**
- The client sends its old, expired token with the refresh call → **this filter answers 401 before the refresh runs.** Don't send the header there, or skip `/api/auth/` with `shouldNotFilter`.
- Setting the `Authentication` without authorities → `UsernamePasswordAuthenticationToken.unauthenticated(…)` is **not** signed in. Use `authenticated(…)`.

________________________________________________________________________________

## Errors in the Filter Chain

**The problem:** your error format is in `@RestControllerAdvice`, but filters run before Spring MVC. The client gets an empty 401 or 403.

`ExceptionTranslationFilter` calls one of two handlers. Give it yours:

```java
/** 401 and 403 as the same JSON shape that the rest of the API uses. */
@Component
public class ProblemAuthHandler implements AuthenticationEntryPoint, AccessDeniedHandler {

    private final JsonMapper json;
    public ProblemAuthHandler(JsonMapper json) { this.json = json; }

    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException ex) throws IOException {
        response.setHeader(HttpHeaders.WWW_AUTHENTICATE, "Bearer");
        write(response, HttpStatus.UNAUTHORIZED, "Please sign in");
    }

    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response, AccessDeniedException ex) throws IOException {
        write(response, HttpStatus.FORBIDDEN, "You don't have permission to do this");
    }

    private void write(HttpServletResponse response, HttpStatus status, String detail) throws IOException {
        response.setStatus(status.value());
        response.setContentType(MediaType.APPLICATION_PROBLEM_JSON_VALUE);
        json.writeValue(response.getOutputStream(), ProblemDetail.forStatusAndDetail(status, detail));
    }
}
```

**The other way:** inject the bean named `handlerExceptionResolver` into your filter and call `resolver.resolveException(request, response, null, ex)`. Then your `@RestControllerAdvice` handles the error after all.

| Where it's thrown | Who answers |
|---|---|
| In a filter | `AuthenticationEntryPoint` / `AccessDeniedHandler` |
| In a controller or service | `@RestControllerAdvice` |
| By `@PreAuthorize` on a method | First the advice, if it catches `AccessDeniedException` or `Exception`. Otherwise the handlers above |

### Common mistakes

- `@ExceptionHandler(Exception.class)` answers 500 for a forbidden method call → **it also catches `AccessDeniedException`.** Add a handler for it that returns 403, or throw it again.

________________________________________________________________________________

# Part 5: Practice and Revision

## Build It Yourself

1. **See the default.** Add the security starter to the bookshop without any code. Log in with the generated password. Then print the filter list.
2. **Break in.** Write a search with string joining in a test project and get all rows with `' or '1'='1`. Fix it with a parameter.
3. **Rules.** Books are public to read. Orders need a login. Statistics need an admin. Test each rule with no token, a customer and an admin.
4. **JWT from an empty page.** Sign-up, login, filter, error format. Then paste a token into jwt.io and change the role. What does your API say?
5. **A request log.** A filter that prints method, URL, user ID, status and time. Where in the chain must it be, so that it knows the user?
6. **The owner check.** Make `GET /api/orders/{id}` safe, so that nobody can read other people's orders by changing the number. 404 or 403? Give a reason.

## Revision Tables

**Classes of this module**

| Class | One line |
|---|---|
| `SecurityFilterChain` | The list of filters and rules for some URLs |
| `AuthenticationManager` | "Check this login" |
| `AuthenticationProvider` | Knows one kind of login |
| `UserDetailsService` | Loads a user by name |
| `PasswordEncoder` | `encode` and `matches` |
| `SecurityContextHolder` | The user of the current thread |
| `OncePerRequestFilter` | Base class for your own filter |
| `AuthenticationEntryPoint` / `AccessDeniedHandler` | Writes the 401 / the 403 |

**Numbers**

| What | Value |
|---|---|
| bcrypt strength | 10 by default, each step doubles the time |
| Longest password for bcrypt | 72 bytes |
| HS256 secret | At least 32 bytes |
| Access token | 5 to 15 minutes |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| Authentication / authorization | Who are you / may you |
| XSS / CSRF | Their script runs in your page / their page uses your cookie |
| CSRF / CORS | An attack / a permission for browsers |
| Hash / encrypt | No way back / a key brings it back |
| Signed / encrypted | Can't be changed / can't be read |
| `hasRole("ADMIN")` / `hasAuthority("ADMIN")` | Looks for `ROLE_ADMIN` / looks for `ADMIN` |
| HS256 / RS256 | One secret / a key pair |

## Interview Questions

**1. What happens when a request reaches a Spring Boot app with Spring Security?**

<details>
<summary>Show answer</summary>

The servlet filter `DelegatingFilterProxy` calls `FilterChainProxy`, which picks the first `SecurityFilterChain` that matches the URL. Its filters run in a fixed order: headers, CORS, login or token, anonymous, exception translation, and at the end authorization. Only then does the `DispatcherServlet` call the controller.

Review: [The Filter Chain](#the-filter-chain)

</details>

**2. How does a login with email and password work inside?**

<details>
<summary>Show answer</summary>

The `AuthenticationManager` gets an unauthenticated token. `DaoAuthenticationProvider` loads the user through `UserDetailsService` and compares the password with `PasswordEncoder.matches`. If it fits, it returns an `Authentication` with the authorities.

Review: [Who Checks the Password](#who-checks-the-password)

</details>

**3. When can you disable CSRF protection?**

<details>
<summary>Show answer</summary>

When no cookie signs the user in, for example when the token is in the `Authorization` header. The browser never adds that by itself. With session cookies or a JWT in a cookie, keep the protection.

Review: [CSRF](#csrf)

</details>

**4. Session or JWT?**

<details>
<summary>Show answer</summary>

A session is stored on the server, so signing out works at once, but several servers need a shared store. A JWT is checked without a store, which fits many services and mobile apps, but it stays valid until it expires. Use short access tokens with refresh tokens.

Review: [What a JWT Is](#what-a-jwt-is)

</details>

**5. Is the payload of a JWT secret?**

<details>
<summary>Show answer</summary>

No. It's only Base64, and anybody can read it. The signature only guarantees that it wasn't changed. Never put private data in it.

Review: [What a JWT Is](#what-a-jwt-is)

</details>

**6. Why bcrypt and not SHA-256?**

<details>
<summary>Show answer</summary>

SHA-256 is fast, and a graphics card tries billions per second. bcrypt is slow on purpose, the cost can be raised, and each hash has its own salt, so ready-made tables don't help.

Review: [Storing Passwords](#storing-passwords)

</details>

**7. Why doesn't `@RestControllerAdvice` catch an exception from a filter?**

<details>
<summary>Show answer</summary>

Filters run before the `DispatcherServlet`, and the advice belongs to it. Use an `AuthenticationEntryPoint` and `AccessDeniedHandler`, or hand the exception to the `handlerExceptionResolver` bean.

Review: [Errors in the Filter Chain](#errors-in-the-filter-chain)

</details>

**8. 401 or 403?**

<details>
<summary>Show answer</summary>

401: I don't know who you are, sign in. 403: I know who you are, and you aren't allowed to do this.

Review: [Two Questions](#two-questions)

</details>

**9. Does CORS protect your API?**

<details>
<summary>Show answer</summary>

No. It tells browsers which other websites may read the answers. Other programs ignore it. Your API is protected by authentication and authorization.

Review: [CORS](#cors)

</details>

**10. What's the most common security hole in REST APIs?**

<details>
<summary>Show answer</summary>

Broken object access: the API checks that you're signed in but not that the object is yours. Changing the number in the URL shows other people's data. Check the owner in every query or with `@PreAuthorize`.

Review: [Other Attacks](#other-attacks)

</details>

________________________________________________________________________________

**Next:** [Module 6: Spring Security Advanced](06-spring-security-advanced.md) · [Back to the main page](../README.md)
