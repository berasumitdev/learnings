# Module 17: Advanced Kubernetes

> **Created:** December 2026 · **Tested on:** a real cluster (k3s, Kubernetes 1.37): ConfigMap, Secret, Ingress, autoscaler, network policy, CronJob, rights  
> **Not tested:** Google Cloud (GKE) and the GitHub Actions run itself. The workflow was only checked with `actionlint`.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 16: Kubernetes Basics](16-kubernetes-basics.md) · **Next:** [Module 18: Threads, Async and Scheduling](18-threads-async-and-scheduling.md)

**How to read this doc**

The basics run your app. This module makes it reachable, gives it settings, lets it grow, and puts a new version there after each `git push`. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like as a file?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 17.1 GKE with gcloud | [A Cluster in the Cloud](#a-cluster-in-the-cloud) |
| 17.2 Database with a StatefulSet | [The Database](#the-database) |
| 17.3 Microservices with Kubernetes DNS | [From Eureka to Kubernetes](#from-eureka-to-kubernetes) |
| 17.4 Ingress | [Ingress and Gateway API](#ingress-and-gateway-api) |
| 17.5 ConfigMap and Secrets | [ConfigMap and Secret](#configmap-and-secret) |
| 17.6 CI/CD with GitHub Actions | [CI/CD with GitHub Actions](#cicd-with-github-actions) |
| 17.7 What's next | [Autoscaling](#autoscaling), [Safer Clusters](#safer-clusters) |

## Contents

- **[Part 1: Into the Cloud](#part-1-into-the-cloud)**
  - [A Cluster in the Cloud](#a-cluster-in-the-cloud)
  - [The Database](#the-database)
  - [From Eureka to Kubernetes](#from-eureka-to-kubernetes)
- **[Part 2: Settings and Traffic](#part-2-settings-and-traffic)**
  - [ConfigMap and Secret](#configmap-and-secret)
  - [Ingress and Gateway API](#ingress-and-gateway-api)
- **[Part 3: Running It Every Day](#part-3-running-it-every-day)**
  - [CI/CD with GitHub Actions](#cicd-with-github-actions)
  - [Autoscaling](#autoscaling)
  - [Jobs at Night](#jobs-at-night)
  - [Safer Clusters](#safer-clusters)
  - [Helm, Kustomize, GitOps](#helm-kustomize-gitops)
- **[Part 4: Practice and Revision](#part-4-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: Into the Cloud

## A Cluster in the Cloud

| | Google GKE | Amazon EKS | Azure AKS |
|---|---|---|---|
| Control plane | Run by Google | Run by AWS | Run by Azure |
| No nodes to look after | **Autopilot** | Fargate, Auto Mode | Automatic |
| Images | Artifact Registry | ECR | ACR |

```bash
gcloud auth login
gcloud config set project MY_PROJECT
gcloud container clusters create-auto shop --location=asia-south1            # Autopilot: Google recommends this mode
gcloud container clusters get-credentials shop --location=asia-south1        # now kubectl talks to it
kubectl get nodes
```

| | Autopilot | Standard |
|---|---|---|
| Nodes | Google's business | You choose and update them |
| You pay for | What your Pods ask for (requests) | The nodes, also when they're empty |
| Good for | Nearly everybody | Special hardware, full control |

```bash
# send your image to Google's registry
gcloud artifacts repositories create shop --repository-format=docker --location=asia-south1
gcloud auth configure-docker asia-south1-docker.pkg.dev
docker build -t asia-south1-docker.pkg.dev/MY_PROJECT/shop/bookshop:1.0 .
docker push asia-south1-docker.pkg.dev/MY_PROJECT/shop/bookshop:1.0
```

### Common mistakes

- **The cluster costs money every hour, also while you sleep.** After learning: `gcloud container clusters delete shop --location=asia-south1`. Then look for load balancers and disks that stayed behind, and set a budget alarm before you start.

________________________________________________________________________________

## The Database

The [StatefulSet of Module 16](16-kubernetes-basics.md#statefulsets) also works in the cloud. The StorageClass makes a real disk.

| | In the cluster (StatefulSet) | Managed (Cloud SQL, RDS) |
|---|---|---|
| Price | Less | More |
| Backup, updates, failover | **You** | The provider |
| Good for | Learning, tests | **Production** |

If it must be in the cluster, use an **operator**. It's a program that knows how to run this database: copies, backup, change of the leader.

________________________________________________________________________________

## From Eureka to Kubernetes

**The problem:** the microservices use Eureka and a config server. Kubernetes has both already.

| Spring Cloud | In Kubernetes |
|---|---|
| Eureka | Service + DNS |
| Load balancer in the client (`lb://`) | The Service shares the calls |
| Config server | ConfigMap and Secret |
| API gateway | Stays, if it does more than routing. Else Ingress |
| Resilience4j | **Stays.** Kubernetes doesn't retry for you |
| Zipkin, logs | Stay |

```yaml
# order-service: before  lb://inventory-service   now a normal address
inventory:
  url: http://inventory-service                    # the name of the Service
```

```java
@FeignClient(name = "inventory-service", url = "${inventory.url}")
```

Switch Eureka off with `eureka.client.enabled=false`, in a profile `k8s`.

### Common mistakes

- Both at once → **Eureka gives out Pod addresses** and goes around the Service. Choose one.
- One Pod gets all calls → **an open HTTP connection stays with one Pod** (keep-alive, HTTP/2, gRPC). The Service only chooses when a connection is opened. With gRPC you need balancing in the client or a service mesh.

________________________________________________________________________________

# Part 2: Settings and Traffic

## ConfigMap and Secret

**The problem:** the same image in dev and prod. The settings must come from outside.

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: bookshop-config
data:
  SPRING_PROFILES_ACTIVE: prod
  DB_URL: jdbc:postgresql://postgres:5432/bookshop
---
apiVersion: v1
kind: Secret
metadata:
  name: bookshop-db
type: Opaque
stringData:                      # plain text here, stored as base64
  username: bookshop
  password: change-me
```

```yaml
# in the Deployment
envFrom:
  - configMapRef:
      name: bookshop-config      # every entry becomes an environment variable
env:
  - name: DB_PASSWORD
    valueFrom:
      secretKeyRef: { name: bookshop-db, key: password }
```

| Into the Pod as | New value arrives |
|---|---|
| Environment variable | **Only after a restart:** `kubectl rollout restart deployment/bookshop` |
| File (volume) | After about a minute, by itself. The app must read it again |

**A Secret isn't secret.** I asked for mine and got `Y2hhbmdlLW1l`. That's only base64, everybody can turn it back into `change-me`. It protects against looking over your shoulder, not more. Real protection:

- Only few people and programs may read Secrets (RBAC).
- etcd is encrypted (in GKE it is).
- The values come from a real store: **External Secrets Operator** with Google Secret Manager, AWS Secrets Manager or Vault.

### Common mistakes

- Secret files in Git → **the password is public for everybody with the repository.** Use External Secrets, or Sealed Secrets (encrypted, may be in Git).
- A changed ConfigMap, and nothing happens → **environment variables are read only at the start.** Restart.

________________________________________________________________________________

## Ingress and Gateway API

**The problem:** ten services, and a cloud load balancer for each one costs money ten times. And where does HTTPS happen?

An **Ingress** is one entrance with rules: which host and path go to which Service.

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: bookshop
spec:
  ingressClassName: traefik            # which controller does the work
  tls:
    - hosts: [shop.example.com]
      secretName: shop-tls             # the certificate
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: bookshop
                port:
                  name: http
```

**The file alone does nothing.** An **ingress controller** must run in the cluster and do what it says: Traefik, HAProxy, Contour, or the one of the cloud (GKE brings its own).

> **2026 note: ingress-nginx is retired.** Very many tutorials use it. (Google's own controller on GKE, the class `gce`, is something else and isn't affected.) Since March 2026 it gets **no new versions and no security fixes**. Kubernetes recommends the **Gateway API** or another controller. Its special `nginx.ingress.kubernetes.io/…` annotations don't work in the others. ([Announcement](https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/))

**The Gateway API** is the successor, with two objects instead of one:

```yaml
apiVersion: gateway.networking.k8s.io/v1
kind: Gateway                                        # the door: the platform team owns it
metadata:
  name: public
spec:
  gatewayClassName: gke-l7-global-external-managed   # on GKE. Other clusters have other class names
  listeners:
    - name: http
      protocol: HTTP
      port: 80
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute                                      # the way: each app team owns its own
metadata:
  name: bookshop
spec:
  parentRefs:
    - name: public
  hostnames: ["shop.example.com"]
  rules:
    - matches:
        - path: { type: PathPrefix, value: / }
      backendRefs:
        - { name: bookshop, port: 80, weight: 90 }
        - { name: bookshop-canary, port: 80, weight: 10 }        # 10% of the users test the new version
```

**HTTPS:** **cert-manager** gets free certificates from Let's Encrypt and renews them. On GKE, Google-managed certificates are an alternative.

### Common mistakes

- The Ingress has no address → **no controller, or the wrong class.** `kubectl get ingressclass`.
- 502 or 503 → **the way works, but no Pod is ready.** Look at the Service's endpoints.
- Spring makes `http://` links behind HTTPS → set `server.request.header.forwarded.strategy: framework` (before Boot 4.2: `server.forward-headers-strategy`).

________________________________________________________________________________

# Part 3: Running It Every Day

## CI/CD with GitHub Actions

**The problem:** build, push, `kubectl` from your laptop. Nobody knows what runs where.

```yaml
# .github/workflows/deploy.yaml
name: Build and deploy

on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

env:
  IMAGE: asia-south1-docker.pkg.dev/my-project/shop/bookshop

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: 21
          cache: maven
      - run: ./mvnw -B verify                    # Testcontainers works here: the runner has Docker

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    environment: production                      # can ask a person to approve
    permissions:
      contents: read
      id-token: write                            # lets GitHub prove who it is, so no key file is stored
    steps:
      - uses: actions/checkout@v7
      - uses: google-github-actions/auth@v3
        with:
          workload_identity_provider: ${{ vars.GCP_WIF_PROVIDER }}
          service_account: ${{ vars.GCP_DEPLOYER }}
      - uses: google-github-actions/setup-gcloud@v3
      - run: gcloud auth configure-docker asia-south1-docker.pkg.dev --quiet

      - name: Build and push the image
        run: |
          docker build -t "$IMAGE:$GITHUB_SHA" .
          docker push "$IMAGE:$GITHUB_SHA"

      - uses: google-github-actions/get-gke-credentials@v3
        with:
          cluster_name: shop
          location: asia-south1

      - name: Deploy and wait
        run: |
          kubectl -n bookshop set image deployment/bookshop app="$IMAGE:$GITHUB_SHA"
          kubectl -n bookshop rollout status deployment/bookshop --timeout=180s
```

**Four good ideas in this file:**

1. Pull requests are tested, but **only `main` is deployed**.
2. The tag is the **commit**. You always know which code is running.
3. **No key is stored in GitHub.** GitHub gives a short-lived proof (OIDC), and Google trusts it for this repository. Older tutorials put a JSON key of a service account into the secrets: it works forever, for anybody who gets it.
4. `rollout status` waits. If the new version doesn't get ready, **the job is red**.

### Common mistakes

- The job is green, the app is broken → **`rollout status` is missing.**
- `permissions` missing → the token has more rights than needed, or `id-token` is refused.

________________________________________________________________________________

## Autoscaling

| What grows | Tool | Looks at |
|---|---|---|
| Number of Pods | **HPA** (HorizontalPodAutoscaler) | CPU, memory, own numbers |
| Size of a Pod | VPA | Real use |
| Number of nodes | Cluster autoscaler, Karpenter, Autopilot | Pods that are `Pending` |
| By events, down to 0 | KEDA | Length of a queue, Kafka lag |

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: bookshop
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: bookshop
  minReplicas: 2
  maxReplicas: 6
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70   # percent of the CPU *request*
```

`kubectl get hpa` showed `cpu: 1%/70%` for my sleeping app.

**PodDisruptionBudget:** "at least one must always run", also when a node is being updated.

**What are the right requests?** Watch the real use for a week. Tools like **Goldilocks** or **KRR** suggest values.

### Common mistakes

- `cpu: <unknown>/70%` → **no CPU request in the Deployment**, or the metrics server is missing.
- 20 Pods × 10 connections = 200 → **PostgreSQL allows 100.** More Pods don't help if the database is the limit. Use a pooler (PgBouncer).

________________________________________________________________________________

## Jobs at Night

**The problem:** `@Scheduled` runs in **every** copy. Three Pods send three reports.

```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: nightly-report
spec:
  schedule: "30 2 * * *"
  timeZone: Asia/Kolkata              # without it: the time zone of the cluster, usually UTC
  concurrencyPolicy: Forbid           # don't start while the last one is running
  jobTemplate:
    spec:
      template:
        spec:
          restartPolicy: OnFailure
          containers:
            - name: report
              image: example/bookshop:1.0
              args: ["--spring.main.web-application-type=none", "--job=report"]
```

The other way is a lock in the database: [Scheduled Jobs](18-threads-async-and-scheduling.md#scheduled-jobs).

________________________________________________________________________________

## Safer Clusters

| Rule | How |
|---|---|
| Containers don't run as root | `runAsNonRoot: true` |
| Only the app may talk to the database | **NetworkPolicy** |
| Programs get only the rights they need | **RBAC:** ServiceAccount + Role + RoleBinding |
| A fixed version of every image | Commit tag, scan for holes |
| The app needs rights in the cloud | Workload Identity, no key files |

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: postgres-only-from-app
spec:
  podSelector:
    matchLabels: { app: postgres }
  ingress:
    - from:
        - podSelector:
            matchLabels: { app: bookshop }
      ports:
        - port: 5432
```

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: deployer
rules:
  - apiGroups: ["apps"]
    resources: ["deployments"]
    verbs: ["get", "list", "watch", "patch"]
```

**Tested** with `kubectl auth can-i … --as=system:serviceaccount:bookshop:deployer`: changing deployments `yes`, deleting secrets `no`.

### Common mistakes

- `cluster-admin` for the CI → **whoever gets the pipeline gets everything.**
- A network policy that does nothing → **the network plugin must support it.** Test it.

________________________________________________________________________________

## Helm, Kustomize, GitOps

**The problem:** the same files for dev, test and prod, with small differences.

| Tool | Idea | Good for |
|---|---|---|
| **Kustomize** (in `kubectl apply -k`) | A base + small changes per environment | Your own apps |
| **Helm** | Templates with values, like a package manager | Ready-made software: `helm install kafka …` |
| **Argo CD, Flux** | **GitOps:** the cluster looks into Git and does what's there | Teams |

With GitOps, nobody uses `kubectl apply` by hand. A change is a pull request, and going back is `git revert`. The CI only builds the image and writes the new tag into Git.

________________________________________________________________________________

# Part 4: Practice and Revision

## Build It Yourself

1. **Settings.** Move all settings of the bookshop into a ConfigMap and a Secret. Change one. When does the app see it?
2. **One door.** An Ingress for `shop.localhost`, with `/api/orders` and `/api/inventory` going to two services.
3. **Without Eureka.** Run the microservices with Kubernetes DNS, in a profile `k8s`.
4. **Under load.** An HPA with 50%, then load with `hey` or `k6`. Watch the Pods come and go. How long does it take?
5. **Lock the database.** A network policy. Prove from another Pod that it's closed.
6. **After each push.** GitHub Actions: test, build, deploy. Let a test fail on purpose: nothing may be deployed.
7. **In the cloud, once.** A free trial of a cloud, with a budget alarm. Put it up, look at it, **delete everything**.

## Revision Tables

| Object | One line |
|---|---|
| ConfigMap / Secret | Settings / passwords (only base64!) |
| Ingress | Rules: host and path → Service |
| Gateway + HTTPRoute | Its successor |
| HPA | More or fewer Pods |
| PodDisruptionBudget | At least this many must run |
| CronJob | At a time |
| NetworkPolicy | Who may talk to whom |
| Role + RoleBinding | Who may do what |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| Ingress / ingress controller | The rules / the program that follows them |
| Ingress / LoadBalancer Service | One door for many / one for each |
| base64 / encryption | Another way of writing / protection |
| HPA / cluster autoscaler | Pods / nodes |
| Helm / Kustomize | Templates / base plus changes |
| CI/CD push / GitOps | The pipeline changes the cluster / the cluster gets it from Git |

## Interview Questions

**1. Are Kubernetes Secrets safe?**

<details>
<summary>Show answer</summary>

Not by themselves. They're only base64. Protect them with RBAC, encryption of etcd, and better keep the values in a real secret store, with the External Secrets Operator.

Review: [ConfigMap and Secret](#configmap-and-secret)

</details>

**2. Do you still need Eureka in Kubernetes?**

<details>
<summary>Show answer</summary>

No. A Service has a fixed DNS name and shares the calls between the ready Pods. The same goes for the config server, which ConfigMaps and Secrets can replace. Retry and circuit breaker you still need.

Review: [From Eureka to Kubernetes](#from-eureka-to-kubernetes)

</details>

**3. What's an Ingress, and what's new?**

<details>
<summary>Show answer</summary>

Rules that bring HTTP traffic from outside to Services, by host and path, including HTTPS. A controller does the work. The widely used ingress-nginx was retired in March 2026, and the Gateway API is the successor of Ingress, with separate objects for the door and the routes.

Review: [Ingress and Gateway API](#ingress-and-gateway-api)

</details>

**4. How do you deploy from GitHub without storing a key?**

<details>
<summary>Show answer</summary>

With OpenID Connect. GitHub gives the job a short-lived token that says which repository and branch it is. The cloud trusts this identity and gives temporary rights.

Review: [CI/CD with GitHub Actions](#cicd-with-github-actions)

</details>

**5. The autoscaler shows `<unknown>`. Why?**

<details>
<summary>Show answer</summary>

It calculates percent of the CPU request. Without a request in the Deployment, or without the metrics server, there's no number.

Review: [Autoscaling](#autoscaling)

</details>

**6. A job with `@Scheduled` runs three times with three Pods. What can you do?**

<details>
<summary>Show answer</summary>

A Kubernetes CronJob that starts one container, or a lock in the database such as ShedLock, so only one copy does the work.

Review: [Jobs at Night](#jobs-at-night)

</details>

**7. What is GitOps?**

<details>
<summary>Show answer</summary>

Git describes how the cluster should be. A tool in the cluster, such as Argo CD, compares and corrects it all the time. Changes are pull requests, going back is a revert, and the CI needs no access to the cluster.

Review: [Helm, Kustomize, GitOps](#helm-kustomize-gitops)

</details>

________________________________________________________________________________

**Next:** [Module 18: Threads, Async and Scheduling](18-threads-async-and-scheduling.md) · [Back to the main page](../README.md)
