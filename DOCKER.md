# Docker — Terms, Commands & Usage Notes

A practical reference of Docker concepts and commands a software engineer uses daily, plus the conceptual questions that come up in interviews.

---

## 1. Core Concepts

- **Image** → a read-only, layered template (filesystem + metadata) used to create containers. Built from a `Dockerfile`.
- **Container** → a running (or stopped) instance of an image — an isolated process with its own filesystem, network, and process namespace.
- **Dockerfile** → a text file with instructions to build an image (base image, copy files, install deps, set entrypoint, etc).
- **Registry** → a place to store/distribute images (Docker Hub, GitHub Container Registry, AWS ECR, private registries).
- **Layer** → each instruction in a Dockerfile creates a cached, read-only layer; containers add a thin writable layer on top.
- **Volume** → persistent storage that lives outside the container's writable layer, managed by Docker.
- **Bind mount** → maps a host directory/file directly into the container (used heavily in local dev).
- **Network** → virtual network that lets containers talk to each other and/or the outside world.
- **Docker daemon (`dockerd`)** → background service that builds/runs/manages containers; the `docker` CLI talks to it via a socket/API.
- **Docker Compose** → tool/config format (`docker-compose.yml`) to define and run multi-container applications together.

**Image vs Container (classic interview question):**
An image is the class; a container is the instance. Images are immutable; containers have a mutable writable layer on top and get destroyed when removed (data not in a volume is lost).

---

## 2. Installation & Basic Info

```bash
docker --version                 # check Docker CLI version
docker info                      # system-wide info (daemon, containers, images, storage driver)
docker version                   # client + server version
docker system df                 # disk usage by images/containers/volumes
```

---

## 3. Images

```bash
docker images                        # list local images
docker pull nginx:latest             # download image from a registry
docker pull nginx:1.25-alpine        # pull a specific tag (always prefer explicit tags over `latest`)

docker build -t myapp:1.0 .          # build image from Dockerfile in current dir, tag it
docker build -t myapp:1.0 -f Dockerfile.prod .   # use a specific Dockerfile
docker build --no-cache -t myapp:1.0 .           # force rebuild ignoring layer cache

docker tag myapp:1.0 myrepo/myapp:1.0    # add another tag (e.g., before pushing)
docker push myrepo/myapp:1.0             # push image to a registry (must be logged in)
docker login                             # authenticate to Docker Hub / registry
docker login myregistry.com

docker rmi myapp:1.0                 # remove an image
docker image prune                   # remove dangling (untagged) images
docker image prune -a                # remove ALL unused images (not referenced by any container)

docker history myapp:1.0             # show layers of an image and their sizes
docker inspect myapp:1.0             # full metadata (env, entrypoint, layers, config) as JSON
```

---

## 4. Containers — Running & Managing

```bash
docker run nginx                          # run container in foreground, attached
docker run -d nginx                       # run in background (detached)
docker run -it ubuntu bash                # interactive terminal (i=keep stdin open, t=tty)
docker run --rm alpine echo hi            # auto-remove container after it exits (great for one-offs)

docker run -d -p 8080:80 --name web nginx # -p host:container port mapping, --name for a friendly name
docker run -d -e NODE_ENV=production myapp   # set environment variable
docker run -d --env-file .env myapp          # load env vars from a file

docker run -d -v mydata:/var/lib/mysql mysql        # named volume mount
docker run -d -v $(pwd):/app -w /app node npm start # bind mount host dir into container, set workdir

docker ps                    # list running containers
docker ps -a                 # list ALL containers (including stopped)
docker ps -q                 # just container IDs (useful for scripting)

docker stop <container>      # graceful stop (SIGTERM, then SIGKILL after timeout)
docker start <container>     # start a stopped container
docker restart <container>   # stop + start
docker kill <container>      # immediate SIGKILL

docker rm <container>        # remove a stopped container
docker rm -f <container>     # force remove (stops it first)
docker container prune       # remove all stopped containers

docker exec -it <container> bash     # open a shell inside a running container
docker exec <container> ls /app      # run a one-off command inside a running container

docker logs <container>              # view container logs (stdout/stderr)
docker logs -f <container>           # follow logs live (like tail -f)
docker logs --tail 100 <container>   # last 100 lines

docker inspect <container>           # full JSON metadata (IP, mounts, env, config)
docker top <container>               # processes running inside the container
docker stats                         # live CPU/memory/network usage for running containers
docker stats <container>             # for a specific container

docker cp <container>:/app/file.txt ./local.txt   # copy file out of container
docker cp ./local.txt <container>:/app/file.txt   # copy file into container

docker rename <old> <new>            # rename a container
docker pause <container>             # freeze all processes in the container
docker unpause <container>           # resume
```

---

## 5. Dockerfile Essentials

```dockerfile
# Example: Node.js app, multi-stage build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
ENV NODE_ENV=production
EXPOSE 3000
USER node
ENTRYPOINT ["node", "dist/server.js"]
```

| Instruction | Purpose |
|---|---|
| `FROM` | base image to start from |
| `WORKDIR` | sets working directory for subsequent instructions |
| `COPY` | copy files from host into image |
| `ADD` | like `COPY` but also supports URLs and auto-extracts tar archives (prefer `COPY` unless you need those) |
| `RUN` | executes a command at **build time**, creates a new layer |
| `CMD` | default command at **container start** (overridable via `docker run <image> <cmd>`) |
| `ENTRYPOINT` | fixed command at container start (args from `CMD`/CLI are appended, not replaced) |
| `EXPOSE` | documents which port the container listens on (doesn't actually publish it — `-p` does that) |
| `ENV` | set environment variable, persists in the image |
| `ARG` | build-time-only variable (not available in running container) |
| `USER` | drop root, run as a non-root user (security best practice) |
| `VOLUME` | declares a mount point for persistent/external data |
| `HEALTHCHECK` | command Docker runs periodically to determine container health |
| `LABEL` | metadata key-values on the image |

**`CMD` vs `ENTRYPOINT` (classic interview question):**
- `CMD` is a default that's fully replaced if you pass args to `docker run`.
- `ENTRYPOINT` is fixed; anything passed to `docker run` is appended as arguments to it.
- Common pattern: `ENTRYPOINT ["python", "app.py"]` + `CMD ["--port", "8000"]` → default args, but still overridable.

**Multi-stage builds:** use one stage to build/compile (with all dev dependencies) and copy only the final artifacts into a slim final stage — keeps production images small and free of build tools/source.

**Layer caching tip:** copy `package.json`/`requirements.txt` and install dependencies *before* copying the rest of the source code, so dependency layers stay cached when only app code changes.

---

## 6. .dockerignore

Same idea as `.gitignore` — prevents unnecessary/sensitive files from being sent to the build context (speeds up builds, shrinks images, avoids leaking secrets).

```
node_modules
.git
.env
dist
*.log
Dockerfile
.dockerignore
```

---

## 7. Volumes & Data Persistence

```bash
docker volume create mydata
docker volume ls
docker volume inspect mydata
docker volume rm mydata
docker volume prune                  # remove all unused volumes

docker run -d -v mydata:/var/lib/mysql mysql   # named volume (Docker-managed, portable)
docker run -d -v /host/path:/container/path nginx   # bind mount (host-managed, tied to host path)
docker run --tmpfs /app/cache nginx  # tmpfs mount — in-memory, never persisted to disk
```

**Named volume vs bind mount:**
- **Volume** → managed by Docker, stored under `/var/lib/docker/volumes`, portable, preferred for production data (databases, etc).
- **Bind mount** → maps an exact host path, useful for local development (live code reload), but ties the container to the host's filesystem layout.

---

## 8. Networking

```bash
docker network ls
docker network create mynet
docker network inspect mynet
docker network rm mynet

docker run -d --network mynet --name db postgres
docker run -d --network mynet --name api myapi
# containers on the same user-defined network can reach each other by container name (DNS), e.g. api connects to "db:5432"

docker network connect mynet <container>     # attach a running container to a network
docker network disconnect mynet <container>
```

Network drivers:
| Driver | Use case |
|---|---|
| `bridge` (default) | single-host container-to-container communication |
| `host` | container shares host's network namespace directly (no port mapping needed, less isolation) |
| `none` | no networking |
| `overlay` | multi-host networking (Docker Swarm) |

---

## 9. Docker Compose

`docker-compose.yml` example:
```yaml
version: "3.9"
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    depends_on:
      - db
    volumes:
      - .:/app
  db:
    image: postgres:16-alpine
    environment:
      - POSTGRES_PASSWORD=secret
    volumes:
      - dbdata:/var/lib/postgresql/data

volumes:
  dbdata:
```

```bash
docker compose up                # build (if needed) + start all services, foreground
docker compose up -d             # start in detached mode
docker compose up --build        # force rebuild images before starting
docker compose down              # stop and remove containers, networks
docker compose down -v           # also remove volumes (careful — deletes data)

docker compose ps                # list services status
docker compose logs -f           # follow logs of all services
docker compose logs -f web       # follow logs of one service

docker compose exec web bash     # shell into a running service
docker compose restart web       # restart one service
docker compose stop / start      # stop/start without removing containers
docker compose build             # just build images without starting
docker compose config            # validate & print the resolved config
```

(Note: older `docker-compose` (hyphenated, standalone binary) is largely replaced by `docker compose` (space, built into the Docker CLI as a plugin) — same YAML format.)

---

## 10. Cleanup Commands (very commonly needed)

```bash
docker ps -a                       # see what's around before cleaning up
docker container prune             # remove all stopped containers
docker image prune -a              # remove all unused images
docker volume prune                # remove all unused volumes
docker network prune               # remove all unused networks
docker system prune                # remove stopped containers + dangling images + unused networks
docker system prune -a --volumes   # nuke everything unused, including volumes (be careful!)
```

---

## 11. Debugging & Inspection

```bash
docker exec -it <container> sh           # shell in (use `sh` for alpine images, no bash by default)
docker logs --since 10m <container>      # logs from the last 10 minutes
docker events                            # real-time stream of Docker daemon events
docker diff <container>                  # see filesystem changes vs the image (added/changed/deleted files)
docker port <container>                  # show port mappings
docker inspect -f '{{.State.Status}}' <container>   # extract a specific field with Go template
docker inspect -f '{{.NetworkSettings.IPAddress}}' <container>  # get container's internal IP
```

---

## 12. Security & Best Practices

- Don't run containers as root — use `USER` in the Dockerfile.
- Use minimal base images (`alpine`, `distroless`) to shrink attack surface and image size.
- Pin image tags/digests (`node:20.11-alpine` or `@sha256:...`), avoid floating `latest` in production.
- Multi-stage builds → don't ship compilers/build tools/source secrets in the final image.
- Never bake secrets (API keys, passwords) into image layers — use env vars at runtime, secret managers, or Docker/Compose secrets.
- Use `.dockerignore` to keep `.env`, `.git`, and credentials out of the build context.
- Scan images for vulnerabilities: `docker scout` or `trivy image myapp:1.0`.
- Set resource limits in production: `docker run --memory=512m --cpus=1 ...`.
- Use `HEALTHCHECK` so orchestrators (Compose, Swarm, k8s) know when a container is actually ready, not just "running."

---

## 13. Interview-Style Q&A Cheat Sheet

**Q: How is a container different from a VM?**
A VM virtualizes hardware and runs a full guest OS (heavy, slow to boot, strong isolation). A container shares the host OS kernel and isolates processes via Linux namespaces + cgroups (lightweight, fast to start, weaker isolation boundary than a VM).

**Q: What are Linux namespaces and cgroups, and how do they relate to Docker?**
Namespaces give a container its own isolated view of PIDs, network, mounts, hostname, users, etc. Cgroups (control groups) limit and account for resource usage (CPU, memory, I/O). Docker containers = a process (or process tree) confined by namespaces + cgroups, running from a layered image filesystem (via a union filesystem like overlay2).

**Q: Why are Docker images layered, and why does that matter?**
Each Dockerfile instruction creates a new, cacheable, shareable layer. Unchanged layers are reused across builds (faster builds) and across images (less disk usage — e.g., many images sharing the same base layer only store it once).

**Q: What happens to data written inside a container when it's removed?**
It's lost, because it lives in the container's writable layer, which is deleted along with the container. Anything that must persist should be in a volume or bind mount.

**Q: Why use multi-stage builds?**
To keep the final image small and secure — build dependencies, compilers, and source code used only during the build stage never make it into the final runtime image.

**Q: `COPY` vs `ADD`?**
`COPY` is the simple, explicit, preferred choice. `ADD` has extra "magic" (URL fetching, tar auto-extraction) that's rarely needed and can cause surprising behavior — use `COPY` unless you specifically need `ADD`'s features.

**Q: How do containers on the same host talk to each other?**
Via a user-defined bridge network — Docker provides automatic DNS resolution by container name, so `api` can just connect to hostname `db` instead of tracking IPs.

**Q: What's the difference between `docker stop` and `docker kill`?**
`stop` sends `SIGTERM` (graceful shutdown), waits a grace period (default 10s), then sends `SIGKILL` if still running. `kill` sends `SIGKILL` (or a specified signal) immediately, no graceful shutdown.

**Q: How would you debug a container that keeps crashing/restarting?**
`docker logs <container>` and `docker logs --tail 50 <container>` first; `docker inspect` for exit code/state; if it exits too fast to exec into, override the entrypoint (`docker run -it --entrypoint sh myimage`) to poke around manually.

**Q: What's the difference between `docker-compose` and Kubernetes?**
Compose is for defining/running multi-container apps on a **single host** (great for local dev, small deployments). Kubernetes orchestrates containers across a **cluster of machines**, with scheduling, self-healing, scaling, service discovery, rolling updates, etc. — built for production-scale, multi-node environments.

---

## 14. Quick Reference: "I need to..."

| Goal | Command |
|---|---|
| Build an image from Dockerfile | `docker build -t name:tag .` |
| Run a container in background with port mapping | `docker run -d -p 8080:80 --name web nginx` |
| Get a shell inside a running container | `docker exec -it <container> sh` |
| See logs live | `docker logs -f <container>` |
| See running containers | `docker ps` |
| See ALL containers including stopped | `docker ps -a` |
| Stop and remove a container | `docker rm -f <container>` |
| Remove unused images/containers/volumes | `docker system prune -a --volumes` |
| Persist database data across restarts | `-v mydata:/var/lib/postgresql/data` |
| Share code live for local dev | `-v $(pwd):/app` (bind mount) |
| Copy a file out of a container | `docker cp <container>:/path ./local` |
| Start a whole multi-service app | `docker compose up -d` |
| Rebuild after Dockerfile changes | `docker compose up --build` |
| Check container resource usage | `docker stats` |
| Find a container's internal IP | `docker inspect -f '{{.NetworkSettings.IPAddress}}' <container>` |
| Push an image to a registry | `docker tag img user/img:tag && docker push user/img:tag` |
