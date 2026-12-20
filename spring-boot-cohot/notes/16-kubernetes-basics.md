# Module 16: Kubernetes Basics

> **Created:** December 2026 · **Tested on:** a real cluster (k3s, Kubernetes 1.37) with the bookshop app and PostgreSQL 17. All files were applied, and all outputs are real.  
> **Not tested:** Minikube (the course uses it). The files are the same, only the start is different.  
> **Main page:** [Spring Boot: Complete Study Notes](../README.md) · **Before:** [Module 15: Docker](15-docker.md) · **Next:** [Module 17: Advanced Kubernetes](17-kubernetes-advanced.md)

**How to read this doc**

You don't tell Kubernetes what to **do**. You tell it how things should **be**: "two copies of this image, always." It compares this wish with the reality, all the time, and repairs the difference. If you keep this in mind, the rest is only names. Each topic answers:

1. **What problem does it solve?**
2. **How does it work?**
3. **What does it look like as a file?**
4. **What goes wrong?** (Common mistakes)

| Lecture | Read here |
|---|---|
| 16.1 Introduction | [Why Kubernetes](#why-kubernetes), [The Parts of a Cluster](#the-parts-of-a-cluster) |
| 16.2 Minikube | [A Cluster on Your Laptop](#a-cluster-on-your-laptop), [kubectl](#kubectl) |
| 16.3 Pods, Namespace, Deployment, ReplicaSet | [Pods](#pods), [Deployments](#deployments), [Updating and Going Back](#updating-and-going-back), [Health Checks](#health-checks), [CPU and Memory](#cpu-and-memory) |
| 16.4 Services | [Services](#services) |
| 16.5 PV and PVC | [Storage](#storage) |
| 16.6 StatefulSet | [StatefulSets](#statefulsets) |

## Contents

- **[Part 1: The Idea](#part-1-the-idea)**
  - [Why Kubernetes](#why-kubernetes)
  - [The Parts of a Cluster](#the-parts-of-a-cluster)
  - [A Cluster on Your Laptop](#a-cluster-on-your-laptop)
  - [kubectl](#kubectl)
- **[Part 2: Running an App](#part-2-running-an-app)**
  - [Pods](#pods)
  - [Deployments](#deployments)
  - [Updating and Going Back](#updating-and-going-back)
  - [Health Checks](#health-checks)
  - [CPU and Memory](#cpu-and-memory)
  - [Services](#services)
- **[Part 3: Keeping Data](#part-3-keeping-data)**
  - [Storage](#storage)
  - [StatefulSets](#statefulsets)
- **[Part 4: Finding Errors](#part-4-finding-errors)**
  - [What Does This Status Mean?](#what-does-this-status-mean)
- **[Part 5: Practice and Revision](#part-5-practice-and-revision)**
  - [Build It Yourself](#build-it-yourself)
  - [Revision Tables](#revision-tables)
  - [Interview Questions](#interview-questions)

________________________________________________________________________________

# Part 1: The Idea

## Why Kubernetes

**The problem:** Compose runs containers on **one** computer. What if it's full? What if it dies? Who starts the container again at 3 in the morning? How do you update without a break?

| You want | Kubernetes |
|---|---|
| It runs again after a crash | By itself |
| More copies | Change one number |
| Update without a break | One copy after the other |
| Back to the old version | One command |
| Copies find each other | A name in DNS |
| A server dies | The copies start on another one |

**Do you need it?** One app and a database: no. Beanstalk, Cloud Run, ECS or a small server are cheaper and simpler. Many services and several teams: yes.

________________________________________________________________________________

## The Parts of a Cluster

```mermaid
flowchart TB
    K["kubectl / CI"] --> A
    subgraph CP["Control plane: the brain"]
        A["API server<br/>the only door"]
        E[("etcd<br/>the wishes")]
        S["Scheduler<br/>which node?"]
        C["Controllers<br/>compare and repair"]
        A --- E
        A --- S
        A --- C
    end
    A --> N1
    A --> N2
    subgraph N1["Node 1"]
        K1["kubelet"] --> P1["Pod"]
        K1 --> P2["Pod"]
    end
    subgraph N2["Node 2"]
        K2["kubelet"] --> P3["Pod"]
    end
```

| Part | Job |
|---|---|
| **API server** | Everybody talks only to it |
| **etcd** | The database with all wishes and states |
| **Scheduler** | Finds a node with enough room for a new Pod |
| **Controllers** | "There should be 2, there's 1" → start one |
| **Node** | A computer that runs containers |
| **kubelet** | The worker on each node: starts containers, checks their health |
| **kube-proxy** | Network rules, so that Services work |

In the cloud (GKE, EKS, AKS) the provider runs the control plane for you.

________________________________________________________________________________

## A Cluster on Your Laptop

| Tool | Start | Note |
|---|---|---|
| **Minikube** | `minikube start` | The classic, with many add-ons |
| kind | `kind create cluster` | Runs in Docker, good for CI |
| k3d / k3s | `k3d cluster create` | Small and fast. I used k3s |
| Docker Desktop | A check box | Easy |

**Your own image isn't found?** The cluster doesn't see the images of your Docker. Load them: `minikube image load example/bookshop:1.0` or `kind load docker-image …`.

________________________________________________________________________________

## kubectl

| Command | Does |
|---|---|
| `kubectl apply -f k8s/` | Send your wishes. **Use files, not single commands** |
| `kubectl get pods` (`-o wide`, `-w`) | List (with node and IP, live) |
| `kubectl describe pod NAME` | Everything, and at the end the **events**. Look here first |
| `kubectl logs NAME` (`-f`, `--previous`) | Log (live, of the crashed one before) |
| `kubectl exec -it NAME -- sh` | Go inside |
| `kubectl port-forward svc/bookshop 8080:80` | Reach it from the laptop |
| `kubectl delete -f k8s/` | Remove it all |
| `kubectl explain deployment.spec.strategy` | The manual |

**A namespace** is a folder with its own names and limits: `bookshop-dev`, `bookshop-prod`.

```bash
kubectl create namespace bookshop
kubectl config set-context --current --namespace=bookshop       # so you don't write -n each time
```

**Every file has the same four parts:**

```yaml
apiVersion: apps/v1          # which version of the API
kind: Deployment             # what
metadata:                    # name, namespace, labels
  name: bookshop
spec:                        # the wish
  …
```

**Labels** are small stickers (`app: bookshop`). **Selectors** look for them. That's how a Service finds its Pods.

### Common mistakes

- "No resources found in default namespace" → **wrong namespace.** Add `-n bookshop`.
- You're changing production without knowing → **look first:** `kubectl config current-context`.

________________________________________________________________________________

# Part 2: Running an App

## Pods

A **Pod** is the smallest thing Kubernetes runs: one container, rarely two or three that belong very closely together (**sidecar**, for example a log collector). They share one IP address.

**Pods are cattle, not pets.** They die and are replaced, with a new name and a new IP. So never build on one of them, and never create one by hand: nobody would start it again.

________________________________________________________________________________

## Deployments

**The problem:** keep two copies running, always, and replace them carefully for a new version.

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: bookshop
  namespace: bookshop
spec:
  replicas: 2
  selector:
    matchLabels:
      app: bookshop              # must match the labels in the template
  strategy:
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0          # never fewer Pods than asked for
  template:                      # this is the Pod
    metadata:
      labels:
        app: bookshop
    spec:
      terminationGracePeriodSeconds: 45
      securityContext:
        runAsNonRoot: true
        runAsUser: 10001
      containers:
        - name: app
          image: example/bookshop:1.0
          ports:
            - name: http
              containerPort: 8080
          resources:
            requests: { cpu: 250m, memory: 384Mi }
            limits: { memory: 512Mi }
          startupProbe:          # gives a slow JVM up to 150 s, then the other probes begin
            httpGet: { path: /actuator/health/liveness, port: http }
            periodSeconds: 5
            failureThreshold: 30
          readinessProbe:        # fails -> no traffic
            httpGet: { path: /actuator/health/readiness, port: http }
            periodSeconds: 5
          livenessProbe:         # fails -> restart
            httpGet: { path: /actuator/health/liveness, port: http }
            periodSeconds: 10
          lifecycle:
            preStop:
              sleep:
                seconds: 5       # let the Service stop sending traffic first
```

```mermaid
flowchart LR
    D["Deployment<br/>versions, updates"] --> R1["ReplicaSet<br/>version 1.1: 2 Pods"]
    D --> R0["ReplicaSet<br/>version 1.0: 0 Pods"]
    R1 --> P1["Pod"]
    R1 --> P2["Pod"]
```

The **ReplicaSet** counts the Pods. The **Deployment** has one ReplicaSet for each version. You only write the Deployment.

**Tested:** I deleted a Pod. After **2 seconds** a new one was there.

### Common mistakes

- Changing the replicas by hand, then `apply` → **your file wins again.** Change the file. (With an autoscaler, leave `replicas` out.)

________________________________________________________________________________

## Updating and Going Back

```bash
kubectl set image deployment/bookshop app=example/bookshop:1.1     # or: change the file and apply
kubectl rollout status deployment/bookshop                          # wait until it's done
kubectl rollout history deployment/bookshop
kubectl rollout undo deployment/bookshop                            # back to the version before
```

With `maxSurge: 1` and `maxUnavailable: 0`: start one new Pod → wait until it's **ready** → stop one old one → repeat.

**Tested with a broken version:** I gave an image that doesn't exist. The new Pod showed `ErrImagePull`, **the old ones kept answering**, and the update simply didn't go on. After `rollout undo` all was as before. So a bad release doesn't hurt, if the readiness probe is honest.

### Common mistakes

- The same tag again (`:latest`, `:1.0`) → **nothing changes in the file, so nothing happens**, or some nodes have the old image. Use a new tag for each build, best the Git commit.
- `undo` goes back with the app, not with the database → **[two releases](08-deployment-and-cicd.md#changing-tables-without-stopping)** for changes of tables.

________________________________________________________________________________

## Health Checks

**The problem:** the process is running, but the app isn't ready, or it hangs.

| Probe | Question | If it fails |
|---|---|---|
| **Startup** | Has it started? | Wait. After too many tries: restart |
| **Readiness** | Can it take requests **now**? | No traffic. No restart |
| **Liveness** | Is it still alive? | **Restart** |

Spring Boot has both ready: `/actuator/health/readiness` and `/actuator/health/liveness` ([Actuator](04-production-ready-features.md)).

**Tested:** I started the app and the database at the same moment. The app restarted 3 times, until PostgreSQL was ready. Then everything was fine, without me. That's Kubernetes' way: no fixed order, just try again.

### Common mistakes

- The database is checked in the **liveness** probe → **the database has a hiccup, and Kubernetes restarts all your Pods.** Now you have two problems. Spring leaves it out by default.
- No startup probe, and the app needs 60 s → **liveness kills it while it's starting**, forever.

________________________________________________________________________________

## CPU and Memory

| | Request | Limit |
|---|---|---|
| Meaning | "Reserve this for me" | "Not more than this" |
| Used for | Choosing the node | Stopping you |
| Too much CPU | | Slowed down |
| Too much memory | | **Killed: `OOMKilled`, exit code 137** |

`250m` = a quarter of a CPU. `384Mi` = megabytes.

**For Java:** always set a memory limit and `MaxRAMPercentage=75`. Many teams set **no CPU limit**, because a JVM needs much CPU for a short time at the start, and a limit makes the start very slow. My Pods used about 240 MB.

### Common mistakes

- No requests → **the scheduler thinks the Pod needs nothing** and puts too many on one node.

________________________________________________________________________________

## Services

**The problem:** Pods come and go, each with a new IP. Which address do the others use?

A **Service** is a fixed name and address in front of all Pods with a certain label.

```yaml
apiVersion: v1
kind: Service
metadata:
  name: bookshop
  namespace: bookshop
spec:
  type: ClusterIP
  selector:
    app: bookshop                # all Pods with this label that are READY
  ports:
    - name: http
      port: 80                   # the Service's port
      targetPort: http           # the container's port
```

Others call `http://bookshop` (same namespace), or `http://bookshop.bookshop.svc.cluster.local` (full name: service.namespace.…). That's why you don't need Eureka here.

| Type | Reachable from | Use |
|---|---|---|
| **ClusterIP** (default) | Inside the cluster | **Nearly always** |
| NodePort | Each node, port 30000 to 32767 | Laptop, tests |
| LoadBalancer | The internet. The cloud makes a load balancer | One per Service costs money. Better one Ingress |
| Headless (`clusterIP: None`) | Inside. DNS gives the Pods' own addresses | Databases |

**Tested:** asking for `bookshop` gave the Service's address. Asking for the headless `postgres` gave the Pod's own address.

### Common mistakes

- The Service doesn't answer → `kubectl get endpointslices`. **Empty? Then no Pod fits:** the label is written differently, or no Pod is ready.
- `port` and `targetPort` mixed up → `port` is the Service's, `targetPort` is the container's.

________________________________________________________________________________

# Part 3: Keeping Data

## Storage

**The problem:** a Pod is replaced, and its files are gone.

```mermaid
flowchart LR
    P["Pod"] --> C["PersistentVolumeClaim<br/>I need 10 GB"]
    C --> V["PersistentVolume<br/>a real disk"]
    S["StorageClass<br/>makes disks when asked"] --> V
```

| Word | Who | Meaning |
|---|---|---|
| **PV** (PersistentVolume) | The cluster | A real piece of storage |
| **PVC** (PersistentVolumeClaim) | You | "I need 10 GB that one node can write to" |
| **StorageClass** | The cloud | The machine that makes a PV for each PVC |

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: covers
spec:
  accessModes: ["ReadWriteOnce"]
  resources:
    requests:
      storage: 10Gi
```

In the cloud you write only the PVC. The PV comes by itself. If you make PVs by hand: my claim for 500 Mi got the PV with 1 Gi. The smallest one that fits is taken, completely.

| Access mode | Means |
|---|---|
| `ReadWriteOnce` | One **node** may write. Normal disks |
| `ReadWriteMany` | Many nodes. Network storage (NFS, Filestore, EFS) |
| `ReadOnlyMany` | Many may read |

| Reclaim policy | When the PVC is deleted |
|---|---|
| `Delete` (default in the cloud) | **The disk is deleted too** |
| `Retain` | The disk stays |

### Common mistakes

- PVC is `Pending` → no StorageClass, or a size or mode that nobody offers. `kubectl describe pvc covers`.
- Uploaded files on a volume, and three copies of the app → **the second node can't mount it.** Use object storage (S3, GCS).

________________________________________________________________________________

## StatefulSets

**The problem:** a Deployment gives its Pods random names and treats them all the same. A database needs **its** disk and a fixed name.

| | Deployment | StatefulSet |
|---|---|---|
| Names | `bookshop-7d4b9-x2x` | `postgres-0`, `postgres-1` |
| Disk | Shared or none | **Each has its own**, and gets it back |
| Order | All at once | One after the other |
| Use | Your apps | Databases, Kafka |

```yaml
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: postgres
spec:
  serviceName: postgres          # the headless Service
  replicas: 1
  selector:
    matchLabels: { app: postgres }
  template:
    metadata:
      labels: { app: postgres }
    spec:
      containers:
        - name: postgres
          image: postgres:17-alpine
          env:
            - name: PGDATA
              value: /var/lib/postgresql/data/pgdata       # a subfolder, because a new disk isn't empty
          volumeMounts:
            - name: data
              mountPath: /var/lib/postgresql/data
  volumeClaimTemplates:          # one PVC for each Pod: data-postgres-0, data-postgres-1...
    - metadata:
        name: data
      spec:
        accessModes: ["ReadWriteOnce"]
        resources:
          requests:
            storage: 1Gi
```

**Tested:** I deleted `postgres-0`. It came back with the same name, and the data was still there.

### Common mistakes

- `replicas: 3` for PostgreSQL → **three separate, empty databases.** A StatefulSet doesn't copy data. That's the job of an **operator** (CloudNativePG, for example).
- A database in Kubernetes because it's possible → **backup, updates and failures are now your work.** For production take RDS or Cloud SQL, if you can.
- The StatefulSet was deleted, the PVCs are still there → that's on purpose, as protection. Delete them yourself if you really mean it.

________________________________________________________________________________

# Part 4: Finding Errors

## What Does This Status Mean?

I caused each of these once, to see what it looks like.

| You see | It means | Look at |
|---|---|---|
| `Pending`, "Insufficient cpu" | No node has enough free | `describe pod`. Smaller requests, or more nodes |
| `ErrImagePull`, `ImagePullBackOff` | The image isn't there, or you may not read it | Name, tag, login to the registry |
| `CrashLoopBackOff` | It starts, dies, starts, with longer and longer pauses | `logs --previous` |
| `OOMKilled` (137) | More memory than the limit | Limit, `MaxRAMPercentage`, a leak |
| `Running`, but `0/1` ready | The readiness probe fails | `describe pod`, `logs` |
| `CreateContainerConfigError` | A ConfigMap or Secret is missing | The name and the key |

**The way that nearly always works:**

```bash
kubectl get pods                         # 1. which one, and what state?
kubectl describe pod NAME                # 2. the events at the end
kubectl logs NAME --previous             # 3. what did the app say?
kubectl get endpointslices               # 4. does the Service have Pods?
kubectl port-forward pod/NAME 8080:8080  # 5. does the app itself answer?
```

________________________________________________________________________________

# Part 5: Practice and Revision

## Build It Yourself

1. **Start.** A cluster on your laptop, nginx with 3 copies, a Service, and `port-forward`. Delete a Pod and watch with `get pods -w`.
2. **Your app.** Deployment and Service for the bookshop, with all three probes and limits.
3. **Update.** Version 1.1 without a break. Call the app in a loop (`while true; do curl …; done`) and count errors.
4. **Broken release.** Roll out an image that doesn't exist, then go back.
5. **Database.** PostgreSQL as a StatefulSet. Delete the Pod. Is the data there?
6. **Break it six times.** Cause every status of the table above, and repair it.
7. **Two namespaces.** `dev` with one copy, `prod` with three, from the same files. Look at `kustomize`.

## Revision Tables

| Object | One line |
|---|---|
| Pod | One running copy |
| ReplicaSet | Keeps N copies |
| Deployment | ReplicaSets + updates |
| Service | A fixed name in front of Pods |
| Namespace | A folder |
| PVC / PV / StorageClass | Wish / disk / machine that makes disks |
| StatefulSet | Fixed names and own disks |

**Pairs people mix up**

| Pair | The difference |
|---|---|
| Readiness / liveness | Takes it out of the traffic / restarts it |
| Request / limit | Reserved / maximum |
| `port` / `targetPort` | Service / container |
| ClusterIP / headless | One address / the addresses of the Pods |
| PV / PVC | The disk / the wish for one |
| Deployment / StatefulSet | All the same / each one has a name and a disk |
| `kubectl create` / `apply` | Once / again and again |

## Interview Questions

**1. What happens after `kubectl apply` of a Deployment?**

<details>
<summary>Show answer</summary>

The API server checks it and stores it in etcd. The Deployment controller makes a ReplicaSet, which makes Pods. The scheduler chooses a node for each one. The kubelet there loads the image and starts the container. When the readiness probe is fine, the Service sends traffic.

Review: [The Parts of a Cluster](#the-parts-of-a-cluster)

</details>

**2. What's the difference between readiness and liveness?**

<details>
<summary>Show answer</summary>

Readiness: can it take requests now? If not, it gets none, but goes on running. Liveness: is it still alive? If not, it's restarted. The database doesn't belong in the liveness probe.

Review: [Health Checks](#health-checks)

</details>

**3. How do Pods find each other if their IPs change?**

<details>
<summary>Show answer</summary>

Through a Service. It has a fixed name in DNS and sends the traffic to all ready Pods with the right label.

Review: [Services](#services)

</details>

**4. How does an update without a break work?**

<details>
<summary>Show answer</summary>

Rolling update: start a new Pod, wait until it's ready, stop an old one, and so on. You need an honest readiness probe and a graceful shutdown. If the new version doesn't get ready, the old one stays.

Review: [Updating and Going Back](#updating-and-going-back)

</details>

**5. When do you use a StatefulSet?**

<details>
<summary>Show answer</summary>

When each copy needs a fixed name and its own disk, like databases or Kafka. It doesn't copy the data between them. For normal apps, use a Deployment.

Review: [StatefulSets](#statefulsets)

</details>

**6. A Pod is in `CrashLoopBackOff`. What do you do?**

<details>
<summary>Show answer</summary>

`kubectl logs --previous` shows the log of the crashed container, `describe` shows the exit code and the events. 1 is an error of the app, often a missing setting or no database. 137 means out of memory or killed by the liveness probe.

Review: [What Does This Status Mean?](#what-does-this-status-mean)

</details>

**7. What are requests and limits?**

<details>
<summary>Show answer</summary>

The request is reserved and decides on which node the Pod fits. The limit is the maximum: too much CPU is slowed down, too much memory kills the container.

Review: [CPU and Memory](#cpu-and-memory)

</details>

________________________________________________________________________________

**Next:** [Module 17: Advanced Kubernetes](17-kubernetes-advanced.md) · [Back to the main page](../README.md)
