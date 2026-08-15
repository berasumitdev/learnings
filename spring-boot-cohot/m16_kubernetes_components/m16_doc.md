# Module 16: Kubernetes Components

## 1. Introduction to Kubernetes (K8s)
Kubernetes is an open-source container orchestration platform for automating the deployment, scaling, and management of containerized applications.

---

## 2. Core Kubernetes Architecture

```text
                  +-----------------------------------+
                  |           Control Plane           |
                  |  (API Server, etcd, Scheduler,    |
                  |    Controller Manager)            |
                  +-----------------------------------+
                                    |
          +-------------------------+-------------------------+
          |                                                   |
+-------------------+                               +-------------------+
|    Worker Node    |                               |    Worker Node    |
| (Kubelet, K-Proxy)|                               | (Kubelet, K-Proxy)|
|                   |                               |                   |
|  +-------------+  |                               |  +-------------+  |
|  | Pod (App)   |  |                               |  | Pod (App)   |  |
|  +-------------+  |                               |  +-------------+  |
+-------------------+                               +-------------------+
```

---

## 3. Key Kubernetes Components

### 1. Control Plane Components
- **kube-apiserver**: Exposes the Kubernetes API; entry point for all control commands.
- **etcd**: Consistent, highly-available key-value store for all cluster data.
- **kube-scheduler**: Selects optimal worker nodes for unassigned Pods.
- **kube-controller-manager**: Runs controller processes (Node, Replication, Endpoints Controllers).

### 2. Node Components
- **kubelet**: Agent running on each worker node to ensure containers run inside Pods.
- **kube-proxy**: Maintains network rules on nodes, enabling network communication to Pods.
- **Container Runtime**: Software responsible for running containers (e.g., `containerd`, Docker).

### 3. Kubernetes Workload Objects
- **Pod**: Smallest deployable unit in K8s, wrapping one or more containers.
- **Deployment**: Declaratively manages Pod replicas, updates, and rollbacks.
- **Service**: Exposes Pods to external/internal traffic (ClusterIP, NodePort, LoadBalancer).
- **ConfigMap & Secret**: Decouple configuration & secret credentials from container images.
- **Ingress**: Manages external HTTP/HTTPS routing to services within the cluster.
- **PersistentVolume (PV) & PVC**: Manages storage lifecycle independently of Pods.

---

## 4. Sample Deployment Manifest (`deployment.yaml`)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: springboot-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: springboot-app
  template:
    metadata:
      labels:
        app: springboot-app
    spec:
      containers:
      - name: springboot-container
        image: springboot-app:1.0
        ports:
        - containerPort: 8080
---
apiVersion: v1
kind: Service
metadata:
  name: springboot-service
spec:
  type: LoadBalancer
  selector:
    app: springboot-app
  ports:
    - protocol: TCP
      port: 80
      targetPort: 8080
```

---

## 5. Basic kubectl Commands

```bash
# Apply configuration
kubectl apply -f deployment.yaml

# Check resources
kubectl get pods
kubectl get services
kubectl get deployments

# Describe resource details
kubectl describe pod <pod-name>

# View logs
kubectl logs -f <pod-name>

# Delete resources
kubectl delete -f deployment.yaml
```
