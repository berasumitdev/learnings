# Module 15: Docker with Spring Boot

## 1. Introduction to Docker
Docker is a platform for containerizing applications, packaging application code, dependencies, and configuration into a single deployable artifact (Container).

### Key Concepts:
- **Dockerfile**: Text document containing all commands to build a Docker image.
- **Docker Image**: Read-only template containing instructions for creating a Docker container.
- **Docker Container**: A runnable instance of a Docker image.
- **Docker Hub**: Container registry to share and pull Docker images.
- **Docker Compose**: Tool for defining and running multi-container Docker applications.

---

## 2. Containerizing a Spring Boot Application

### Creating a `Dockerfile`
```dockerfile
# Use official OpenJDK runtime as base image
FROM eclipse-temurin:17-jdk-alpine

# Set working directory
WORKDIR /app

# Copy JAR file into container
COPY target/*.jar app.jar

# Expose port
EXPOSE 8080

# Run the application
ENTRYPOINT ["java", "-jar", "app.jar"]
```

### Multi-Stage Dockerfile (Optimized)
```dockerfile
# Stage 1: Build JAR using Maven
FROM maven:3.9-eclipse-temurin-17 AS builder
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Minimal Runtime Image
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

---

## 3. Useful Docker Commands

```bash
# Build image from Dockerfile
docker build -t springboot-app:1.0 .

# Run container
docker run -d -p 8080:8080 --name my-springboot-app springboot-app:1.0

# List running containers
docker ps

# View container logs
docker logs -f my-springboot-app

# Stop and remove container
docker stop my-springboot-app
docker rm my-springboot-app
```

---

## 4. Docker Compose for Spring Boot + PostgreSQL / MySQL

### `docker-compose.yml` Example:
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "8080:8080"
    environment:
      - SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/mydb
      - SPRING_DATASOURCE_USERNAME=postgres
      - SPRING_DATASOURCE_PASSWORD=secret
    depends_on:
      - db

  db:
    image: postgres:15-alpine
    container_name: postgres-db
    environment:
      POSTGRES_DB: mydb
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: secret
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

### Running Docker Compose:
```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down
```


maven wrapper pluggin is use to build docker image 

docker compose file use to manage multiple docker container
 multiple container manage easily -- with docker compose  -- it important for micoservice \


db valume get in system if any kind of lost
network
 dependent on