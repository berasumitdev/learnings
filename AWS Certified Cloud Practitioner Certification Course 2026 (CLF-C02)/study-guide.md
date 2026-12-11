# AWS Certified Cloud Practitioner (CLF-C02): Complete Study Notes

> **Started:** 2026-12-08 · **Source:** YouTube course + these notes
> **Practice test:** [practice-exam.md](practice-exam.md): 65 questions in real exam style, answers hidden
> **Last full rewrite:** 2026-12-11
> **Next certifications:** [Solutions Architect Associate (SAA-C03)](<../AWS Certified Solutions Architect Associate (SAA-C03)/study-guide.md>) · [Developer Associate (DVA-C03)](<../AWS Certified Developer Associate (DVA-C03)/study-guide.md>)

**How to read this doc**

Every topic answers the same four questions:

1. **What problem does it solve?** Why does this thing exist at all?
2. **What is it?** In plain words, with an everyday comparison.
3. **How is it used?** Real companies, real incidents, real numbers.
4. **What does the exam ask?** The **Exam traps** at the end of each topic list the wording the exam uses and the answer it wants.

Read one Part per sitting. When a video covers a topic, find it here and add your own lines under it. Part 6 is the last-week revision sheet.

> **AWS changes fast.** Where something changed recently (a renamed service, a new limit, a retired product) you'll see a **2026 note**. Exam questions were written before many of these changes, so learn the exam answer *and* know today's reality.

## Contents

- **[Part 0: The Exam](#part-0-the-exam)**
  - [Exam at a Glance](#exam-at-a-glance)
  - [How to Study for This Exam](#how-to-study-for-this-exam)
- **[Part 1: Cloud Concepts (Domain 1, 24%)](#part-1-cloud-concepts-domain-1-24)**
  - [What is Cloud Computing](#what-is-cloud-computing)
  - [Six Advantages of Cloud Computing](#six-advantages-of-cloud-computing)
  - [Cloud Service Models: IaaS, PaaS, SaaS](#cloud-service-models-iaas-paas-saas)
  - [Cloud Deployment Models](#cloud-deployment-models)
  - [Cloud Architecture Terminologies](#cloud-architecture-terminologies)
  - [Fault Tolerance](#fault-tolerance)
  - [Business Continuity and Disaster Recovery (RTO and RPO)](#business-continuity-and-disaster-recovery-rto-and-rpo)
  - [AWS Well-Architected Framework](#aws-well-architected-framework)
  - [AWS Cloud Adoption Framework (AWS CAF)](#aws-cloud-adoption-framework-aws-caf)
  - [Migration Strategies: The 7 Rs](#migration-strategies-the-7-rs)
  - [Migration Tools and Data Transfer](#migration-tools-and-data-transfer)
  - [Cloud Economics](#cloud-economics)
- **[Part 2: AWS Global Infrastructure (Domain 3)](#part-2-aws-global-infrastructure-domain-3)**
  - [AWS Regions](#aws-regions)
  - [Availability Zones](#availability-zones)
  - [Multi-AZ vs Multi-Region Design](#multi-az-vs-multi-region-design)
  - [Edge Locations](#edge-locations)
  - [Points of Presence](#points-of-presence)
  - [AWS Global Network: On-Ramp and Off-Ramp](#aws-global-network-on-ramp-and-off-ramp)
  - [Local Zones](#local-zones)
  - [Wavelength Zones](#wavelength-zones)
  - [AWS Outposts](#aws-outposts)
  - [AWS in China and GovCloud](#aws-in-china-and-govcloud)
  - [AWS Ground Station](#aws-ground-station)
- **[Part 3: Security and Compliance (Domain 2, 30%)](#part-3-security-and-compliance-domain-2-30)**
  - [Shared Responsibility Model](#shared-responsibility-model)
  - [IAM: The Root User](#iam-the-root-user)
  - [IAM: Users, Groups, Roles and Policies](#iam-users-groups-roles-and-policies)
  - [IAM Credentials, MFA and Best Practices](#iam-credentials-mfa-and-best-practices)
  - [IAM Identity Center, Federation and Cognito](#iam-identity-center-federation-and-cognito)
  - [AWS Organizations and Control Tower](#aws-organizations-and-control-tower)
  - [Encryption and Key Management](#encryption-and-key-management)
  - [Network and Application Protection: WAF, Shield and Firewalls](#network-and-application-protection-waf-shield-and-firewalls)
  - [Threat Detection and Security Posture](#threat-detection-and-security-posture)
  - [Logging, Auditing and Governance: CloudTrail, Config, CloudWatch, Audit Manager](#logging-auditing-and-governance-cloudtrail-config-cloudwatch-audit-manager)
  - [Compliance: AWS Artifact and Compliance Programs](#compliance-aws-artifact-and-compliance-programs)
  - [Security Resources and Support](#security-resources-and-support)
- **[Part 4: Cloud Technology and Services (Domain 3, 34%)](#part-4-cloud-technology-and-services-domain-3-34)**
  - [Ways to Access AWS](#ways-to-access-aws)
  - [Amazon EC2](#amazon-ec2)
  - [Elastic Load Balancing](#elastic-load-balancing)
  - [Auto Scaling](#auto-scaling)
  - [Containers: ECS, EKS, Fargate and ECR](#containers-ecs-eks-fargate-and-ecr)
  - [Serverless and AWS Lambda](#serverless-and-aws-lambda)
  - [Other Compute Services: Elastic Beanstalk, Lightsail, Batch](#other-compute-services-elastic-beanstalk-lightsail-batch)
  - [Storage Basics: Block, File and Object](#storage-basics-block-file-and-object)
  - [Amazon S3](#amazon-s3)
  - [Amazon EBS and Instance Store](#amazon-ebs-and-instance-store)
  - [Amazon EFS and Amazon FSx](#amazon-efs-and-amazon-fsx)
  - [Storage Gateway, AWS Backup and Elastic Disaster Recovery](#storage-gateway-aws-backup-and-elastic-disaster-recovery)
  - [Databases: Self-Managed vs Managed, Amazon RDS and Aurora](#databases-self-managed-vs-managed-amazon-rds-and-aurora)
  - [Amazon DynamoDB](#amazon-dynamodb)
  - [Other Databases: ElastiCache, Redshift and Purpose-Built Databases](#other-databases-elasticache-redshift-and-purpose-built-databases)
  - [Database Migration: AWS DMS and SCT](#database-migration-aws-dms-and-sct)
  - [VPC (Virtual Private Cloud)](#vpc-virtual-private-cloud)
  - [Subnets](#subnets)
  - [VPC Endpoints and PrivateLink](#vpc-endpoints-and-privatelink)
  - [Site-to-Site VPN and Client VPN](#site-to-site-vpn-and-client-vpn)
  - [AWS Direct Connect](#aws-direct-connect)
  - [Amazon Route 53](#amazon-route-53)
  - [CloudFront, Global Accelerator and API Gateway](#cloudfront-global-accelerator-and-api-gateway)
  - [Analytics Services](#analytics-services)
  - [AI and Machine Learning Services](#ai-and-machine-learning-services)
  - [Application Integration: SQS, SNS, EventBridge, Step Functions](#application-integration-sqs-sns-eventbridge-step-functions)
  - [Management and Monitoring Services](#management-and-monitoring-services)
  - [Developer Tools](#developer-tools)
  - [End-User Computing: WorkSpaces, AppStream 2.0, Secure Browser](#end-user-computing-workspaces-appstream-20-secure-browser)
  - [Frontend Web and Mobile: Amplify, AppSync, Device Farm](#frontend-web-and-mobile-amplify-appsync-device-farm)
  - [Internet of Things: IoT Core and Greengrass](#internet-of-things-iot-core-and-greengrass)
  - [Business Applications and Customer Engagement](#business-applications-and-customer-engagement)
- **[Part 5: Billing, Pricing and Support (Domain 4, 12%)](#part-5-billing-pricing-and-support-domain-4-12)**
  - [How AWS Pricing Works](#how-aws-pricing-works)
  - [AWS Free Tier](#aws-free-tier)
  - [EC2 Pricing Options](#ec2-pricing-options)
  - [Storage and Other Service Pricing](#storage-and-other-service-pricing)
  - [Cost Management Tools](#cost-management-tools)
  - [AWS Organizations and Consolidated Billing](#aws-organizations-and-consolidated-billing)
  - [AWS Support Plans](#aws-support-plans)
  - [AWS Trusted Advisor and AWS Health Dashboard](#aws-trusted-advisor-and-aws-health-dashboard)
  - [Help, Partners and Learning Resources](#help-partners-and-learning-resources)
- **[Part 6: Last-Week Revision Sheet](#part-6-last-week-revision-sheet)**
  - [Which Service? Keyword Lookup](#which-service-keyword-lookup)
  - [Commonly Confused Services](#commonly-confused-services)
  - [Numbers to Remember](#numbers-to-remember)
  - [Retired and Renamed Services (2026 Check)](#retired-and-renamed-services-2026-check)
  - [Exam-Day Strategy](#exam-day-strategy)

________________________________________________________________________________

# Part 0: The Exam

What you're walking into, and how to prepare without wasting time.

## Exam at a Glance

| | |
|---|---|
| **Exam code** | CLF-C02 |
| **Questions** | 65: 50 scored + 15 unscored (you can't tell which are unscored, so treat all as real) |
| **Question types** | Multiple choice (1 correct out of 4) and multiple response (2 or more correct out of 5 or more) |
| **Time** | 90 minutes, about 80 seconds per question |
| **Passing score** | 700 out of 1000 (a scaled score, not a percentage) |
| **Scoring model** | Compensatory: you need 700 overall, not a pass in every domain |
| **Wrong answers** | No penalty for guessing, so never leave a question blank |
| **Cost** | USD 100 |
| **Where** | Pearson VUE test centre, or online proctored from home |
| **Valid for** | 3 years |
| **Language help** | If English is not your first language, request the **ESL +30** accommodation *before* booking. It adds 30 minutes |
| **After you pass** | You get a 50% discount voucher for your next AWS exam |

| Domain | Weight | What it covers | Where in these notes |
|---|---|---|---|
| 1. Cloud Concepts | 24% | Benefits of cloud, Well-Architected Framework, migration (CAF, 7 Rs), cloud economics | Part 1 |
| 2. Security and Compliance | 30% | Shared responsibility, IAM, security services, compliance, governance | Part 3 |
| 3. Cloud Technology and Services | 34% | Global infrastructure, compute, storage, databases, networking, analytics, AI/ML and more | Parts 2 and 4 |
| 4. Billing, Pricing, and Support | 12% | Pricing models, cost tools, Organizations, support plans, help resources | Part 5 |

**What kind of exam this is:** it checks whether you can **recognise what a service does and when to use it**. It never asks you to configure anything or write code. A typical question describes a business need in two or three lines and asks which service, pricing model or responsibility fits.

A typical question looks like this:

> *A company wants to run code in response to images being uploaded, without managing servers. Which service should it use?*
> A. Amazon EC2 · B. AWS Lambda · C. Amazon EBS · D. AWS Outposts

The skill is spotting the keywords: "run code", "in response to", "without managing servers" all point to **Lambda**.

________________________________________________________________________________

## How to Study for This Exam

**A 3-week plan at about 1 hour a day:**

| Week | Read | Do in the console |
|---|---|---|
| 1 | Part 1 (Cloud Concepts) and Part 2 (Global Infrastructure) | Create an AWS account, turn on MFA for root, create a budget alert |
| 2 | Part 3 (Security) and Part 4 (Services) | Launch and terminate an EC2 instance; create an S3 bucket and upload a file; look at IAM |
| 3 | Part 5 (Billing and Support) and Part 6 (Cheat sheet) | Take the [practice exam](practice-exam.md); re-read every topic you got wrong; retake it two days later |

Book the real exam when you score **80% or more** on practice tests, more than once.

**Hands-on safety: do this before anything else**

1. Turn on **MFA for the root user**.
2. Create an **AWS Budget** with an email alert at $1, so a forgotten server never surprises you.
3. Do daily work as an IAM Identity Center user or IAM user, not as root.
4. When a lab is done, **delete** what you made. EC2 instances, NAT Gateways, Elastic IPs and load balancers cost money even when nobody uses them.

**Free official resources:** AWS Skill Builder has the free *AWS Cloud Practitioner Essentials* course and the free *Official Practice Question Set (CLF-C02)*. Do the official question set in week 3, after this doc's practice exam.

________________________________________________________________________________

# Part 1: Cloud Concepts (Domain 1, 24%)

Why companies move to the cloud, how to design well in it, how to get there, and how the money works.

## What is Cloud Computing

**The problem: the old way of getting a server**

Imagine it's 2005 and you're launching a food-delivery startup. Before the app can go live you must:

1. Guess how many users you'll have on your busiest day.
2. Order servers, storage and network gear, then wait **weeks** for delivery.
3. Rent space in a data centre and pay for power, cooling and security guards.
4. Hire people to install, patch and repair everything.

Guess too high and expensive machines sit idle. Guess too low and the app crashes on your biggest day, exactly when everyone is watching. Either way you've spent lakhs before earning a rupee.

**What it is:** AWS defines cloud computing as **"the on-demand delivery of IT resources over the internet with pay-as-you-go pricing."** Instead of buying and running data centres, you rent compute, storage, databases and much more from a provider such as AWS, keep them as long as you need, and pay only for what you use.

**Everyday comparison:** electricity. You don't build a power plant at home. You plug in, use what you need, and pay for the units on your meter. The power company worries about the plant, the grid and the backups. Cloud does the same for computing.

**A real story: why Netflix moved to AWS.** In August 2008, a database corruption in Netflix's own data centre stopped it from shipping DVDs for three days. Netflix decided that depending on big single machines in its own data centre was too risky, and started moving to AWS. It finished moving its streaming service in January 2016, after seven years. Netflix's streaming back end now runs on AWS.

**The five characteristics of cloud computing**

| Characteristic | What it means in practice |
|---|---|
| On-demand self-service | You create a server yourself, in minutes, from a website. No purchase order, no phone call |
| Broad network access | You reach it from anywhere over the internet |
| Resource pooling | Many customers share huge pools of hardware, securely isolated from each other |
| Rapid elasticity | Capacity grows and shrinks quickly, even automatically |
| Measured service | You pay per second, per GB or per request, like a meter |

### Exam traps

- "On-demand delivery of IT resources over the internet with pay-as-you-go pricing" → the definition of **cloud computing**
- Cloud doesn't mean "no servers"; it means **someone else runs the servers** and you rent them

________________________________________________________________________________

## Six Advantages of Cloud Computing

AWS lists six advantages. The exam quotes them almost word for word, so learn the exact phrases.

| # | Advantage (AWS wording) | What it means | Example |
|---|---|---|---|
| 1 | **Trade fixed expense for variable expense** | No big upfront purchase. You pay for what you use, as you use it | Instead of ₹50 lakh on servers, you get a monthly bill that follows real usage |
| 2 | **Benefit from massive economies of scale** | AWS buys hardware for millions of customers, so its cost per unit is lower, and it passes the savings on as lower prices | AWS has cut its prices many times since 2006 |
| 3 | **Stop guessing capacity** | Scale up or down as demand changes, instead of buying for a guess | Add servers for a Diwali sale, remove them the week after |
| 4 | **Increase speed and agility** | New resources in minutes instead of weeks, so experiments are cheap | Try an idea on Monday, delete it on Friday, pay a few hundred rupees |
| 5 | **Stop spending money running and maintaining data centers** | Engineers work on your product, not on racking servers and fixing air-conditioning | No generator maintenance, no hardware repair tickets |
| 6 | **Go global in minutes** | Deploy in Regions around the world in a few clicks, close to your users | An Indian app launches for Europe by deploying in the Frankfurt Region |

Older study material says "trade **capital** expense for variable expense". It's the same idea.

### Exam traps

- "Pay only for what you use instead of buying hardware upfront" → **trade fixed (capital) expense for variable expense**
- "Lower prices because AWS serves many customers" → **economies of scale**
- "Avoid buying too much or too little hardware" → **stop guessing capacity**
- "Reduce the time to get resources from weeks to minutes" → **increase speed and agility**
- "Deploy in multiple Regions around the world with a few clicks" → **go global in minutes**
- "Focus on customers instead of racking and powering servers" → **stop spending money running and maintaining data centers**

________________________________________________________________________________

## Cloud Service Models: IaaS, PaaS, SaaS

**The problem:** "the cloud" can mean renting a bare virtual machine, or it can mean using Gmail. These three models describe **how much the provider manages for you**, and therefore how much is left for you.

**Everyday comparison: getting from A to B**

| Model | Transport version | You look after | Provider looks after | AWS examples |
|---|---|---|---|---|
| **On-premises** | Owning a car: you buy, insure, fuel and repair it | Everything | Nothing | Your own data centre |
| **IaaS** (Infrastructure as a Service) | Renting a self-drive car: you drive and fuel it, the rental company owns and services it | Operating system, runtime, apps, data | Hardware, network, virtualization | Amazon EC2, Amazon VPC, Amazon EBS |
| **PaaS** (Platform as a Service) | Booking a cab with a driver: you only say where to go | Your code and your data | Everything underneath, including the OS and runtime | AWS Elastic Beanstalk, Amazon RDS |
| **SaaS** (Software as a Service) | Taking the metro: you just ride | How you use it: your data and settings | The entire application | Gmail, Zoom; on AWS, Amazon Connect |

**Who manages what**

```
                    On-prem    IaaS      PaaS      SaaS
Application          You       You       You       Provider
Data                 You       You       You       You (your data is always yours to protect)
Runtime              You       You       Provider  Provider
Operating system     You       You       Provider  Provider
Virtualization       You       Provider  Provider  Provider
Servers and storage  You       Provider  Provider  Provider
Networking           You       Provider  Provider  Provider
```

**Where does serverless fit?** AWS Lambda is often called **FaaS** (Function as a Service). You upload just a function and AWS runs it when needed. It's even less to manage than PaaS.

### Exam traps

- "Most control over the operating system" → **IaaS** (EC2)
- "Deploy code without managing the underlying infrastructure" → **PaaS** (Elastic Beanstalk)
- "A complete application that the provider runs; you just use it" → **SaaS**
- IaaS = most flexibility and most responsibility. SaaS = least of both.

________________________________________________________________________________

## Cloud Deployment Models

**The problem:** not every company can move everything to the cloud at once. Laws, old systems and recent hardware purchases get in the way. Deployment models describe **where your systems run**.

| Model | What it means | Real example | AWS services that help |
|---|---|---|---|
| **Cloud** (public cloud, "all-in") | Everything runs in the cloud | Most new startups; Netflix's streaming back end | Everything |
| **Hybrid** | Some systems on-premises, some in the cloud, connected to each other | A bank keeps its core banking system in its own data centre, but runs its mobile app and analytics on AWS | Direct Connect, Site-to-Site VPN, Outposts, Storage Gateway |
| **On-premises** (private cloud) | Everything in your own data centre, often virtualised with cloud-like tools | A defence organisation that can't use outside data centres | AWS Outposts (AWS hardware inside your building) |

Hybrid is the everyday reality for big, older companies, because moving hundreds of applications takes years.

### Exam traps

- "Some workloads stay in our data centre and connect to AWS" → **hybrid**
- "Run AWS services inside our own data centre" → **AWS Outposts**
- "Private cloud" = **on-premises** deployment
- "Built entirely on AWS" → **cloud** (all-in) deployment

________________________________________________________________________________

## Cloud Architecture Terminologies

These words describe how well a system copes with traffic, failures and data loss. The exam loves to test the difference between them.

| Term | Simple meaning | AWS example |
|---|---|---|
| **High Availability** | Stays **up and reachable**, with minimal downtime | ELB + EC2 in multiple AZs |
| **Scalability** | Can **grow** to handle more load | Bigger or more EC2 instances |
| **Elasticity** | Grows **and shrinks automatically** with demand | EC2 Auto Scaling |
| **Fault Tolerance** | Keeps working with **zero downtime** when a part fails | RDS Multi-AZ, duplicate resources always running |
| **Durability** | **Data is not lost** | S3 (11 nines durability), backups |
| **Agility** | You can **try things and change quickly** | New resources in minutes |

### High Availability (HA)

- The system **stays running and reachable** most of the time, with **minimal downtime**.
- You get it by **removing single points of failure**: run in **multiple AZs** and put a **load balancer** in front.
- **AWS example:** an Elastic Load Balancer sends traffic to EC2 instances in two or more AZs. If one AZ fails, traffic goes to the others.
- It's measured in "nines" of uptime:

| Availability | Downtime per year | Downtime per month |
|---|---|---|
| 99% ("two nines") | 3.65 days | 7.3 hours |
| 99.9% ("three nines") | 8.76 hours | 43.8 minutes |
| 99.99% ("four nines") | 52.6 minutes | 4.4 minutes |
| 99.999% ("five nines") | 5.26 minutes | 26 seconds |

Every extra nine costs much more: more copies, more Regions, more automation.

### Scalability (scale up vs scale out)

The ability to **increase capacity** to handle more load.

| | Vertical scaling (scale **up**) | Horizontal scaling (scale **out**) |
|---|---|---|
| How | Make one server **bigger** (more CPU, more RAM) | Add **more servers** |
| Example | `t3.small` → `t3.2xlarge` | 2 EC2 instances → 10 EC2 instances |
| Limit | There's a biggest size; usually needs a restart | Almost unlimited |
| Failure | Still one server = single point of failure | Many servers = one can die safely |

**Everyday comparison:** vertical = buy a bigger truck; horizontal = buy more trucks.

### Elasticity

- Scalability that is **automatic and works both ways**: **scale out** when demand rises, **scale in** when it drops.
- You **pay only for what you use**, never for idle servers.
- **Everyday comparison:** think of railway Tatkal booking at 10 AM. Traffic jumps many times over for a few minutes, then falls back. An elastic system adds servers just before 10 and removes them by 10:30, so you pay for half an hour of extra capacity, not a whole year of it.
- **AWS example:** **EC2 Auto Scaling**.
- **Scalability vs elasticity:** scalability = *can* grow (often planned); elasticity = grows **and shrinks automatically** with real-time demand.

### Agility

- How fast you can try something new.
- In a data centre, testing an idea means a purchase request and weeks of waiting. In AWS, a developer creates resources in minutes, tests, and deletes them.
- Cheap experiments mean more experiments, which means more innovation.

### Fault Tolerance in Brief

- The system keeps running with **zero downtime** even when a component fails, because **duplicate parts are already active**.
- Stronger (and costlier) than high availability. Full details in the next section.

### Durability

- About **data, not uptime**: keeping data safe from loss or corruption over time.
- **AWS example:** **S3** is designed for **99.999999999% (11 nines)** durability by storing copies in multiple AZs.
- **Availability vs durability:** availability = can I *reach* my data right now? Durability = is my data *still there and intact*?

### Exam traps

- "Handle more load by adding more instances" → **horizontal scaling (scale out)**
- "Upgrade to a bigger instance type" → **vertical scaling (scale up)**
- "Automatically add **and remove** resources based on demand" → **elasticity** (Auto Scaling)
- "Keeps running when a component fails, **no downtime**" → **fault tolerance**
- "Accessible with **minimal downtime**" → **high availability**
- "Data is not lost" → **durability**
- "Experiment quickly and cheaply" → **agility**

________________________________________________________________________________

## Fault Tolerance

**What it is:** the ability of a system to **keep working, with no downtime, even when some part of it fails**, such as a server, a disk or a whole data centre.

**Everyday comparison:** a plane with two engines. If one engine fails, the plane keeps flying on the other, and passengers don't notice. The spare is already running, not waiting to be switched on.

**Core idea:** **remove single points of failure.** Run more than one copy of everything, in more than one place.

### Fault tolerance vs related terms (often confused)

| Term | Meaning | Downtime |
|---|---|---|
| **Fault tolerance** | Keeps running through a failure; duplicate parts always active | **Zero** |
| **High availability** | Stays up most of the time and recovers quickly | **Very little** (a short failover) |
| **Disaster recovery** | A plan to restore systems after a major event, like a Region going down | Depends on the strategy |
| **Durability** | Data is not lost | About data, not uptime |

### How AWS helps you build it

**Global infrastructure**

- **Region:** a geographic area (e.g. Mumbai) with multiple AZs.
- **Availability Zone (AZ):** one or more separate data centres with their own power, cooling and networking. One AZ failing does not take down the others.
- **Rule:** deploy across **at least 2 AZs** to survive a data-centre failure, and across **multiple Regions** to survive a Region-wide disaster.

**Services**

| Service | How it adds fault tolerance |
|---|---|
| **Elastic Load Balancing** | Spreads traffic across instances in several AZs and stops sending traffic to unhealthy ones |
| **EC2 Auto Scaling** | Replaces failed instances automatically and keeps the desired number running |
| **RDS Multi-AZ** | Keeps a standby copy of the database in another AZ and fails over to it automatically |
| **Amazon S3** | Stores data across at least 3 AZs; designed for 11 nines of durability |
| **DynamoDB** | Replicates data across 3 AZs automatically; Global Tables replicate across Regions |
| **Route 53** | Health checks and failover routing send users to a healthy endpoint or Region |
| **EBS snapshots / AWS Backup** | Backups that let you restore data after a failure |

### Exam traps

- "Survive the failure of a data centre" → deploy across **multiple AZs**
- "Survive a whole Region going down" → deploy across **multiple Regions**
- "Database with automatic failover" → **RDS Multi-AZ** (Read Replicas are for read performance, not failover)
- "Replace unhealthy EC2 instances automatically" → **Auto Scaling**
- "Send traffic only to healthy instances" → **Elastic Load Balancer**
- "Zero downtime when a part fails" → **fault tolerance**; "minimal downtime" → **high availability**

________________________________________________________________________________

## Business Continuity and Disaster Recovery (RTO and RPO)

**The problem:** disasters happen: a fire, a flood, ransomware, or one person running the wrong command. In March 2021, a fire destroyed one of OVHcloud's data centres in Strasbourg, France. Customers who kept their only backups in the same building lost their data for good. Planning for disaster is about deciding, in advance, **how much downtime and how much data loss you can live with.**

**Business Continuity Plan (BCP):** a document that describes how a business keeps running during and after a disaster. Two numbers sit at the heart of it:

- **RPO (Recovery Point Objective):** the **maximum acceptable data loss**, measured in time. *"How much data can we afford to lose?"*
- **RTO (Recovery Time Objective):** the **maximum acceptable downtime**. *"How quickly must we be back up?"*

```
      Last good copy           DISASTER                 System back up
            │                     │                          │
────────────●─────────────────────✖──────────────────────────●──────► time
            │◄─────── RPO ───────►│◄───────── RTO ──────────►│
              (data written here     (time the business
               is lost)               is down)
```

**Memory trick:** RP**O** = **P**oint in time → data loss, looking **back**. RT**O** = **T**ime to recover → downtime, looking **forward**.

### RTO in detail

**Everyday comparison:** your shop's shutter gets damaged. RTO is how long you can stay closed before you lose too many customers. If the answer is "2 hours", your repair plan must get the shop open within 2 hours.

**Example:** an online shop sets **RTO = 1 hour**. If its Region goes down at 2:00 PM, the shop must be fully working again by 3:00 PM. A recovery plan that takes longer is not good enough.

- RTO is a **business decision**, set by what downtime costs: lost sales, reputation, penalties.
- **Lower RTO = faster recovery = more expensive** (more standby resources running all the time).
- Different systems can have different RTOs: payments might need minutes; an internal report tool can wait a day.

**How to lower RTO on AWS**

| Approach | How it helps |
|---|---|
| **Multi-AZ deployments** (e.g. RDS Multi-AZ) | Automatic failover to a standby in another AZ, usually within minutes |
| **Elastic Load Balancer + Auto Scaling** | Traffic moves away from failed instances; replacements launch automatically |
| **Route 53 health checks and failover routing** | Sends users to a healthy Region automatically |
| **Infrastructure as Code** (CloudFormation) | Rebuilds a whole environment quickly and identically |
| **AWS Elastic Disaster Recovery** | Keeps servers replicated to AWS so you can launch them in minutes |
| **Warm standby / multi-site** strategies | A copy of the system is already running, ready for traffic |

### RPO in detail

**Everyday comparison:** you're writing an essay and the laptop crashes. If you last saved 10 minutes ago, you lose 10 minutes of work. RPO is the most work you're willing to lose. If your RPO is 5 minutes, you must save at least every 5 minutes.

**Example:** a bank sets **RPO = 5 minutes**. If its database fails at 2:00 PM, it can lose at most the transactions since 1:55 PM. So it must back up or replicate data **at least every 5 minutes**. Daily backups would break this RPO.

- **RPO = how often you copy data.** RPO of 24 hours → a daily backup is enough. RPO of seconds → continuous replication.
- **RPO = 0** means no data loss at all, which needs real-time (synchronous) replication.
- **Lower RPO = more frequent copies = more expensive.**

**How to lower RPO on AWS**

| Approach | Typical RPO |
|---|---|
| **AWS Backup / EBS snapshots** on a schedule | As often as the schedule (e.g. hourly) |
| **RDS automated backups** with point-in-time recovery | About 5 minutes |
| **RDS Multi-AZ** (synchronous standby) | Near zero within the Region |
| **S3 Cross-Region Replication** | Usually seconds to minutes |
| **DynamoDB Global Tables / point-in-time recovery** | Seconds / restore to any second in the last 35 days |
| **Aurora Global Database** | About 1 second across Regions |
| **AWS Elastic Disaster Recovery** | Seconds |

### Disaster recovery strategies (cheapest → most expensive)

| Strategy | How it works | RPO / RTO | Cost |
|---|---|---|---|
| **Backup and restore** | Only backups are kept (e.g. in S3, AWS Backup). After a disaster you restore data and rebuild everything | Hours | Lowest |
| **Pilot light** | The core (usually a replicated database) runs all the time in the recovery Region; app servers are off until needed | Tens of minutes | Low |
| **Warm standby** | A smaller but fully working copy of production runs all the time; you scale it up in a disaster | Minutes | Higher |
| **Multi-site active/active** | Full production runs in two or more Regions at once, all serving users | Near zero | Highest |

**Pilot light, explained:** like the small flame in an old gas geyser that stays lit so the main burner starts instantly. The essential part is always on; everything else switches on around it.

### RTO vs RPO

| | RTO | RPO |
|---|---|---|
| Question | How long can we be **down**? | How much **data** can we lose? |
| Measures | **Downtime** | **Data loss** (time since the last good copy) |
| Direction | **After** the disaster (forward) | **Before** the disaster (backward) |
| Lowered by | Standby systems, automation, failover | More frequent backups, continuous replication |

The two are independent. A system can lose no data (RPO = 0) yet take 4 hours to come back (RTO = 4 hours), or the other way round.

### Exam traps

- "Maximum acceptable **downtime**" / "how quickly must it be restored" → **RTO**
- "Maximum acceptable **data loss**" / "how often must we back up" → **RPO**
- "Daily backups" → RPO of up to **24 hours**
- "Near-zero data loss" → **continuous / synchronous replication**
- "Cheapest DR" → **backup and restore**; "lowest RTO and RPO" → **multi-site active/active**
- "Core database always running, rest started during disaster" → **pilot light**
- "Scaled-down full copy always running" → **warm standby**
- Lowering RTO or RPO always **costs more**

________________________________________________________________________________

## AWS Well-Architected Framework

**The problem:** two teams can build the same app on AWS. One ends up secure, cheap and reliable; the other leaks data, falls over on sale day and costs three times as much. AWS turned what it learned from reviewing thousands of customer architectures into a framework: a set of best practices and questions to check your design against.

**What it is:** a framework of **6 pillars**, each with design principles. The free **AWS Well-Architected Tool** in the console asks you questions about a workload, compares your answers with the framework, and gives you an improvement plan. **Lenses** add extra questions for specific kinds of workload, such as Serverless, SaaS or Machine Learning.

**Memory trick:** **"SCORPS"**: **S**ecurity, **C**ost optimization, **O**perational excellence, **R**eliability, **P**erformance efficiency, **S**ustainability.

| Pillar | The question it answers | Key design principles | AWS services that help |
|---|---|---|---|
| **Operational Excellence** | How do we run and keep improving the system day to day? | Perform operations as code; make frequent, small, reversible changes; refine procedures often; anticipate failure; learn from every operational failure | CloudFormation, CloudWatch, Systems Manager, CodePipeline, X-Ray |
| **Security** | How do we protect data, systems and assets? | Strong identity foundation (least privilege); enable traceability; apply security at all layers; automate security; protect data in transit and at rest; keep people away from data; prepare for security events | IAM, KMS, CloudTrail, GuardDuty, WAF, Shield |
| **Reliability** | Will it keep working, and recover when something breaks? | Automatically recover from failure; test recovery procedures; scale horizontally; stop guessing capacity; manage change through automation | Multi-AZ, Auto Scaling, Route 53, AWS Backup, CloudWatch |
| **Performance Efficiency** | Are we using the right resources, efficiently, as needs change? | Democratize advanced technologies (use managed services); go global in minutes; use serverless architectures; experiment more often; consider mechanical sympathy | Lambda, CloudFront, ElastiCache, Auto Scaling, the right EC2 instance type |
| **Cost Optimization** | Are we getting the most value for every rupee? | Practice cloud financial management; adopt a consumption model; measure overall efficiency; stop spending on undifferentiated heavy lifting; analyze and attribute spending | Cost Explorer, Budgets, Savings Plans, Spot, Compute Optimizer, Trusted Advisor |
| **Sustainability** | How do we reduce the environmental impact? | Understand your impact; set sustainability goals; maximize utilization; adopt more efficient hardware and software; use managed services; reduce the downstream impact | Customer Carbon Footprint Tool, Graviton instances, Auto Scaling, S3 lifecycle rules |

**Real-world flavour**

- **Operational excellence:** back in 2011, Amazon was already deploying code to production every 11.6 seconds on average. Many small changes are easier to test and roll back than one giant release per quarter.
- **Reliability:** "test recovery procedures" means actually pulling the plug. Netflix built a tool called Chaos Monkey that randomly shuts down its own production servers, so engineers are forced to build systems that survive it.
- **Sustainability:** a server running at 10% CPU wastes most of the electricity it uses. Fewer, busier servers (or serverless) means less energy for the same work.
- **"Mechanical sympathy"** is a fancy phrase for picking the technology that fits how you actually use data, e.g. a key-value database for a shopping cart instead of forcing everything into one relational database.

### Exam traps

- "Perform operations as code", "small reversible changes", "learn from failures" → **Operational Excellence**
- "Least privilege", "traceability", "protect data at rest and in transit" → **Security**
- "Recover automatically from failure", "scale horizontally", "test recovery", "stop guessing capacity" → **Reliability**
- "Use serverless", "go global in minutes", "experiment more often", "democratize advanced technologies" → **Performance Efficiency**
- "Consumption model", "analyze and attribute expenditure", "stop undifferentiated heavy lifting" → **Cost Optimization**
- "Maximize utilization to reduce environmental impact", "carbon footprint" → **Sustainability**
- "Review a workload against best practices" → **AWS Well-Architected Tool** (free)
- There are **six** pillars. Older material shows five; **Sustainability** was added in 2021

________________________________________________________________________________

## AWS Cloud Adoption Framework (AWS CAF)

**The problem:** big companies rarely fail at moving to the cloud because of technology. They fail because of people and process: staff lack the skills, finance doesn't understand a monthly bill that changes, security teams block everything, and nobody owns the plan. The CAF is AWS's playbook for organising the whole company around the move.

**What it is:** a framework that groups everything an organisation must get right into **6 perspectives**. Three are about the business and three are about technology.

| Perspective | Focus | Typical stakeholders | Side |
|---|---|---|---|
| **Business** | Make sure cloud investments speed up digital transformation and business outcomes | CEO, CFO, COO, CIO, CTO | Business |
| **People** | Culture, organisation structure, leadership, skills and training: the bridge between technology and business | CIO, COO, CTO, HR, cloud director | Business |
| **Governance** | Run the cloud programme while maximising benefits and minimising risks: programme management, risk, cloud financial management | CDO, CFO, CIO, CRO | Business |
| **Platform** | Build a scalable, enterprise-grade cloud platform: architecture, data architecture, CI/CD, modernising applications | CTO, technology leaders, architects, engineers | Technical |
| **Security** | Confidentiality, integrity and availability of data and workloads: identity, threat detection, data protection, incident response | CISO, CCO, internal audit, security architects | Technical |
| **Operations** | Make sure cloud services are delivered at the agreed level: monitoring, observability, incident and patch management | Infrastructure and operations leaders, site reliability engineers, IT service managers | Technical |

**Memory trick:** "**B**usiness **P**eople **G**overn; **P**latform **S**ecurity **O**perates." The first three are business, the last three technical.

**What the CAF promises (business outcomes):**
1. **Reduced business risk**
2. **Improved ESG performance** (environmental, social and governance)
3. **Increased revenue**
4. **Increased operational efficiency**

**Transformation domains** (each one enables the next): **Technology → Process → Organization → Product.**

**Phases of the cloud journey:** **Envision** (find opportunities) → **Align** (find gaps and dependencies) → **Launch** (deliver pilots in production) → **Scale** (expand to the size the business needs).

### Exam traps

- "Skills, training, culture, organisational change management" → **People**
- "Business strategy, making sure cloud investment drives business outcomes" → **Business**
- "Programme and project management, risk, benefits, cloud financial management" → **Governance**
- "Architecture, building the cloud platform, CI/CD, data architecture" → **Platform**
- "Identity and access, threat detection, data protection, incident response" → **Security**
- "Monitoring, observability, incident management, patching, service levels" → **Operations**
- "Benefits of the CAF" → reduced business risk, improved ESG performance, increased revenue, increased operational efficiency

________________________________________________________________________________

## Migration Strategies: The 7 Rs

**The problem:** a company has 500 applications. Some should move as they are, some should be rebuilt, and some should simply be switched off. The 7 Rs are the menu of choices, decided **one application at a time**.

| Strategy | Nickname | What you do | Real example | Effort |
|---|---|---|---|---|
| **Retire** | Switch it off | Decommission apps nobody needs | An old reporting tool nobody has opened in two years. Discovery often finds 10–20% of a company's applications are no longer useful | None (saves money) |
| **Retain** | Revisit later | Keep it on-premises for now | A system that was just upgraded, one blocked by regulation, or a mainframe that isn't worth moving yet | None for now |
| **Rehost** | Lift and shift | Move it as it is to EC2, with no code changes | Move 200 virtual machines to EC2 using AWS Application Migration Service | Low |
| **Relocate** | Hypervisor-level lift and shift | Move a whole virtualised environment (e.g. VMware) to the same platform running on AWS, without new hardware or app changes | Move VMware vSphere workloads to VMware running on AWS | Low |
| **Repurchase** | Drop and shop | Replace it with a different product, usually SaaS | Move from a self-hosted CRM to Salesforce, or from an in-house email server to Microsoft 365 | Medium |
| **Replatform** | Lift, tinker and shift | Make a few cloud optimisations without changing the core design | Move a self-managed MySQL server to Amazon RDS; move the app to Elastic Beanstalk | Medium |
| **Refactor** | Re-architect | Rebuild it using cloud-native features for scale and agility | Break a monolith into microservices running on Lambda, API Gateway and DynamoDB | High (most benefit) |

```
Effort:  Retire / Retain  →  Rehost / Relocate  →  Repurchase / Replatform  →  Refactor
          none                 low                   medium                      high
```

### Exam traps

- "Move quickly with **no code changes**" → **Rehost**
- "Move the database to Amazon RDS without changing the application" → **Replatform**
- "Switch to a **SaaS** product" → **Repurchase**
- "Re-architect into **microservices / serverless**" → **Refactor**
- "Decommission applications that are no longer needed" → **Retire**
- "Keep the application on-premises" → **Retain**
- "Move **VMware** workloads without changes" → **Relocate**

________________________________________________________________________________

## Migration Tools and Data Transfer

**The problem:** a migration has stages. You have to find out what you own, build the business case, move the servers, move the databases and move the data, which can mean hundreds of terabytes.

| Stage | Service | What it does |
|---|---|---|
| Build the business case | **Migration Evaluator** | Measures your real on-premises usage and projects what it would cost on AWS (a total cost of ownership comparison) |
| Discover what you have | **AWS Application Discovery Service** | Collects server inventory, utilisation and dependencies between servers |
| Track the migration | **AWS Migration Hub** | One dashboard to track migrations across tools |
| Move servers | **AWS Application Migration Service (MGN)** | Continuously replicates physical, virtual or other-cloud servers to AWS, then cuts over with minutes of downtime. The main **rehost** tool |
| Move databases | **AWS DMS + Schema Conversion Tool** | Migrates databases while the source keeps running (details in Part 4) |
| Move files online | **AWS DataSync** | Automated, encrypted online transfer from on-premises file shares (NFS, SMB) or other storage to S3, EFS or FSx |
| Keep SFTP uploads working | **AWS Transfer Family** | Managed SFTP, FTPS, FTP and AS2 endpoints that store files straight into S3 or EFS. Partners keep uploading the way they always have |
| Move data offline | **AWS Snow Family** | Rugged physical devices AWS ships to you. You load data locally and ship the device back |
| Network links | **Direct Connect, Site-to-Site VPN** | Private or encrypted connections for ongoing transfer (Part 4) |

**The Snow Family**

| Device | What it is | Use |
|---|---|---|
| **Snowball Edge Storage Optimized** | Suitcase-sized rugged device with tens to hundreds of terabytes of storage | Bulk data migration |
| **Snowball Edge Compute Optimized** | Same device with more compute power | Edge computing where there's no reliable internet: ships, mines, military field sites |
| **Snowcone** | Small, portable device | Small transfers and edge sites (discontinued in 2024) |
| **Snowmobile** | A 45-foot shipping container on a truck, up to 100 PB | Exabyte-scale data-centre moves (retired in 2024) |

**Why ship data on a truck? Do the maths.** Sending 100 TB over a 100 Mbps office line takes about **3 months** running flat out. Even over 1 Gbps it takes about 9–10 days. A Snowball arrives, gets loaded and returns in about a week. Rule of thumb: if the network transfer would take **more than about a week**, consider an offline device.

> **2026 note:** AWS has been winding down the Snow Family. Snowcone was discontinued in November 2024, Snowmobile was retired in 2024, and Snowball Edge closed to new customers in November 2025. AWS now points new customers to DataSync, the **AWS Data Transfer Terminal** (physical AWS locations where you bring your own drives and upload at high speed), or partners. Migration Hub and Application Discovery Service also closed to new customers in November 2025. **The exam still asks about Snowball,** so know what it does.

### Exam traps

- "Petabytes of data, limited bandwidth, transfer offline" → **Snowball Edge** (older questions: **Snowmobile** for 100 PB and up)
- "Edge computing in a remote or disconnected location" → **Snowball Edge Compute Optimized**
- "Lift-and-shift servers to AWS" → **AWS Application Migration Service (MGN)**
- "Automated online transfer from an on-premises file share to S3 or EFS" → **DataSync**
- "Partners upload files over SFTP" → **Transfer Family**
- "Build a business case / estimate cost savings before migrating" → **Migration Evaluator**
- "Discover on-premises servers and their dependencies" → **Application Discovery Service**
- "Track migration progress across tools in one place" → **Migration Hub**
- "Migrate a database with minimal downtime" → **DMS**

________________________________________________________________________________

## Cloud Economics

**The problem:** comparing "₹40 lakh for servers" with "₹1.2 lakh a month on AWS" is meaningless unless you count everything, including the costs nobody puts in the server quote.

### CapEx vs OpEx, fixed vs variable

| | CapEx (capital expenditure) | OpEx (operational expenditure) |
|---|---|---|
| What | Upfront spending on physical things you own | Ongoing spending on services you use |
| Example | Buying servers, building a data centre | The monthly AWS bill |
| Cost type | **Fixed**: you pay whether you use it or not | **Variable**: follows usage |
| Risk | Locked in for the 3–5 year life of the hardware | Stop or change any time |

Cloud turns CapEx into OpEx. That's advantage number 1 from the six advantages.

### Total Cost of Ownership (TCO)

TCO counts **every** cost of running something, not just the purchase price. On-premises costs are an iceberg:

```
               Server purchase price            ← what people compare
  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~  waterline
               Data centre rent / building
               Power and 24/7 cooling
               Network equipment and internet links
               Physical security
               Staff: hardware, network, storage admins
               Software licences and support contracts
               Spare capacity bought "just in case"
               Hardware refresh every 3–5 years
               A second site for disaster recovery
```

Tools: **Migration Evaluator** (business case from your real usage) and the **AWS Pricing Calculator** (estimate the AWS side).

### Licensing: BYOL vs License Included

- **License Included:** the licence cost is built into the hourly price, e.g. a Windows Server EC2 instance or Amazon RDS for SQL Server (license included). Simple, and nothing to buy upfront.
- **BYOL (Bring Your Own License):** use licences you already own (Microsoft, Oracle, SAP). Some licences are counted per physical core or socket, and those need **EC2 Dedicated Hosts**, where you can see the physical server. **AWS License Manager** tracks licence use so you stay within your terms.
- **Real example:** a company bought Windows Server Datacenter licences last year. Running them on Dedicated Hosts with BYOL avoids paying for the same licence twice.

### Rightsizing

Matching the instance type and size to what the workload actually needs. Most on-premises servers were sized for a peak that rarely comes and run at low CPU. Copying those sizes 1:1 into AWS wastes money.

**Example:** a server averaging 8% CPU on an `m5.4xlarge` moves to an `m5.xlarge`. That instance now costs **a quarter** as much.

- Tools: **AWS Compute Optimizer**, Cost Explorer rightsizing recommendations, Trusted Advisor.
- **Rightsize first, then buy Savings Plans or Reserved Instances.** Otherwise you commit for years to paying for waste.

### Automation saves money

- **Infrastructure as Code** (CloudFormation) builds environments the same way every time: fewer mistakes, less staff time.
- **Turn off what nobody uses.** Dev and test servers needed 9 AM–9 PM, Monday–Friday, are needed for 60 of the week's 168 hours. Scheduling them off the rest of the time cuts their bill by about **64%**.
- **Auto Scaling** removes idle capacity at night and at weekends.

### Managed services reduce operational cost

Run your own database on EC2 and you patch it, back it up, set up replication and handle failover at 3 AM. With **Amazon RDS, DynamoDB, ECS, EKS, Fargate or Lambda**, AWS does that "undifferentiated heavy lifting". The hourly price may be higher than raw EC2, but the **total** cost, counting staff time and outages, is usually lower.

### Economies of scale

AWS buys servers, power and bandwidth for millions of customers, so its cost per unit is far lower than any single company's, and it passes part of that saving on.

### Exam traps

- "Upfront purchase of hardware" → **CapEx**; "pay as you go" → **OpEx / variable expense**
- "Power, cooling, space and staff for on-premises servers" → part of **TCO**
- "Use existing per-core or per-socket licences" → **BYOL on Dedicated Hosts**; "track licence usage" → **AWS License Manager**
- "Lower cost by matching instance size to the workload" → **rightsizing** (Compute Optimizer)
- "Reduce operational overhead / undifferentiated heavy lifting" → **managed services**
- "Build a business case for migration" → **Migration Evaluator**
- "Estimate the cost of a planned AWS architecture" → **AWS Pricing Calculator**

________________________________________________________________________________

# Part 2: AWS Global Infrastructure (Domain 3)

Where AWS physically lives, and how that geography gives you speed, resilience and legal compliance.

## AWS Regions

**The problem:** users in Mumbai and São Paulo both expect a fast app. Some laws say certain data must stay inside a country. And any single data centre can fail. So AWS builds its infrastructure in clusters around the world, called Regions.

**What it is:** a Region is a **physical location in the world**, such as Mumbai, Frankfurt or Northern Virginia, made up of **multiple, isolated Availability Zones**. Each Region is independent: a problem in one doesn't spread to the others, and **your data stays in the Region you choose unless you move it.**

**Region codes you'll see:**

| Code | Location |
|---|---|
| `ap-south-1` | Mumbai |
| `ap-south-2` | Hyderabad |
| `us-east-1` | Northern Virginia (the oldest Region, since 2006; new services usually launch here first) |
| `eu-central-1` | Frankfurt |
| `ap-southeast-1` | Singapore |

AWS runs 30+ Regions and keeps adding more (see the AWS Global Infrastructure page for the current map).

### How to choose a Region: 4 factors

1. **Compliance and data residency** (usually decides first). Example: since 2018, India's central bank (RBI) has required payment system data to be stored only in India, so Indian payment apps run in Mumbai or Hyderabad. Europe's GDPR pushes many companies to keep EU personal data in EU Regions.
2. **Latency (closeness to users).** An Indian user reaching Mumbai gets a response in tens of milliseconds; reaching the US takes around 200 ms or more per round trip. Users feel that difference.
3. **Service availability.** Not every service or feature exists in every Region. New ones often start in `us-east-1`.
4. **Pricing.** The same service costs different amounts in different Regions. São Paulo, for example, is usually pricier than Northern Virginia.

### Global, Regional and AZ-level services

| Scope | Meaning | Examples |
|---|---|---|
| **Global** | One service for the whole account, not tied to a Region | IAM, Route 53, CloudFront, AWS Organizations |
| **Regional** | Lives in a Region you choose | S3 buckets, DynamoDB, Lambda, VPC, SQS, RDS |
| **AZ-level** | Lives in one specific AZ | EC2 instance, EBS volume, subnet |

S3 is the classic trick: **bucket names are globally unique**, but each bucket and its data live in **one Region**.

### Exam traps

- "Data must not leave the country" → choose a **Region in that country**; AWS does not move your data between Regions on its own
- "Reduce latency for users in a country" → deploy in the **nearest Region** (and/or use CloudFront)
- "Factors when choosing a Region" → **compliance, latency, service availability, pricing**
- IAM is **global**; S3 is **regional** (with a global name); EC2 and EBS are **AZ-scoped**

________________________________________________________________________________

## Availability Zones

**What it is:** an Availability Zone (AZ) is **one or more discrete data centres with redundant power, networking and connectivity**, inside a Region. Most Regions have **3 or more AZs**.

- AZs are **physically separated** by a meaningful distance, many kilometres, so that a fire, flood or power cut is unlikely to hit two of them. They are all within about 100 km of each other.
- They're linked by high-bandwidth, low-latency private fibre, fast enough to copy data between AZs synchronously.
- Names look like `ap-south-1a`. A detail most people don't know: AWS shuffles which physical AZ is called "1a" for each account, so customers don't all crowd into the first one. The **AZ ID** (e.g. `aps1-az1`) is the true identity.

**Everyday comparison:** the Region is a city. AZs are separate industrial areas in different parts of that city, each with its own power substation. A sensible business keeps a branch in at least two of them.

**Design rule:** production workloads use **at least 2 AZs**.

### Exam traps

- An **AZ is one or more data centres**; a **Region contains multiple AZs** (never the other way round)
- "Protect against a data-centre failure" → deploy across **multiple AZs**
- AZs in a Region **don't share single points of failure** and are connected by low-latency links

________________________________________________________________________________

## Multi-AZ vs Multi-Region Design

**The problem: whole Regions have gone down**

- **28 February 2017:** an engineer debugging S3 billing in `us-east-1` mistyped a command and removed far more servers than intended. S3 in that Region was down for about four hours, taking thousands of websites and apps with it. Even AWS's own status page couldn't show the outage properly, because it relied on S3.
- **7 December 2021:** network problems inside `us-east-1` disrupted many services for hours, including parts of Amazon's own delivery operations.
- **20 October 2025:** a DNS automation problem with DynamoDB in `us-east-1` set off a cascading outage that lasted many hours and hit thousands of apps worldwide.

The lesson: **a single AZ, or even a single Region, can fail.** Whether your app survives depends on your design.

| | Multi-AZ | Multi-Region |
|---|---|---|
| Protects against | A data-centre (AZ) failure | A whole-Region failure |
| Also gives you | | Lower latency for users around the world; data kept in each country |
| Who needs it | **Every production workload** | Critical systems, global apps, strict DR or data-residency needs |
| Cost and complexity | Low extra cost, built into many services | Higher: duplicate infrastructure and data replication |
| AWS tools | ELB, Auto Scaling, RDS Multi-AZ, S3 and DynamoDB (automatic), EFS | Route 53 failover or latency routing, S3 Cross-Region Replication, DynamoDB Global Tables, Aurora Global Database, CloudFront, AWS Backup cross-Region copies |

**When to use multiple Regions** (straight from the exam guide): **disaster recovery and business continuity, low latency for end users in different parts of the world, and data sovereignty.**

### Exam traps

- "Highly available application" → **multiple AZs**
- "Survive a Region-wide outage" / "disaster recovery to another geography" → **multiple Regions**
- "Serve users on several continents with low latency" → **multiple Regions** (plus CloudFront)
- "Keep each country's data inside that country" → **a Region per country** (data sovereignty)

________________________________________________________________________________

## Edge Locations

**What it is:** a small AWS site in a major city that **caches (stores copies of) content close to users**, so they get it faster. There are hundreds of edge locations worldwide, far more than Regions.

**Everyday comparison:** a Region is the main factory; an edge location is the local shop in your area. The factory makes the product once, and the local shop keeps popular items in stock, so you don't wait for a delivery from the factory every time.

**How it works with CloudFront:**

```
User in Kolkata ──► nearest edge location (Kolkata)
                        │
                        ├── content cached?  YES → served instantly (low latency)
                        └── NO → fetched from the origin (e.g. S3 in Mumbai),
                                 cached at the edge, then served
                                 (the next user gets it from the cache)
```

### Region vs Availability Zone vs Edge Location

| | Region | Availability Zone | Edge Location |
|---|---|---|---|
| What | A geographic area (e.g. Mumbai) | One or more data centres inside a Region | A small site in a city, close to users |
| Purpose | Run your full workloads | Fault tolerance within a Region | Deliver content with low latency |
| How many | 30+ | Usually 3+ per Region | Hundreds |
| Run EC2 there? | Yes | Yes | No |

**Regional edge cache:** a bigger cache between the edge locations and your origin. It holds content that isn't popular enough to stay at every edge location.

### Services that use edge locations

| Service | What it does at the edge |
|---|---|
| **Amazon CloudFront** | Content delivery network (CDN): caches websites, images, videos and APIs |
| **Amazon Route 53** | DNS: answers domain-name lookups from the nearest location |
| **AWS Global Accelerator** | Routes traffic over the AWS global network to the fastest healthy endpoint |
| **S3 Transfer Acceleration** | Speeds up long-distance uploads to S3 by entering AWS at the nearest edge |
| **AWS Shield / AWS WAF** | Block DDoS attacks and malicious requests at the edge, before they reach your app |
| **Lambda@Edge / CloudFront Functions** | Run small pieces of code at the edge, close to users |

### Exam traps

- "Cache content close to users / reduce latency globally" → **CloudFront + edge locations**
- "Faster uploads to S3 from far away" → **S3 Transfer Acceleration**
- "Static IP addresses and the fastest route for a global app, no caching" → **Global Accelerator** (CloudFront caches; Global Accelerator does not)
- "Protect against DDoS at the edge" → **AWS Shield**
- Edge locations **don't run EC2 or databases**; that happens in Regions and AZs
- Edge locations outnumber Regions and AZs

________________________________________________________________________________

## Points of Presence

**What it is:** a Point of Presence (PoP) is an AWS site **between a Region and the end user**, used to deliver content and network traffic faster. It can be owned by AWS or by a trusted partner, and is usually connected to the major internet providers in that city.

**Simple way to remember:** **PoP is the umbrella term. Edge locations and regional edge caches are the two kinds of PoP.**

```
                     Points of Presence (PoPs)
                    /                          \
          Edge locations                 Regional edge caches
   (many, small, closest to users)   (fewer, bigger, between edge
                                      locations and the Region)

User ──► Edge location ──► Regional edge cache ──► Origin (S3 / EC2 in a Region)
         (checked first)   (checked if the edge misses)  (fetched if both miss)
```

**Everyday comparison:** the Region is the central warehouse, regional edge caches are city distribution centres, and edge locations are neighbourhood shops. All of the shops and distribution centres together are the "points of presence".

| | Edge location | Regional edge cache |
|---|---|---|
| Number | Hundreds | A small number |
| Size | Small cache | Larger cache |
| Holds | Popular content | Less popular content that has dropped out of edge locations |
| Position | Closest to users | Between edge locations and the origin |

### Exam traps

- "Intermediate location between a Region and the end user" → **Point of Presence**
- Edge locations and regional edge caches are **both** PoPs
- PoPs deliver content and traffic; they **don't** run your EC2 instances or databases

________________________________________________________________________________

## AWS Global Network: On-Ramp and Off-Ramp

**What it means:** edge locations are the **entry and exit points** of the **AWS Global Network**, AWS's own private, fast fibre network linking all its Regions and edge locations.

- **On-ramp:** traffic **enters** the AWS network at the edge location nearest the user, then travels on AWS's private network instead of the slower, congested public internet.
- **Off-ramp:** traffic **leaves** the AWS network at the edge location nearest the user, delivering content or compute right next to them.

**Everyday comparison:** an expressway. The on-ramp is where you join near your home; the off-ramp is where you leave near your destination. In between you drive on the fast highway instead of crowded city roads (the public internet).

```
User (Kolkata) ──► Edge location ══════ AWS Global Network ══════► Region (us-east-1)
                   (ON-ramp)          (private, fast backbone)

Region ══════ AWS Global Network ══════► Edge location ──► User
                                         (OFF-ramp)
```

| Ramp | Service | What happens |
|---|---|---|
| **On-ramp** | **AWS Global Accelerator** | User traffic enters AWS at the nearest edge and rides the AWS network to your app in a far-away Region |
| **On-ramp** | **S3 Transfer Acceleration** | Uploads enter AWS at the nearest edge, then travel fast to the bucket's Region |
| **Off-ramp** | **Amazon CloudFront** | Cached content and edge compute are served from the edge location nearest the user |

**AWS Direct Connect locations** are the on-ramp from your **own data centre** into AWS, over a private dedicated line.

### Exam traps

- "Use edge locations to reach resources in another Region over the AWS network" → **on-ramp** → **Global Accelerator / S3 Transfer Acceleration**
- "Deliver content or compute near the end user" → **off-ramp** → **CloudFront**

________________________________________________________________________________

## Local Zones

**What it is:** an **extension of an AWS Region** placed in a big city, close to your users. It lets you run compute and storage there with **single-digit millisecond latency**, without that city having a full Region.

**Everyday comparison:** the Region is a bank's head office in another city; a Local Zone is a branch in your city. It handles the most common work locally, and everything else goes back to head office.

```
Parent Region (us-west-2, Oregon)
├── AZ-a, AZ-b, AZ-c ...                         (full set of services)
└── Local Zone: us-west-2-lax-1a (Los Angeles)   (a subset of services,
        │                                          right next to LA users)
        └── connected back to the parent Region over AWS's private network
```

India has Local Zones too, for example in **Delhi** and **Kolkata**, with Mumbai as the parent Region.

**Key points**

- **Belongs to a parent Region** and is named after it, e.g. `us-west-2-lax-1a`.
- **You must opt in** before you can use it.
- **Extend your VPC** into it by creating a **subnet in the Local Zone**.
- **Only some services** are available there, such as EC2, EBS and load balancers. Everything else is used from the parent Region.
- **Use cases:** online gaming, live video production, AR/VR, real-time ML inference, and data residency within a specific city or country.

### Local Zones vs similar options

| | What it is | Runs your EC2? | Best for |
|---|---|---|---|
| **Region / AZ** | Full AWS data centres | Yes | Most workloads |
| **Local Zone** | Extension of a Region in a big city | Yes (some services) | Ultra-low latency for users in that city |
| **Wavelength Zone** | AWS compute inside a telecom's **5G network** | Yes (some services) | Ultra-low latency for **mobile / 5G** devices |
| **Outposts** | AWS hardware in **your own data centre** | Yes | Hybrid cloud, data that must stay on-premises |
| **Edge location** | Cache and network site near users | **No** | Content delivery, DNS, DDoS protection |

### Exam traps

- "Latency-sensitive app for users in a specific big city" / "single-digit millisecond latency in a metro area" → **Local Zone**
- "Ultra-low latency for 5G mobile devices" → **Wavelength**
- "AWS services inside your own data centre" → **Outposts**
- "Cache content close to users" → **CloudFront**, not a Local Zone
- A Local Zone is **not** a full Region; it **extends a parent Region** with some of its services

________________________________________________________________________________

## Wavelength Zones

**What it is:** AWS compute and storage placed **inside a telecom provider's 5G network**. Traffic from 5G phones and devices reaches your app **without leaving the mobile network**, giving **ultra-low latency**.

**Everyday comparison:** normally your phone's request leaves the mobile network, crosses the internet and reaches an AWS Region far away. Wavelength puts a small AWS counter **inside the telecom company's own building**, so the request is served right there.

```
WITHOUT Wavelength:
5G phone ──► telecom 5G network ──► public internet ──► AWS Region   (more hops, more delay)

WITH Wavelength:
5G phone ──► telecom 5G network ──► Wavelength Zone (your EC2)        (stays in the 5G network)
                                          │
                                          └── connected to the parent Region for everything else
```

**Key points**

- Built with telecom partners such as Verizon (US), Vodafone (Europe), KDDI (Japan), SK Telecom (South Korea) and Bell (Canada).
- **Extends a parent Region**, like a Local Zone. You opt in, then create a **subnet in the Wavelength Zone**.
- A **carrier gateway** connects that subnet to the telecom network and the internet.
- Only some services (EC2, EBS and a few more).
- **Use cases:** connected cars, AR/VR, live video streaming, real-time multiplayer games, smart factories, real-time ML on mobile.

| | Wavelength Zone | Local Zone |
|---|---|---|
| Where | Inside a **telecom's 5G network** | In a **big city**, as an AWS site |
| Who benefits | **Mobile / 5G devices** | Any users in that city |
| Extends | A parent Region | A parent Region |

### Exam traps

- "Ultra-low latency for **5G** / **mobile** devices" → **Wavelength**
- "AWS infrastructure inside a **telecom provider's** network" → **Wavelength**
- "Low latency for users in a specific **city**" (not 5G-specific) → **Local Zone**

________________________________________________________________________________

## AWS Outposts

**What it is:** **AWS hardware (servers and racks) installed in your own data centre or office**, fully managed by AWS. You run AWS services on-premises with the **same APIs, console and tools** as in the AWS cloud. It's AWS's main **hybrid cloud** service.

**Everyday comparison:** instead of you going to the AWS restaurant, AWS sends its own kitchen, equipment and chefs to your house. Same dishes, same recipes, cooked in your home.

```
Your data centre
└── AWS Outposts rack (owned and managed by AWS)
       │  runs EC2, EBS, S3 on Outposts, ECS, EKS, RDS ...
       │
       └── service link ──► Parent AWS Region
                            (management, updates and all other AWS services)
```

**Key points**

- **AWS delivers, installs, monitors, patches and maintains** the hardware. You don't buy or manage the servers yourself.
- **Same experience as the cloud**, so apps work the same on-premises and in AWS.
- **Needs a connection to a parent Region** (the "service link").
- **Form factors:** **Outposts racks** (full 42U racks for big deployments) and **Outposts servers** (1U or 2U servers for small sites such as shops, branch offices and factories).
- **Use cases:** low latency to systems that must stay on-premises (factory machines, hospital equipment), local processing of large data, data residency, and modernising apps before moving them to the cloud.

**Shared responsibility shifts with Outposts:** AWS looks after the Outposts hardware and software. **You** look after the **physical security of your site**, power, cooling, and the network link to the Region. (In normal AWS Regions, physical security is AWS's job.)

| | Outposts | Local Zone | Wavelength Zone |
|---|---|---|---|
| Where | **Your own data centre** | AWS site in a **big city** | Inside a **telecom's 5G network** |
| Who owns the building | **You** | AWS | Telecom partner |
| Best for | Hybrid cloud, on-premises needs | Low latency for a city | Low latency for 5G devices |

### Exam traps

- "Run AWS services **on-premises** / in **your own data centre**" → **Outposts**
- "Hybrid cloud with the **same AWS APIs and tools** on-premises" → **Outposts**
- "Who handles **physical security** of an Outpost?" → **the customer**
- Outposts ≠ Direct Connect: Outposts brings **AWS hardware to you**; Direct Connect is a **network line** from you to AWS

________________________________________________________________________________

## AWS in China and GovCloud

**AWS China:** AWS has **separate China Regions**, completely **isolated from all other AWS Regions**. To follow Chinese law, they are run by **local Chinese partner companies**, not directly by AWS.

| Region | Code | Operated by |
|---|---|---|
| **Beijing** | `cn-north-1` | **Sinnet** |
| **Ningxia** | `cn-northwest-1` | **NWCD** (Ningxia Western Cloud Data) |

**Everyday comparison:** global AWS and AWS China are two franchises of the same brand. Mostly the same menu, but different owners and different membership cards, and one's card doesn't work at the other.

- **Separate account needed:** a normal AWS account **cannot** use the China Regions, and a China account cannot use global Regions. China has its own console at **amazonaws.cn**.
- **Chinese business needed:** to sign up you generally need a **legal business entity in China**.
- **ICP licence:** hosting a public website in China needs an **ICP (Internet Content Provider) licence or filing** from the Chinese government.
- **Not every service is available**, and new features often arrive later.

**AWS GovCloud (US):** another isolated set of Regions, for **US government agencies and contractors** with strict compliance needs (such as ITAR and FedRAMP High). Only vetted US persons can manage it.

### Exam traps

- "Run workloads in mainland China" → **AWS China Regions** (Beijing, Ningxia), with a **separate AWS China account**
- "Can a global AWS account access the China Regions?" → **No**
- China Regions are operated by **local partners** (Sinnet, NWCD), not by AWS directly
- "Isolated Region for sensitive US government workloads" → **AWS GovCloud (US)**

________________________________________________________________________________

## AWS Ground Station

**What it is:** a **fully managed service for communicating with satellites**. You download (and send) satellite data, process it and store it in AWS, **without building your own ground stations** (the big dish antennas).

**Everyday comparison:** instead of building a giant dish to talk to your satellite, you **rent time on AWS's antennas** by the minute, the way you'd book a meeting room instead of building an office.

```
Satellite ──(radio signal)──► AWS Ground Station antenna (near an AWS Region)
                                     │
                                     └──► your VPC: EC2 processes the data ──► S3 stores it
```

- Antennas sit **near AWS Regions** around the world.
- You **schedule a "contact"**: a time slot when your satellite passes over an antenna.
- **Pay per minute** of antenna time. No hardware to buy.
- Data lands **straight in AWS** (EC2, S3), ready for processing and ML.
- **Use cases:** weather forecasting, earth imaging, disaster monitoring, communications, agriculture and climate research.

### Exam traps

- "Control satellites or download satellite data without building ground infrastructure" → **AWS Ground Station**
- Ground Station is a **managed service**, not a type of Region or zone

________________________________________________________________________________

# Part 3: Security and Compliance (Domain 2, 30%)

The biggest domain after technology. Who is responsible for what, how access works, which service protects against which threat, and how to prove compliance.

## Shared Responsibility Model

**The problem:** when your data sits in someone else's data centre, who is to blame if it leaks? Without a clear split, each side assumes the other is handling it. AWS answers this with one rule:

> **AWS is responsible for security OF the cloud. You are responsible for security IN the cloud.**

**Everyday comparison:** renting a flat in a gated society. The builder and society (AWS) look after the building structure, the lifts, the boundary wall and the guard at the main gate. You (the customer) lock your own door, decide who gets a copy of your key, and look after what's inside.

| AWS: security **OF** the cloud | You: security **IN** the cloud |
|---|---|
| Physical data centres: guards, cameras, access control | Your **data**, and whether it's encrypted |
| Hardware: servers, storage, network equipment | **Who can access what** (IAM users, roles, permissions) |
| Global network and the virtualization layer (hypervisor) | **Operating system** patches on EC2 |
| Software of managed services (e.g. the database engine in RDS) | Your **application** code |
| Securely destroying old disks | **Security groups**, network ACLs and firewall settings |
| | Network configuration of your VPC |

### The line moves depending on the service

The more AWS manages, the less you manage:

| Service | AWS handles | You still handle |
|---|---|---|
| **EC2** (IaaS) | Hardware, hypervisor, physical security | Guest OS patching, installed software, security groups, data, IAM |
| **RDS** (managed database) | Hardware, OS, database engine installation and patching, backups infrastructure | Database users and permissions, network access rules, your data, encryption settings |
| **Lambda** (serverless) | Hardware, OS, runtime, scaling | Your function code, its IAM permissions, your data |
| **S3** (storage service) | Infrastructure, durability, availability | Bucket policies, who can access, public access settings, encryption choice, your data |

### Shared controls (both sides do their part)

- **Patch management:** AWS patches the infrastructure; you patch your guest OS and applications.
- **Configuration management:** AWS configures its infrastructure; you configure your OS, databases and apps.
- **Awareness and training:** AWS trains its employees; you train yours.

**Inherited controls** are ones you get entirely from AWS, such as physical and environmental controls.

### A real story: the Capital One breach (2019)

Capital One ran on AWS. An attacker exploited a **misconfigured web application firewall** running on the bank's EC2 instance, obtained temporary credentials of an **IAM role that had far more S3 permissions than it needed**, and downloaded data on about 106 million people. AWS's own infrastructure was never breached: the firewall configuration and the role permissions were **the customer's side** of the model. A US regulator fined Capital One $80 million. The lesson: the cloud can be secure while your configuration is not.

### Exam traps

- "Who patches the guest OS on EC2?" → **the customer**
- "Who patches the database engine on RDS?" → **AWS**
- "Physical security of data centres" / "destroying old storage devices" → **AWS**
- "Encrypting data", "managing IAM users", "configuring security groups" → **the customer**
- "Patch management", "configuration management", "awareness and training" → **shared controls**
- Moving from EC2 → RDS → Lambda, **AWS takes on more** responsibility

________________________________________________________________________________

## IAM: The Root User

**What it is:** when you create an AWS account, you get one identity that signs in with the account's email address and password: the **root user**. It has **complete, unrestricted access** to everything in the account, including billing and closing the account. IAM policies cannot limit it.

**Everyday comparison:** the master key to the entire building. You don't carry it around daily; you lock it in a safe and use your own flat key.

**Best practices**

1. **Turn on MFA** for the root user right away. (Since 2024, AWS has been making root MFA mandatory.)
2. **Never create access keys** for the root user.
3. **Don't use it for everyday work.** Create an administrator through IAM Identity Center or IAM, and use that.
4. Use a secure, monitored email address for the account, e.g. a shared team mailbox, not one person's inbox.

**Tasks that only the root user can do**

- Change account settings: account name, email address, root password
- **Close the AWS account**
- **Restore IAM user permissions** (e.g. when the only administrator has locked themselves out)
- Activate IAM access to the Billing and Cost Management console
- View certain tax invoices
- Register as a seller in the Reserved Instance Marketplace
- Turn on **MFA Delete** for an S3 bucket
- Edit or delete an S3 bucket policy that denies access to everyone
- Sign up for AWS GovCloud (US)

### Exam traps

- "Which task requires the root user?" → closing the account, changing the account email or root password, restoring IAM permissions, MFA Delete on S3
- "Best practice for the root user" → **enable MFA, don't use it daily, no access keys**
- The root user is **not** limited by IAM policies

________________________________________________________________________________

## IAM: Users, Groups, Roles and Policies

**The problem:** a company has 50 developers, 5 finance staff, 3 contractors and 20 applications, all needing different access to AWS. Sharing one login is a disaster: no accountability, no way to remove one person. **AWS Identity and Access Management (IAM)** lets you control **who** can do **what** on **which** resources.

IAM is **global** and **free**.

**Authentication vs authorization:** authentication proves **who you are** (password, MFA). Authorization decides **what you're allowed to do** (policies).

### The four building blocks

| Building block | What it is | Everyday comparison | Example |
|---|---|---|---|
| **User** | A person or application with **long-term credentials**: a password for the console and/or access keys for the CLI and SDKs | An employee ID card | `priya`, `deploy-script` |
| **Group** | A collection of users. Attach permissions to the group and every member gets them | A department | `Developers`, `Finance` |
| **Role** | An identity with permissions but **no long-term credentials**. Trusted users or services **assume** it and get **temporary credentials** | A visitor badge handed out at reception and returned at the end of the visit | An EC2 instance reading from S3; a user from another AWS account |
| **Policy** | A **JSON document** that lists what is allowed or denied | The rulebook printed on the back of the ID card | "Can read objects in bucket `reports`" |

**Key facts**

- A **new user has no permissions** until you grant them (everything is denied by default).
- A user can be in **multiple groups**. Groups **can't contain other groups**.
- **Roles are the right way to give AWS services access.** An EC2 instance that needs S3 should get a **role**, never access keys saved on the server.
- Roles are also used for **cross-account access** (letting another AWS account in) and **federation** (letting corporate users in without IAM users).

### What a policy looks like

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::reports",
        "arn:aws:s3:::reports/*"
      ]
    }
  ]
}
```

- **Effect:** `Allow` or `Deny`
- **Action:** which API calls (e.g. `s3:GetObject`, `ec2:StartInstances`)
- **Resource:** which resources, identified by their **ARN** (Amazon Resource Name)
- **Condition** (optional): when it applies, e.g. only from the office IP range, or only with MFA

**How AWS decides:** everything starts as **denied**. An explicit **Allow** opens access. An explicit **Deny always wins** over any Allow.

### Types of policies

| Type | Attached to | Notes |
|---|---|---|
| **AWS managed policy** | Users, groups, roles | Written and kept up to date by AWS, e.g. `ReadOnlyAccess`, `AdministratorAccess` |
| **Customer managed policy** | Users, groups, roles | Written by you, reusable across identities |
| **Inline policy** | One specific user, group or role | Embedded in that identity and deleted with it |
| **Resource-based policy** | A resource, e.g. an S3 bucket policy | Says who may access *this resource*, including other accounts |
| **Service control policy (SCP)** | Accounts or OUs in AWS Organizations | Sets the **maximum** permissions; grants nothing on its own (see Organizations) |

### Principle of least privilege

Give every user and service **only the permissions it needs for its job, and nothing more.** Start small and add permissions when needed. The Capital One breach (see Shared Responsibility) happened largely because a role had far more access than its job required.

### Exam traps

- "An application on EC2 needs to access S3 securely" → attach an **IAM role** (not access keys)
- "Give permissions to 30 developers at once" → put them in an **IAM group** and attach a policy to it
- "JSON document that defines permissions" → **IAM policy**
- "Temporary credentials" → **IAM role** (issued by AWS STS, the Security Token Service)
- "Grant only the permissions required" → **principle of least privilege**
- "Explicit deny vs allow" → **deny wins**
- "Allow another AWS account to access a resource" → **cross-account IAM role** or a **resource-based policy**

________________________________________________________________________________

## IAM Credentials, MFA and Best Practices

**Multi-factor authentication (MFA):** something you **know** (password) + something you **have** (a device). A stolen password alone is then useless.

| MFA type | Example |
|---|---|
| Virtual authenticator app | An authenticator app on your phone showing a 6-digit code that changes every 30 seconds |
| Passkey or FIDO security key | A YubiKey you tap, or your phone's fingerprint/face unlock |
| Hardware TOTP token | A small key-fob device showing codes |

**Password policy:** set rules for IAM users: minimum length, required character types, expiry, and preventing reuse of old passwords.

### Access keys: the most leaked secret in the cloud

Access keys (an **Access Key ID** plus a **Secret Access Key**) let the CLI, SDKs and scripts call AWS. They are as powerful as a password and never expire on their own.

**A real pattern:** developers accidentally push access keys to a public GitHub repository. Automated bots scan GitHub constantly and can find such keys within minutes, then launch crypto-mining servers on the victim's account. People have woken up to bills worth lakhs. AWS also scans public repositories and, when it finds a leaked key, attaches a quarantine policy to it and emails the account owner.

**Rules for access keys**

- **Never** put them in code, in Git, or on an EC2 instance. Use **IAM roles** instead.
- Prefer **temporary credentials** (roles, IAM Identity Center) over long-term keys.
- **Rotate** keys regularly and delete unused ones.
- Never create access keys for the root user.

### Storing secrets

| Service | What it stores | Key feature | Cost |
|---|---|---|---|
| **AWS Secrets Manager** | Database passwords, API keys, OAuth tokens | **Automatic rotation** of secrets (e.g. RDS passwords) on a schedule | Paid per secret per month |
| **Systems Manager Parameter Store** | Configuration values and secrets | Simple hierarchical storage, can encrypt with KMS; no built-in rotation | Standard tier is free |

### Tools to audit IAM

| Tool | What it tells you |
|---|---|
| **IAM credential report** | A CSV of **all users** in the account and the status of their passwords, access keys and MFA |
| **Last accessed information** (Access Advisor) | Which services a user or role has **actually used**, so you can remove unused permissions |
| **IAM Access Analyzer** | Which resources are **shared with outside accounts or the public**; also finds unused access and checks policies for mistakes |

### Exam traps

- "Add a second layer of protection to sign-in" → **MFA**
- "Credentials for the CLI or SDK" → **access keys**
- "Automatically rotate database credentials" → **Secrets Manager**
- "Store configuration values cheaply" → **Systems Manager Parameter Store**
- "List all users and the status of their credentials" → **IAM credential report**
- "Find resources shared with external entities" → **IAM Access Analyzer**
- "Enforce password length and complexity" → **IAM password policy**

________________________________________________________________________________

## IAM Identity Center, Federation and Cognito

**The problem:** a company with 500 employees and 20 AWS accounts. Creating IAM users in every account is unmanageable, and when someone leaves, forgotten logins linger in accounts nobody checks. Employees already have a company login (e.g. Microsoft Entra ID or Okta); they shouldn't need another 20.

### AWS IAM Identity Center (formerly AWS Single Sign-On)

- **One place to manage workforce access** to **multiple AWS accounts** and business applications.
- Connects to your existing identity provider (Microsoft Entra ID, Okta and others) or uses its own user directory.
- Employees sign in once to an **access portal** and pick the account and role they need (**single sign-on**).
- **Permission sets** define what people can do in each account.
- Credentials are **temporary**. Disable someone in the company directory and their AWS access goes too.
- It's AWS's **recommended way** for people to access AWS.

### Federation

**Federation** lets users sign in with an identity from **outside AWS** (a corporate directory via SAML 2.0, or OpenID Connect) and assume an IAM role, **without creating IAM users** for them.

### Amazon Cognito: login for *your app's* customers

IAM and Identity Center are for **your staff** accessing AWS. **Cognito** is for **the users of your web or mobile app**.

- Sign-up, sign-in and password reset screens without building your own authentication system.
- Social sign-in with Google, Apple, Facebook or Amazon, plus enterprise identity providers.
- MFA, and millions of users.
- **User pools** = the user directory and sign-in; **identity pools** = hand out temporary AWS credentials to app users (e.g. so a mobile app can upload straight to S3).

**Real example:** the "Sign in with Google" button on a startup's mobile app, backed by Cognito.

**AWS Directory Service** gives you a managed Microsoft Active Directory in AWS, or connects AWS to your existing on-premises AD.

### Exam traps

- "Single sign-on for employees across **multiple AWS accounts**" → **IAM Identity Center**
- "Use existing corporate credentials to access AWS" → **federation** (Identity Center or SAML with IAM roles)
- "Sign-up and sign-in for a **mobile or web app's users**" → **Amazon Cognito**
- "Managed Microsoft Active Directory" → **AWS Directory Service**

________________________________________________________________________________

## AWS Organizations and Control Tower

**The problem:** one AWS account for everything means a developer testing in "dev" can accidentally delete production, one leaked key exposes everything, and nobody can tell which team spent what. Companies use **many accounts**: one per environment, team or project. That creates a new problem: managing 50 accounts.

### AWS Organizations

- **Manage many AWS accounts centrally.** One **management account** (it pays the bills) plus **member accounts**.
- Group accounts into **Organizational Units (OUs)**, e.g. `Production`, `Development`, `Security`.
- **Service Control Policies (SCPs):** guardrails that set the **maximum permissions** for an account or OU. Even an account's administrator can't go beyond them. SCPs **don't grant** anything themselves.
- **Consolidated billing:** one bill for all accounts, combined volume discounts, shared Reserved Instance and Savings Plans discounts (details in Part 5).
- Create new accounts with an API call.
- **Free.**

**Example SCPs**

- Deny every action outside `ap-south-1` and `ap-south-2` (data must stay in India).
- Deny turning off CloudTrail (protect the audit trail).
- Deny leaving the organisation.

```
Management account (billing, Organizations)
├── OU: Security      → log-archive account, security-tools account
├── OU: Production    → payments-prod, website-prod      (SCP: deny regions outside India)
└── OU: Development   → dev-team-a, dev-team-b           (SCP: deny expensive instance types)
```

### AWS Control Tower

- Sets up and governs a **secure multi-account environment** (a **landing zone**) following AWS best practices, **automatically**.
- Applies **controls** (formerly "guardrails"): **preventive** ones (using SCPs, which stop bad actions) and **detective** ones (using AWS Config, which spot rule-breaking).
- **Account Factory** creates new, pre-configured accounts on demand.
- A dashboard shows compliance across all accounts.

**Everyday comparison:** Organizations is the bricks, cement and tools. Control Tower is a ready-made, well-planned township built from them, with rules already in place.

**AWS Resource Access Manager (RAM)** shares resources such as subnets or Transit Gateways between accounts, so each account doesn't need its own copy.

### Exam traps

- "Centrally manage multiple AWS accounts" / "consolidated billing" → **AWS Organizations**
- "Restrict what services or Regions member accounts can use" → **Service Control Policies**
- "Set up a new multi-account environment with best-practice guardrails automatically" → **AWS Control Tower**
- "Group accounts by environment or department" → **Organizational Units**
- SCPs **limit** permissions; they never **grant** them

________________________________________________________________________________

## Encryption and Key Management

**The problem:** if someone steals a disk, a backup or a network packet, encryption makes what they took useless without the key. The hard part is not encrypting; it's **managing the keys**: storing them safely, controlling who can use them, rotating them and logging their use.

**Two states of data**

| | At rest | In transit |
|---|---|---|
| Meaning | Stored data: disks, databases, backups, S3 objects | Data moving over a network |
| How | Encrypt with keys (usually from KMS) | TLS / HTTPS (the padlock in your browser) |
| Example | An encrypted EBS volume or S3 object | A user's browser talking to your load balancer over HTTPS |

### AWS Key Management Service (KMS)

- **Create and control encryption keys** used to protect your data.
- Integrated with 100+ AWS services: tick "encrypt" on EBS, S3, RDS and others, and KMS supplies the key.
- Keys are protected by hardware security modules and **never leave KMS unencrypted**.
- **Every use of a key is logged in CloudTrail**: you can prove who decrypted what, and when.
- Key types: **AWS owned** (invisible to you), **AWS managed** (created for you per service, e.g. `aws/s3`), and **customer managed** (you control the key policy, rotation and deletion).

### AWS CloudHSM

- **Dedicated, single-tenant hardware security modules** in your VPC.
- **You alone** manage the keys and users. AWS manages the hardware but **can't access your keys**.
- Validated to a high government security standard (FIPS 140 Level 3).
- Use when a regulation demands sole control of keys on dedicated hardware, or for apps that need a standard HSM interface.

**KMS vs CloudHSM in one line:** KMS = shared, fully managed and easy; CloudHSM = dedicated hardware that only you control.

### AWS Certificate Manager (ACM)

- Provisions, manages and **automatically renews** SSL/TLS certificates for HTTPS.
- **Public certificates are free** when used with Elastic Load Balancing, CloudFront and API Gateway.
- **Why it matters:** expired certificates cause real outages. In February 2020, Microsoft Teams went down for hours because an authentication certificate expired. ACM's automatic renewal removes that risk.

### Encryption in S3 (the most-asked example)

- Since January 2023, **every new object in S3 is encrypted at rest automatically** (SSE-S3, with keys managed by S3).
- Options: **SSE-S3** (default), **SSE-KMS** (keys in KMS, with audit trail and access control), **SSE-C** (you provide the key with every request) and **client-side encryption** (you encrypt before uploading).

### Exam traps

- "Create and manage encryption keys, integrated with AWS services" → **KMS**
- "Dedicated hardware, customer has sole control of keys, FIPS 140 Level 3" → **CloudHSM**
- "Free SSL/TLS certificates for a load balancer, with automatic renewal" → **ACM**
- "Encrypt data in transit" → **TLS / HTTPS** (certificates from ACM)
- "Who decides whether data is encrypted?" → **the customer** (shared responsibility)
- "Audit every use of an encryption key" → **KMS + CloudTrail**

________________________________________________________________________________

## Network and Application Protection: WAF, Shield and Firewalls

**The problem:** a public website faces two kinds of attack. **Clever attacks** try to trick your application, e.g. typing SQL code into a login box (SQL injection) to dump your database. **Brute-force attacks** flood you with so much fake traffic that real customers can't get in (DDoS).

**Everyday comparison for DDoS:** thousands of fake customers crowding the door of a shop so real customers can't enter.

### Security groups and network ACLs

The firewalls inside your VPC (details in Part 4, VPC section):

- **Security group:** firewall around each **instance**, **stateful**, **allow rules only**.
- **Network ACL:** firewall at the **subnet** boundary, **stateless**, **allow and deny** rules.

### AWS WAF (Web Application Firewall)

- Filters **web requests (layer 7: HTTP/HTTPS)** before they reach your app.
- Sits in front of **CloudFront, Application Load Balancer, API Gateway, AppSync** and a few others.
- Rules can block **SQL injection** and **cross-site scripting (XSS)**, block or allow **IP addresses**, block whole **countries** (geo-match), and **rate-limit** (e.g. block an IP that sends 2,000 requests in 5 minutes, a common bot pattern).
- **Managed rule groups** from AWS and Marketplace sellers cover common threats, such as the OWASP Top 10.

### AWS Shield (DDoS protection)

| | Shield Standard | Shield Advanced |
|---|---|---|
| Cost | **Free**, automatic for every AWS customer | **$3,000 per month** per organisation, with a 1-year commitment |
| Protects against | Common network and transport-layer (layer 3/4) attacks, such as SYN floods and UDP reflection | Larger and more sophisticated attacks, including application-layer (layer 7) attacks |
| Covers | All AWS customers | EC2, Elastic Load Balancing, CloudFront, Global Accelerator, Route 53 |
| Extras | | 24/7 access to the **Shield Response Team** (needs Business or Enterprise Support), **cost protection** (credits for scaling charges caused by an attack), AWS WAF included for protected resources, detailed attack reports |

**Real scale:** in February 2020, AWS Shield mitigated a DDoS attack peaking at **2.3 terabits per second**, one of the largest ever reported at that time.

### AWS Firewall Manager

Centrally manage **WAF rules, Shield Advanced protections, security groups and Network Firewall policies** across **all accounts** in your organisation. New accounts automatically get the rules.

### AWS Network Firewall

A managed, **stateful network firewall and intrusion prevention system** for your **VPCs**. Filters traffic at the VPC level, e.g. block outgoing traffic to known-bad domains.

### Exam traps

- "Block SQL injection or cross-site scripting" → **AWS WAF**
- "Block requests from specific IP addresses or countries" → **WAF** (or a **network ACL** for IP ranges at the subnet)
- "Rate-limit requests per IP" → **WAF**
- "DDoS protection, free, automatic" → **Shield Standard**
- "24/7 DDoS response team" / "DDoS cost protection" → **Shield Advanced**
- "Manage WAF and firewall rules across many accounts" → **Firewall Manager**
- "Stateful firewall / intrusion prevention for a VPC" → **AWS Network Firewall**

________________________________________________________________________________

## Threat Detection and Security Posture

**The problem:** an attacker inside your account doesn't announce themselves. A stolen access key quietly launching servers in a Region you never use, an EC2 instance talking to a crypto-mining pool, an S3 bucket full of credit-card numbers that nobody knew about, a server running software with a known critical bug. You need services that look for these things all the time.

| Service | Job | Everyday comparison | What it finds (real examples) |
|---|---|---|---|
| **Amazon GuardDuty** | **Intelligent threat detection** for your account and workloads | CCTV with a guard who watches for suspicious behaviour | API calls from a Tor exit node, EC2 talking to a known crypto-mining server, credentials used from an unusual country |
| **Amazon Inspector** | **Automated vulnerability scanning** | A building inspector checking for weak locks | EC2 instances, container images and Lambda functions with known software vulnerabilities (CVEs), such as Log4Shell in December 2021; instances reachable from the internet on risky ports |
| **Amazon Macie** | **Discover and protect sensitive data in S3** using ML and pattern matching | An auditor who finds confidential papers left on desks | Buckets containing credit-card numbers, passport numbers, bank details or credentials; buckets that are public or unencrypted |
| **Amazon Detective** | **Investigate** the root cause of security findings | A detective reconstructing what happened after an incident | Builds a graph of activity from logs so you can trace how an attacker moved and what they touched |
| **AWS Security Hub** | **One dashboard** for security alerts plus automated **best-practice checks** | The control room with every camera on one wall | Collects findings from GuardDuty, Inspector, Macie and partner tools; checks you against standards such as the CIS AWS Foundations Benchmark and AWS Foundational Security Best Practices |

**How GuardDuty works:** you turn it on with one click; no agents to install for its core features. It continuously analyses **CloudTrail events, VPC Flow Logs and DNS logs** (plus optional sources such as S3, EKS and RDS login activity) using machine learning, anomaly detection and threat intelligence lists of known-bad IP addresses and domains.

**Detection vs investigation vs posture:**

```
Find threats        → GuardDuty   (something bad is happening now)
Find weaknesses     → Inspector   (something bad COULD happen: unpatched software)
Find sensitive data → Macie       (where is the data that would hurt most if leaked?)
Investigate         → Detective   (what exactly happened, and how?)
See it all          → Security Hub (one place, plus a security score)
```

### Exam traps

- "Intelligent threat detection using CloudTrail, VPC Flow Logs and DNS logs" → **GuardDuty**
- "Scan EC2 instances and container images for software vulnerabilities" → **Inspector**
- "Find personally identifiable information (PII) in S3" → **Macie**
- "Analyse and visualise security data to find the root cause" → **Detective**
- "Central view of security findings across services and accounts" / "security best-practice checks" → **Security Hub**
- Inspector = vulnerabilities (**weaknesses**); GuardDuty = threats (**activity**)

________________________________________________________________________________

## Logging, Auditing and Governance: CloudTrail, Config, CloudWatch, Audit Manager

**The problem:** something went wrong. Was it an attack, a mistake or a bug? Who deleted the production database at 2 AM? Has anyone made an S3 bucket public since last week? Is the server slow because of CPU? Three different questions, three different services.

| Service | The question it answers | Everyday comparison |
|---|---|---|
| **AWS CloudTrail** | **Who did what, when, and from where?** | The visitor register and CCTV log at the society gate |
| **AWS Config** | **What did my resource look like before, what changed, and is it compliant with my rules?** | Before-and-after photos of every room, plus an inspection checklist |
| **Amazon CloudWatch** | **How is my system performing right now? Alert me when something's wrong** | The dashboard and warning lights in a car |

### AWS CloudTrail

- Records **API calls and account activity**: every console click, CLI command and SDK call becomes an event with **who** (user or role), **what** (action), **when**, **where from** (IP address) and **which resource**.
- **Event history** keeps the last **90 days** of management events, free and on by default.
- Create a **trail** to store events in S3 for years, across all Regions and accounts.
- **CloudTrail Lake** lets you query events with SQL.
- **Real use:** "Who terminated this EC2 instance?" → CloudTrail shows the user, the time and their IP address.

### AWS Config

- Continuously **records the configuration of your resources** and how it changes over time.
- **Config rules** check compliance automatically, e.g. "all EBS volumes must be encrypted", "no security group may allow SSH from 0.0.0.0/0", "S3 buckets must not be public". Non-compliant resources are flagged and can be fixed automatically.
- **Conformance packs** bundle many rules, e.g. for a compliance standard.
- **Real use:** an auditor asks, "Were all your databases encrypted on 1 March?" → Config's history answers it.

### Amazon CloudWatch

- **Metrics:** numbers over time, such as CPU usage, request count, disk I/O. Many AWS services publish them automatically.
- **Alarms:** "if CPU stays above 80% for 5 minutes, send an email (via SNS) and add servers (via Auto Scaling)". You can also set **billing alarms**.
- **Logs:** collect application and system logs in one place (CloudWatch Logs) and search them.
- **Dashboards:** custom graphs for your team's big screen.
- (More in Part 4, Management and Monitoring.)

### AWS Audit Manager

- **Continuously collects evidence** from your AWS usage to **prepare for audits**.
- Maps evidence to frameworks such as PCI DSS, HIPAA, GDPR and SOC 2, so audit preparation takes days instead of months of screenshots and spreadsheets.

### Exam traps

- "Who made this API call?" / "track user activity" / "audit trail" → **CloudTrail**
- "Track configuration changes" / "is this resource compliant?" / "resource history" → **AWS Config**
- "Monitor CPU, set an alarm, collect logs" → **CloudWatch**
- "Collect evidence for an audit automatically" → **Audit Manager**
- CloudTrail = **actions**; Config = **state**; CloudWatch = **performance**

________________________________________________________________________________

## Compliance: AWS Artifact and Compliance Programs

**The problem:** a bank's auditor asks you to prove the data centre holding customer data is ISO 27001 certified and SOC 2 audited. You can't send the auditor into an AWS data centre. AWS provides the proof as documents.

### AWS Artifact

- A free, self-service portal in the console for **on-demand access to AWS's compliance reports and agreements**.
- **Artifact Reports:** download AWS's audit reports and certifications, e.g. **SOC 1, SOC 2, SOC 3, PCI DSS** attestation, **ISO** certificates.
- **Artifact Agreements:** review and accept agreements with AWS, e.g. the **Business Associate Addendum (BAA)** needed before storing US health data (HIPAA).

### AWS compliance programs (examples)

| Program | What it's about |
|---|---|
| **ISO 27001 / 27017 / 27018** | International standards for information security, cloud security, and protecting personal data in the cloud |
| **SOC 1, 2, 3** | Independent audit reports on AWS's controls (financial reporting, security and availability) |
| **PCI DSS** | Required for handling credit card data. AWS is certified as a PCI DSS Level 1 service provider |
| **HIPAA** | US health data. Only **HIPAA-eligible** services may hold it, and you must accept a BAA |
| **GDPR** | EU personal data protection |
| **FedRAMP** | US government cloud security |

### Three facts the exam likes

1. **AWS being compliant doesn't make your application compliant.** AWS covers its part; you must configure yours (shared responsibility again).
2. **Compliance differs by service.** Check the "AWS Services in Scope by Compliance Program" page before using a service for regulated data.
3. **Data residency is your choice.** You pick the Region; AWS doesn't move your content out of it.

### Exam traps

- "Download AWS SOC, ISO or PCI reports" / "evidence of AWS compliance for an auditor" → **AWS Artifact**
- "Accept a Business Associate Addendum for HIPAA" → **AWS Artifact (Agreements)**
- "Continuously assess your own resources against compliance rules" → **AWS Config**; "collect audit evidence" → **Audit Manager**
- "Does using AWS make my app PCI compliant?" → **No**, you're responsible for your part

________________________________________________________________________________

## Security Resources and Support

**Where to find security information**

| Resource | What it gives you |
|---|---|
| **AWS Security Center** (aws.amazon.com/security) | AWS's security overview, whitepapers, best practices |
| **AWS Security Blog** | Deep dives on security features and patterns |
| **AWS Security Bulletins** | Announcements of vulnerabilities and what AWS did about them |
| **AWS Knowledge Center** | Answers to the most common support questions |
| **AWS re:Post** | Community Q&A with answers from AWS experts |
| **Well-Architected Framework (Security pillar)** | Design best practices |

**AWS Trust and Safety team:** handles **abuse** coming **from** AWS resources, such as spam sent from EC2, port scanning, DDoS attacks or phishing sites hosted on AWS. Report it with the **AWS abuse form** or to abuse@amazonaws.com. If *your* resources are misbehaving (often because they were hacked), this team contacts you.

**Penetration testing:** you **may** run security tests against your own resources on many services (EC2, RDS, Aurora, CloudFront, API Gateway, Lambda, Lightsail, Elastic Beanstalk and others) **without asking AWS first**. Not allowed: **DoS or DDoS tests** (a separate approved process exists), DNS zone walking on Route 53 hosted zones, and protocol or port flooding.

**AWS Marketplace security products:** third-party firewalls, antivirus, intrusion detection and SIEM tools from vendors you may already use, deployable in minutes and billed through your AWS bill.

**AWS Trusted Advisor** also runs security checks, such as MFA on root, security groups open to the world and public S3 buckets (see Part 5).

### Exam traps

- "Report that an EC2 instance is sending spam or attacking you" → **AWS Trust and Safety team** (abuse form)
- "Can I run a penetration test on my EC2 instances?" → **Yes**, without prior approval (DDoS testing excluded)
- "Buy a third-party firewall or security tool that runs on AWS" → **AWS Marketplace**
- "Latest security vulnerability announcements" → **AWS Security Bulletins**

________________________________________________________________________________

# Part 4: Cloud Technology and Services (Domain 3, 34%)

The biggest domain: what each important service does, the problem it solves, and how to tell similar services apart.

## Ways to Access AWS

**Everything in AWS is an API call.** Clicking a button in the console, typing a CLI command and running SDK code all send the same API requests underneath. You just choose the most convenient way to send them.

| Way | What it is | Best for |
|---|---|---|
| **AWS Management Console** | The website at console.aws.amazon.com (also a mobile app) | Learning, exploring, one-off tasks, viewing dashboards |
| **AWS CLI** | Command-line tool, e.g. `aws s3 ls` | Scripts and automation from a terminal |
| **AWS SDKs** | Libraries for Python (boto3), JavaScript, Java, Go, .NET and more | Calling AWS from your application code |
| **AWS CloudShell** | A browser-based terminal inside the console, with the CLI pre-installed and already signed in | Quick CLI work without installing anything; free |
| **Infrastructure as Code** | **CloudFormation** templates (YAML/JSON), or **AWS CDK** (write infrastructure in TypeScript, Python and others) | Repeatable, version-controlled environments |

### One-time operations vs repeatable processes

- **One-time / exploratory** (try a service, fix one thing) → the **console** is fine.
- **Repeatable** (build dev, test and prod identically; rebuild after a disaster; deploy every week) → **scripts or Infrastructure as Code**. Clicking through 40 screens three times will produce three slightly different environments.

**Real example:** a team writes one CloudFormation template for its whole app. Creating a new test environment is one command, and if a Region fails, the same template rebuilds everything in another Region within minutes.

### Exam traps

- "Manage AWS from a command line / automate with scripts" → **AWS CLI**
- "Access AWS services from application code" → **AWS SDK**
- "Browser-based shell, no installation" → **AWS CloudShell**
- "Repeatable, consistent infrastructure deployments" → **Infrastructure as Code (CloudFormation / CDK)**
- "Graphical web interface" → **Management Console**

________________________________________________________________________________

## Amazon EC2

**The problem:** you need a server today, not in six weeks, and you might need it for one hour or for three years.

**What it is:** **Amazon Elastic Compute Cloud (EC2)** gives you **virtual servers ("instances") in minutes**, billed **per second** (for Linux, with a 60-second minimum). It's the classic **IaaS** service: you choose the hardware size and the operating system, and you manage everything from the OS up.

**Everyday comparison:** a hotel room you can book instantly for an hour or for a year, in any size from single to presidential suite. You decide what to do inside it.

### What you choose when you launch an instance

| Part | What it is |
|---|---|
| **AMI** (Amazon Machine Image) | The template: operating system plus any pre-installed software. From AWS, from the Marketplace, or your own |
| **Instance type** | The hardware: number of vCPUs, memory, network speed (e.g. `t3.micro`, `m7g.large`) |
| **Storage** | EBS volumes (network disks that persist) and/or instance store (temporary local disks) |
| **Security group** | The instance's firewall: which ports and IP addresses may connect |
| **Key pair** | SSH key for logging in to Linux (or decrypting the Windows admin password) |
| **User data** | A script that runs automatically at first boot, e.g. install a web server |
| **IAM role** | Permissions for software on the instance to call other AWS services |

### Instance families

| Family | Letters | Built for | Real workloads |
|---|---|---|---|
| **General purpose** | **T**, **M** | A balance of CPU, memory and network | Web servers, small databases, code repositories. **T** instances are **burstable**: cheap for workloads that are mostly idle with occasional spikes |
| **Compute optimized** | **C** | Lots of CPU | Batch processing, video encoding, game servers, scientific modelling, high-performance computing, ad servers |
| **Memory optimized** | **R**, **X**, **u** (High Memory) | Lots of RAM | In-memory databases, real-time big-data analytics, SAP HANA |
| **Accelerated computing** | **P**, **G**, **Inf**, **Trn** | GPUs and AWS ML chips | ML training (P, Trainium), ML inference (Inferentia), graphics and video rendering (G) |
| **Storage optimized** | **I**, **D**, **H** | Very fast, high-volume local storage | High-transaction databases, data warehousing, distributed file systems, search engines |

**Memory trick:** **C** = Compute, **R** = RAM, **M** = Main (balanced), **T** = Turbo (burstable), **P / G** = GPU, **I / D** = I/O and Disk, **Inf / Trn** = Inference and Training.

**Reading an instance name: `m7g.2xlarge`**

```
m        7          g                      2xlarge
family   generation  processor option       size
                     (g = AWS Graviton)     (nano < micro < small < medium < large < xlarge < 2xlarge ...)
```

**Graviton** is AWS's own ARM-based processor. It usually gives better price-performance and uses less energy than comparable x86 instances.

### Instance lifecycle and billing

| State | Billed for compute? | Notes |
|---|---|---|
| Running | Yes | |
| Stopped | **No** | Attached EBS volumes are still billed. Instance store data is lost |
| Hibernated | **No** (EBS billed) | RAM contents saved to EBS, so apps resume where they left off |
| Terminated | No | Gone for good. The root EBS volume is deleted by default |

Pricing options (On-Demand, Savings Plans, Reserved, Spot, Dedicated) are in Part 5.

### Exam traps

- "Resizable virtual servers in the cloud" → **EC2**
- "Template with the OS and software to launch instances" → **AMI**
- "Run a script when an instance first starts" → **user data**
- "Burstable, low-cost, mostly idle workload" → **T family**
- "CPU-intensive: batch, HPC, gaming, encoding" → **compute optimized (C)**
- "In-memory database / large datasets in RAM" → **memory optimized (R, X)**
- "ML training with GPUs" → **accelerated computing (P)**
- "High I/O on local storage" → **storage optimized (I)**
- "Stopping an instance" → no compute charges, **EBS still charged**

________________________________________________________________________________

## Elastic Load Balancing

**The problem:** one server can only handle so many users, and if it dies, your site dies. With ten servers you need something that spreads users across them and stops sending people to a server that has crashed.

**What it is:** **Elastic Load Balancing (ELB)** automatically **distributes incoming traffic across multiple targets** (EC2 instances, containers, IP addresses, Lambda functions) in **multiple AZs**. It runs **health checks** and only sends traffic to healthy targets. It scales itself automatically and gives you one DNS name for your app.

**Everyday comparison:** the receptionist at a busy hospital who sends each patient to a doctor who is free, and stops sending patients to a doctor who has gone home.

```
              Users
                │
       ┌────────▼────────┐
       │  Load Balancer  │  ← one DNS name; health checks every few seconds
       └──┬──────┬──────┬┘
          │      │      │
       EC2 (AZ-a) EC2 (AZ-b) EC2 (AZ-c, unhealthy ✖ → gets no traffic)
```

### Types of load balancer

| Type | Layer | Understands | Best for |
|---|---|---|---|
| **Application Load Balancer (ALB)** | 7 (HTTP/HTTPS) | URLs, paths, host names, headers | Websites, microservices, containers. Can send `/api/*` to one group and `/images/*` to another |
| **Network Load Balancer (NLB)** | 4 (TCP/UDP/TLS) | IP addresses and ports | Extreme performance (millions of requests per second), ultra-low latency, **static IP addresses**; gaming, IoT, financial trading |
| **Gateway Load Balancer (GWLB)** | 3 | Network packets | Deploying and scaling third-party virtual appliances: firewalls, intrusion detection |
| **Classic Load Balancer** | 4 and 7 | | Old generation. Don't use for new apps |

**Bonus jobs:** the load balancer can handle HTTPS for you (with a free ACM certificate) and works with WAF to filter attacks.

### Exam traps

- "Distribute traffic across instances in multiple AZs" → **Elastic Load Balancing**
- "Route by URL path or host name" / "HTTP, microservices" → **Application Load Balancer**
- "Millions of requests per second, TCP/UDP, static IP" → **Network Load Balancer**
- "Third-party firewall appliances" → **Gateway Load Balancer**
- "Stop sending traffic to failed instances" → **health checks**

________________________________________________________________________________

## Auto Scaling

**The problem:** traffic is never flat. A food app is quiet at 4 AM and slammed at 8 PM; a shopping app sees 20 times its normal traffic during a sale. Fixed capacity means paying for idle servers most of the time, or crashing at the peak.

**What it is:** **Amazon EC2 Auto Scaling** automatically **adds instances when demand rises and removes them when it falls**, and **replaces unhealthy instances**. This is **elasticity** in action.

**Auto Scaling group (ASG)** settings:

```
Minimum = 2      never fewer than this (high availability)
Desired = 4      what it runs right now
Maximum = 20     never more than this (cost cap)
```

Even with no scaling policies, an ASG keeps the desired count healthy: if an instance dies, it launches a replacement. That's **self-healing**.

### Scaling policies

| Policy | How it works | Everyday comparison / example |
|---|---|---|
| **Target tracking** | Keep a metric at a target, e.g. average CPU at 50% | Like setting the AC to 24°C: it works out how much cooling is needed |
| **Step / simple scaling** | Add or remove a set number of instances when an alarm fires | "CPU above 70%: add 2; above 90%: add 4" |
| **Scheduled** | Change capacity at set times | Scale up every weekday at 9 AM; scale up before a big cricket match starts |
| **Predictive** | Uses machine learning on your history to scale **before** the load arrives | Learns that every Monday morning traffic triples |

**A real lesson from Indian streaming:** Hotstar (now JioHotstar) built its streaming platform on AWS, and its engineers have talked about cricket traffic that jumps by millions of viewers within minutes when a star batter walks out. Waiting for CPU to climb and then launching servers is too slow for a jump like that, so they scale up **ahead of time** based on the match schedule. That's exactly why scheduled and predictive scaling exist.

**AWS Auto Scaling** (a separate service) can scale several resource types together: EC2 Auto Scaling groups, ECS services, DynamoDB tables and Aurora replicas.

### Exam traps

- "Automatically adjust capacity to demand" / "elasticity" → **Auto Scaling**
- "Always keep a fixed number of healthy instances" → **Auto Scaling group** (self-healing)
- "Scale before a known event at a known time" → **scheduled scaling**
- "Use ML to forecast traffic and scale in advance" → **predictive scaling**
- "Keep CPU at 50%" → **target tracking**
- Auto Scaling + Elastic Load Balancing together = **high availability and elasticity**

________________________________________________________________________________

## Containers: ECS, EKS, Fargate and ECR

**The problem:** "It works on my machine." An app runs on a developer's laptop but breaks on the server because of a different library version or OS setting. Virtual machines fix this but are heavy: each one carries a whole operating system and takes minutes to start.

**What a container is:** your app **plus everything it needs** (libraries, runtime, settings) packed into one standard unit that runs the same everywhere. Containers share the host's OS kernel, so they're light and start in seconds. **Docker** is the most common tool for building them.

**Everyday comparison:** the shipping container. Before standard containers, every port loaded goods differently, by hand. After the 1950s, every ship, truck and crane in the world could handle the same steel box. Software containers did the same for applications.

```
Virtual machines                         Containers
┌──────┐ ┌──────┐ ┌──────┐              ┌──────┐ ┌──────┐ ┌──────┐
│ App  │ │ App  │ │ App  │              │ App  │ │ App  │ │ App  │
│ Libs │ │ Libs │ │ Libs │              │ Libs │ │ Libs │ │ Libs │
│Guest │ │Guest │ │Guest │              └──────┘ └──────┘ └──────┘
│  OS  │ │  OS  │ │  OS  │              ┌──────────────────────────┐
└──────┘ └──────┘ └──────┘              │   Container runtime      │
┌──────────────────────────┐            ├──────────────────────────┤
│        Hypervisor        │            │        Host OS           │
└──────────────────────────┘            └──────────────────────────┘
 Heavy, minutes to boot                  Light, seconds to start
```

Running 500 containers by hand is impossible, so you need an **orchestrator** that places containers on servers, restarts failed ones and scales them.

| Service | What it does | Choose it when |
|---|---|---|
| **Amazon ECR** (Elastic Container Registry) | Private registry to **store and share container images** | Always: it's where your images live (like Docker Hub, inside AWS) |
| **Amazon ECS** (Elastic Container Service) | **AWS's own container orchestrator.** Simple, deeply integrated with AWS | You want the easiest way to run containers on AWS |
| **Amazon EKS** (Elastic Kubernetes Service) | **Managed Kubernetes**, the open-source orchestrator used across clouds | You already use Kubernetes, or want portability across clouds and on-premises |
| **AWS Fargate** | **Serverless compute for containers**: no EC2 instances to manage. Pay per vCPU and memory per second | You don't want to manage servers at all. Works with **both ECS and EKS** |

**Launch types:** run ECS/EKS containers on **EC2** (you manage the instances; more control, can be cheaper at large scale) or on **Fargate** (AWS manages the servers; you just define the container's CPU and memory).

**Everyday comparison:** ECS and EKS are the port manager deciding which ship carries which container and replacing anything that falls overboard. With Fargate you don't own any ships at all; you just pay per container shipped.

### Exam traps

- "Store Docker images" → **ECR**
- "Run containers, simplest AWS-native option" → **ECS**
- "Run **Kubernetes** on AWS" → **EKS**
- "Run containers **without managing servers**" → **Fargate**
- Fargate is a **compute engine** for ECS/EKS, not an orchestrator on its own

________________________________________________________________________________

## Serverless and AWS Lambda

**The problem:** many jobs run only occasionally: resize a photo when someone uploads it, send a report every night, answer an API request. Keeping a server running 24/7 for work that takes a few seconds an hour is wasteful, and you still have to patch and scale that server.

**What "serverless" means:** there are still servers, but **AWS runs them completely**. You don't provision, patch or scale anything. It **scales automatically (even to zero)**, has high availability built in, and you **pay only when it's used**.

Serverless services on AWS: **Lambda, Fargate, DynamoDB, S3, API Gateway, SQS, SNS, EventBridge, Step Functions, Aurora Serverless, Athena.**

### AWS Lambda

- **Run code in response to events** without managing servers.
- Languages: Python, Node.js, Java, Go, .NET, Ruby, or your own runtime or container image.
- **Maximum run time: 15 minutes** per invocation.
- Memory from 128 MB to 10 GB; CPU grows with memory.
- **Billed per request and per millisecond** of run time. Free tier: 1 million requests and 400,000 GB-seconds every month, forever.
- Scales automatically from zero to thousands of copies running at the same time.

**Common triggers:** an upload to S3, an HTTP request through API Gateway, a message in SQS, a change in a DynamoDB table, a schedule in EventBridge, a notification from SNS.

**Real examples**

- A user uploads a profile photo to S3 → Lambda creates a thumbnail in a second → you pay for that one second.
- EventBridge triggers Lambda at 2 AM every night to clean up old data.
- A mobile app's API: **API Gateway → Lambda → DynamoDB**, the classic serverless back end that costs almost nothing at low traffic and scales on its own.

**When not to use Lambda:** jobs longer than 15 minutes (use Fargate, ECS, Batch or EC2), steady heavy load 24/7 (EC2 can be cheaper), or when you need control of the OS.

**Everyday comparison:** Lambda is an auto-rickshaw with a meter: you pay only for the ride. EC2 is owning a car: you pay even while it's parked.

### Exam traps

- "Run code without provisioning or managing servers" → **Lambda**
- "Event-driven" / "run code when a file is uploaded" → **Lambda**
- "Job runs for 2 hours" → **not** Lambda (15-minute limit)
- "Pay only for compute time used, in milliseconds" → **Lambda**
- "Serverless containers" → **Fargate**

________________________________________________________________________________

## Other Compute Services: Elastic Beanstalk, Lightsail, Batch

| Service | Problem it solves | What it does | Real use |
|---|---|---|---|
| **AWS Elastic Beanstalk** | "I'm a developer. I want my web app running on AWS without learning load balancers and Auto Scaling" | **PaaS**: upload your code (Java, .NET, PHP, Node.js, Python, Ruby, Go or Docker) and it automatically handles capacity, load balancing, Auto Scaling and health monitoring. You can still see and change the underlying resources. **No extra charge**: you pay only for the resources it creates | A small team deploys its Django app in an afternoon |
| **Amazon Lightsail** | "I just want a simple server for a website at a fixed monthly price" | The simplest way to get a virtual server, with **predictable monthly pricing** that bundles compute, SSD storage, data transfer and a static IP. One-click WordPress, LAMP and Node.js setups, plus simple managed databases and containers | A blog, a small business website, a test environment, starting at a few dollars a month |
| **AWS Batch** | "I have 10,000 simulation jobs to run overnight" | Plans, schedules and runs **batch computing jobs** at any scale. Picks the right compute (EC2, Spot or Fargate) and manages job queues. No extra charge | Genomics analysis, financial risk models, rendering |

**Control vs convenience**

```
More control                                                      More convenience
EC2  →  ECS/EKS on EC2  →  Elastic Beanstalk  →  Fargate  →  Lambda
                                                   Lightsail = simple fixed-price servers
```

### Exam traps

- "Deploy a web app by uploading code; AWS handles provisioning, load balancing and scaling" → **Elastic Beanstalk**
- "Simple virtual private server with a predictable monthly price" / "WordPress in minutes" → **Lightsail**
- "Run batch jobs at scale" → **AWS Batch**
- Elastic Beanstalk itself is **free**; you pay for the EC2, ELB and other resources it creates

________________________________________________________________________________

## Storage Basics: Block, File and Object

Before the services, the three kinds of storage. Every storage question starts with "which kind?"

| Type | How it works | Everyday comparison | AWS services |
|---|---|---|---|
| **Block** | Raw disk split into blocks; an OS formats it with a file system. Fast, low-latency, usually attached to one server | Your laptop's internal SSD | **EBS**, instance store |
| **File** | Folders and files shared over a network by many servers at once | The office shared drive (`\\server\shared`) | **EFS** (Linux), **FSx** (Windows and others) |
| **Object** | Each file is stored whole as an object with metadata and a unique key, in a flat space, reached over HTTP. Practically unlimited | A cloakroom: hand over your bag, get a token; return the token to get the whole bag back. You can't open the bag and swap one item while it's stored; you replace the bag | **S3** |

________________________________________________________________________________

## Amazon S3

**The problem:** photos, videos, backups and logs keep growing. On your own disks you run out of space, disks die, and backups are a constant headache.

**What it is:** **Amazon Simple Storage Service (S3)** is **object storage** with practically **unlimited** capacity. You store **objects** (files plus metadata) in **buckets**, and reach them over the internet through an API or URL.

- **Bucket:** a container for objects. The name must be **globally unique**; the bucket lives in **one Region**.
- **Object:** the file plus metadata, identified by a **key** (its full name, e.g. `photos/2026/trip.jpg`).
- **Object size:** up to **50 TB** per object (raised from 5 TB in December 2025).
- **Durability:** designed for **99.999999999% (11 nines)**. AWS's own illustration: store 10 million objects and you can expect to lose one about **once every 10,000 years**.
- **Availability:** S3 Standard is designed for 99.99%.

**Real use:** backups and archives, data lakes for analytics, website images and videos, static websites, app uploads, logs. Companies such as Netflix and Pinterest keep enormous amounts of data in S3.

> **2026 note:** older exam questions may say the maximum object size is **5 TB**. If an answer option says 5 TB and none says 50 TB, choose 5 TB.

### Storage classes

**Everyday comparison:** think of an Indian household. **Standard** is the fridge (open it constantly). **Standard-IA** is the kitchen cupboard (less often, still instant). **Glacier Flexible Retrieval** is the store room on the terrace (takes a while to fetch). **Glacier Deep Archive** is the bank locker in your home town (cheapest per item, but a trip of a day or two).

| Class | For data that is... | Retrieval | Min. storage duration | AZs |
|---|---|---|---|---|
| **S3 Standard** | Used frequently | Milliseconds | None | 3 or more |
| **S3 Intelligent-Tiering** | Accessed unpredictably | Milliseconds (optional archive tiers are slower) | None | 3 or more |
| **S3 Express One Zone** | Needed with the lowest possible latency (single-digit ms) | Fastest | None | **1** |
| **S3 Standard-IA** | Used rarely but needed instantly | Milliseconds (retrieval fee per GB) | 30 days | 3 or more |
| **S3 One Zone-IA** | Rare, instant, **re-creatable** data | Milliseconds (retrieval fee) | 30 days | **1** |
| **S3 Glacier Instant Retrieval** | Archive used about once a quarter | Milliseconds | 90 days | 3 or more |
| **S3 Glacier Flexible Retrieval** | Archive used once or twice a year | Minutes to hours (expedited 1–5 min, standard 3–5 h, bulk 5–12 h) | 90 days | 3 or more |
| **S3 Glacier Deep Archive** | Kept 7–10 years for compliance, almost never read | Within 12 hours (standard) or 48 hours (bulk) | 180 days | 3 or more |

**Intelligent-Tiering** watches each object and moves it automatically between frequent, infrequent and archive-instant tiers based on actual use. A small monitoring fee per object, but **no retrieval fees**. Choose it when you don't know how data will be used.

**One Zone-IA** is about 20% cheaper than Standard-IA, but the data is lost if that AZ is destroyed. Good for secondary copies or thumbnails you can regenerate.

### Lifecycle policies

Rules that **move objects to cheaper classes, or delete them, automatically** as they age.

```
Application logs:
Day 0 ──► S3 Standard ──(30 days)──► Standard-IA ──(90 days)──► Glacier Flexible ──(7 years)──► delete
```

### Versioning and replication

- **Versioning** keeps **every version** of an object. Overwrite or delete by mistake and the old version is still there. **MFA Delete** adds protection: deleting versions needs an MFA code.
- **Replication** copies objects automatically to another bucket: **Cross-Region Replication (CRR)** for disaster recovery, compliance or lower latency; **Same-Region Replication (SRR)** for gathering logs or copying production data to a test account. Versioning must be on.

### Security

- **Private by default.** New buckets have **Block Public Access** turned on (since April 2023).
- **Bucket policies** (resource-based JSON policies) and **IAM policies** control access.
- **Presigned URLs** give someone **temporary** access to one object, e.g. a download link that expires in 15 minutes.
- **Encryption:** every new object is encrypted at rest automatically (SSE-S3) since January 2023; SSE-KMS gives you more control.
- **Object Lock:** **write once, read many (WORM)**. Objects can't be deleted or changed for a set period, for regulations and ransomware protection.
- **Macie** finds sensitive data in buckets.

**Why AWS made buckets private by default:** for years, companies leaked data through buckets accidentally set to public. In 2017, a vendor's misconfigured bucket exposed millions of Verizon customer records, and similar leaks hit large firms around the same time. Defaults matter.

### More features

- **Static website hosting:** serve HTML, CSS and JavaScript straight from a bucket. Put **CloudFront** in front for HTTPS and speed.
- **S3 Transfer Acceleration:** faster long-distance uploads through edge locations.
- **Multipart upload:** upload big files in parallel parts. Recommended above 100 MB.
- **Pricing:** you pay for storage (per GB per month, by class), requests, retrievals (IA and Glacier classes), and data transferred **out**. Data transferred **in** is free.

### Exam traps

- "Object storage" / "store unlimited files" / "static website" / "data lake" → **S3**
- "Unknown or changing access patterns, automatic cost savings" → **S3 Intelligent-Tiering**
- "Infrequent access, millisecond retrieval" → **S3 Standard-IA**
- "Infrequent, re-creatable data, lowest cost with instant access" → **S3 One Zone-IA**
- "Archive, retrieval in minutes to hours" → **Glacier Flexible Retrieval**
- "Archive, millisecond retrieval" → **Glacier Instant Retrieval**
- "Cheapest storage, keep for years, retrieval within 12–48 hours is fine" → **Glacier Deep Archive**
- "Move objects to cheaper storage automatically over time" → **lifecycle policy**
- "Protect against accidental deletion or overwrite" → **versioning** (+ MFA Delete)
- "Copy objects to another Region automatically" → **Cross-Region Replication**
- "Temporary access to a private object" → **presigned URL**
- "Prevent objects from being deleted for a compliance period" → **S3 Object Lock**
- "11 nines" → **durability**, not availability

________________________________________________________________________________

## Amazon EBS and Instance Store

**The problem:** an EC2 instance needs a disk for its operating system and data, a disk that survives a stop and restart.

### Amazon EBS (Elastic Block Store)

- **Network-attached block storage** for EC2: a virtual hard disk.
- **Persists independently** of the instance: stop the instance and the data stays.
- **Lives in one AZ** and attaches to instances in that AZ. Usually one instance at a time (Multi-Attach exists for some high-end volume types).
- **Snapshots:** point-in-time, **incremental** backups stored in S3 (AWS manages them for you). Copy a snapshot to another AZ or Region to create a volume there. That's how you **move EBS data between AZs**.
- Encrypted with KMS; can be resized while running.
- **You pay for the size you provision**, used or not.

**Everyday comparison:** an external hard disk plugged into your laptop with a long cable. Unplug the laptop and the disk keeps its data, but it has to stay in the same room (AZ).

| Volume type | Media | Use |
|---|---|---|
| **gp3** (General Purpose SSD; gp2 is the older version) | SSD | The default: boot volumes and most workloads |
| **io2 / io1** (Provisioned IOPS SSD) | SSD | Critical databases needing sustained high performance |
| **st1** (Throughput Optimized HDD) | HDD | Big data, log processing: large sequential reads and writes |
| **sc1** (Cold HDD) | HDD | Rarely accessed data at the lowest cost |

HDD volumes **can't be boot volumes**.

### Instance store

- Disks **physically attached** to the host server: extremely fast.
- **Temporary (ephemeral):** data is **lost** when the instance **stops, hibernates or terminates** (it survives a reboot).
- Use for caches, buffers, scratch space, or data that's copied elsewhere anyway.

### Exam traps

- "Persistent block storage for EC2" → **EBS**
- "Back up an EBS volume" / "move it to another AZ or Region" → **EBS snapshot**
- "Highest I/O, temporary data, lost when the instance stops" → **instance store**
- "Attach one EBS volume to an instance in a different AZ" → **not possible** directly; use a snapshot
- "Critical database needing high IOPS" → **io2 Provisioned IOPS SSD**

________________________________________________________________________________

## Amazon EFS and Amazon FSx

**The problem:** ten web servers need to read and write the **same** files at the same time, e.g. images uploaded to a WordPress site. An EBS volume belongs to one instance in one AZ; you need a **shared file system**.

### Amazon EFS (Elastic File System)

- **Managed shared file system for Linux** (NFS protocol).
- Mount it on **thousands of EC2 instances, containers and Lambda functions at once**, across **multiple AZs**.
- **Grows and shrinks automatically**; pay for what you store. No size to plan.
- Storage classes (Standard, Infrequent Access, Archive) with lifecycle management to cut cost.
- **Real use:** shared website content, home directories, shared data for ML training, content management systems.

### Amazon FSx: managed third-party file systems

| FSx flavour | What it is | Real use |
|---|---|---|
| **FSx for Windows File Server** | Windows shared drives (SMB protocol, NTFS), integrated with **Active Directory** | Windows applications, user home folders, SharePoint, SQL Server |
| **FSx for Lustre** | High-performance parallel file system, integrates with S3 | HPC, ML training, video rendering, financial modelling |
| **FSx for NetApp ONTAP** | NetApp's storage system, fully managed | Moving existing NetApp workloads; mixed Linux and Windows access |
| **FSx for OpenZFS** | The ZFS file system, fully managed | Moving Linux workloads that use ZFS |

### Storage comparison

| | EBS | Instance store | EFS | FSx for Windows | S3 |
|---|---|---|---|---|---|
| Type | Block | Block | File (NFS) | File (SMB) | Object |
| Shared by many servers? | No (usually one) | No | **Yes, Linux** | **Yes, Windows** | Yes, over HTTP |
| Scope | One AZ | One host | Multi-AZ | Multi-AZ option | Region |
| Persists? | Yes | **No** | Yes | Yes | Yes |

### Exam traps

- "Shared file system for many **Linux** instances" → **EFS**
- "Shared file storage for **Windows**, Active Directory, SMB" → **FSx for Windows File Server**
- "High-performance computing / ML training file system" → **FSx for Lustre**
- "Move NetApp workloads" → **FSx for NetApp ONTAP**

________________________________________________________________________________

## Storage Gateway, AWS Backup and Elastic Disaster Recovery

### AWS Storage Gateway

**The problem:** an office still runs servers on-premises and can't move them yet, but its storage keeps filling up, and it still ships backup tapes to an off-site vault.

**What it is:** a **hybrid cloud storage** service. A gateway (a virtual machine or hardware appliance) sits in your data centre and gives on-premises apps access to virtually unlimited cloud storage, with a **local cache** for fast access to frequently used data.

| Gateway type | On-premises apps see | Stored in AWS as |
|---|---|---|
| **S3 File Gateway** | A network file share (NFS/SMB) | Objects in S3 |
| **Volume Gateway** | iSCSI block disks | S3, with EBS snapshots for backup |
| **Tape Gateway** | A virtual tape library that works with existing backup software | S3 and S3 Glacier / Deep Archive |

**Real use:** Tape Gateway replaces racks of physical tapes and the courier van that drove them to an off-site vault, without changing the backup software.

### AWS Backup

- **Centralised, policy-based backup** across AWS services: EC2, EBS, RDS, Aurora, DynamoDB, EFS, FSx, S3, Storage Gateway, and VMware on-premises.
- **Backup plans** define how often to back up and how long to keep copies.
- **Cross-Region and cross-account copies** for disaster recovery.
- **Backup Vault Lock** makes backups undeletable for a set period, so ransomware (or a careless admin) can't delete them.
- One dashboard to prove to auditors that everything is backed up.

### AWS Elastic Disaster Recovery (AWS DRS)

- **Continuously replicates** on-premises or cloud servers into a low-cost staging area in AWS.
- In a disaster, launches fully working recovered servers **in minutes**.
- **RPO of seconds, RTO of minutes**, without paying for a full duplicate data centre.

### Exam traps

- "On-premises apps need cloud storage with a local cache" / "hybrid storage" → **Storage Gateway**
- "Replace physical backup tapes" → **Tape Gateway**
- "Centrally manage and automate backups across AWS services" → **AWS Backup**
- "Recover on-premises servers into AWS within minutes" → **Elastic Disaster Recovery**

________________________________________________________________________________

## Databases: Self-Managed vs Managed, Amazon RDS and Aurora

**The problem:** running a database well is a full-time job: installing it, patching the OS and the database, taking backups, setting up a standby copy, failing over at 3 AM, adding storage. None of that makes your product better.

### Who does what

| Task | On-premises | Database on EC2 | Amazon RDS |
|---|---|---|---|
| Power, cooling, network, hardware | You | AWS | AWS |
| OS installation and patching | You | **You** | AWS |
| Database installation and patching | You | **You** | AWS |
| Backups | You | **You** | AWS (automatic) |
| High availability (standby, failover) | You | **You** | AWS (Multi-AZ option) |
| Scaling | You | **You** | AWS (a few clicks) |
| Schema, queries, indexes, your data, users | You | You | **You** |

**When to run a database on EC2 instead:** you need full OS or root access, a database engine or version RDS doesn't support, or special configuration and plug-ins. Otherwise, use a managed service.

### Relational databases in one paragraph

Data in **tables** (rows and columns) with a fixed **schema**, linked by keys and queried with **SQL**, including **joins** across tables. They guarantee transactions are all-or-nothing (ACID): a money transfer either debits and credits both accounts or does neither. Perfect for orders, payments and inventory: **OLTP** (online transaction processing).

### Amazon RDS (Relational Database Service)

- Managed relational databases with these engines: **Amazon Aurora (MySQL- and PostgreSQL-compatible), MySQL, PostgreSQL, MariaDB, Oracle, Microsoft SQL Server, IBM Db2.**
- **Automated backups** with point-in-time restore (retention up to 35 days), plus manual snapshots.
- Patching in a maintenance window you choose; storage that can grow automatically; encryption at rest and in transit.

**Multi-AZ vs Read Replicas (the most-tested RDS distinction):**

| | Multi-AZ | Read Replicas |
|---|---|---|
| Purpose | **High availability / disaster recovery** | **Performance**: offload read traffic |
| How | A **standby** copy in another AZ, updated **synchronously** | **Read-only** copies updated **asynchronously** |
| Can the app use the copy? | No, it waits for failover (in the classic setup) | Yes, for reads (reports, dashboards) |
| On failure | **Automatic failover** to the standby, usually within a couple of minutes | Can be **promoted** manually to a standalone database |
| Across Regions? | Within one Region | Can be in another Region |

```
Multi-AZ:        App ──► Primary (AZ-a) ══sync══► Standby (AZ-b)  [takes over if the primary fails]
Read replicas:   App writes ──► Primary ──async──► Replica 1, Replica 2 ◄── reporting queries
```

### Amazon Aurora

- AWS's **cloud-native relational database**, compatible with **MySQL and PostgreSQL** (existing apps and tools work).
- AWS says up to **5x the throughput of standard MySQL** and **3x of standard PostgreSQL**.
- Storage grows automatically, keeps **6 copies of your data across 3 AZs**, and repairs itself.
- Up to **15 low-latency read replicas**; failover usually under 30 seconds.
- **Aurora Serverless** scales capacity up and down automatically: good for spiky or unpredictable workloads.
- **Aurora Global Database** spans Regions with about one second of replication delay, for global reads and Region-level disaster recovery.
- Costs more than RDS for MySQL, but far less than commercial databases with similar performance.

### Exam traps

- "Managed relational database; AWS handles patching and backups" → **RDS**
- "Need access to the database server's operating system" → **database on EC2** (or RDS Custom for Oracle and SQL Server)
- "High availability with automatic failover" → **RDS Multi-AZ**
- "Improve read performance / offload reporting queries" → **Read Replicas**
- "MySQL/PostgreSQL-compatible, higher performance, 6 copies across 3 AZs" → **Aurora**
- "Relational database that scales automatically for unpredictable workloads" → **Aurora Serverless**

________________________________________________________________________________

## Amazon DynamoDB

**The problem:** in the early 2000s, Amazon.com's holiday-season traffic kept pushing its relational databases to their limits. Many of its busiest features, such as the shopping cart, only needed "look up this key, return this item", but needed it millions of times a second without ever going down. Amazon's engineers designed a new kind of database (the 2007 *Dynamo* paper), which became **DynamoDB** in 2012.

**What it is:** a **fully managed, serverless NoSQL database** (key-value and document) that gives **single-digit millisecond performance at any scale**.

- **No servers**, no patching, no version upgrades.
- Data automatically replicated across **3 AZs**.
- **Capacity modes:** **on-demand** (pay per request; perfect for unpredictable traffic) or **provisioned** (set read/write capacity, with auto scaling; cheaper for steady traffic).
- **DAX (DynamoDB Accelerator):** an in-memory cache that cuts reads to **microseconds**.
- **Global Tables:** multi-Region, multi-active replication: users read and write in their nearest Region.
- **Streams:** a feed of changes that can trigger Lambda.
- **Point-in-time recovery** (any second in the last 35 days); encryption by default; items can expire automatically (TTL).

**Data model:** a **table** contains **items** (like rows), and each item has **attributes**. Every item has a **primary key** (a partition key, optionally with a sort key). Different items can have different attributes (flexible schema). There are **no joins**.

**Real scale:** during Amazon's Prime Day sales, DynamoDB has handled **over 100 million requests per second** at peak for Amazon's own systems.

| | Relational (RDS / Aurora) | NoSQL (DynamoDB) |
|---|---|---|
| Structure | Tables with a fixed schema | Flexible items, key-value and documents |
| Queries | SQL, complex joins | Lookups by key; no joins |
| Scaling | Mostly vertical; read replicas | Horizontal, practically unlimited |
| Best for | Complex relationships, reports, transactions across tables | Huge scale, simple access patterns: carts, sessions, gaming leaderboards, IoT data |

**When not to use DynamoDB:** complex ad-hoc queries, joins across many tables, or heavy reporting. Use a relational database or Redshift for those.

### Exam traps

- "NoSQL, key-value, single-digit millisecond latency at any scale, serverless" → **DynamoDB**
- "Microsecond read latency for DynamoDB" → **DAX**
- "Multi-Region, multi-active database" → **DynamoDB Global Tables**
- "Unpredictable traffic, pay per request" → **DynamoDB on-demand** capacity
- "Complex joins and SQL reporting" → **not** DynamoDB

________________________________________________________________________________

## Other Databases: ElastiCache, Redshift and Purpose-Built Databases

AWS's philosophy: **use the right database for each job** instead of forcing everything into one.

| Service | Type | Problem it solves | Real use |
|---|---|---|---|
| **Amazon ElastiCache** | In-memory cache (**Valkey, Redis OSS, Memcached**) | The database gets the same questions thousands of times a second; keep answers in memory for **sub-millisecond** reads and less database load | Caching product pages during a sale, user sessions, live leaderboards |
| **Amazon MemoryDB** | Durable in-memory database (Valkey / Redis compatible) | Need in-memory speed **and** durability as the primary database | Real-time apps that can't lose data |
| **Amazon DocumentDB** | Document database, **MongoDB-compatible** | Store and query JSON documents at scale | Product catalogues, user profiles, content management |
| **Amazon Neptune** | **Graph** database | Questions about **relationships**: "friends of friends", "accounts linked by the same phone number" | Social networks, **fraud rings**, recommendation engines, knowledge graphs |
| **Amazon Keyspaces** | Wide-column, **Apache Cassandra-compatible**, serverless | Run Cassandra workloads without managing clusters | High-scale IoT and messaging apps |
| **Amazon Timestream** | **Time-series** database | Data that's a value + a timestamp, arriving constantly | IoT sensor readings, app metrics, stock ticks |
| **Amazon Redshift** | **Data warehouse** (OLAP) | Analyse **billions of rows of historical data** with SQL quickly | "Which city had the highest sales last quarter, by product category?" |

**Everyday comparison for caching:** keep the things you use every minute on your desk (ElastiCache) instead of walking to the store room (the database) every time.

> **2026 note:** **Amazon QLDB** (a ledger database with an immutable, cryptographically verifiable history) reached end of support in July 2025. Older practice questions may still use it as the answer for "immutable, verifiable transaction log".

### OLTP vs OLAP

| | OLTP (transactions) | OLAP (analytics) |
|---|---|---|
| Does | Many small, fast reads and writes | A few huge queries over lots of data |
| Example | Place an order, update a balance | Sales trends over five years |
| AWS | RDS, Aurora, DynamoDB | **Redshift**, Athena |

### Amazon Redshift in more detail

- Petabyte-scale, **columnar** storage (reads only the columns a query needs, which is why analytics are fast).
- Standard SQL, works with BI tools such as QuickSight and Tableau.
- **Redshift Serverless:** no cluster to manage. **Redshift Spectrum:** query data sitting in S3 directly.

### Exam traps

- "Sub-millisecond caching to reduce database load" → **ElastiCache**
- "MongoDB-compatible" → **DocumentDB**
- "Graph / relationships / social network / fraud ring" → **Neptune**
- "Apache Cassandra-compatible" → **Keyspaces**
- "Time-series / IoT sensor data" → **Timestream**
- "Data warehouse / OLAP / analyse historical data with SQL" → **Redshift**
- "In-memory, durable primary database" → **MemoryDB**

________________________________________________________________________________

## Database Migration: AWS DMS and SCT

**The problem:** moving a live database is scary. The business can't stop for a weekend, and moving between different engines (Oracle to PostgreSQL, say) means converting the schema and stored procedures too.

**AWS Database Migration Service (DMS)**

- Migrates databases to AWS **while the source stays fully running**: minimal downtime.
- **Continuous replication** (change data capture) keeps the target in sync until you switch over.
- **Homogeneous** migrations (Oracle → Oracle on RDS) and **heterogeneous** ones (Oracle → Aurora PostgreSQL).
- Also used for ongoing replication: to a data warehouse, for dev/test copies, or for disaster recovery.

**AWS Schema Conversion Tool (SCT)** and **DMS Schema Conversion**

- **Convert the schema and code** (tables, views, stored procedures) from one engine to another, e.g. Microsoft SQL Server → Aurora MySQL. Needed for **heterogeneous** migrations.

**A real story:** Amazon's consumer business ran on thousands of Oracle databases. In October 2019 it switched off its final one, after migrating about 75 petabytes from roughly 7,500 Oracle databases to AWS services such as DynamoDB, Aurora, RDS and Redshift.

### Exam traps

- "Migrate a database to AWS with minimal downtime; source stays operational" → **DMS**
- "Convert the schema from Oracle to PostgreSQL" / "different engines" → **SCT** (with DMS)
- "Continuous replication between databases" → **DMS**

________________________________________________________________________________

## VPC (Virtual Private Cloud)

**What it is:** your own private, isolated network inside AWS. You launch resources such as EC2 instances and RDS databases inside it, and you decide who can reach them and how.

**Everyday comparison:** AWS is a big city. Your VPC is your own gated society in that city:

- **Subnets** = the buildings inside the society
- **Internet Gateway** = the main gate to the outside road
- **Network ACL** = the guard at each building's entrance
- **Security group** = the lock on each flat's door

**Scope:** a VPC belongs to **one Region**; each subnet belongs to **one Availability Zone**.

```
Region (e.g. ap-south-1, Mumbai)
└── VPC  10.0.0.0/16
    ├── AZ-a
    │   ├── Public subnet   → web server   (reachable from the internet)
    │   └── Private subnet  → database     (hidden from the internet)
    └── AZ-b
        ├── Public subnet
        └── Private subnet
            │
   Internet Gateway  ↔  Internet
```

### Core building blocks

| Component | What it does |
|---|---|
| **CIDR block** | The IP address range of the VPC, e.g. `10.0.0.0/16` |
| **Subnet** | A smaller IP range inside the VPC, placed in one AZ |
| **Public subnet** | Its route table has a route to the Internet Gateway |
| **Private subnet** | No direct route to the internet |
| **Route table** | Rules that decide where network traffic goes |
| **Internet Gateway (IGW)** | Connects the VPC to the internet, in both directions |
| **NAT Gateway** | Lets private-subnet resources go **out** to the internet (e.g. for software updates) while blocking incoming connections. It sits in a public subnet and is billed by the hour |
| **Elastic IP** | A fixed public IPv4 address you can move between instances (public IPv4 addresses are billed by the hour) |

### Security groups vs network ACLs (asked often)

| | Security group | Network ACL (NACL) |
|---|---|---|
| Works at | **Instance** level | **Subnet** level |
| Rules | **Allow only** | **Allow and deny** |
| State | **Stateful**: return traffic is allowed automatically | **Stateless**: return traffic needs its own rule |
| Default | Denies all inbound, allows all outbound | The default NACL allows everything |
| Use case | The normal firewall for every instance | Block a specific IP address or range for a whole subnet |

### Connecting VPCs to each other and to on-premises

- **VPC Peering:** a private link between 2 VPCs. **Not transitive**: if A↔B and B↔C, A still can't reach C.
- **Transit Gateway:** a central hub connecting many VPCs and on-premises networks (hub and spoke, like an airport hub instead of direct flights between every pair of cities).
- **VPC Endpoints:** reach AWS services privately, without the internet (own section below).
- **Site-to-Site VPN** and **Direct Connect:** links to your data centre (own sections below).
- **VPC Flow Logs:** record information about IP traffic going in and out, for monitoring and troubleshooting.

### Good to know

- Every account has a **default VPC** in each Region, with public subnets, so you can launch EC2 right away.
- Creating a VPC is **free**. NAT Gateways, VPN connections and public IPv4 addresses **cost money**.

### Exam traps

- "Block a specific IP" → **NACL**, because security groups can't deny
- "Stateful firewall at the instance level" → **security group**
- "Private instance needs internet access for updates, but no inbound access" → **NAT Gateway**
- "Connect a VPC to the internet" → **Internet Gateway**
- "Connect two VPCs privately" → **VPC Peering**; "connect many VPCs and on-premises through one hub" → **Transit Gateway**
- "Capture information about network traffic" → **VPC Flow Logs**

________________________________________________________________________________

## Subnets

**What it is:** a smaller piece of the VPC's IP address range. You split a VPC into subnets to group resources and control which ones can be reached from the internet.

**Everyday comparison:** the VPC is the whole gated society, and each subnet is one building inside it.

```
VPC          10.0.0.0/16   → 65,536 IP addresses
├── Subnet A 10.0.1.0/24   → 256 IPs (public: web servers)
└── Subnet B 10.0.2.0/24   → 256 IPs (private: databases)
```

- **A subnet sits in exactly one AZ.** It can't span two. For high availability, create subnets in at least 2 AZs.
- **Public subnet:** its route table has a route to the Internet Gateway. Use it for web servers and load balancers.
- **Private subnet:** no direct route to the internet. Use it for databases and back-end servers. They reach the internet (for updates, say) through a NAT Gateway.
- **A network ACL** is the firewall at the subnet level, so it applies to everything inside the subnet.
- **AWS keeps 5 IPs in every subnet**, so a /24 gives 251 usable addresses, not 256 (more of an Associate-level detail).

**Why use subnets:** security (a database in a private subnet can't be reached from the internet), organisation (web layer and data layer kept apart), and availability (copies spread across AZs).

### Exam traps

- "Subnet spans multiple AZs?" → **No, one AZ only**
- "Database should not be reachable from the internet" → put it in a **private subnet**
- "What makes a subnet public?" → a **route to an Internet Gateway**

________________________________________________________________________________

## VPC Endpoints and PrivateLink

**What it is:** a private connection from your VPC to AWS services (such as S3, DynamoDB, SQS) **without going over the public internet**. Resources in a private subnet can reach these services with no Internet Gateway, NAT Gateway or public IP.

**Everyday comparison:** your gated society builds a private tunnel straight to the bank (S3). Residents use the tunnel instead of walking out the main gate onto the busy public road.

```
WITHOUT an endpoint:
Private EC2 ──► NAT Gateway ──► Internet Gateway ──► public internet ──► S3

WITH an endpoint:
Private EC2 ──► VPC Endpoint ──► S3       (stays inside the AWS network)
```

**Why use it:** security (traffic never touches the internet), private subnets stay fully private, and lower cost (no NAT Gateway data charges for that traffic).

| | Gateway endpoint | Interface endpoint |
|---|---|---|
| Services | **Only S3 and DynamoDB** | **Most other AWS services** (SQS, SNS, KMS, CloudWatch and more), and S3 too |
| How it works | Adds a **route** in your route table | Creates a **network interface with a private IP** in your subnet |
| Powered by | Route tables | **AWS PrivateLink** |
| Cost | **Free** | Per hour + per GB |

**AWS PrivateLink** is the technology behind interface endpoints. It also lets you **offer your own service privately to other VPCs or AWS accounts**, and lets you use partners' SaaS services privately, without peering or the internet.

### Exam traps

- "Private EC2 needs to reach S3 without the internet" → **VPC endpoint** (gateway endpoint)
- "Free endpoint" / "S3 or DynamoDB" → **gateway endpoint**
- "Private access to SQS, KMS or other services" → **interface endpoint**
- "Expose your service privately to other VPCs or customers" → **AWS PrivateLink**
- VPC endpoint ≠ VPN: an endpoint connects your VPC to **AWS services**; a VPN connects your **on-premises network** to the VPC

________________________________________________________________________________

## Site-to-Site VPN and Client VPN

**The problem:** your office network and your VPC need to talk to each other securely, and you need it working this week, not after a long installation.

### AWS Site-to-Site VPN

- An **encrypted (IPsec) tunnel over the public internet** between your on-premises network and your VPC.
- On your side: a **customer gateway** device (your router or firewall). On AWS's side: a **virtual private gateway** or a **Transit Gateway**.
- **Set up in minutes to hours.** Cheap to start. Performance varies with internet traffic.
- Often used as a **backup** for Direct Connect.

### AWS Client VPN

- Lets **individual users** (employees working from home, say) connect their **laptops** securely to AWS or on-premises networks with a VPN client app.
- Site-to-Site connects **networks**; Client VPN connects **people**.

### Exam traps

- "Encrypted connection between on-premises and AWS over the internet, quickly" → **Site-to-Site VPN**
- "Remote employees need secure access to the VPC from their laptops" → **Client VPN**
- "Dedicated private connection, consistent performance" → **Direct Connect** (next section)

________________________________________________________________________________

## AWS Direct Connect

**What it is:** a **dedicated, private physical network connection** from your data centre or office to AWS. Your traffic **does not travel over the public internet**.

**Everyday comparison:** the public internet is a shared road with traffic jams. Direct Connect is your own private road from your office to AWS: no other traffic, and the same travel time every day.

```
Your data centre ──(private fibre line)──► Direct Connect location ──► AWS (your VPCs / AWS services)
                                           (a data centre where AWS's
                                            network is present)
```

A **Direct Connect location** is a data centre where AWS has equipment. Your network is connected to AWS's network there, directly or through an AWS partner (a telecom provider). It's the **on-ramp** from your network into AWS.

| Type | Speeds | Set up by |
|---|---|---|
| **Dedicated connection** | 1, 10, 100 or 400 Gbps | You, with a physical port reserved for you |
| **Hosted connection** | From 50 Mbps up to 10 Gbps or more | An AWS Direct Connect partner who shares their connection with you |

**Why use it:** consistent bandwidth and latency, traffic stays off the internet, **cheaper data transfer** for large volumes, and suits big migrations, hybrid cloud and real-time data feeds.

**Things to know**

- **Takes weeks or longer** to set up, because a physical line must be installed.
- **Not encrypted by default.** For encryption, run a **Site-to-Site VPN over Direct Connect**, or use **MACsec** on supported connections.
- **One connection is a single point of failure.** For resilience, use **two connections** (ideally at different locations) or keep a **VPN as backup**.
- A **Direct Connect gateway** lets one connection reach VPCs in **multiple Regions**.

| | Site-to-Site VPN | Direct Connect |
|---|---|---|
| Path | Over the **public internet** | **Private, dedicated** line |
| Encryption | **Encrypted** (IPsec) | Not encrypted by default |
| Setup time | **Minutes to hours** | **Weeks or longer** |
| Performance | Varies with internet traffic | **Consistent**, high bandwidth |
| Cost | Cheap to start | Higher setup cost; cheaper per GB at volume |

### Exam traps

- "Dedicated private connection from on-premises to AWS" / "doesn't use the public internet" → **Direct Connect**
- "Consistent network performance" → **Direct Connect**
- "Need a connection within days, not weeks" → **VPN**
- "Encrypt traffic over Direct Connect" → **VPN over Direct Connect** (or MACsec)
- "Highly available hybrid connection" → **two Direct Connect connections**, or **Direct Connect + VPN backup**

________________________________________________________________________________

## Amazon Route 53

**The problem:** people remember `zomato.com`, not `13.235.12.85`. Something has to translate names into IP addresses, billions of times a day, and ideally send each user to the best server.

**What it is:** AWS's **DNS (Domain Name System) service**. It **registers domain names**, **translates names into IP addresses**, and **routes users** to healthy, nearby endpoints with **health checks**. It's a **global** service, and its name comes from **port 53**, the port DNS uses.

**Everyday comparison:** your phone's contacts app. You tap a name; it dials the number. Route 53 can also pick the nearest branch's number, or skip a branch that's closed.

**Route 53 is the only AWS service with a 100% availability SLA.**

### Routing policies

| Policy | How it decides | Real use |
|---|---|---|
| **Simple** | One record, one answer | A single web server |
| **Weighted** | Split traffic by percentage | Send 10% of users to a new version (canary release / A/B test) |
| **Latency-based** | Send each user to the Region with the lowest latency for them | A global app in Mumbai and Frankfurt |
| **Failover** | Primary and secondary; switch when health checks fail | Active-passive disaster recovery |
| **Geolocation** | By the user's country or continent | Show the Indian site to Indian users; meet content-licensing rules |
| **Geoproximity** | By geographic distance, with an adjustable bias | Shift more traffic towards one Region |
| **Multivalue answer** | Return several healthy IP addresses | Simple client-side load spreading |
| **IP-based** | By the user's IP address range | Route a known ISP's users to a specific endpoint |

### Exam traps

- "DNS service" / "register a domain name" → **Route 53**
- "Route users to the Region with the lowest latency" → **latency-based routing**
- "Fail over to a backup site when the primary is unhealthy" → **failover routing** + health checks
- "Send 20% of traffic to a new version" → **weighted routing**
- "Route by the user's country" → **geolocation routing**

________________________________________________________________________________

## CloudFront, Global Accelerator and API Gateway

### Amazon CloudFront (content delivery network)

**The problem:** your video files sit in an S3 bucket in Mumbai. A viewer in Brazil waits ages for every chunk, and a million viewers hammering that one bucket costs a fortune in data transfer.

**What it is:** a **CDN** that **caches content at hundreds of edge locations** around the world, so users get it from somewhere close.

- **Origins** (where the original content lives): S3, a load balancer, EC2, or any web server.
- **HTTPS** with free ACM certificates; **Shield Standard** DDoS protection built in; works with **WAF**.
- **Origin Access Control** keeps the S3 bucket private so users can only reach files through CloudFront.
- **Signed URLs / signed cookies** for paid or private content (e.g. only subscribers can watch).
- **Lambda@Edge / CloudFront Functions** run small bits of code at the edge.
- Data transfer **from AWS origins to CloudFront is free**; you pay for delivery to users, usually less than serving directly.

**Real use:** video streaming, software and game downloads, websites, mobile app images.

### AWS Global Accelerator

- Gives your app **two static anycast IP addresses**. Users connect to the nearest edge location, then travel over the **AWS global network** to the best healthy endpoint (ALB, NLB, EC2, Elastic IP), even in another Region.
- **Fast failover** between Regions.
- Improves performance for **TCP and UDP** traffic, not just websites: gaming, voice calls, IoT.
- **Does not cache** anything.

| | CloudFront | Global Accelerator |
|---|---|---|
| Caches content? | **Yes** | **No** |
| Traffic | HTTP/HTTPS (websites, video, APIs) | Any TCP/UDP (games, VoIP, IoT, APIs) |
| IP addresses | Changing edge IPs | **2 static IPs** |
| Main benefit | Cached content close to users | Faster, more reliable route to your app; instant Regional failover |

### Amazon API Gateway

**The problem:** your mobile app needs a secure, public "front door" for its back end, one that handles authentication, blocks abusive clients and copes with sudden traffic spikes.

- **Create, publish, secure and monitor APIs** at any scale: REST, HTTP and WebSocket APIs.
- Routes requests to Lambda, EC2, containers or any HTTP back end.
- Handles **authentication** (Cognito, IAM, custom), **throttling / rate limiting**, caching, API keys and usage plans.
- Serverless; pay per request.
- **Classic pattern:** mobile app → **API Gateway → Lambda → DynamoDB**.

### Exam traps

- "Deliver content globally with low latency" / "CDN" / "cache static content" → **CloudFront**
- "Static IP addresses, non-HTTP traffic, fastest route across Regions" → **Global Accelerator**
- "Create and manage APIs for a serverless back end" / "throttle API requests" → **API Gateway**
- "Keep an S3 bucket private but serve its files globally" → **CloudFront with Origin Access Control**

________________________________________________________________________________

## Analytics Services

**The problem:** a company collects clickstreams, app logs, sales records and sensor readings, terabytes a day. Raw data is useless until it's collected, cleaned, queried and turned into charts someone can act on.

**The data journey and the services for each step:**

```
Ingest (collect)     →  Store           →  Process / clean  →  Analyse / query          →  Visualise
Kinesis, Data           S3 (data lake),     Glue (ETL),         Athena, Redshift,           QuickSight
Firehose, MSK           Lake Formation      EMR                  OpenSearch
```

| Service | What it does | Real use |
|---|---|---|
| **Amazon Athena** | **Serverless SQL queries directly on files in S3** (CSV, JSON, Parquet). No servers, no loading. Pay per TB of data scanned | Query CloudTrail, load-balancer or VPC Flow Logs; ad-hoc questions on a data lake |
| **Amazon Redshift** | **Data warehouse** for fast SQL analytics on huge structured datasets (see Databases) | Company-wide reporting and BI dashboards |
| **Amazon EMR** | Managed **big-data platform**: Apache Spark, Hadoop, Hive, Presto, Flink, processing petabytes | Large-scale log processing, ML data preparation, clickstream analysis |
| **AWS Glue** | Serverless **ETL (extract, transform, load)** and data integration. **Glue Data Catalog** stores table definitions used by Athena, Redshift and EMR; **crawlers** scan data and work out its schema | Clean raw CSVs from S3 and load them into Redshift every night |
| **Amazon Kinesis Data Streams** | Collect and process **real-time streaming data** with your own consumers | Live clickstreams, app events, IoT telemetry |
| **Amazon Data Firehose** (formerly Kinesis Data Firehose) | **Load streaming data** into S3, Redshift, OpenSearch or Splunk with no code, in near real time | Ship app logs to S3 continuously |
| **Amazon Kinesis Video Streams** | Stream **video** from cameras into AWS for playback, analytics and ML | Smart-home cameras, CCTV analysis |
| **Amazon Managed Service for Apache Flink** (formerly Kinesis Data Analytics) | Analyse streams in real time with SQL, Java or Python | Spot card fraud within seconds of a transaction |
| **Amazon MSK** | Managed **Apache Kafka** | Teams already using Kafka for event streaming |
| **Amazon QuickSight** | Serverless **business intelligence**: dashboards and reports, with ML insights and questions in plain English | Sales dashboard for managers |
| **Amazon OpenSearch Service** | **Search and log analytics** (successor to Amazon Elasticsearch Service) with dashboards | Search box on a shopping site; searching application logs |
| **AWS Lake Formation** | Build a secure **data lake** on S3 quickly, with fine-grained permissions down to table, column and row | One governed data lake for many teams |
| **AWS Data Exchange** | Find, subscribe to and use **third-party data** | Buy financial market or weather data and use it straight away |

**Athena cost tip:** you pay per TB scanned, so compressing data and storing it in columnar formats such as Parquet can cut both cost and query time dramatically.

### Exam traps

- "Run SQL queries on data in S3 without loading it, serverless" → **Athena**
- "Data warehouse" / "OLAP" → **Redshift**
- "Hadoop, Spark, big-data processing" → **EMR**
- "ETL" / "data catalog" / "discover schema" → **Glue**
- "Real-time streaming data" → **Kinesis Data Streams**
- "Load streaming data into S3 or Redshift with no code" → **Data Firehose**
- "Stream video for analytics" → **Kinesis Video Streams**
- "Dashboards / BI / visualisation" → **QuickSight**
- "Search engine / log analytics" → **OpenSearch Service**
- "Build and secure a data lake" → **Lake Formation**
- "Subscribe to third-party data sets" → **Data Exchange**

________________________________________________________________________________

## AI and Machine Learning Services

**The problem:** a company wants to read invoices automatically, add a chatbot or recommend products, but it has no team of ML scientists, and building a model from scratch takes months.

AWS offers three layers. Pick the highest one that does the job:

```
1. AI services            Pre-trained, call an API, no ML knowledge needed     (Rekognition, Textract ...)
   + Generative AI        Foundation models and assistants                     (Bedrock, Amazon Q)
2. ML platform            Build, train and deploy your own models              (SageMaker AI)
3. ML infrastructure      Raw GPUs and AWS ML chips                            (EC2 P/G, Trainium, Inferentia)
```

### AI services: the ones the exam loves

| Service | What it does | Real use |
|---|---|---|
| **Amazon Rekognition** | **Image and video analysis**: faces, objects, text in images, celebrities, unsafe content, PPE detection | Compare a selfie with an ID photo during KYC; moderate user-uploaded photos |
| **Amazon Textract** | **Extract text, forms and tables** from scanned documents, including handwriting. More than plain OCR | Read loan applications, invoices and insurance claims automatically |
| **Amazon Comprehend** | **Natural language processing**: sentiment, entities, key phrases, language, PII detection | Find out whether thousands of product reviews are positive or negative |
| **Amazon Transcribe** | **Speech to text** | Turn call-centre recordings into searchable text; generate subtitles |
| **Amazon Polly** | **Text to lifelike speech**, in many voices and languages, including Indian English and Hindi | Narrate e-learning lessons; read articles aloud for visually impaired users |
| **Amazon Translate** | **Language translation**, including several Indian languages | Translate support chats or product listings |
| **Amazon Lex** | Build **chatbots and voice bots** (the same technology as Alexa) | Customer-service bot; phone menus in Amazon Connect |
| **Amazon Kendra** | **Intelligent enterprise search** in natural language across company documents | An employee asks "How many days of paternity leave do I get?" and gets the answer from the HR policy PDF |
| **Amazon Personalize** | **Real-time personalised recommendations**, built on the same kind of technology as Amazon.com's | "Customers who bought this also bought..." |
| **Amazon Forecast** | **Time-series forecasting** | Predict product demand for next month |
| **Amazon Fraud Detector** | Detect **online fraud**, such as fake accounts and payment fraud | Flag a suspicious sign-up |

### Generative AI

| Service | What it does | Real use |
|---|---|---|
| **Amazon Bedrock** | Fully managed access to **foundation models** from Amazon (Nova) and other companies (such as Anthropic's Claude, Meta's Llama, Mistral) through one API. Customise them with your data (knowledge bases for retrieval, fine-tuning), with guardrails and agents. No infrastructure | A support assistant that answers from your own manuals |
| **Amazon Q** | Generative-AI **assistant**. **Q Developer** helps write, explain and upgrade code in your IDE and answers AWS questions in the console (it replaced CodeWhisperer). **Q Business** answers employees' questions from company data | A developer asks Q to write a unit test or explain a CloudFormation error |

### Build your own: Amazon SageMaker AI

- **Build, train and deploy ML models** at scale: notebooks, built-in algorithms, managed training, automatic model tuning and one-click deployment.
- **Ground Truth** (data labelling), **Canvas** (no-code ML for business analysts), **JumpStart** (pre-trained models), **Clarify** (detect bias), **Model Monitor** (watch models in production).
- **Real use:** a bank trains its own credit-risk model on its own loan history.

> **2026 note:** AWS has been trimming its AI line-up. **Forecast** and **Fraud Detector** no longer accept new customers, and **Amazon Q Business** and **Kendra** moved to maintenance in mid-2026 (existing customers only). The exam still asks what they do, so learn them anyway.

### Exam traps

- "Detect faces / objects / unsafe content in images or video" → **Rekognition**
- "Extract text and data from scanned forms" → **Textract**
- "Sentiment analysis" / "find key phrases in text" → **Comprehend**
- "Speech to text" → **Transcribe**; "text to speech" → **Polly**
- "Translate text" → **Translate**
- "Build a chatbot" → **Lex**
- "Search company documents in natural language" → **Kendra**
- "Product recommendations" → **Personalize**
- "Build, train and deploy custom ML models" → **SageMaker AI**
- "Generative AI with foundation models via an API" → **Bedrock**
- "AI coding assistant" → **Amazon Q Developer**

________________________________________________________________________________

## Application Integration: SQS, SNS, EventBridge, Step Functions

**The problem: tightly coupled systems.** Say the order service calls the email service directly. If the email service is slow or down, orders fail too, even though email has nothing to do with taking money. At dinner-time peak, a food app's kitchen-assignment service gets more orders than it can handle at once and starts dropping them.

**The fix is decoupling:** put a buffer or a message bus between components, so each part can fail, slow down or scale **independently**.

### Amazon SQS (Simple Queue Service)

- A fully managed **message queue**. Producers put messages in; consumers **pull** them out and process them at their own pace.
- **Absorbs spikes:** orders pile up in the queue instead of crashing the service.
- Messages are kept for **4 days by default** (configurable from 1 minute to 14 days).
- **Standard queue:** nearly unlimited throughput, at-least-once delivery, best-effort ordering. **FIFO queue:** strict order and exactly-once processing (e.g. bank transactions).
- **Dead-letter queue:** messages that keep failing go here for investigation.

**Everyday comparison:** order slips on the rail in a restaurant kitchen. Waiters keep adding slips even when the cooks are busy; each cook takes the next slip when ready. Nothing is lost, and nobody waits at the counter.

**Fun fact:** SQS was the first AWS service ever announced, back in 2004.

### Amazon SNS (Simple Notification Service)

- **Publish/subscribe (pub/sub):** a publisher sends one message to a **topic**, and SNS **pushes** it to **every subscriber**: email, SMS, mobile push notifications, HTTP endpoints, Lambda functions, SQS queues.
- **Fan-out pattern:** one SNS message → several SQS queues → several services process the same event independently.

**Everyday comparison:** a WhatsApp group or a YouTube channel. Post once, and every member or subscriber gets it.

**Real use:** an order is placed → SNS notifies inventory, billing and the email service at once. A CloudWatch alarm → SNS → SMS to the on-call engineer.

### Amazon EventBridge

- A serverless **event bus**. Events come from AWS services, your own apps and **SaaS apps** (such as Zendesk, Shopify or Datadog), and **rules** match event patterns and send them to targets (Lambda, SQS, Step Functions and more).
- **EventBridge Scheduler** runs tasks on a schedule (cron jobs without servers).
- Formerly called CloudWatch Events.
- **Real use:** "when any EC2 instance stops, run a Lambda that posts to Slack"; "every night at 2 AM, start the cleanup job".

### AWS Step Functions

- **Visual workflow orchestration**: coordinate several Lambda functions and AWS services into a workflow (a state machine) with **retries, error handling, parallel steps, waits and human approval**.
- **Real use:** order processing: validate payment → reserve stock → arrange shipping → send confirmation, with a refund step if shipping fails.

### Others

- **Amazon MQ:** managed message broker for **Apache ActiveMQ and RabbitMQ**. For **moving existing apps** that use standard messaging protocols (JMS, AMQP, MQTT) without rewriting them. New apps usually use SQS and SNS.
- **Amazon AppFlow:** no-code data transfer between **SaaS apps** (Salesforce, SAP, Slack, ServiceNow) and AWS services such as S3 and Redshift.

### SQS vs SNS vs EventBridge

| | SQS | SNS | EventBridge |
|---|---|---|---|
| Model | Queue | Pub/sub topic | Event bus with rules |
| Delivery | Consumers **pull** | SNS **pushes** | EventBridge **pushes** to targets |
| Receivers | Usually **one** consumer group per message | **Many** subscribers | Many targets, chosen by **content-based rules** |
| Typical use | Buffer work, absorb spikes | Notify many systems or people at once | React to events from AWS, your apps and SaaS; schedules |

### Exam traps

- "Decouple components" / "buffer requests" / "queue" → **SQS**
- "Messages must be processed in order, exactly once" → **SQS FIFO**
- "Send notifications to many subscribers (email, SMS, Lambda)" / "pub/sub" / "fan-out" → **SNS**
- "Route events from AWS services or SaaS apps using rules" / "serverless event bus" / "scheduled tasks" → **EventBridge**
- "Coordinate multiple Lambda functions into a workflow" → **Step Functions**
- "Migrate an app that uses ActiveMQ or RabbitMQ" → **Amazon MQ**

________________________________________________________________________________

## Management and Monitoring Services

### AWS CloudFormation (Infrastructure as Code)

**The problem:** building an environment by clicking takes hours, is hard to repeat exactly, and nobody remembers which settings were chosen six months ago.

- Describe your infrastructure in a **template** (YAML or JSON). CloudFormation creates everything, in the right order, as a **stack**. Update the template to change the stack; delete the stack to remove everything.
- **Drift detection** shows when someone changed resources by hand. **StackSets** deploy to many accounts and Regions.
- **Free:** you pay only for the resources it creates.
- **Everyday comparison:** an architect's blueprint. Hand the same blueprint to any builder and you get the same house.

**AWS CDK (Cloud Development Kit):** write infrastructure in TypeScript, Python, Java, C# or Go; it generates CloudFormation for you.

### AWS Systems Manager

The toolbox for **operating servers at scale**, on AWS and on-premises:

| Feature | What it does |
|---|---|
| **Session Manager** | Secure shell access to instances **without SSH keys, open port 22 or bastion hosts**, with every session logged |
| **Run Command** | Run a script on hundreds of servers at once |
| **Patch Manager** | Automate OS patching across fleets |
| **Parameter Store** | Store configuration values and secrets |
| **Automation** | Runbooks for common tasks, e.g. restart, take snapshot |
| **AppConfig** | Manage app configuration and feature flags, rolled out safely |
| **Inventory / Fleet Manager** | See what's installed and manage servers from one console |

**Real use:** patch 500 servers on Saturday night with one command, and give engineers terminal access without opening any inbound ports.

### Other management services

| Service | Problem it solves | What it does |
|---|---|---|
| **Amazon CloudWatch** | "Is my system healthy? Wake me if it isn't" | Metrics, alarms, logs and dashboards (see Part 3) |
| **AWS Service Catalog** | "Let teams launch approved setups themselves without breaking rules" | A catalogue of **pre-approved** products (CloudFormation templates) that users can deploy self-service |
| **AWS Compute Optimizer** | "Are my instances the right size?" | ML-based **rightsizing** recommendations for EC2, Auto Scaling groups, EBS, Lambda and more |
| **AWS License Manager** | "Are we within our Oracle and Microsoft licence limits?" | Tracks and enforces **software licence** usage across AWS and on-premises |
| **Service Quotas** | "Why can't I launch more instances?" | View service **limits** (quotas) and request increases |
| **AWS Health Dashboard** | "Is AWS having a problem that affects me?" | Service status plus events affecting **your** resources (see Part 5) |
| **AWS Trusted Advisor** | "Are we following best practices?" | Recommendations on cost, performance, security, fault tolerance, service limits and operational excellence (see Part 5) |
| **AWS Well-Architected Tool** | "Is this workload well designed?" | Reviews a workload against the six pillars (see Part 1) |
| **AWS Control Tower / Organizations** | Multi-account governance | See Part 3 |

### Exam traps

- "Infrastructure as Code" / "templates" / "provision resources repeatably" → **CloudFormation**
- "Define infrastructure in a programming language" → **AWS CDK**
- "Patch, run commands on, or connect securely to a fleet of servers" → **Systems Manager**
- "Shell access without opening SSH ports" → **Session Manager**
- "Approved, self-service catalogue of IT products" → **Service Catalog**
- "Rightsizing recommendations" → **Compute Optimizer**
- "Track software licences" → **License Manager**
- "Request a higher limit" → **Service Quotas**

________________________________________________________________________________

## Developer Tools

**The problem:** deploying by hand ("copy the files to the server, restart, hope") is slow and error-prone, and a bad release takes the site down at the worst moment. **CI/CD** (continuous integration and continuous delivery) automates the path from code change to production: every change is built, tested and deployed the same way, every time.

**Everyday comparison:** a car assembly line. Each station does one job, every car goes through every station, and a faulty part is caught before the car leaves the factory.

```
Code ──► CodeCommit ──► CodeBuild ──► (tests) ──► CodeDeploy ──► EC2 / Lambda / ECS
(push)    (store)        (build & test)            (release)
          └──────────────── orchestrated end to end by CodePipeline ───────────────┘
```

| Service | What it does |
|---|---|
| **AWS CodeCommit** | Private, managed **Git repositories** |
| **AWS CodeBuild** | **Compiles code, runs tests and builds packages**; pay per build minute, no build servers |
| **AWS CodeDeploy** | **Automates deployments** to EC2, on-premises servers, Lambda and ECS, with rolling or blue/green releases and automatic rollback |
| **AWS CodePipeline** | **Orchestrates the whole CI/CD pipeline**: source → build → test → deploy, working with CodeCommit or GitHub, CodeBuild, CodeDeploy, CloudFormation |
| **AWS CodeArtifact** | Managed **repository for software packages** (npm, PyPI, Maven, NuGet) |
| **AWS CloudShell** | Browser-based shell with the CLI ready to use |
| **AWS Cloud9** | Browser-based IDE (code editor) |
| **AWS X-Ray** | **Distributed tracing**: follows one request through all your microservices to show where it slowed down or failed, with a service map |
| **AWS AppConfig** | Manage **feature flags** and app configuration; roll changes out gradually with automatic rollback |
| **AWS CodeStar** | Unified dashboard for development projects |
| **Amazon Q Developer** | AI coding assistant (see AI section) |

**Real use of X-Ray:** "Checkout takes 8 seconds. Which of our 12 services is slow?" X-Ray shows that the payment service's call to the database takes 7 of those seconds.

> **2026 note:** **Cloud9** stopped accepting new customers in July 2024 and **CodeStar** was shut down in 2024. **CodeCommit** also stopped taking new customers in 2024, but AWS reversed that in November 2025 and it's fully available again. The exam guide still lists all of them, so know what each does.

### Exam traps

- "Private Git repositories" → **CodeCommit**
- "Compile code and run tests" → **CodeBuild**
- "Automate deployments to EC2 or on-premises servers" → **CodeDeploy**
- "Automate the whole release process / CI/CD pipeline" → **CodePipeline**
- "Store software packages" → **CodeArtifact**
- "Trace requests through a distributed application" / "find performance bottlenecks" → **X-Ray**
- "Feature flags" → **AppConfig**

________________________________________________________________________________

## End-User Computing: WorkSpaces, AppStream 2.0, Secure Browser

**The problem:** a company hires 300 contractors for six months. Buying and shipping 300 laptops, installing software and getting them back is expensive and slow, and if a laptop is lost, the data on it goes with it.

| Service | What users get | Real use |
|---|---|---|
| **Amazon WorkSpaces** | A **full virtual desktop** (Windows or Linux) in the cloud, usable from any laptop, tablet or thin client. Pay monthly or hourly | Remote staff, contractors, call-centre agents. Data stays in AWS, not on the laptop |
| **Amazon AppStream 2.0** (renamed **WorkSpaces Applications** in 2025) | **One application** streamed to a browser, no install needed | A university streams AutoCAD or MATLAB to students on cheap laptops |
| **Amazon WorkSpaces Secure Browser** (formerly WorkSpaces Web) | A **secure, managed browser** for internal websites and SaaS apps, with control over downloads, copy and paste | Contractors use internal portals without company data reaching their own computers |

**Full desktop vs one app vs just a browser:** WorkSpaces → AppStream 2.0 → Secure Browser.

### Exam traps

- "Virtual desktops" / "desktop as a service" → **WorkSpaces**
- "Stream a desktop application to a browser" → **AppStream 2.0**
- "Secure browser access to internal websites" → **WorkSpaces Secure Browser** (WorkSpaces Web in older questions)

________________________________________________________________________________

## Frontend Web and Mobile: Amplify, AppSync, Device Farm

**The problem:** a two-person team wants to launch a web or mobile app with sign-in, a database, file uploads and hosting, without becoming cloud experts first.

| Service | What it does | Real use |
|---|---|---|
| **AWS Amplify** | Build, deploy and host **full-stack web and mobile apps** quickly: hosting with CI/CD from Git, plus back-end features (sign-in through Cognito, data, file storage in S3) set up with little cloud knowledge. Works with React, Next.js, Angular, Vue, iOS, Android, Flutter and React Native | Ship a React web app and its back end in a weekend |
| **AWS AppSync** | Managed **GraphQL** (and real-time pub/sub) APIs, with real-time updates and offline data sync for mobile apps | A chat or live-score app that updates instantly |
| **AWS Device Farm** | Test web and mobile apps on **real phones, tablets and browsers** hosted by AWS | Test your app on 50 Android models without buying them |

As a React Native developer, Amplify is the AWS service closest to your daily work.

### Exam traps

- "Quickly build and host full-stack web or mobile apps" → **Amplify**
- "Managed GraphQL API" / "real-time and offline data sync" → **AppSync**
- "Test an app on many real devices" → **Device Farm**

________________________________________________________________________________

## Internet of Things: IoT Core and Greengrass

**The problem:** millions of smart meters, cars, fitness bands and factory sensors need to send data securely to the cloud, and some decisions can't wait for a round trip to the cloud.

| Service | What it does | Real use |
|---|---|---|
| **AWS IoT Core** | **Connect billions of devices** to the cloud securely (MQTT, HTTPS). A rules engine sends their messages to other AWS services; a **device shadow** keeps each device's last known state, even while it's offline | Smart electricity meters reporting usage every 15 minutes |
| **AWS IoT Greengrass** | Runs **local compute, messaging and ML on the devices themselves** (at the edge). Works offline and syncs with the cloud when connected | A factory machine stops itself within milliseconds when a sensor detects overheating, without waiting for the cloud |

Related services: **IoT Device Management** (onboard, organise and update fleets of devices), **IoT Device Defender** (security audits and monitoring for IoT), **IoT SiteWise** (collect data from industrial equipment).

### Exam traps

- "Securely connect IoT devices to the cloud" → **IoT Core**
- "Run code or ML on IoT devices locally, even offline" → **IoT Greengrass**

________________________________________________________________________________

## Business Applications and Customer Engagement

### Business applications

| Service | What it does | Real use |
|---|---|---|
| **Amazon Connect** | A **cloud contact centre**: phone and chat support set up in minutes, pay per minute, phone menus with Lex, call recording and analytics. Built from the technology Amazon uses for its own customer service | A company moves its call centre to agents working from home |
| **Amazon SES** (Simple Email Service) | **Send email at scale**: transactional (OTPs, order confirmations, password resets) and marketing. Very cheap, around $0.10 per 1,000 emails. Also receives email | An app sends a million order-confirmation emails a day |

**SES vs SNS for email:** SES sends **proper, customised emails** to customers (HTML, attachments, high volume). SNS email is for simple notifications to people who subscribed to a topic.

### Customer engagement and help from AWS

| Service | What it is |
|---|---|
| **AWS Activate** | Programme for **startups**: free AWS credits, technical support and training |
| **AWS IQ** | A marketplace for hiring AWS-certified freelancers and firms for project work |
| **AWS Managed Services (AMS)** | **AWS operates your infrastructure for you**: monitoring, patching, backups, incident management, security and change management, for enterprises that want to hand off operations |
| **AWS Support** | Technical support plans (see Part 5) |

> **2026 note:** **AWS IQ** stopped accepting new experts in 2025 and was shut down in May 2026. It's still in the exam guide, so remember it as "hire AWS-certified freelancers".

### Exam traps

- "Cloud-based contact centre" → **Amazon Connect**
- "Send transactional or marketing emails" → **Amazon SES**
- "Credits and support for startups" → **AWS Activate**
- "Hire AWS-certified third-party experts for a project" → **AWS IQ**
- "AWS operates our infrastructure for us" → **AWS Managed Services (AMS)**

________________________________________________________________________________

# Part 5: Billing, Pricing and Support (Domain 4, 12%)

The smallest domain but full of easy marks: how AWS charges, how to pay less, how to track spending, and who to call when things break.

## How AWS Pricing Works

**Three principles**

1. **Pay as you go:** no upfront cost, no long contract; pay for what you use, like an electricity meter.
2. **Save when you commit:** promise to use a certain amount for 1 or 3 years (Savings Plans, Reserved Instances) and get big discounts.
3. **Pay less per unit as you use more:** volume tiers. For example, S3 Standard storage gets cheaper per GB once you pass 50 TB and again past 500 TB.

**What you actually pay for:** almost every bill comes down to **compute** (how long, how big), **storage** (how many GB, which class) and **data transfer out** (how much leaves AWS), plus per-request charges for some services.

### Data transfer: what's free and what isn't

| Traffic | Cost |
|---|---|
| **Into AWS** from the internet | **Free** |
| **Out of AWS** to the internet | **Charged per GB** (the first 100 GB a month is free across all services) |
| Between AZs in the same Region | Charged (a small amount per GB, in each direction) |
| Between Regions | Charged |
| Within the same AZ, using private IP addresses | Free |
| From an S3 bucket to EC2 in the same Region | Free |
| From AWS origins (S3, EC2, ELB) to CloudFront | Free (you pay CloudFront's delivery charge instead) |

**Everyday comparison:** a phone plan where incoming calls are free and outgoing calls are charged.

### Services that cost nothing themselves

You pay only for the resources they create or manage: **IAM, VPC (the network itself), AWS Organizations and consolidated billing, CloudFormation, Elastic Beanstalk, Auto Scaling, AWS Batch, the Pricing Calculator, Cost Explorer (in the console), Trusted Advisor core checks, Health Dashboard, Shield Standard, AWS Artifact, CloudShell, the Well-Architected Tool, IAM Identity Center.**

### Exam traps

- "Which data transfer is free?" → **inbound from the internet**
- "Pricing principles" → **pay as you go, save when you commit, pay less by using more**
- "Elastic Beanstalk / CloudFormation / Auto Scaling cost?" → **free; you pay for the underlying resources**

________________________________________________________________________________

## AWS Free Tier

**For the exam, there are three kinds of free offer:**

| Type | What it means | Examples |
|---|---|---|
| **Always free** | Free forever, within monthly limits | Lambda: 1 million requests a month; DynamoDB: 25 GB of storage; SNS and SQS: 1 million requests a month |
| **12 months free** | Free for 12 months after sign-up, within limits | EC2: 750 hours a month of a small instance; S3: 5 GB; RDS: 750 hours of a small database |
| **Trials** | Short free trials of specific services | 30-day GuardDuty trial; free trials for Inspector, SageMaker and others |

> **2026 note (important if you open a new account):** since **15 July 2025**, new AWS accounts no longer get the classic 12-month free tier. Instead, new customers get **$100 in credits at sign-up** and can earn **up to $100 more** by trying services (such as launching an EC2 instance or setting up a budget). You choose a **Free plan** (no charges at all, lasting up to **6 months** or until the credits run out, with some services restricted) or a **Paid plan** (credits apply to the bill, with full access). The **always-free** offers continue. Accounts created before that date keep the old 12-month free tier. Exam questions may still describe the three classic types above.

**Habit to build:** even inside the Free Tier, create a budget alert. Free Tier limits are per month, and a forgotten resource can exceed them.

### Exam traps

- "Free forever within limits" → **always free**
- "Free for one year after sign-up" → **12 months free** (classic Free Tier)
- "Short-term free trial of a service" → **trials**

________________________________________________________________________________

## EC2 Pricing Options

**The problem:** a server you'll run non-stop for three years and a server you'll need for two hours shouldn't cost the same per hour. AWS gives you several ways to pay for the same EC2 capacity.

**Everyday comparison: a hotel**

| Option | Hotel version |
|---|---|
| **On-Demand** | Walk in, pay the full nightly rate, leave whenever you like |
| **Savings Plans / Reserved Instances** | A corporate contract for 1–3 years at a big discount |
| **Spot** | Last-minute unsold rooms at a huge discount, but the hotel can ask you to leave with 2 minutes' notice |
| **Dedicated Host** | Renting the entire building for yourself |
| **Dedicated Instance** | Your own private floor; the hotel chooses which floor |
| **Capacity Reservation** | Paying to hold a room for a specific date whether or not you turn up |

### The options in detail

| Option | Discount vs On-Demand | Commitment | Best for |
|---|---|---|---|
| **On-Demand** | None | None; pay per second or hour | Short-term, unpredictable or brand-new workloads; testing |
| **Compute Savings Plans** | Up to **66%** | Spend a set **$ amount per hour** for **1 or 3 years** | Steady usage, maximum flexibility: any instance family, size, Region or OS; also covers **Fargate and Lambda** |
| **EC2 Instance Savings Plans** | Up to **72%** | $ per hour for 1 or 3 years, tied to **one instance family in one Region** | Steady usage of a known family (e.g. M7 in Mumbai); size and OS can change |
| **Standard Reserved Instances** | Up to **72%** | 1 or 3 years for a specific instance type, Region, OS and tenancy | Steady, predictable workloads. Can be **sold on the RI Marketplace** if you no longer need them |
| **Convertible Reserved Instances** | Up to **66%** | 1 or 3 years, but **can be exchanged** for other types | Steady workloads that may need to change instance family or OS |
| **Spot Instances** | Up to **90%** | None, but AWS can **reclaim them with a 2-minute warning** | Work that can be interrupted: batch jobs, data analysis, CI/CD, image rendering, stateless web servers, containers |
| **Dedicated Hosts** | (most expensive) | On-Demand or reserved | A **whole physical server** for you: **bring your own per-socket or per-core licences**, or meet compliance rules that need dedicated hardware |
| **Dedicated Instances** | (more than On-Demand) | On-Demand or reserved | Instances on hardware **not shared with other customers**, without control over the physical host |
| **On-Demand Capacity Reservations** | None by themselves | Any duration, no term | **Guarantee capacity** in a specific AZ, e.g. for a big launch or disaster recovery. Combine with Savings Plans for a discount |

**Reserved Instance payment options:** **All Upfront** (biggest discount), **Partial Upfront**, **No Upfront** (smallest discount). The longer the term and the more you pay upfront, the bigger the discount.

**Reserved Instances also exist for** RDS, ElastiCache, Redshift and OpenSearch; DynamoDB has reserved capacity.

**AWS's own advice today:** for EC2, **Savings Plans** usually beat Reserved Instances because they're more flexible.

**Real use of Spot:** an animation studio renders the frames of a film on thousands of Spot Instances. If AWS takes some back, those frames are simply re-rendered later. A bank's core database, on the other hand, should never run on Spot.

### Which option? A quick decision guide

```
Can the work be interrupted and restarted?             → Spot
Running steadily, 24/7, for 1–3 years?                 → Savings Plans (or Reserved Instances)
Licences tied to physical cores, or compliance needs?  → Dedicated Host
Must guarantee capacity in one AZ for a date?          → Capacity Reservation
Short-term, unpredictable, or just testing?            → On-Demand
```

Real companies mix them: Savings Plans for the always-on baseline, On-Demand for normal peaks, Spot for batch work.

**In AWS Organizations:** Reserved Instance and Savings Plans discounts are **shared across all accounts** in the organisation by default (the management account can turn sharing off).

### Exam traps

- "Steady, predictable usage for 1 or 3 years, lowest cost" → **Reserved Instances / Savings Plans**
- "Flexible across instance families, Regions, Fargate and Lambda" → **Compute Savings Plans**
- "Fault-tolerant, interruptible, cheapest" → **Spot** (up to 90% off, 2-minute warning)
- "Short-term, unpredictable, can't be interrupted" → **On-Demand**
- "Bring existing per-socket or per-core licences" / "visibility of the physical server" → **Dedicated Hosts**
- "Hardware not shared with other customers, no host control needed" → **Dedicated Instances**
- "Guarantee capacity in a specific AZ without a long-term commitment" → **On-Demand Capacity Reservation**
- "Sell unused Reserved Instances" → **Reserved Instance Marketplace** (Standard RIs only)
- "Biggest RI discount" → **3-year, All Upfront**

________________________________________________________________________________

## Storage and Other Service Pricing

| Service | What you pay for |
|---|---|
| **S3** | GB stored per month (depends on the storage class), number of requests, retrieval (IA and Glacier classes), data transferred out, replication. Some classes have a minimum storage duration and a minimum billable object size |
| **EBS** | GB **provisioned** per month (even if unused), extra performance on some types, snapshot storage |
| **EFS** | GB actually **used** per month (by storage class) |
| **Lambda** | Number of requests + duration (GB-seconds) |
| **RDS** | Instance hours, storage, backup storage beyond the free amount, data transfer, Multi-AZ doubles the instance cost |
| **DynamoDB** | Per request (on-demand) or provisioned capacity, plus storage |
| **Public IPv4 addresses** | Charged per hour for every public IPv4 address (since February 2024), including Elastic IPs |

### Exam traps

- "EBS charges for unused space?" → **yes**, you pay for provisioned size
- "EFS charges for?" → storage **used**
- "Lambda charges for?" → **requests and duration**

________________________________________________________________________________

## Cost Management Tools

**The problem:** the cloud makes spending easy, sometimes too easy. A developer leaves 20 GPU instances running over a long weekend; a leaked key starts a crypto-mining operation; nobody can say which team caused last month's 40% jump. You need tools to **estimate before**, **alert during** and **analyse after**.

| Tool | When | What it does |
|---|---|---|
| **AWS Pricing Calculator** | **Before** you build | **Estimate** the monthly cost of an architecture. Free; share or export estimates |
| **Billing and Cost Management console** | Any time | Bills, invoices, payments, credits, tax settings, month-to-date spend |
| **AWS Budgets** | **During** | Set cost, usage, Reserved Instance or Savings Plans **budgets**, with **alerts** (email or SNS) when **actual or forecasted** spend crosses a threshold. **Budget actions** can apply a policy or stop instances automatically |
| **AWS Cost Anomaly Detection** | **During** | Machine learning watches spending and **alerts on unusual spikes** |
| **AWS Cost Explorer** | **After** (and forecast) | **Visualise and analyse** costs and usage over time, filtered by service, account, Region or tag; forecasts future spend; Savings Plans and RI recommendations; rightsizing recommendations |
| **AWS Cost and Usage Report (CUR)** / Data Exports | **After**, in depth | The **most detailed** billing data (line by line, even hourly), delivered to S3 for analysis with Athena, QuickSight or Redshift |
| **Cost allocation tags** | Organising | Tag resources (e.g. `Project=MobileApp`, `Team=Payments`), **activate** the tags in the Billing console, then see costs per tag in Cost Explorer and CUR |
| **AWS Cost Categories** | Organising | Group costs into your own categories, such as business units |
| **AWS Billing Conductor** | Billing others | Create **custom billing views and rates** (pro-forma bills) for showback and chargeback, e.g. an AWS reseller billing its customers or an enterprise billing internal teams |
| **Compute Optimizer / Trusted Advisor** | Optimising | Rightsizing and idle-resource recommendations |

**Real example for tags:** the finance head asks, "How much does the mobile app cost us compared with the website?" If every resource carries a `Project` tag, Cost Explorer answers in seconds. Without tags, it's days of guesswork.

### Exam traps

- "Estimate the cost of a solution **before** deploying" → **Pricing Calculator**
- "Alert when spending exceeds (or is forecast to exceed) a threshold" → **AWS Budgets**
- "Visualise and analyse past costs" / "forecast spending" → **Cost Explorer**
- "Most detailed, granular cost and usage data" → **Cost and Usage Report**
- "Track costs by project or department" → **cost allocation tags**
- "Detect unusual spending automatically" → **Cost Anomaly Detection**
- "Custom rates / showback and chargeback billing" → **Billing Conductor**

________________________________________________________________________________

## AWS Organizations and Consolidated Billing

(AWS Organizations itself is covered in Part 3. This is the billing side.)

**Consolidated billing** means one **management account** pays for all **member accounts** in the organisation:

- **One bill** for every account, while you can still see each account's costs.
- **Combined usage for volume discounts:** usage across accounts is added up, so you reach cheaper pricing tiers sooner.
- **Shared discounts:** Reserved Instances and Savings Plans bought in one account can cover matching usage in others.
- **No extra charge.**

**Example: volume tiers.** S3 Standard (in Northern Virginia) costs $0.023 per GB for the first 50 TB a month, then $0.022 per GB for the next 450 TB. Account A stores 30 TB and Account B stores 40 TB. Billed separately, both pay the first-tier rate on everything. Consolidated, they total 70 TB, so 20 TB is billed at the cheaper second-tier rate.

### Exam traps

- "One bill for multiple accounts" / "combine usage for volume discounts" → **consolidated billing** (AWS Organizations)
- "Share Reserved Instance discounts across accounts" → **consolidated billing**
- "Cost of consolidated billing?" → **free**

________________________________________________________________________________

## AWS Support Plans

**The problem:** production is down at 2 AM and you need an AWS engineer now, not a forum reply on Monday. How fast you get help depends on the support plan you pay for.

### The five plans (learn these for the exam)

| | Basic | Developer | Business | Enterprise On-Ramp | Enterprise |
|---|---|---|---|---|---|
| **Price** | Free | From **$29**/month | From **$100**/month | From **$5,500**/month | From **$15,000**/month |
| **Technical support** | None (billing and account help only) | **Business-hours email** with Cloud Support Associates | **24/7 phone, chat, email** with Cloud Support Engineers | 24/7 | 24/7 |
| **Who can open cases** | | 1 primary contact | Unlimited | Unlimited | Unlimited |
| **Trusted Advisor** | Core checks | Core checks | **All checks** | All checks | All checks (+ Priority) |
| **AWS Health API** | | | Yes | Yes | Yes |
| **Technical Account Manager (TAM)** | | | | **Pool of TAMs** | **Designated TAM** |
| **Concierge Support Team** (billing experts) | | | | Yes | Yes |
| **Infrastructure Event Management** | | | Extra fee | Available | Included |
| **Fastest response** | | System impaired: < 12 business hours | Production system **down: < 1 hour** | Business-critical system **down: < 30 minutes** | Business-critical system **down: < 15 minutes** |

**Response-time memory trick: "24 · 12 · 4 · 1 · 30 · 15"**

| Case severity | Response time | Lowest plan that gets it |
|---|---|---|
| General guidance | < 24 hours | Developer (business hours) |
| System impaired | < 12 hours | Developer (business hours) |
| Production system impaired | < 4 hours | Business |
| Production system down | < 1 hour | Business |
| Business-critical system down | < 30 minutes | Enterprise On-Ramp |
| Business- or mission-critical system down | < 15 minutes | Enterprise |

**Basic plan includes:** 24/7 customer service for billing and account questions, documentation, whitepapers, re:Post, the AWS Health Dashboard and Trusted Advisor core checks.

### Roles that come with the higher plans

- **Technical Account Manager (TAM):** your named technical advocate at AWS (Enterprise), or a pool of them (Enterprise On-Ramp). Gives proactive guidance, runs architecture and operations reviews, and coordinates AWS experts for you.
- **Concierge Support Team:** billing and account specialists (Enterprise On-Ramp and Enterprise).
- **Infrastructure Event Management (IEM):** AWS helps plan and run a big event, such as a product launch, a migration or a festival sale: architecture review, readiness checks and real-time support during the event.

> **2026 note:** AWS overhauled its support plans in December 2025. The new line-up is **Basic**, **Business Support+** (from $29/month, AI-assisted with 24/7 access to human experts), **Enterprise Support** (from $5,000/month) and **Unified Operations** (fastest response, 5 minutes for critical cases). Developer and Business stopped taking new subscriptions on 2 December 2025, and **Developer, Business and Enterprise On-Ramp end on 1 January 2027**. **For the exam, learn the five plans in the table above**, because the questions were written for them.

### Exam traps

- "Cheapest plan with 24/7 phone support" → **Business**
- "Cheapest plan with all Trusted Advisor checks" → **Business**
- "Access to the AWS Health API" → **Business** or higher
- "Designated Technical Account Manager" → **Enterprise**
- "Pool of TAMs" / "< 30 minutes for business-critical" → **Enterprise On-Ramp**
- "< 15 minutes for business-critical or mission-critical systems" → **Enterprise**
- "Concierge Support Team" → **Enterprise On-Ramp or Enterprise**
- "Business-hours email support only" → **Developer**
- "Only billing and account support, free" → **Basic**

________________________________________________________________________________

## AWS Trusted Advisor and AWS Health Dashboard

### AWS Trusted Advisor

**What it is:** an automated advisor that **inspects your account and recommends improvements** based on AWS best practices.

**Everyday comparison:** the checklist a mechanic runs at your car's service: "brake pads worn, tyre pressure low, you're paying for an extra you never use."

| Category | Example checks |
|---|---|
| **Cost optimization** | Idle or underused EC2 instances, unattached Elastic IPs, idle load balancers, Savings Plans and RI opportunities |
| **Performance** | Over-used instances, CloudFront configuration, EBS throughput |
| **Security** | MFA on the root user, security groups open to the whole internet on risky ports, public S3 buckets, exposed access keys, public EBS or RDS snapshots |
| **Fault tolerance** | Old or missing EBS snapshots, RDS without Multi-AZ, load balancers in only one AZ |
| **Service limits** (quotas) | Usage above 80% of a service quota |
| **Operational excellence** | Operational best practices, such as logging and configuration |

**Which checks you get:** Basic and Developer plans get the **core checks** (service limits and a few key security checks). **Business and higher get all checks**, plus API access and alerts.

### AWS Health Dashboard

- **Service health:** the public status of every AWS service in every Region.
- **Your account health:** **personalised** alerts about AWS events that **affect your resources**, such as scheduled maintenance on the host under your EC2 instance, or a problem with one of your EBS volumes, with guidance on what to do.
- **AWS Health API:** programmatic access (Business plan and higher), and EventBridge integration to automate responses.
- (It merges what used to be the Service Health Dashboard and the Personal Health Dashboard.)

### Which tool for which question?

| Question | Tool |
|---|---|
| "Are we following best practices for cost, security and fault tolerance?" | **Trusted Advisor** |
| "Is AWS having an outage that affects my resources?" | **AWS Health Dashboard** |
| "Do my EC2 instances have software vulnerabilities?" | **Inspector** |
| "What are all my security findings in one place?" | **Security Hub** |
| "Which instance size should I really be using?" | **Compute Optimizer** |

### Exam traps

- "Recommendations on cost optimization, performance, security, fault tolerance and service limits" → **Trusted Advisor**
- "Check for MFA on root and open security groups" → **Trusted Advisor** (security checks)
- "Notifications about AWS events affecting my resources" / "scheduled maintenance" → **AWS Health Dashboard**
- "Status of AWS services in all Regions" → **AWS Health Dashboard** (service health)

________________________________________________________________________________

## Help, Partners and Learning Resources

| Need | Where to go |
|---|---|
| How a service works, step by step | **AWS Documentation** |
| In-depth papers on architecture, security and pricing (e.g. *Overview of Amazon Web Services*, *How AWS Pricing Works*) | **AWS Whitepapers and Guides** |
| Proven patterns and step-by-step guides for migrations and architectures | **AWS Prescriptive Guidance** |
| Answers to the most common support questions | **AWS Knowledge Center** |
| Ask the community and AWS experts a question | **AWS re:Post** (replaced the old AWS Forums) |
| Reference architectures and ready-made solutions | **AWS Architecture Center**, **AWS Solutions Library** |
| Courses, labs and practice exams | **AWS Skill Builder**, **AWS Training and Certification** |
| News on features and how-tos | **AWS Blogs** |
| Report abuse (spam, attacks, phishing from AWS resources) | **AWS Trust and Safety team** |
| Buy third-party software, data or services that run on AWS, billed through AWS | **AWS Marketplace** |
| Hire a company to help you build or migrate | **AWS Partner Network (APN)**: consulting partners (system integrators such as Accenture, TCS, Infosys and Wipro) and technology partners (independent software vendors) |
| AWS's own experts to deliver a big project with you | **AWS Professional Services** |
| Technical advice on designing your architecture, usually through your account team | **AWS Solutions Architects** |
| Hands-off operations | **AWS Managed Services (AMS)** |

### Exam traps

- "Third-party software catalogue, billed through AWS" → **AWS Marketplace**
- "Find a consulting partner to help migrate" → **AWS Partner Network**
- "AWS's global team of experts to help deliver business outcomes" → **AWS Professional Services**
- "Community Q&A" → **AWS re:Post**
- "Prescriptive patterns and strategies for migration" → **AWS Prescriptive Guidance**
- "Report that AWS resources are being used for abuse" → **AWS Trust and Safety**

________________________________________________________________________________

# Part 6: Last-Week Revision Sheet

Read this the evening before the exam. If any line feels unfamiliar, go back to its section.

## Which Service? Keyword Lookup

**Compute**

| If the question says... | Answer |
|---|---|
| Virtual servers, full OS control | **EC2** |
| Run code without servers, event-driven, pay per ms | **Lambda** |
| Run containers without managing servers | **Fargate** |
| Kubernetes | **EKS** |
| Simple AWS-native container orchestration | **ECS** |
| Store container images | **ECR** |
| Upload code, AWS handles capacity, load balancing and scaling | **Elastic Beanstalk** |
| Simple VPS with a fixed monthly price / WordPress | **Lightsail** |
| Batch jobs at scale | **AWS Batch** |
| Spread traffic across instances | **Elastic Load Balancing** |
| Add and remove instances automatically | **Auto Scaling** |

**Storage**

| If the question says... | Answer |
|---|---|
| Object storage, unlimited, static website, data lake | **S3** |
| Cheapest archive, retrieval within 12–48 hours | **S3 Glacier Deep Archive** |
| Unknown access patterns | **S3 Intelligent-Tiering** |
| Block storage for one EC2 instance | **EBS** |
| Temporary, very fast local disk | **Instance store** |
| Shared file system for Linux | **EFS** |
| Shared file system for Windows / SMB / Active Directory | **FSx for Windows File Server** |
| High-performance computing file system | **FSx for Lustre** |
| On-premises apps using cloud storage with a local cache | **Storage Gateway** |
| Central backup for many AWS services | **AWS Backup** |

**Databases**

| If the question says... | Answer |
|---|---|
| Managed relational database (MySQL, PostgreSQL, Oracle, SQL Server) | **RDS** |
| MySQL/PostgreSQL-compatible, high performance, 6 copies across 3 AZs | **Aurora** |
| NoSQL key-value, single-digit ms at any scale, serverless | **DynamoDB** |
| Microsecond cache for DynamoDB | **DAX** |
| In-memory cache, sub-millisecond | **ElastiCache** |
| Data warehouse, OLAP, analytics on historical data | **Redshift** |
| Graph, relationships, social network, fraud ring | **Neptune** |
| MongoDB-compatible | **DocumentDB** |
| Cassandra-compatible | **Keyspaces** |
| Time-series, IoT readings | **Timestream** |
| Migrate a database with minimal downtime | **DMS** (+ **SCT** to convert the schema) |

**Networking and content delivery**

| If the question says... | Answer |
|---|---|
| Your own isolated network | **VPC** |
| Private subnet needs outbound internet only | **NAT Gateway** |
| Instance-level stateful firewall | **Security group** |
| Subnet-level stateless firewall, deny rules | **Network ACL** |
| Reach S3 or DynamoDB privately | **Gateway VPC endpoint** |
| Connect two VPCs | **VPC Peering** |
| Hub for many VPCs and on-premises networks | **Transit Gateway** |
| Encrypted link over the internet, quick | **Site-to-Site VPN** |
| Remote employees' laptops into the VPC | **Client VPN** |
| Dedicated private line, consistent performance | **Direct Connect** |
| DNS, domain registration, routing policies | **Route 53** |
| CDN, cache content at edge locations | **CloudFront** |
| Static IPs, faster route over the AWS network, no caching | **Global Accelerator** |
| Front door for APIs, throttling | **API Gateway** |

**Security, identity and compliance**

| If the question says... | Answer |
|---|---|
| Users, groups, roles, permissions | **IAM** |
| EC2 needs access to S3 | **IAM role** |
| SSO for employees across many accounts | **IAM Identity Center** |
| Sign-up and sign-in for app users | **Cognito** |
| Manage many accounts, consolidated billing | **AWS Organizations** |
| Restrict what accounts can do | **Service Control Policies** |
| Multi-account landing zone with guardrails | **Control Tower** |
| Manage encryption keys | **KMS** |
| Dedicated HSM, sole control of keys | **CloudHSM** |
| Free SSL/TLS certificates | **Certificate Manager (ACM)** |
| Store and rotate secrets | **Secrets Manager** |
| Block SQL injection, XSS, bad IPs, rate-limit | **WAF** |
| DDoS protection (free) / with response team and cost protection | **Shield Standard** / **Shield Advanced** |
| Threat detection from logs | **GuardDuty** |
| Vulnerability scanning of EC2, containers, Lambda | **Inspector** |
| Find PII in S3 | **Macie** |
| Investigate the root cause of findings | **Detective** |
| All security findings in one place | **Security Hub** |
| AWS compliance reports (SOC, ISO, PCI), BAA | **Artifact** |
| Collect evidence for audits | **Audit Manager** |
| Report abuse coming from AWS | **Trust and Safety team** |

**Monitoring and management**

| If the question says... | Answer |
|---|---|
| Who made this API call? | **CloudTrail** |
| Configuration history, compliance rules | **Config** |
| Metrics, alarms, logs | **CloudWatch** |
| Infrastructure as Code | **CloudFormation** (or **CDK**) |
| Patch servers, run commands, shell access without SSH | **Systems Manager** |
| Approved self-service product catalogue | **Service Catalog** |
| Best-practice checks (cost, security, fault tolerance, limits) | **Trusted Advisor** |
| AWS events affecting my resources | **Health Dashboard** |
| Rightsizing recommendations | **Compute Optimizer** |
| Review a workload against the six pillars | **Well-Architected Tool** |
| Trace requests across microservices | **X-Ray** |

**Analytics, AI and integration**

| If the question says... | Answer |
|---|---|
| SQL on files in S3, serverless | **Athena** |
| Spark or Hadoop | **EMR** |
| ETL, data catalog | **Glue** |
| Real-time streaming data | **Kinesis Data Streams** |
| Load streams into S3 or Redshift with no code | **Data Firehose** |
| Dashboards, BI | **QuickSight** |
| Search, log analytics | **OpenSearch Service** |
| Images and video analysis | **Rekognition** |
| Extract text from documents | **Textract** |
| Sentiment, entities | **Comprehend** |
| Speech → text / text → speech | **Transcribe** / **Polly** |
| Translation | **Translate** |
| Chatbot | **Lex** |
| Recommendations | **Personalize** |
| Enterprise search | **Kendra** |
| Build and train your own ML models | **SageMaker AI** |
| Generative AI with foundation models | **Bedrock** |
| Decouple with a queue | **SQS** |
| Notify many subscribers (pub/sub) | **SNS** |
| Event bus, rules, SaaS events, schedules | **EventBridge** |
| Orchestrate a multi-step workflow | **Step Functions** |

**Migration, cost and support**

| If the question says... | Answer |
|---|---|
| Lift and shift servers | **Application Migration Service (MGN)** |
| Move petabytes offline | **Snowball Edge** |
| Online file transfer to S3/EFS/FSx | **DataSync** |
| SFTP into S3 | **Transfer Family** |
| Estimate cost before building | **Pricing Calculator** |
| Alert when cost crosses a threshold | **Budgets** |
| Analyse past costs, forecast | **Cost Explorer** |
| Most detailed billing data | **Cost and Usage Report** |
| Interruptible work, up to 90% off | **Spot Instances** |
| Steady 1–3 year usage, flexible | **Savings Plans** |
| Bring per-core licences | **Dedicated Hosts** |
| Designated TAM | **Enterprise Support** |
| Cheapest plan with 24/7 phone support | **Business Support** |

________________________________________________________________________________

## Commonly Confused Services

| These two (or three) | The difference |
|---|---|
| **CloudTrail vs Config vs CloudWatch** | CloudTrail = **who did what** (API activity). Config = **what changed** and is it compliant. CloudWatch = **performance**, metrics and alarms |
| **GuardDuty vs Inspector vs Macie** | GuardDuty = **threats** from activity in logs. Inspector = **vulnerabilities** in software. Macie = **sensitive data** in S3 |
| **Security Hub vs Trusted Advisor** | Security Hub = security findings and security standards. Trusted Advisor = best practices across cost, performance, security, fault tolerance, limits |
| **Shield vs WAF** | Shield = **DDoS** (floods). WAF = **web exploits** and request filtering (SQL injection, XSS, bad IPs) |
| **Security group vs NACL** | SG = instance, stateful, allow only. NACL = subnet, stateless, allow and deny |
| **KMS vs CloudHSM** | KMS = shared, fully managed keys. CloudHSM = dedicated hardware, you alone control the keys |
| **Secrets Manager vs Parameter Store** | Secrets Manager rotates secrets automatically (paid). Parameter Store stores config and secrets cheaply (no built-in rotation) |
| **IAM Identity Center vs Cognito** | Identity Center = **your employees** into AWS accounts. Cognito = **your app's customers** into your app |
| **Organizations vs Control Tower** | Organizations = the multi-account toolkit (OUs, SCPs, billing). Control Tower = sets up a best-practice landing zone for you on top of it |
| **S3 vs EBS vs EFS** | S3 = objects over HTTP. EBS = a disk for one instance in one AZ. EFS = a shared Linux file system across AZs |
| **EBS vs instance store** | EBS persists. Instance store is lost when the instance stops |
| **RDS Multi-AZ vs Read Replicas** | Multi-AZ = **availability** (standby, automatic failover). Read Replicas = **performance** (read traffic) |
| **RDS vs DynamoDB vs Redshift** | RDS = relational transactions (OLTP). DynamoDB = NoSQL at any scale. Redshift = analytics warehouse (OLAP) |
| **ElastiCache vs DAX** | ElastiCache = general in-memory cache. DAX = cache made only for DynamoDB |
| **CloudFront vs Global Accelerator** | CloudFront caches content (HTTP). Global Accelerator doesn't cache; 2 static IPs; any TCP/UDP |
| **VPN vs Direct Connect** | VPN = encrypted, over the internet, quick. Direct Connect = private line, consistent, weeks to set up |
| **VPC Peering vs Transit Gateway** | Peering = 1-to-1, not transitive. Transit Gateway = hub for many |
| **VPC endpoint vs NAT Gateway** | Endpoint = private access to AWS services. NAT Gateway = outbound access to the whole internet |
| **SQS vs SNS vs EventBridge** | SQS = queue, consumers pull. SNS = push to many subscribers. EventBridge = event bus with rules, SaaS sources, schedules |
| **Step Functions vs SQS** | Step Functions = orchestrate a multi-step workflow. SQS = buffer messages between two parts |
| **Elastic Beanstalk vs CloudFormation** | Beanstalk = deploy an app, AWS builds the environment. CloudFormation = describe any infrastructure as code |
| **Elastic Beanstalk vs Lightsail** | Beanstalk = scalable app platform on regular AWS resources. Lightsail = simple fixed-price servers |
| **Lambda vs Fargate** | Lambda = functions, max 15 minutes. Fargate = containers, run as long as you like |
| **Savings Plans vs Reserved Instances** | Both 1 or 3 years. Savings Plans commit to $/hour with more flexibility. RIs commit to instance attributes |
| **Dedicated Host vs Dedicated Instance** | Host = whole physical server, you see sockets and cores (licensing). Instance = not shared, but no host control |
| **Budgets vs Cost Explorer vs Pricing Calculator** | Calculator = estimate before. Budgets = alert during. Cost Explorer = analyse after |
| **Snowball vs DataSync vs Direct Connect** | Snowball = offline, ship a device. DataSync = online transfer service. Direct Connect = a permanent private network line |
| **Local Zone vs Wavelength vs Outposts** | Local Zone = AWS in a big city. Wavelength = AWS inside the 5G network. Outposts = AWS hardware in your building |
| **Availability vs durability** | Availability = can I reach it now? Durability = is the data still intact? |
| **High availability vs fault tolerance** | HA = minimal downtime. Fault tolerance = zero downtime |
| **Scalability vs elasticity** | Scalability = can grow. Elasticity = grows and shrinks automatically |
| **RTO vs RPO** | RTO = max downtime. RPO = max data loss |

________________________________________________________________________________

## Numbers to Remember

| Fact | Number |
|---|---|
| S3 durability | **99.999999999%** (11 nines) |
| S3 Standard availability (design) | 99.99% |
| S3 maximum object size | **50 TB** since December 2025 (**5 TB** in older questions) |
| S3 minimum storage duration | Standard-IA / One Zone-IA **30 days**; Glacier Instant / Flexible **90 days**; Deep Archive **180 days** |
| Glacier Deep Archive retrieval | Within **12 hours** (standard), **48 hours** (bulk) |
| Glacier Flexible Retrieval | Expedited **1–5 min**, standard **3–5 h**, bulk **5–12 h** |
| Lambda maximum run time | **15 minutes** |
| Spot discount / warning | Up to **90%** off / **2-minute** warning |
| Savings Plans / Reserved Instances | **1 or 3 years**; up to **72%** off (Compute Savings Plans up to 66%) |
| CloudTrail event history | **90 days** by default |
| SQS message retention | **4 days** default, up to **14 days** |
| RDS automated backup retention | Up to **35 days** |
| Aurora | **6 copies** across **3 AZs**, up to 15 read replicas |
| AZs per Region | Usually **3 or more** |
| Route 53 SLA | **100%** |
| Shield Advanced | **$3,000/month**, 1-year commitment |
| Support plans (classic) | Developer **$29**, Business **$100**, Enterprise On-Ramp **$5,500**, Enterprise **$15,000** a month |
| Support response times | **24 · 12 · 4 · 1 · 30 · 15** (hours, hours, hours, hour, minutes, minutes) |
| Well-Architected pillars | **6** (SCORPS) |
| CAF perspectives | **6** (Business, People, Governance, Platform, Security, Operations) |
| Migration strategies | **7 Rs** |
| Free Tier for new accounts (since July 2025) | $100 + up to $100 credits; Free plan up to 6 months |

________________________________________________________________________________

## Retired and Renamed Services (2026 Check)

The exam guide was written in 2023. Since then AWS has renamed or retired several services it lists. The exam may still ask about them, so **learn what they do**, but know the current status for real work. AWS keeps the official list on its **Product Lifecycle** page.

| Service in the exam guide | Status at the end of 2026 |
|---|---|
| AWS Snowball Edge | Closed to new customers (November 2025). Snowcone discontinued (2024); Snowmobile retired (2024) |
| AWS Migration Hub, Application Discovery Service | Closed to new customers (November 2025) |
| AWS Cloud9 | Closed to new customers (July 2024) |
| AWS CodeStar | Shut down (2024) |
| AWS CodeCommit | Closed to new customers in 2024, **fully available again** since November 2025 |
| AWS IQ | Shut down (May 2026) |
| Amazon Forecast, Amazon Fraud Detector | Closed to new customers |
| Amazon Q Business, Amazon Kendra | Moved to maintenance in mid-2026 (existing customers only) |
| Amazon QLDB | End of support (July 2025) |
| Amazon AppStream 2.0 | Renamed **Amazon WorkSpaces Applications** (2025) |
| Amazon WorkSpaces Web | Renamed **Amazon WorkSpaces Secure Browser** |
| Kinesis Data Firehose | Renamed **Amazon Data Firehose** |
| Kinesis Data Analytics | Renamed **Amazon Managed Service for Apache Flink** |
| Amazon CodeWhisperer | Now part of **Amazon Q Developer** |
| Amazon SageMaker | The ML platform is now **Amazon SageMaker AI** |
| Support plans | Developer, Business and Enterprise On-Ramp being replaced by Business Support+, Enterprise and Unified Operations (by January 2027) |
| Free Tier | 12-month free tier replaced by credits and a 6-month Free plan for new accounts (July 2025) |

________________________________________________________________________________

## Exam-Day Strategy

**Before you start**

- Online exam: clear desk, ID ready, no second monitor, phone out of reach. Check in early; the check-in takes a while.
- 90 minutes for 65 questions: about **80 seconds each**. Easy ones take 20 seconds, which buys time for the hard ones.

**For every question**

1. **Read the last line first.** Is it asking for a service, a pricing model, a responsibility, or "choose TWO"?
2. **Underline the keywords** in your head: "serverless", "least operational overhead", "most cost-effective", "highly available", "on-premises", "real-time".
3. **Eliminate** the obviously wrong options first. Usually two go immediately.
4. **Pick, flag if unsure, and move on.** Come back to flagged questions at the end.
5. **Never leave a blank.** Guessing costs nothing.

**Keyword patterns that settle most questions**

| Keyword in the question | Usually points to |
|---|---|
| "Least operational overhead" / "fully managed" | A managed or serverless service (Lambda, Fargate, DynamoDB, RDS, Aurora) |
| "Most cost-effective" + "can tolerate interruption" | **Spot** |
| "Most cost-effective" + "steady for years" | **Savings Plans / Reserved Instances** |
| "Most cost-effective storage" + "rarely accessed" | **S3 Glacier** classes or **Standard-IA** |
| "Highly available" | **Multiple AZs** |
| "Disaster recovery to another geographic area" | **Multiple Regions** |
| "Who is responsible" | **Shared responsibility model** (OF the cloud = AWS; IN the cloud = you) |
| "Decouple" | **SQS** (or SNS / EventBridge) |
| "Audit" / "who did" | **CloudTrail** |
| "Compliance reports" | **Artifact** |
| "Without managing servers" | **Lambda / Fargate / serverless** |
| "On-premises" + "AWS services" | **Outposts**; + "storage" → **Storage Gateway**; + "connect" → **VPN / Direct Connect** |

**Multiple-response questions** say how many answers to pick ("Choose TWO"). You get no partial credit, so both must be right.

________________________________________________________________________________

