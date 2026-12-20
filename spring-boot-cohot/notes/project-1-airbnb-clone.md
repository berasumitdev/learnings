# Project 1: Airbnb Clone

> **Created:** December 2026 · **Tested on:** Java 21, Spring Boot 4.2.0, PostgreSQL 17, Flyway 12, Stripe Java 35: the tables, search, holding, paying, expiry, cancelling, refunds, the owner's changes and the price rules.  
> **Not tested:** the real Stripe. I used a fake Stripe server, and webhooks with a correctly calculated signature.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 20: WebFlux and Virtual Threads](20-webflux-and-virtual-threads.md) · **Next:** [Project 2: LinkedIn Clone](project-2-linkedin-clone.md)

**How to read this doc**

A booking site looks like CRUD, and isn't. The hard part is one sentence: **two people want the last room for dates that overlap, one of them pays late, and the payment message comes twice.** This page shows the design and the code for exactly that.

The code is my own version. **Build yours first, then compare.** For the simple parts (login, DTOs, validation) there are links to the modules.

| Live class | Read here |
|---|---|
| 1. Requirements, schema, API design | [What It Must Do](#what-it-must-do), [The Tables](#the-tables), [The API](#the-api) |
| 2. Schema and entities | [The Tables](#the-tables), [Opening the Nights](#opening-the-nights) |
| 3. Hotel manager APIs | [The Owner's Side](#the-owners-side), [Who May Do What](#who-may-do-what) |
| 4. Search and booking | [Step 1: Search](#step-1-search), [Step 2: Hold the Rooms](#step-2-hold-the-rooms) |
| 5. Dynamic pricing and scheduling | [Prices That Change](#prices-that-change), [Step 4: Give Unpaid Rooms Back](#step-4-give-unpaid-rooms-back) |
| 6. Authentication and authorisation | [Who May Do What](#who-may-do-what) |
| 7. Stripe payments and refunds | [Step 3: Payment](#step-3-payment), [Step 5: Cancel and Refund](#step-5-cancel-and-refund) |
| 8. Admin APIs | [The Owner's Side](#the-owners-side), [Reports](#reports) |

## Contents

- **[Part 1: The Design](#part-1-the-design)**
  - [What It Must Do](#what-it-must-do)
  - [The Tables](#the-tables)
  - [The API](#the-api)
- **[Part 2: From Search to Refund](#part-2-from-search-to-refund)**
  - [Opening the Nights](#opening-the-nights)
  - [Step 1: Search](#step-1-search)
  - [Step 2: Hold the Rooms](#step-2-hold-the-rooms)
  - [Step 3: Payment](#step-3-payment)
  - [Step 4: Give Unpaid Rooms Back](#step-4-give-unpaid-rooms-back)
  - [Step 5: Cancel and Refund](#step-5-cancel-and-refund)
- **[Part 3: The Other Side](#part-3-the-other-side)**
  - [The Owner's Side](#the-owners-side)
  - [Prices That Change](#prices-that-change)
  - [Who May Do What](#who-may-do-what)
  - [Reports](#reports)
- **[Part 4: Build It and Talk About It](#part-4-build-it-and-talk-about-it)**
  - [Build Plan](#build-plan)
  - [What to Test](#what-to-test)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: The Design

## What It Must Do

| Guest | Owner | The system |
|---|---|---|
| Search by city, dates, number of rooms | Add hotels and room types | Give back rooms that nobody paid for |
| Book, name the guests, pay | Set prices, close nights | Calculate new prices |
| Cancel and get the money back | See bookings and income | Send refunds |

**Four rules decide the whole design:**

1. A room is never sold twice.
2. While the guest pays, the room is kept, but only for 10 minutes.
3. Money and booking always fit together. No payment without a room or a refund.
4. Any message can come twice, too late, or not at all.

**Parts of the app:** `hotel` (hotels, room types, nights), `search`, `booking`, `payment`, `pricing`, `user`. One app, one database. Nothing here needs [microservices](12-microservices-basics.md#monolith-or-microservices).

________________________________________________________________________________

## The Tables

```mermaid
erDiagram
    USERS ||--o{ HOTELS : owns
    HOTELS ||--o{ ROOM_TYPES : has
    ROOM_TYPES ||--o{ ROOM_NIGHTS : "one row per night"
    USERS ||--o{ BOOKINGS : makes
    ROOM_TYPES ||--o{ BOOKINGS : "is booked in"
    BOOKINGS ||--o{ GUESTS : for
```

**The problem:** "10 double rooms" isn't enough. How many are free on Friday? And for the three nights from Friday?

**The most important decision: one row for one room type on one night.**

```sql
create table room_nights (
    id           bigint generated always as identity primary key,
    room_type_id bigint         not null references room_types,
    city         varchar(100)   not null,                  -- copied from the hotel, so search needs no join
    night        date           not null,
    total        int            not null,                  -- how many rooms of this type exist
    held         int            not null default 0,        -- kept for somebody who's paying
    booked       int            not null default 0,        -- paid
    closed       boolean        not null default false,    -- the owner blocked this night
    price        numeric(10, 2) not null,                  -- for this night
    constraint uq_room_night unique (room_type_id, night),
    constraint never_too_many check (held >= 0 and booked >= 0 and held + booked <= total)
);
create index ix_room_nights_search on room_nights (city, night);
```

Free = `total - held - booked`.

| The other way: calculate from the bookings | One row per night |
|---|---|
| No extra table | Many rows: 100 room types × 365 nights = 36,500. That's nothing for PostgreSQL |
| Search must compare overlapping dates | Search is a simple count |
| A free night has no row, so there's nothing to lock | **The row can be locked** |
| One price | A price for each night |

**The check constraint is the last guard.** If the Java code ever has a bug, the database refuses. I tried to set `booked = total + 1` and got `violates check constraint "never_too_many"`.

```sql
create table bookings (
    id                 bigint primary key,
    user_id            bigint         not null,
    room_type_id       bigint         not null references room_types,
    check_in           date           not null,
    check_out          date           not null,
    rooms              int            not null check (rooms > 0),
    amount             numeric(10, 2) not null,            -- fixed at booking time
    status             varchar(20)    not null,
    expires_at         timestamptz    not null,
    payment_session_id varchar(255) unique,                -- Stripe's payment page
    payment_id         varchar(255),                       -- Stripe's payment, needed for a refund
    refund             numeric(10, 2),                     -- what we owe the guest
    refund_id          varchar(255),                       -- filled when Stripe has sent it
    check (check_out > check_in)
);
create index ix_bookings_waiting on bookings (expires_at) where status in ('HELD', 'PAYMENT_PENDING');
```

The last line is a **partial index**: it contains only the few bookings that are waiting, so the job that looks for them stays fast with millions of old bookings.

### Common mistakes

- Counting the departure day as a night → **10 to 13 January is three nights: 10, 11, 12.** Always write `night >= checkIn and night < checkOut`.
- `double` for money → `0.1 + 0.2` isn't `0.3`. Use `BigDecimal` and `numeric`.
- `LocalDateTime` for check-in → **a night is a date.** A time zone would move it to the day before. Use `LocalDate`.

________________________________________________________________________________

## The API

| Method and path | Who | Does |
|---|---|---|
| `GET /api/hotels/search?city=&checkIn=&checkOut=&rooms=` | All | Search |
| `GET /api/hotels/{id}` | All | Details with room types |
| `POST /api/bookings` | Guest | Hold the rooms |
| `PUT /api/bookings/{id}/guests` | Guest | Names of the people |
| `POST /api/bookings/{id}/payment` | Guest | Get the payment page |
| `POST /api/bookings/{id}/cancel` | Guest | Cancel, refund |
| `GET /api/bookings` | Guest | My bookings |
| `POST /webhooks/stripe` | Stripe | "It's paid" |
| `POST /api/admin/hotels`, `PUT …/{id}` | Owner | Manage hotels |
| `POST /api/admin/hotels/{id}/rooms` | Owner | Add a room type |
| `PATCH /api/admin/rooms/{id}/nights` | Owner | Price or closed, for a range of dates |
| `GET /api/admin/hotels/{id}/report` | Owner | Income |

| Error | Code |
|---|---|
| No room is free any more | 409 |
| Cancelling twice, or a booking that isn't paid | 409 |
| Somebody else's booking | 404 |
| Check-out before check-in | 400 |

How to turn exceptions into these answers: [One Place for All Errors](02-spring-mvc-and-rest-apis.md#one-place-for-all-errors).

________________________________________________________________________________

# Part 2: From Search to Refund

## Opening the Nights

**The problem:** somebody must create the rows, for a year ahead, for every room type, and one new day each night.

One statement does all of it:

```java
/** Makes the missing nights. Nights that are already there stay as they are. */
@Modifying
@Query(value = """
       insert into room_nights (room_type_id, city, night, total, price)
       select r.id, h.city, cast(d as date), r.rooms, r.base_price
       from room_types r
       join hotels h on h.id = r.hotel_id
       cross join generate_series(cast(:from as date), cast(:to as date), interval '1 day') d
       on conflict (room_type_id, night) do nothing
       """, nativeQuery = true)
int openNights(LocalDate from, LocalDate to);
```

`generate_series` makes one row for each day. `on conflict … do nothing` skips what's there, so a nightly job can always ask for the whole next year.

**Tested** with two room types: 365 days made 730 rows, the second run made 0, and one day more made 2.

| Event | What happens to the nights |
|---|---|
| New room type | `openNights` for this type |
| The owner adds a room | `total + 1` for all nights from today |
| The owner removes a room | `total - 1`, and the check constraint refuses it for nights that are sold out. **Good**: the owner must first move those guests |

### Common mistakes

- A loop with 365 × `save()` for each room type → **tens of thousands of statements.** The database can do it in one.

________________________________________________________________________________

## Step 1: Search

**The problem:** a room must be free on **every** night of the stay. Free on two of three nights is worth nothing.

```java
@Query("""
       select n.roomTypeId as roomTypeId, sum(n.price) as totalPrice
       from RoomNight n
       where n.city = :city
         and n.night >= :checkIn and n.night < :checkOut
         and n.closed = false
         and (n.total - n.held - n.booked) >= :rooms
       group by n.roomTypeId
       having count(n) = :nights
       order by sum(n.price)
       """)
List<Offer> search(String city, LocalDate checkIn, LocalDate checkOut, int rooms, long nights);

interface Offer { Long getRoomTypeId(); BigDecimal getTotalPrice(); }
```

The trick is **`having count(n) = :nights`**: take the good nights, count them, and keep the room only if none is missing.

**Tested:**

| Case | Found |
|---|---|
| 3 nights, all free | Room 1 for 9,000, room 2 for 13,500 |
| Somebody took the **middle** night of room 1 | Only room 2 |
| A stay that ends on the day when the other one begins | Room 1 is possible |
| Two of the three nights cost more | The right sum: 3,000 + 4,500 + 4,500 = 12,000 |
| The owner closed one night in between | Not found |

**A search promises nothing.** The room can be gone one second later. That's why the next step checks again.

________________________________________________________________________________

## Step 2: Hold the Rooms

**The problem:** twenty people press "Book" at the same moment.

```java
/** Takes the rooms off the market for 10 minutes. */
@Transactional
public Booking hold(Long userId, Long roomTypeId, LocalDate checkIn, LocalDate checkOut, int rooms) {
    long wanted = ChronoUnit.DAYS.between(checkIn, checkOut);
    List<RoomNight> locked = nights.lockFree(roomTypeId, checkIn, checkOut, rooms);      // select … for update
    if (locked.size() != wanted) {
        throw new NoRoomsException();                       // one night is missing: the whole stay is impossible
    }
    BigDecimal amount = locked.stream().map(RoomNight::getPrice)
            .reduce(BigDecimal.ZERO, BigDecimal::add).multiply(BigDecimal.valueOf(rooms));
    nights.hold(roomTypeId, checkIn, checkOut, rooms);       // held = held + rooms
    return bookings.save(new Booking(userId, roomTypeId, checkIn, checkOut, rooms, amount,
            clock.instant().plus(10, ChronoUnit.MINUTES)));
}
```

```java
@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("""
       select n from RoomNight n
       where n.roomTypeId = :roomTypeId and n.night >= :checkIn and n.night < :checkOut
         and n.closed = false and (n.total - n.held - n.booked) >= :rooms
       order by n.night
       """)
List<RoomNight> lockFree(Long roomTypeId, LocalDate checkIn, LocalDate checkOut, int rooms);
```

**What happens with two buyers:**

```mermaid
sequenceDiagram
    participant A as Asha
    participant D as room_nights
    participant B as Bilal
    A->>D: lock nights 10, 11, 12
    B->>D: lock nights 11, 12, 13
    Note over B,D: waits, because 11 is locked
    A->>D: held + 1, commit
    D-->>B: 11 and 12 aren't free any more
    B->>B: only 1 of 3 nights: NoRoomsException
```

After waiting, PostgreSQL checks the `where` again with the new values. So Bilal doesn't get old numbers.

**`order by n.night` matters.** Without a fixed order one buyer locks night 11 and wants 12, the other has 12 and wants 11, and both wait forever: a [deadlock](11-caching-and-transactions.md#deadlocks).

**Tested:**

| Case | Result |
|---|---|
| 10 buyers at once, 1 room, overlapping dates | 1 held, 9 "no rooms", no other errors |
| 20 buyers at once, 2 rooms, three different start days | 2 held, 18 "no rooms", and never more than 2 on one night |

**Why not `@Version`?** It also works: the second buyer gets an exception and must try again. With many buyers for the same nights, nearly all of them would try again and again. Waiting in line is calmer here. More: [Choosing a Lock](11-caching-and-transactions.md#choosing-a-lock).

### Common mistakes

- The price comes from the browser → **somebody books for 1 rupee.** Always calculate it on the server.
- "Is it free?" in one transaction and "book it" in another → **the gap between them is exactly where rooms are sold twice.**
- A double click on "Book" → two holds. Use an idempotency key from the client, or allow only one open hold per user and room type.

________________________________________________________________________________

## Step 3: Payment

**The problem:** the payment happens at another company. You only hear about it, maybe late, maybe twice.

```mermaid
sequenceDiagram
    participant G as Guest
    participant A as Your app
    participant S as Stripe
    G->>A: book
    A->>A: HELD
    G->>A: pay
    A->>S: make a payment page
    S-->>A: address of the page
    A->>A: PAYMENT_PENDING
    G->>S: card number
    S->>A: webhook "completed" (signed)
    A->>A: CONFIRMED
    S-->>G: back to your site
```

The card number never touches your server. That saves you most of the rules for card data (PCI DSS).

**Making the page:**

```java
public Session createPage(Booking b) throws StripeException {
    var params = SessionCreateParams.builder()
            .setMode(SessionCreateParams.Mode.PAYMENT)
            .setClientReferenceId(b.getId().toString())                    // comes back in the webhook
            .setSuccessUrl("https://stays.example.com/bookings/" + b.getId())
            .setCancelUrl("https://stays.example.com/bookings/" + b.getId() + "/cancelled")
            .addLineItem(LineItem.builder()
                    .setQuantity(1L)
                    .setPriceData(LineItem.PriceData.builder()
                            .setCurrency("inr")
                            .setUnitAmount(inPaise(b.getAmount()))         // 9000.00 rupees = 900000 paise
                            .setProductData(LineItem.PriceData.ProductData.builder()
                                    .setName("Stay from " + b.getCheckIn() + " to " + b.getCheckOut()).build())
                            .build())
                    .build())
            .build();
    return stripe.v1().checkout().sessions().create(params, once("page-" + b.getId()));
}

/** The same key twice = Stripe does it only once and gives the first answer again. */
private static RequestOptions once(String key) { return RequestOptions.builder().setIdempotencyKey(key).build(); }
```

```java
/** No @Transactional here: we don't keep a database connection while we wait for the internet. */
public String start(Long bookingId, Long userId) throws StripeException {
    Booking b = bookings.own(bookingId, userId);
    var page = stripe.createPage(b);
    if (!bookings.paymentStarted(bookingId, page.getId())) {               // the 10 minutes were over
        stripe.closePage(page.getId());
        throw new NoRoomsException();
    }
    return page.getUrl();
}
```

**Hearing that it's paid.** The webhook is the truth, not the success page: the guest can close the browser before it loads, or open its address without paying.

```java
private static final Set<String> PAID = Set.of("checkout.session.completed", "checkout.session.async_payment_succeeded");

@PostMapping("/webhooks/stripe")
ResponseEntity<Void> handle(@RequestBody String body, @RequestHeader("Stripe-Signature") String signature) {
    Event event;
    try {
        event = Webhook.constructEvent(body, signature, secret);           // needs the raw text, byte for byte
    } catch (SignatureVerificationException e) {
        return ResponseEntity.badRequest().build();                        // not from Stripe
    }
    if (PAID.contains(event.getType())) {
        Session session = (Session) event.getDataObjectDeserializer().getObject().orElseThrow();
        if ("paid".equals(session.getPaymentStatus())) {                   // slow methods: first "unpaid", a second event later
            bookings.paid(Long.valueOf(session.getClientReferenceId()), session.getPaymentIntent());
        }
    }
    return ResponseEntity.ok().build();                                    // 2xx, or Stripe sends it again, for up to 3 days
}
```

**The status moves with one atomic update.** This small method protects the whole project:

```java
/** Returns 1 for exactly one caller, 0 for all the others. */
@Modifying(clearAutomatically = true, flushAutomatically = true)
@Query("update Booking b set b.status = :to where b.id = :id and b.status in :from")
int move(Long id, Collection<Booking.Status> from, Booking.Status to);
```

```java
@Transactional
public void paid(Long bookingId, String paymentId) {
    boolean first = bookings.move(bookingId, List.of(HELD, PAYMENT_PENDING), CONFIRMED) == 1;
    Booking b = bookings.findById(bookingId).orElseThrow();
    if (first) {
        b.setPaymentId(paymentId);
        nights.confirm(b.getRoomTypeId(), b.getCheckIn(), b.getCheckOut(), b.getRooms());     // held -> booked
    } else if (b.getStatus() == EXPIRED && b.getPaymentId() == null) {
        b.setPaymentId(paymentId);                                                            // the rooms are gone:
        b.setRefund(b.getAmount());                                                           // we owe the money
    }
}
```

```mermaid
stateDiagram-v2
    [*] --> HELD
    HELD --> PAYMENT_PENDING: payment page made
    PAYMENT_PENDING --> CONFIRMED: webhook
    HELD --> EXPIRED: 10 minutes
    PAYMENT_PENDING --> EXPIRED: 10 minutes
    CONFIRMED --> CANCELLED: guest cancels
```

**Tested:**

| Case | Result |
|---|---|
| Somebody else's booking | 404, Stripe isn't called |
| "Pay" clicked twice | The same page both times |
| "Pay" after the 10 minutes | 409, and the page is closed again |
| Wrong signature | 400, nothing changes |
| "Completed", but `unpaid` | 200, nothing changes yet |
| Then `async_payment_succeeded` | `CONFIRMED`, the night goes from held to booked |
| The same webhook again, or four at once | Nothing happens twice |
| The money comes after the expiry | Still `EXPIRED`, and the booking says: refund 6,000 |

### Common mistakes

- `@RequestBody SomeClass` for the webhook → **the signature never fits**, because the text was changed. Take a `String`.
- The webhook gets 401 or 403 → **allow this path in Spring Security and switch CSRF off for it.** The signature protects it.
- Trusting the success page → **everybody can open that address.** Only show "we're checking your payment" there.
- `completed` means paid → **not always.** With slow methods, like a bank transfer, the status is still `unpaid`.
- A Stripe page lives **at least 30 minutes**, 24 hours if you say nothing, and your hold only 10 → people pay too late. Close the page when the hold ends, and keep the refund as a safety net. The other way: give 30 minutes, and send the same time as `expires_at`.
- `setPaymentId` **after** an update with `clearAutomatically` → **it's lost**, because the object isn't managed any more. Change it before, or load it again.

**To try the real one:** a Stripe account in test mode, `stripe listen --forward-to localhost:8080/webhooks/stripe`, and the card 4242 4242 4242 4242 with any future date.

> **2026 note, for India:** Stripe's docs say that new accounts there are by invitation only. **Razorpay** has a test mode and works the same way: the raw body, a signature in `X-Razorpay-Signature`, and `x-razorpay-event-id` to notice copies. Put your own interface (`PaymentProvider`) in front, and everything else on this page stays as it is.

________________________________________________________________________________

## Step 4: Give Unpaid Rooms Back

**The problem:** the guest closes the browser. The room stays "held" forever.

```java
@Scheduled(fixedDelay = 60_000)
void releaseUnpaid() {
    for (Long id : bookings.findExpired(clock.instant())) {
        if (service.expire(id)) {                                          // its own transaction for each one
            String page = bookings.findById(id).orElseThrow().getPaymentSessionId();
            try {
                if (page != null) stripe.closePage(page);                  // nobody can pay any more
            } catch (StripeException e) {
                log.warn("Page of booking {} not closed. If the guest pays, the money goes back.", id);
            }
        }
    }
}
```

`expire` is the same trick again: `move(id, [HELD, PAYMENT_PENDING], EXPIRED)`, and only who gets a 1 does `held = held - rooms`.

**Payment and job at the same moment?** I let both start together, and in my runs I saw both results: the webhook wins (`CONFIRMED`, the job gets `false`), or the job wins (`EXPIRED`, and the booking gets a refund). Never both. So it's also safe with two copies of the app. A [ShedLock](18-threads-async-and-scheduling.md#one-job-many-copies) only saves double work.

### Common mistakes

- One transaction around the whole loop → **one bad booking rolls back all the others.**
- `Instant.now()` in the code → **you can't test "10 minutes later".** Inject a `Clock`. My test simply moves it forward.

________________________________________________________________________________

## Step 5: Cancel and Refund

```java
@Transactional
public BigDecimal cancel(Long bookingId, Long userId) {
    Booking b = own(bookingId, userId);                                                        // not yours = 404
    if (bookings.move(bookingId, List.of(CONFIRMED), CANCELLED) == 0) {
        throw new NotCancellableException();                                                   // 409, also for a double click
    }
    nights.giveBack(b.getRoomTypeId(), b.getCheckIn(), b.getCheckOut(), b.getRooms());         // booked - rooms
    BigDecimal refund = refundFor(b, LocalDateTime.now(clock));
    bookings.findById(bookingId).orElseThrow().setRefund(refund);                              // a job sends it
    return refund;
}

/** Free until 48 hours before check-in (2 pm), then half, after that nothing. */
static BigDecimal refundFor(Booking b, LocalDateTime now) {
    LocalDateTime arrival = b.getCheckIn().atTime(14, 0);
    if (!now.isAfter(arrival.minusHours(48))) return b.getAmount();
    if (now.isBefore(arrival)) return b.getAmount().divide(BigDecimal.TWO, 2, RoundingMode.HALF_UP);
    return BigDecimal.ZERO;
}
```

**Why doesn't it call Stripe right here?** If Stripe is down, should the guest keep the booking? And if Stripe answers, but then your database fails? So the app only **writes down what it owes**, in the same transaction. A job does the rest, as often as needed:

```java
@Scheduled(fixedDelay = 30_000)
void sendRefunds() {
    for (Booking b : bookings.findRefundsToSend()) {                       // refund > 0 and refund_id is null
        try {
            bookings.markRefunded(b.getId(), stripe.refund(b));            // the key "refund-17" makes a second try safe
        } catch (StripeException e) {
            log.warn("Refund of booking {} failed, next try in 30 seconds", b.getId(), e);
        }
    }
}
```

That's the idea of the [outbox pattern](14-apache-kafka.md#the-outbox-pattern), without Kafka.

**Tested:**

| Case | Result |
|---|---|
| Cancelled in time | All of it: 6,000 |
| Exactly 48 hours before / one minute later | 6,000 / 3,000 |
| After the arrival | 0 |
| Cancelled twice | The second one gets 409 |
| Stripe is down | The booking still says what we owe. The next run sends it, with the same key |
| The job runs once more | No call to Stripe |

### Common mistakes

- Stripe keeps idempotency keys for **at least 24 hours**, then it forgets them → a job that tries again after days could pay twice. Set an alarm for refunds older than an hour.
- The refund rule is only on the website → save it with the booking. Rules change, and the old booking has the old rule.

________________________________________________________________________________

# Part 3: The Other Side

## The Owner's Side

**Change a price or close nights, for a range of dates:**

```java
@Modifying
@Query(value = """
       update room_nights n
       set price = coalesce(:price, n.price), closed = coalesce(:closed, n.closed)
       from room_types r join hotels h on h.id = r.hotel_id
       where n.room_type_id = r.id and r.id = :roomTypeId and h.owner_id = :ownerId
         and n.night between :from and :to
       """, nativeQuery = true)
int change(Long ownerId, Long roomTypeId, LocalDate from, LocalDate to, BigDecimal price, Boolean closed);
```

- `coalesce(:price, n.price)`: if no price was sent, the old one stays.
- **`h.owner_id = :ownerId` is in the query.** Tested: for somebody else's room it changed 0 rows. Then answer 404.
- A closed night only stops **new** bookings. Those who have paid keep their room.

________________________________________________________________________________

## Prices That Change

**The problem:** `if (holiday) … else if (full) … else if …`, longer with every idea of the marketing department.

One rule = one class (**strategy pattern**). Spring injects all of them as a list:

```java
interface PriceRule {
    BigDecimal apply(BigDecimal price, NightFacts facts);
    record NightFacts(LocalDate night, LocalDate today, int total, int taken, BigDecimal ownerFactor, Set<LocalDate> holidays) { }
}

@Component @Order(2)
class OccupancyRule implements PriceRule {
    public BigDecimal apply(BigDecimal price, NightFacts f) {
        double full = f.total() == 0 ? 0 : (double) f.taken() / f.total();
        return full >= 0.8 ? price.multiply(new BigDecimal("1.20")) : price;
    }
}

@Component
class PriceCalculator {
    private final List<PriceRule> rules;                         // all of them, sorted by @Order

    PriceCalculator(List<PriceRule> rules) { this.rules = rules; }

    BigDecimal priceFor(BigDecimal base, PriceRule.NightFacts facts) {
        BigDecimal price = base;
        for (PriceRule rule : rules) price = rule.apply(price, facts);
        return price.setScale(2, RoundingMode.HALF_UP);
    }
}
```

| Order | Rule | Effect |
|---|---|---|
| 1 | The owner's factor | × 0.9, × 1.1 … |
| 2 | 80% of the rooms are taken | + 20% |
| 3 | Less than 7 days to go | + 15% |
| 4 | Holiday | + 25% |

Tested: 1,000 stayed 1,000 without any reason, and became 1,897.50 with all four (1.1 × 1.2 × 1.15 × 1.25). A new rule is a new class. The old ones aren't touched.

**When is it calculated?** A job writes the new prices of the next months into `room_nights.price` once per hour. Search then only reads. If you calculate during the search, you calculate for thousands of nights each time, and sorting by price in SQL doesn't work.

### Common mistakes

- Rounding after each rule → **small errors add up.** Round once, at the end.
- The price changes while the guest is typing → **the amount is fixed when the room is held**, and saved in the booking. Show it once more before paying.

________________________________________________________________________________

## Who May Do What

| Rule | How |
|---|---|
| Admin paths only for owners | `requestMatchers("/api/admin/**").hasRole("HOTEL_MANAGER")` |
| Only **their own** hotel | In the query: `owner_id = :ownerId` |
| Guests see only their bookings | `findByIdAndUserId(id, userId)`, otherwise 404 |
| The webhook has no login | `permitAll`, no CSRF, but a signature |

The second and third are forgotten most often. A role says *what kind* of user it is, not *whose* hotel it is. This mistake has its own name, **IDOR**: you change the 17 in the URL to 18 and see another guest's booking.

Login with JWT: [Module 5](05-spring-security-fundamentals.md). Refresh tokens and roles: [Module 6](06-spring-security-advanced.md). The owner check: [The Owner Rule](06-spring-security-advanced.md#the-owner-rule).

________________________________________________________________________________

## Reports

Let the database add up:

```sql
select count(*) as bookings, coalesce(sum(b.amount), 0) as income, avg(b.amount) as average
from bookings b join room_types r on r.id = b.room_type_id
where r.hotel_id = :hotelId and b.status = 'CONFIRMED' and b.check_in between :from and :to;
```

| Question | Where from |
|---|---|
| Income | `bookings`: the paid ones, minus half-refunded ones |
| How full is the hotel? | `room_nights`: `sum(booked) / sum(total)` |
| Income per available room (RevPAR, what hotels really look at) | Income ÷ `sum(total)` |

`coalesce(…, 0)` because the sum of nothing is `null`, not 0.

Don't load 50,000 bookings into Java to add them up.

________________________________________________________________________________

# Part 4: Build It and Talk About It

## Build Plan

1. Tables with [Flyway](08-deployment-and-cicd.md#flyway), entities, hotels and room types for owners.
2. `openNights`, as a method first, then as a nightly job.
3. Search. Write the test with the missing middle night **first**.
4. Hold, with the test of 20 buyers.
5. Login, roles, "only my own hotel".
6. Payment with Stripe's test mode: page, webhook, expiry.
7. Cancelling and refunds. Switch off your internet once and look what happens.
8. Price rules, hourly job, reports.
9. Docker Compose, deployment, and a README with the two diagrams from this page.

**Make it your own:** other ideas with the same core are cinema seats, doctor appointments, a football ground or a rental car. Then it's your project, not a copy that hundreds of others also have.

**Ideas for later:** reviews only after a stay, a waiting list, photos with a [signed link](project-2-linkedin-clone.md#image-uploads), search on a map.

________________________________________________________________________________

## What to Test

| Test | Kind |
|---|---|
| Refund rules at exactly 48 hours, each price rule | Unit, without Spring |
| Search with a missing, a closed and a neighbour night | Repository, real PostgreSQL |
| 20 buyers at once | Whole app, real PostgreSQL |
| Webhook: wrong signature, twice, too late | Whole app, signature made in the test |
| Stripe down, then up again | Whole app, with a fake server |
| Another user's booking, another owner's hotel | Web layer |

H2 is no help here: its locks work differently. Use [Testcontainers](07-testing.md#testcontainers).

________________________________________________________________________________

## Interview Questions

**1. Tell me about this project.**

<details>
<summary>Show answer</summary>

One minute, the problem first:

*"It's a booking site for hotels. The interesting part is that a room must never be sold twice, although many people book at the same moment and the payment happens at another company. I store one row for each room type and night, and lock those rows while booking. The room is held for ten minutes. A signed webhook confirms it, and a job gives unpaid rooms back. I tested it with twenty buyers at once, with webhooks that come twice or too late, and with Stripe being down."*

Then stop. They'll ask about the part they like.

</details>

**2. How do you prevent double bookings?**

<details>
<summary>Show answer</summary>

One row for each room type and night. When booking, I lock the rows of all nights in a fixed order, check that every night is free, and raise `held`, all in one transaction. A check constraint in the table is the last guard.

Review: [Step 2: Hold the Rooms](#step-2-hold-the-rooms)

</details>

**3. The payment webhook arrives twice. What happens?**

<details>
<summary>Show answer</summary>

Nothing the second time. The status only moves if it's still the expected one, with a single update that returns the number of changed rows. Only the caller who gets a 1 goes on.

Review: [Step 3: Payment](#step-3-payment)

</details>

**4. The guest pays after the 10 minutes. And now?**

<details>
<summary>Show answer</summary>

The booking has expired and the room may be sold. So the webhook writes into the booking that we owe the money, and a job sends the refund. I also close the payment page when the hold ends, so it rarely happens.

Review: [Step 3: Payment](#step-3-payment), [Step 5: Cancel and Refund](#step-5-cancel-and-refund)

</details>

**5. Why don't you call Stripe inside the transaction?**

<details>
<summary>Show answer</summary>

The locked rows and the database connection would wait for the internet. And there's no common rollback: if Stripe has sent the money and then my commit fails, I don't know about it. So I save what I owe, and a job calls Stripe with an idempotency key until it works.

Review: [Step 5: Cancel and Refund](#step-5-cancel-and-refund)

</details>

**6. Why one row per night and not just the bookings?**

<details>
<summary>Show answer</summary>

A free night has no booking, so there would be nothing to lock. With rows I can lock, search with a simple count, and give each night its own price. It costs some storage, which is cheap.

Review: [The Tables](#the-tables)

</details>

**7. How would you make the search fast for a million hotels?**

<details>
<summary>Show answer</summary>

First the index on city and night. Then partitions by month, and a table with the lowest price per hotel and day for the list page, filled by the price job. Popular searches into Redis for a minute. Text and maps into a search engine. The booking itself always checks the real table, so a search result may be a little old.

Review: [Step 1: Search](#step-1-search), [Why Cache](11-caching-and-transactions.md#why-cache)

</details>

**8. What would you do differently today?**

<details>
<summary>Show answer</summary>

Have an honest answer ready, for example: payment pages that live as long as the hold, so nobody pays too late. Cancellation rules stored with each booking. And an alarm for refunds that wait longer than an hour.

Review: [Step 3: Payment](#step-3-payment)

</details>

________________________________________________________________________________

**Next:** [Project 2: LinkedIn Clone](project-2-linkedin-clone.md) · [Back to the main page](../README.md)
