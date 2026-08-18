# Module 17: Kubernetes Advanced

## 1. Introduction to Advanced Kubernetes Concepts
Building upon Kubernetes fundamentals, advanced K8s topics focus on enterprise-grade production readiness, automated scaling, zero-downtime updates, package management, stateful workloads, and cluster security.

---

## 2. Advanced Workloads & Storage

### StatefulSets
Used for stateful applications (e.g., databases like PostgreSQL, MySQL, Redis, Kafka) that require:
- Unique network identifiers (e.g., `pod-0`, `pod-1`).
- Ordered, graceful deployment and scaling.
- Stable persistent storage bound to each replica.

### DaemonSets
Ensures that all (or some) worker nodes run a copy of a Pod (e.g., log collectors like Fluentd/Logstash, monitoring agents like Prometheus Node Exporter).

### PersistentVolumes (PV) & PersistentVolumeClaims (PVC)
- **PV**: Cluster-level storage resource provisioned by an administrator or dynamically via StorageClasses.
- **PVC**: A request for storage by a user/Pod.

---

## 3. Auto-scaling in Kubernetes

### Horizontal Pod Autoscaler (HPA)
Automatically scales the number of Pod replicas based on observed CPU/memory utilization or custom metrics.

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: springboot-app-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: springboot-app
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 75
```

---

## 4. Health Checks: Probes

Kubernetes relies on probes to monitor container health and manage traffic routing or restart failing containers.

```yaml
spec:
  containers:
  - name: springboot-container
    image: springboot-app:1.0
    ports:
    - containerPort: 8080
    # Startup Probe: Verifies application startup before liveness/readiness check
    startupProbe:
      httpGet:
        path: /actuator/health/liveness
        port: 8080
      failureThreshold: 30
      periodSeconds: 10
    # Liveness Probe: Restarts container if health check fails
    livenessProbe:
      httpGet:
        path: /actuator/health/liveness
        port: 8080
      initialDelaySeconds: 15
      periodSeconds: 10
    # Readiness Probe: Routes service traffic only when ready
    readinessProbe:
      httpGet:
        path: /actuator/health/readiness
        port: 8080
      initialDelaySeconds: 10
      periodSeconds: 5
```

---

## 5. Deployment Strategies

### Rolling Update (Default)
Gradually replaces old Pods with new ones without downtime.

```yaml
spec:
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 25%
      maxUnavailable: 25%
```

### Blue/Green & Canary Deployments
- **Blue/Green**: Deploy new version alongside old version; switch Service label selector atomically.
- **Canary**: Direct a small percentage of traffic to the new version before full rollout (using Ingress / Service Mesh like Istio).

---

## 6. Package Management with Helm & Kustomize

### Helm
The package manager for Kubernetes (uses Charts containing templated K8s manifests).

```bash
# Install a chart
helm install my-app ./my-chart

# Upgrade a release
helm upgrade my-app ./my-chart

# Rollback release
helm rollback my-app 1
```

### Kustomize
Template-free customization of Kubernetes YAML manifests using `kustomization.yaml` (built directly into `kubectl -k`).

---

## 7. Security & Governance
- **RBAC (Role-Based Access Control)**: Restricts API access via `Role`, `ClusterRole`, `RoleBinding`, and `ClusterRoleBinding`.
- **Network Policies**: Firewalls at the Pod level controlling ingress/egress traffic.
- **Namespaces**: Logical isolation of resources within the same physical cluster.


In Kubernetes, **Ingress** is an API object that manages **external HTTP and HTTPS access** to services inside your cluster.

Think of it as the **front door** to your Kubernetes applications.

### Without Ingress

If you have three applications:

* App A (Frontend)
* App B (API)
* App C (Admin)

You might expose each one using a separate `LoadBalancer` service:

```
Internet
   |
-----------------------
| LB1 | LB2 | LB3 |
-----------------------
  |     |      |
App A App B App C
```

This works, but:

* You need multiple load balancers (more cost).
* Managing SSL certificates is harder.
* Routing rules are spread across services.

---

### With Ingress

Ingress uses **one load balancer** and routes traffic based on the hostname or URL path.

```
                Internet
                    |
             External Load Balancer
                    |
          Ingress Controller
                    |
      -----------------------------
      |             |             |
   /app          /api        /admin
      |             |             |
 Service A      Service B    Service C
```

For example:

| Request             | Routed to |
| ------------------- | --------- |
| `example.com/`      | Frontend  |
| `example.com/api`   | API       |
| `example.com/admin` | Admin     |

Or using hostnames:

| Host                | Service  |
| ------------------- | -------- |
| `app.example.com`   | Frontend |
| `api.example.com`   | API      |
| `admin.example.com` | Admin    |

---

## Important: Ingress vs Ingress Controller

Many beginners confuse these.

### Ingress

An **Ingress** is just a Kubernetes resource (YAML) that defines routing rules.

Example:

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: app-ingress
spec:
  rules:
  - host: example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: frontend-service
            port:
              number: 80
```

This only describes **what should happen**.

---

### Ingress Controller

An **Ingress Controller** is the software that actually enforces those rules.

Popular controllers include:

* NGINX Ingress Controller
* Traefik
* HAProxy
* Kong
* Cloud-provider controllers (AWS ALB, Google Cloud, Azure)

Without an Ingress Controller, creating an Ingress resource does nothing.

---

## How traffic flows

```
User
  |
DNS (example.com)
  |
Load Balancer
  |
Ingress Controller
  |
Ingress Rules
  |
Kubernetes Service
  |
Pods
```

---

## Example

Suppose you have two services:

```
frontend-service
api-service
```

Ingress:

```yaml
spec:
  rules:
  - host: myapp.com
    http:
      paths:
      - path: /
        backend:
          service:
            name: frontend-service
            port:
              number: 80

      - path: /api
        backend:
          service:
            name: api-service
            port:
              number: 80
```

Requests are routed as:

```
myapp.com/        --> frontend-service
myapp.com/api     --> api-service
```

---

## Features of Ingress

* ✅ URL path-based routing (`/api`, `/login`)
* ✅ Host-based routing (`api.example.com`)
* ✅ SSL/TLS termination (HTTPS)
* ✅ Redirect HTTP → HTTPS
* ✅ Load balancing
* ✅ Rewrite URLs
* ✅ Authentication support (controller-dependent)

---

## Ingress vs Service

| Service                                 | Ingress                           |
| --------------------------------------- | --------------------------------- |
| Exposes Pods                            | Exposes Services                  |
| Works at Layer 4 (TCP/UDP)              | Works at Layer 7 (HTTP/HTTPS)     |
| Routes by IP/Port                       | Routes by Hostname/Path           |
| `LoadBalancer`, `NodePort`, `ClusterIP` | HTTP routing rules                |
| One service per exposure                | One entry point for many services |

---

## When should you use Ingress?

Use Ingress when you:

* Have multiple web applications.
* Want a single public IP or load balancer.
* Need HTTPS termination.
* Want routing based on URLs or hostnames.
* Need features like redirects, rewrites, or authentication.

If you're exposing a non-HTTP protocol (for example, a database using TCP or a DNS server using UDP), Ingress is generally **not** the right choice. In those cases, you would typically use a `Service` of type `LoadBalancer`, `NodePort`, or another networking solution.

---

### Simple analogy

* **Pods** = Employees in different departments.
* **Services** = Reception desks for each department.
* **Ingress** = The building's main receptionist who looks at what a visitor wants and directs them to the correct reception desk.
* **Ingress Controller** = The actual receptionist doing the work based on the instructions (Ingress rules).

So a request to `/api` is sent to the API service, while a request to `/` is sent to the frontend service—all through a single external entry point.
