# Module 15: Docker

> **Created:** December 2026 · **Tested on:** Docker 26, Java 21, Spring Boot 4.2.0. The Dockerfile and the Compose file were built and run, and all sizes and times are measured.  
> **Not tested:** `spring-boot:build-image` and jib  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 14: Apache Kafka](14-apache-kafka.md) · **Next:** [Module 16: Kubernetes Basics](16-kubernetes-basics.md)  
> **Related notes:** [Docker commands and examples](https://github.com/berasumitdev/learnings/blob/main/DOCKER.md)

**How to read this doc**

"It works on my computer" → so we ship the computer. A container holds your app **and everything it needs**: Java, settings, files. The skill in this module is to make the image small, safe and quick to build. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like in code?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 15.1 Introduction | [What a Container Is](#what-a-container-is) |
| 15.2 Installation and commands | [Commands You Need](#commands-you-need), [Volumes and Networks](#volumes-and-networks) |
| 15.3 Dockerfile and Maven plugin | [The First Dockerfile](#the-first-dockerfile), [The Good Dockerfile](#the-good-dockerfile), [Without a Dockerfile](#without-a-dockerfile) |
| 15.4 Docker Compose | [Docker Compose](#docker-compose) |
| 15.5 Dockerize the microservices | [Many Services in Compose](#many-services-in-compose) |

## Contents

- **[Part 1: The Basics](#part-1-the-basics)**
  - [What a Container Is](#what-a-container-is)
  - [Commands You Need](#commands-you-need)
  - [Volumes and Networks](#volumes-and-networks)
- **[Part 2: Your App as an Image](#part-2-your-app-as-an-image)**
  - [The First Dockerfile](#the-first-dockerfile)
  - [The Good Dockerfile](#the-good-dockerfile)
  - [Java in a Container](#java-in-a-container)
  - [Stopping Cleanly](#stopping-cleanly)
  - [Without a Dockerfile](#without-a-dockerfile)
- **[Part 3: Several Containers](#part-3-several-containers)**
  - [Docker Compose](#docker-compose)
  - [Many Services in Compose](#many-services-in-compose)
  - [Images in a Registry](#images-in-a-registry)
- **[Part 4: Practice and Revision](#part-4-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: The Basics

## What a Container Is

**The problem:** the server has Java 17, you need 21. Another app on it needs 11.

| | Virtual machine | Container |
|---|---|---|
| Contains | A whole operating system | Your app + files it needs |
| Shares with others | The hardware | The **kernel** of the host |
| Start | Minutes | Less than a second (plus your app) |
| Size | Gigabytes | Megabytes |

A container is a normal **process** that sees its own files, its own network and its own process list, with limits for memory and CPU.

| Word | Compare with Java |
|---|---|
| **Image** | A class: the template. Never changes |
| **Container** | An object: a running copy |
| **Layer** | One step of the image. Layers are shared and cached |
| **Registry** | Like Maven Central, for images |
| **Tag** | The version: `bookshop:1.0` |

### Common mistakes

- Changing something in a running container → **gone with the container.** Change the image, or use a volume.

________________________________________________________________________________

## Commands You Need

| Command | Does |
|---|---|
| `docker build -t bookshop:1.0 .` | Build an image from the `Dockerfile` here |
| `docker run -d --name shop -p 8080:8080 bookshop:1.0` | Start. `-d` in the background, `-p host:container` |
| `docker ps`, `docker ps -a` | Running ones, all |
| `docker logs -f shop` | Read along |
| `docker exec -it shop sh` | Go inside |
| `docker stop shop`, `docker rm shop` | Stop, delete |
| `docker images`, `docker rmi …` | Images, delete one |
| `docker inspect shop` | Everything about it: address, exit code, settings |
| `docker stats` | Memory and CPU now |
| `docker system df`, `docker system prune` | What takes the space, clean up |

```bash
docker run --rm -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres:17-alpine     # a database in one line
```

| Exit code | Means |
|---|---|
| 0 | Finished normally |
| 1 | Your app ended with an error. Read the log |
| 137 | Killed (`SIGKILL`): out of memory, or too slow to stop |
| 143 | Asked to stop (`SIGTERM`). Normal for `docker stop` |

### Common mistakes

- `docker system prune --volumes` → **deletes data of databases** that aren't running.
- "port is already allocated" → something else uses it. `-p 8081:8080` is enough, inside nothing changes.

________________________________________________________________________________

## Volumes and Networks

**The problem:** the database container is replaced, and all data is gone.

| | Example | Use |
|---|---|---|
| **Volume** | `-v db-data:/var/lib/postgresql/data` | Data of databases. Docker looks after it |
| **Bind mount** | `-v ./config:/app/config` | A folder of your computer, for development |

**Networks:** containers in the same network find each other **by name**. So the URL is `jdbc:postgresql://db:5432/…`, not `localhost`.

### Common mistakes

- `Connection to localhost:5432 refused` from inside a container → **`localhost` is the container itself.** Use the name of the other one.

________________________________________________________________________________

# Part 2: Your App as an Image

## The First Dockerfile

```dockerfile
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

| Line | Does |
|---|---|
| `FROM` | The image you start with |
| `WORKDIR` | Like `cd`, and makes the folder |
| `COPY` | From your computer into the image |
| `RUN` | Run a command **while building** |
| `ENV` | An environment variable |
| `EXPOSE` | Only a note. It opens nothing |
| `ENTRYPOINT` / `CMD` | What runs **at the start** / its default arguments |

It works. But you must build the jar first, and each small change creates and uploads the whole jar again, with all libraries.

________________________________________________________________________________

## The Good Dockerfile

Three ideas: **build inside** (no Java needed on the computer), **two stages** (no source code and no JDK in the result), and **layers** (libraries change rarely, your code changes always).

```dockerfile
# 1. Build stage: has a JDK and the source code. It is thrown away at the end.
FROM eclipse-temurin:21-jdk AS build
WORKDIR /src
COPY mvnw pom.xml ./
COPY .mvn .mvn
RUN ./mvnw -q dependency:go-offline
COPY src src
RUN ./mvnw -q package -DskipTests && cp target/*.jar app.jar \
 && java -Djarmode=tools -jar app.jar extract --layers --destination out

# 2. Run stage: only a JRE and the app.
FROM eclipse-temurin:21-jre
WORKDIR /app
RUN useradd --system --uid 10001 app
COPY --from=build /src/out/dependencies/ ./
COPY --from=build /src/out/spring-boot-loader/ ./
COPY --from=build /src/out/snapshot-dependencies/ ./
COPY --from=build /src/out/application/ ./
USER 10001
EXPOSE 8080
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75"
ENTRYPOINT ["java", "-jar", "app.jar"]
```

```
# .dockerignore
target/
.git/
.idea/
*.iml
.env
```

**Why is `pom.xml` copied before `src`?** Docker keeps each step. If nothing changed in its input, it takes the old result. `pom.xml` rarely changes, so the download of all libraries is skipped. From the first changed step on, everything runs again.

**Measured:**

| | Value |
|---|---|
| First build and start, with all downloads | 3 min 18 s |
| After changing one line of Java | **4.9 s** |
| Image | 374 MB |
| Layer with the libraries | 54.6 MB |
| Layer with my code | **8.4 kB** |

So an update sends 8 kB to the server, not 55 MB.

### Common mistakes

- `COPY . .` as the first step → **every change downloads all libraries again.**
- No `.dockerignore` → **`.env` with your passwords is in the image**, and everybody who can download it can read it.
- A password in `ENV` or `ARG` → **visible with `docker history`**, also if a later step deletes it. Pass secrets at the start.
- `-Djarmode=layertools` from older tutorials → **removed in Boot 4.1.** Now it's `tools`.
- `latest` as the tag → **nobody knows what's running.** Use the version or the Git commit.

________________________________________________________________________________

## Java in a Container

**Memory.** Java sees the container's limit, but uses only **25%** of it for the heap by default. Measured with a limit of 512 MB: 128 MB without the setting, 384 MB with `-XX:MaxRAMPercentage=75`. The rest is for threads, classes and buffers, so don't go to 100.

```bash
docker run -m 512m -e JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75" bookshop:1.0
```

**User.** Without `USER`, the app runs as root. If somebody breaks in, they're root in the container.

**Base image**

| Image | Size | Note |
|---|---|---|
| `…-jdk` | Large | Only for building |
| `…-jre` | Medium | **Good choice** |
| `…-jre-alpine` | Small | Another C library (musl). Rarely, native libraries make trouble |
| Distroless | Small | No shell: safer, but you can't look inside with `exec` |

**Security:** scan images (`docker scout cves bookshop:1.0`, or Trivy) and build again regularly, so that fixes of the base image come in.

________________________________________________________________________________

## Stopping Cleanly

**The problem:** `docker stop` sends `SIGTERM` and waits 10 seconds. Then it kills. Running requests are cut off.

Spring Boot stops cleanly by itself if it **gets the signal**. Whether it does depends on one line. Measured with the same app:

| Start line | Stopped after | Exit code | Clean? |
|---|---|---|---|
| `ENTRYPOINT ["java", "-jar", "app.jar"]` | 0.3 s | 143 | **Yes** |
| `ENTRYPOINT java -jar app.jar` | 10.3 s | 137 | **No, killed** |
| A script with `java -jar app.jar` | 10.3 s | 137 | **No, killed** |
| A script with `exec java -jar app.jar` | 0.3 s | 143 | Yes |

In the bad cases a shell is process number 1. It gets the signal and doesn't pass it on.

**Rule: square brackets, and `exec` in scripts.**

________________________________________________________________________________

## Without a Dockerfile

| Way | Command | Good | Not so good |
|---|---|---|---|
| **Buildpacks** | `./mvnw spring-boot:build-image` | No Dockerfile, good defaults for memory, layers and user | Needs Docker, first build is slow and large |
| **Jib** (from Google) | `./mvnw jib:build` | **No Docker needed**, very fast, good for CI | No `RUN` steps |
| **Dockerfile** | `docker build` | You see and control everything | You must care for it |

All three give a normal image. The course shows the Dockerfile and buildpacks. Know the Dockerfile well, because nearly every project has one somewhere.

________________________________________________________________________________

# Part 3: Several Containers

## Docker Compose

**The problem:** database, Redis, Kafka, app. Four long commands in the right order, for each new colleague.

```yaml
# compose.yaml
services:
  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_DB: bookshop
      POSTGRES_USER: bookshop
      POSTGRES_PASSWORD: ${DB_PASSWORD:-bookshop}          # from the file .env, else "bookshop"
    volumes:
      - db-data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U bookshop -d bookshop"]
      interval: 5s
      timeout: 3s
      retries: 10

  app:
    build: .
    image: example/bookshop:1.0
    depends_on:
      db:
        condition: service_healthy                         # wait until it can really answer
    environment:
      SPRING_PROFILES_ACTIVE: prod
      DB_URL: jdbc:postgresql://db:5432/bookshop           # "db" is the name of the service
      DB_USERNAME: bookshop
      DB_PASSWORD: ${DB_PASSWORD:-bookshop}
    ports:
      - "8080:8080"
    restart: unless-stopped

volumes:
  db-data:
```

| Command | Does |
|---|---|
| `docker compose up -d --build` | Build and start everything |
| `docker compose ps` | State, with health |
| `docker compose logs -f app` | Read along |
| `docker compose exec db psql -U bookshop` | Into the database |
| `docker compose down` | Stop and remove. **Volumes stay** |
| `docker compose down -v` | Also delete the data |

**For development:** put only the database into Compose, run the app in the IDE. With `spring-boot-docker-compose` in the project, Boot starts `compose.yaml` itself and fills in the URL and password.

### Common mistakes

- `depends_on: [db]` without a condition → **it waits for the container, not for the database.** The app starts too early and dies. Use a health check with `service_healthy`.
- The password was changed, but the login fails → **PostgreSQL reads `POSTGRES_PASSWORD` only when the volume is empty.**
- The new code isn't there → **`--build` is missing.**
- `version: "3"` at the top → no longer needed, Compose prints a warning.

________________________________________________________________________________

## Many Services in Compose

For the system of [Module 12](12-microservices-basics.md#the-example-system). I ran exactly this, and it worked: six containers, two copies of inventory that shared the calls, and nothing reachable except the gateway.

```yaml
services:
  discovery:
    image: example/discovery:1.0
    healthcheck:
      test: ["CMD-SHELL", "wget -qO- http://localhost:8761/eureka/apps || exit 1"]
      interval: 5s
      retries: 20

  config:
    image: example/config:1.0
    environment:
      CONFIG_REPO: https://github.com/you/shop-config
    healthcheck:
      test: ["CMD-SHELL", "wget -qO- http://localhost:8888/inventory-service/default || exit 1"]
      interval: 5s
      retries: 20

  inventory:
    image: example/inventory:1.0
    depends_on:
      discovery: { condition: service_healthy }
      config: { condition: service_healthy }
    environment:
      EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://discovery:8761/eureka
      CONFIG_URL: http://config:8888
    deploy:
      replicas: 2                          # two copies. No "ports": only other containers can reach it

  orders:
    image: example/orders:1.0
    depends_on:
      discovery: { condition: service_healthy }
    environment:
      EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://discovery:8761/eureka

  gateway:
    image: example/gateway:1.0
    ports:
      - "8080:8080"                        # the only door
    depends_on:
      discovery: { condition: service_healthy }
    environment:
      EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://discovery:8761/eureka
```

**Three rules:** names instead of `localhost`, everything that differs as an environment variable, and `ports` only for the gateway.

### Common mistakes

- You set `SPRING_CONFIG_IMPORT` to the new address, and the service still asks `localhost:8888` → **an import from outside is added, it doesn't replace the one in the file.** My containers died because of it. Put a variable into the file: `import: configserver:${CONFIG_URL:http://localhost:8888}`.
- The health check says "wget: not found" → **the image hasn't got it.** Look what's in there (`curl`, `wget`, or neither).
- The laptop gets slow → **each Java service took 200 to 300 MB**, 1.6 GB for these six. Set a limit, and start only what you need.

________________________________________________________________________________

## Images in a Registry

```bash
docker login
docker tag bookshop:1.0 your-name/bookshop:1.0
docker push your-name/bookshop:1.0
```

| Registry | For |
|---|---|
| Docker Hub | Public images |
| GitHub Container Registry (`ghcr.io`) | Together with GitHub Actions |
| Amazon ECR, Google Artifact Registry | In that cloud |

**Built on a Mac with an M chip, runs on no server?** (`exec format error`) The processor type is different. Build for the server: `docker build --platform linux/amd64 …`.

________________________________________________________________________________

# Part 4: Practice and Revision

## Build It Yourself

1. **First image.** Write the simple Dockerfile, run it with a PostgreSQL container. Don't use `localhost`.
2. **Better.** Change it to the two-stage version. Note the size and the time of the second build.
3. **Compose.** App + PostgreSQL + Redis. One command after `git clone`, and it runs. Let a friend try.
4. **Stop it.** Put a request that takes 5 seconds in the app, and call `docker stop` in the middle. Does the request finish?
5. **Too little memory.** Run it with `-m 150m`. What's the exit code?
6. **All services.** Put gateway, discovery, orders and inventory into Compose. Only the gateway has a port.

## Revision Tables

**Pairs people mix up**

| Pair | The difference |
|---|---|
| Image / container | Template / running copy |
| `RUN` / `CMD` | While building / at the start |
| `ENTRYPOINT` / `CMD` | The program / its default arguments |
| `COPY` / volume | Part of the image / outside of it |
| `EXPOSE` / `-p` | A note / really opens it |
| `docker stop` / `docker kill` | Asks, then kills / kills at once |
| `down` / `down -v` | Keeps the data / deletes the data |

**Numbers**

| What | Value |
|---|---|
| Heap without settings | 25% of the container's memory |
| `docker stop` waits | 10 s |
| My image, my code layer | 374 MB, 8.4 kB |

## Interview Questions

**1. Container or virtual machine: what's the difference?**

<details>
<summary>Show answer</summary>

A virtual machine has its own operating system on virtual hardware. A container is a process that's separated from others but shares the kernel of the host. So it's smaller and starts faster, but the separation is weaker.

Review: [What a Container Is](#what-a-container-is)

</details>

**2. How do you make the image of a Java app small and quick to build?**

<details>
<summary>Show answer</summary>

Two stages, so only a JRE and the app are in the result. Copy `pom.xml` and load the libraries before copying the source. Split the jar into layers, so that only the thin layer with my code changes. And a `.dockerignore`.

Review: [The Good Dockerfile](#the-good-dockerfile)

</details>

**3. Your container takes 10 seconds to stop, with exit code 137. Why?**

<details>
<summary>Show answer</summary>

Java never got the `SIGTERM`, because a shell is process number 1. Docker waited and killed it. Use the form with square brackets, or `exec` in the start script.

Review: [Stopping Cleanly](#stopping-cleanly)

</details>

**4. The app in Compose can't reach the database on `localhost`. Why?**

<details>
<summary>Show answer</summary>

Inside a container `localhost` is the container itself. In the Compose network, others are found by their service name, for example `db:5432`.

Review: [Volumes and Networks](#volumes-and-networks)

</details>

**5. Is `depends_on` enough to wait for the database?**

<details>
<summary>Show answer</summary>

Only with `condition: service_healthy` and a health check. Alone, it only waits until the container has started, not until PostgreSQL accepts connections.

Review: [Docker Compose](#docker-compose)

</details>

**6. The app has 512 MB, but Java uses only 128 MB for the heap. Why?**

<details>
<summary>Show answer</summary>

The default is a quarter of the container's memory. Set `-XX:MaxRAMPercentage=75` and leave the rest for threads, classes and buffers.

Review: [Java in a Container](#java-in-a-container)

</details>

**7. How do you keep secrets out of images?**

<details>
<summary>Show answer</summary>

Never in the Dockerfile, in `ENV` or in copied files, because every layer can be read. Give them at the start as environment variables or files from a secret store, and put `.env` into `.dockerignore`.

Review: [The Good Dockerfile](#the-good-dockerfile)

</details>

________________________________________________________________________________

**Next:** [Module 16: Kubernetes Basics](16-kubernetes-basics.md) · [Back to the main page](../README.md)
