# AWS Certified Solutions Architect – Associate (SAA-C03): Complete Study Notes

> **Created:** 2026-12-11 · **Exam version:** SAA-C03 (still the current version in December 2026; AWS has not announced an SAA-C04)
> **Practice test:** [practice-exam.md](practice-exam.md): 65 scenario questions in real exam style, answers hidden
> **Basics first:** this guide assumes the Cloud Practitioner material. If a term feels new, look it up in the [CLF-C02 notes](<../AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02)/study-guide.md>)
> **Developer track:** the [DVA-C03 notes](<../AWS Certified Developer Associate (DVA-C03)/study-guide.md>) cover Lambda, DynamoDB, security and CI/CD from the code side

**How to read this doc**

The Cloud Practitioner exam asks "what is this service?". The Solutions Architect exam asks a harder question: "here are four designs that all *work*; which one is cheapest, or most secure, or needs the least maintenance?" So every topic here answers:

1. **What problem does it solve?** The pain that made AWS build it.
2. **How does it work?** Only the details that change a design decision.
3. **How do architects use it?** Real systems, real failures, real numbers.
4. **How does the exam test it?** The **Exam traps** at the end of each topic: the wording in the question, and the answer it points to.

Read one Part per sitting, ideally with the AWS console open. Part 10 is the last-week revision sheet.

> **AWS changes fast.** The exam questions were written in 2022–2023. Where AWS has since changed a limit, renamed a service or closed one to new customers, you'll see a **2026 note**. Learn the exam answer *and* today's reality.

## Contents

- **[Part 0: The Exam](#part-0-the-exam)**
  - [Exam at a Glance](#exam-at-a-glance)
  - [How SAA Questions Are Written](#how-saa-questions-are-written)
  - [Study Plan and Hands-On Labs](#study-plan-and-hands-on-labs)
- **[Part 1: Identity and Access (Domain 1, 30%)](#part-1-identity-and-access-domain-1-30)**
  - [IAM Policies in Depth](#iam-policies-in-depth)
  - [Policy Types and Evaluation Logic](#policy-types-and-evaluation-logic)
  - [IAM Roles and AWS STS](#iam-roles-and-aws-sts)
  - [AWS Organizations, SCPs and Control Tower](#aws-organizations-scps-and-control-tower)
  - [Federation and Directory Services](#federation-and-directory-services)
  - [Amazon Cognito](#amazon-cognito)
  - [Sharing Across Accounts: RAM and Resource Policies](#sharing-across-accounts-ram-and-resource-policies)
- **[Part 2: Data Protection and Threat Detection (Domain 1, 30%)](#part-2-data-protection-and-threat-detection-domain-1-30)**
  - [Encryption Choices for Architects](#encryption-choices-for-architects)
  - [AWS KMS in Depth](#aws-kms-in-depth)
  - [CloudHSM and When KMS Isn't Enough](#cloudhsm-and-when-kms-isnt-enough)
  - [Secrets Manager vs Parameter Store](#secrets-manager-vs-parameter-store)
  - [Certificates: ACM and AWS Private CA](#certificates-acm-and-aws-private-ca)
  - [Securing Amazon S3](#securing-amazon-s3)
  - [Edge and Network Protection: WAF, Shield, Network Firewall and Firewall Manager](#edge-and-network-protection-waf-shield-network-firewall-and-firewall-manager)
  - [Threat Detection and Response: GuardDuty, Inspector, Macie, Detective and Security Hub](#threat-detection-and-response-guardduty-inspector-macie-detective-and-security-hub)
  - [Logging and Auditing: CloudTrail, Config and Flow Logs](#logging-and-auditing-cloudtrail-config-and-flow-logs)
- **[Part 3: Networking (Domains 1, 3 and 4)](#part-3-networking-domains-1-3-and-4)**
  - [VPC Design: CIDR Blocks, Subnets and Route Tables](#vpc-design-cidr-blocks-subnets-and-route-tables)
  - [Internet Access: Internet Gateway, NAT Gateway and Private Instances](#internet-access-internet-gateway-nat-gateway-and-private-instances)
  - [Security Groups vs Network ACLs](#security-groups-vs-network-acls)
  - [VPC Endpoints and AWS PrivateLink](#vpc-endpoints-and-aws-privatelink)
  - [Connecting VPCs: Peering, Transit Gateway and VPC Lattice](#connecting-vpcs-peering-transit-gateway-and-vpc-lattice)
  - [Hybrid Connectivity: Site-to-Site VPN, Direct Connect and Client VPN](#hybrid-connectivity-site-to-site-vpn-direct-connect-and-client-vpn)
  - [Amazon Route 53 in Depth](#amazon-route-53-in-depth)
  - [Amazon CloudFront in Depth](#amazon-cloudfront-in-depth)
  - [AWS Global Accelerator](#aws-global-accelerator)
  - [Elastic Load Balancing in Depth](#elastic-load-balancing-in-depth)
- **[Part 4: Compute and Scaling (Domains 2, 3 and 4)](#part-4-compute-and-scaling-domains-2-3-and-4)**
  - [Choosing Compute on AWS](#choosing-compute-on-aws)
  - [Amazon EC2 for Architects](#amazon-ec2-for-architects)
  - [EC2 Purchasing Options and Capacity](#ec2-purchasing-options-and-capacity)
  - [EC2 Auto Scaling in Depth](#ec2-auto-scaling-in-depth)
  - [AWS Lambda for Architects](#aws-lambda-for-architects)
  - [Amazon API Gateway](#amazon-api-gateway)
  - [Containers: ECS, EKS, Fargate and ECR](#containers-ecs-eks-fargate-and-ecr)
  - [Batch, HPC and Elastic Beanstalk](#batch-hpc-and-elastic-beanstalk)
- **[Part 5: Storage (Domains 3 and 4)](#part-5-storage-domains-3-and-4)**
  - [Choosing Storage on AWS](#choosing-storage-on-aws)
  - [Amazon S3: Storage Classes and Lifecycle](#amazon-s3-storage-classes-and-lifecycle)
  - [Amazon S3: Versioning, Replication and Performance](#amazon-s3-versioning-replication-and-performance)
  - [Amazon EBS and Instance Store](#amazon-ebs-and-instance-store)
  - [Amazon EFS](#amazon-efs)
  - [Amazon FSx Family](#amazon-fsx-family)
  - [Hybrid Storage and Data Transfer: Storage Gateway, DataSync and Transfer Family](#hybrid-storage-and-data-transfer-storage-gateway-datasync-and-transfer-family)
  - [AWS Backup](#aws-backup)
- **[Part 6: Databases (Domains 2, 3 and 4)](#part-6-databases-domains-2-3-and-4)**
  - [Choosing a Database](#choosing-a-database)
  - [Amazon RDS in Depth](#amazon-rds-in-depth)
  - [Amazon Aurora in Depth](#amazon-aurora-in-depth)
  - [Amazon DynamoDB in Depth](#amazon-dynamodb-in-depth)
  - [Caching: ElastiCache, MemoryDB and DAX](#caching-elasticache-memorydb-and-dax)
  - [Amazon Redshift](#amazon-redshift)
  - [Purpose-Built Databases](#purpose-built-databases)
  - [Database Migration: DMS, Schema Conversion and Babelfish](#database-migration-dms-schema-conversion-and-babelfish)
- **[Part 7: Decoupling, Streaming, Analytics and Machine Learning (Domains 2 and 3)](#part-7-decoupling-streaming-analytics-and-machine-learning-domains-2-and-3)**
  - [Why Decouple: Synchronous vs Asynchronous Design](#why-decouple-synchronous-vs-asynchronous-design)
  - [Amazon SQS in Depth](#amazon-sqs-in-depth)
  - [Amazon SNS and Fan-Out](#amazon-sns-and-fan-out)
  - [Amazon EventBridge](#amazon-eventbridge)
  - [AWS Step Functions](#aws-step-functions)
  - [Amazon MQ](#amazon-mq)
  - [Streaming: Kinesis Data Streams, Data Firehose, MSK and Flink](#streaming-kinesis-data-streams-data-firehose-msk-and-flink)
  - [Data Lakes and Analytics: Glue, Athena, Lake Formation, EMR and Quick Sight](#data-lakes-and-analytics-glue-athena-lake-formation-emr-and-quick-sight)
  - [Machine Learning and AI Services](#machine-learning-and-ai-services)
- **[Part 8: Resilience and Disaster Recovery (Domain 2, 26%)](#part-8-resilience-and-disaster-recovery-domain-2-26)**
  - [Designing for High Availability](#designing-for-high-availability)
  - [Disaster Recovery Strategies](#disaster-recovery-strategies)
  - [Multi-Region Architectures](#multi-region-architectures)
  - [Scaling Patterns: Caching, Read Replicas, Queues and Sharding](#scaling-patterns-caching-read-replicas-queues-and-sharding)
  - [Automating Infrastructure: CloudFormation, Systems Manager and Config Remediation](#automating-infrastructure-cloudformation-systems-manager-and-config-remediation)
- **[Part 9: Cost Optimization (Domain 4, 20%)](#part-9-cost-optimization-domain-4-20)**
  - [Cost-Optimized Compute](#cost-optimized-compute)
  - [Cost-Optimized Storage](#cost-optimized-storage)
  - [Cost-Optimized Databases](#cost-optimized-databases)
  - [Cost-Optimized Networking (Data Transfer)](#cost-optimized-networking-data-transfer)
  - [Cost Visibility and Governance Tools](#cost-visibility-and-governance-tools)
- **[Part 10: Last-Week Revision Sheet](#part-10-last-week-revision-sheet)**
  - [Which Service? Keyword Lookup](#which-service-keyword-lookup)
  - [Architecture Patterns to Recognise](#architecture-patterns-to-recognise)
  - [Commonly Confused Services](#commonly-confused-services)
  - [Numbers to Remember](#numbers-to-remember)
  - [Retired and Renamed Services (2026 Check)](#retired-and-renamed-services-2026-check)
  - [Exam-Day Strategy](#exam-day-strategy)

________________________________________________________________________________

# Part 0: The Exam

What the exam looks like, how its questions are built, and a plan to get ready.

## Exam at a Glance

| | |
|---|---|
| **Exam code** | SAA-C03 |
| **Questions** | 65: 50 scored + 15 unscored (you can't tell which, so treat all as real) |
| **Question types** | Multiple choice (1 correct out of 4) and multiple response (2 or more correct out of 5 or more) |
| **Time** | 130 minutes, about 2 minutes per question |
| **Passing score** | 720 out of 1000 (scaled), compensatory: you need 720 overall, not a pass in every domain |
| **Wrong answers** | No penalty for guessing, so never leave one blank |
| **Cost** | USD 150, plus local taxes |
| **Where** | Pearson VUE test centre, or online proctored from home |
| **Valid for** | 3 years |
| **Recommended experience** | About 1 year of hands-on AWS design work. Not required: you can book it without any other certification |
| **Language help** | Non-native English speakers can request **ESL +30** (30 extra minutes) before booking |

### The four domains

| Domain | Weight | What it really asks | Covered in |
|---|---|---|---|
| 1. Design Secure Architectures | **30%** | Who can access what, how data is encrypted, how the network is locked down | Parts 1, 2, 3 |
| 2. Design Resilient Architectures | **26%** | What happens when a server, an AZ or a Region fails; how parts are decoupled | Parts 4, 7, 8 |
| 3. Design High-Performing Architectures | **24%** | Picking the right storage, database, compute and network for speed and scale | Parts 3, 4, 5, 6, 7 |
| 4. Design Cost-Optimized Architectures | **20%** | The cheapest design that still meets every requirement | Part 9, plus cost notes everywhere |

**Task statements from the official exam guide** (use them as a checklist in the last week):

- **1.1** Design secure access to AWS resources
- **1.2** Design secure workloads and applications
- **1.3** Determine appropriate data security controls
- **2.1** Design scalable and loosely coupled architectures
- **2.2** Design highly available and/or fault-tolerant architectures
- **3.1** Determine high-performing and/or scalable storage solutions
- **3.2** Design high-performing and elastic compute solutions
- **3.3** Determine high-performing database solutions
- **3.4** Determine high-performing and/or scalable network architectures
- **3.5** Determine high-performing data ingestion and transformation solutions
- **4.1** Design cost-optimized storage solutions
- **4.2** Design cost-optimized compute solutions
- **4.3** Design cost-optimized database solutions
- **4.4** Design cost-optimized network architectures

### Exam traps

- "Do I need Cloud Practitioner first?" → **No**, there are no prerequisites. It just makes this exam easier
- "Which domain is biggest?" → **Secure architectures, 30%**. Security knowledge pays off twice, because it also appears inside the other domains

________________________________________________________________________________

## How SAA Questions Are Written

**The problem:** almost every option in an SAA question would technically work. People who know the services still fail because they pick a design that works but isn't the *best* fit for the one word that decides the question.

**The shape of a question:** 3 to 6 sentences describing a company, its current setup and its requirements, then a final line such as *"Which solution will meet these requirements MOST cost-effectively?"*

### The qualifier decides everything

| Qualifier in the last line | What wins |
|---|---|
| **MOST cost-effective** / **lowest cost** | The cheapest option that still meets *every* stated requirement. Not the cheapest overall |
| **LEAST operational overhead** / **least management effort** | Managed or serverless services and built-in features, over anything you'd build, patch or script yourself |
| **MOST secure** | Least privilege, private connectivity, encryption with keys you control, no long-term credentials |
| **Highest availability** / **fault tolerant** | Multi-AZ at minimum, multi-Region if the question says so, no single points of failure |
| **LEAST amount of change** / **without modifying the application** | Solutions at the infrastructure level: a proxy, a cache, a managed feature. Not a rewrite |
| **As quickly as possible** | Whatever takes the least time to set up, even if it costs a bit more |

### A method that works

1. **Read the last line first.** Know which qualifier you're optimising for before reading the story.
2. **Mark the hard requirements**, especially numbers and absolutes: "RTO of 15 minutes", "within milliseconds", "must not traverse the internet", "without code changes", "data must stay in the EU", "accessed once a year".
3. **Eliminate** every option that breaks a hard requirement. Usually two go immediately.
4. **Choose between the last two using the qualifier.**

### The five distractors you'll see again and again

| Distractor | Example | Why it loses |
|---|---|---|
| **Works, but self-managed** | "Install a cron job on an EC2 instance that copies files every hour" | A managed feature exists (S3 replication, AWS Backup, DataSync). Loses on overhead |
| **Right service, wrong feature** | "Create an RDS read replica" when the need is automatic failover | Read replicas are for read scaling; **Multi-AZ** is for failover |
| **Breaks a limit** | "Use Lambda" for a 40-minute job | Lambda stops at 15 minutes |
| **Over-engineered** | Direct Connect for a one-time, 2-week migration | Takes weeks to provision and costs more than needed |
| **Wrong layer** | Using a security group to *deny* one IP address | Security groups only allow. Network ACLs or WAF can deny |

### Worked example

> A company stores invoices in Amazon S3. Invoices are read often for 30 days, then almost never. Regulations require keeping them for 7 years, and an auditor's request must be answered within minutes. Which solution is MOST cost-effective?
>
> A. Keep everything in S3 Standard. B. Lifecycle rule to S3 Glacier Deep Archive after 30 days, expire after 7 years. C. Lifecycle rule to S3 Glacier Instant Retrieval after 30 days, expire after 7 years. D. Lifecycle rule to S3 One Zone-IA after 30 days, expire after 7 years.

- A works but is the most expensive.
- B is cheapest, but Deep Archive retrieval takes **12 hours or more**. That breaks "within minutes". Eliminate.
- D loses data if one AZ is destroyed: risky for 7-year legal records, and it doesn't save as much as C for rarely read data.
- **C** gives millisecond access at archive prices. Answer: **C**.

### Exam traps

- "LEAST operational overhead" → prefer **serverless and managed** (Lambda, Fargate, DynamoDB, Aurora Serverless, S3) over EC2-based solutions
- An option containing "write a custom script" → usually wrong when a native feature exists
- Two options that differ only in one word (Multi-AZ vs read replica, gateway vs interface endpoint) → the question is testing exactly that difference

________________________________________________________________________________

## Study Plan and Hands-On Labs

**The problem:** the SAA covers around 100 services, and reading alone doesn't stick. Building a few small systems makes the scenarios feel familiar on exam day.

### An 8-week plan (about 1 hour a day)

| Week | Read | Build |
|---|---|---|
| 1 | Parts 1 and 2 (identity, encryption, threat detection) | IAM role assumed from another account; a KMS key used to encrypt an S3 bucket |
| 2 | Part 3 (networking) | A VPC with public and private subnets in 2 AZs; an EC2 instance in the private subnet reached through Session Manager |
| 3 | Part 4 (compute) | An Application Load Balancer with an Auto Scaling group; terminate an instance and watch it come back |
| 4 | Part 5 (storage) | S3 lifecycle rules; a static site on S3 behind CloudFront with Origin Access Control |
| 5 | Part 6 (databases) | DynamoDB table with a global secondary index; an RDS instance, rebooted *with failover* |
| 6 | Part 7 (decoupling and analytics) | S3 upload → SQS → Lambda, with a dead-letter queue; query S3 data with Athena |
| 7 | Parts 8 and 9 (resilience and cost) | A Route 53 failover record with a health check; read your bill in Cost Explorer |
| 8 | Part 10 + practice exam | Take [practice-exam.md](practice-exam.md) under exam conditions, then AWS's official practice question set on Skill Builder |

### Lab safety: things that keep billing after you forget them

- **First**, create an AWS Budget with an email alert at a small amount (for example USD 5), and turn on MFA for the root user.
- **NAT gateways** charge by the hour *and* per GB, even when idle. Delete them after the lab.
- **Load balancers, RDS instances, Elastic IPs not attached to a running instance, and EBS volumes** of terminated instances also keep charging.
- New accounts created after July 2025 get **free credits** under the new Free Tier, which is plenty for these labs if you clean up the same day.

### Official resources worth your time

- The **SAA-C03 exam guide** (free, on the AWS Certification site): the authoritative list of what's tested.
- **AWS Skill Builder**: the free *Official Practice Question Set* and the exam prep course.
- Whitepapers: *AWS Well-Architected Framework* (skim all six pillars) and *Disaster Recovery of Workloads on AWS*.

### When to book the exam

- Score **80% or more** on the practice exam, and understand *why* each wrong option is wrong. Under 70%: re-read the Parts behind your wrong answers before booking

________________________________________________________________________________

# Part 1: Identity and Access (Domain 1, 30%)

Who (or what) can do which action on which resource, across one account or hundreds. Almost every secure-architecture question starts here.

## IAM Policies in Depth

**The problem:** in a real company, a developer needs to deploy Lambda functions but must not delete the production database; a reporting job needs to read one S3 folder and nothing else; the finance team needs billing data but no servers. "Admin or nothing" doesn't work. You need precise, written rules.

**What it is:** an IAM policy is a JSON document listing what is **allowed** or **denied**. AWS checks it on every single API call.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ReadThisYearsInvoicesFromOfficeOnly",
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::acme-invoices/2026/*",
      "Condition": {
        "IpAddress": { "aws:SourceIp": "203.0.113.0/24" }
      }
    }
  ]
}
```

| Element | Meaning |
|---|---|
| `Version` | Always `"2012-10-17"` (the policy language version, not a date you change) |
| `Effect` | `Allow` or `Deny` |
| `Action` | API calls, such as `s3:GetObject` or `ec2:*`. `NotAction` means "everything except" |
| `Resource` | ARNs the statement applies to. `*` means all |
| `Condition` | Extra checks: IP range, MFA used, Region, tags, encryption in transit |
| `Principal` | *Who* the statement is about. Appears **only** in resource-based policies and role trust policies, never in a policy attached to a user or role |

### Two families of policies

| | Identity-based policy | Resource-based policy |
|---|---|---|
| Attached to | A user, group or role | A resource: S3 bucket, SQS queue, SNS topic, KMS key, Lambda function, ECR repository, Secrets Manager secret |
| Has `Principal`? | No (the principal is whoever it's attached to) | Yes |
| Typical use | "This role may read these tables" | "This other account may write to my bucket" |
| Cross-account | Not enough on its own | Can grant access to another account directly |

**Managed vs inline:** *AWS managed* policies (like `ReadOnlyAccess`) are maintained by AWS; *customer managed* policies are yours and reusable; *inline* policies are embedded in one identity and deleted with it. Prefer customer managed for anything you maintain.

### Condition keys the exam likes

| Key | Use |
|---|---|
| `aws:SourceIp` | Allow only from the office IP range. Does **not** work for requests that arrive through a VPC endpoint |
| `aws:SourceVpce` / `aws:SourceVpc` | Allow only through a specific VPC endpoint or VPC (the private-access version of the above) |
| `aws:PrincipalOrgID` | Allow every account in your AWS Organization, without listing account IDs |
| `aws:SecureTransport` | Deny requests not using HTTPS |
| `aws:MultiFactorAuthPresent` | Require MFA for sensitive actions |
| `aws:RequestedRegion` | Block activity outside approved Regions |
| `aws:PrincipalTag` / `aws:ResourceTag` | **ABAC** (attribute-based access control): "you can manage resources whose `team` tag matches your `team` tag" |

**Why ABAC matters:** with 50 teams, role-based access means 50 near-identical policies. With ABAC, one policy says "allow if `aws:ResourceTag/team` equals `aws:PrincipalTag/team`", and a new team only needs tags.

### Exam traps

- "Grant another account access to a bucket / queue / key without creating roles" → **resource-based policy**
- "Allow access only from within the company's organization" → condition **`aws:PrincipalOrgID`**
- "Bucket must only be accessible through the VPC endpoint" → bucket policy with **`aws:SourceVpce`** (not `aws:SourceIp`)
- "Enforce HTTPS for S3" → bucket policy denying requests where **`aws:SecureTransport` is false**
- "Permissions that scale as teams are added, based on tags" → **ABAC**

________________________________________________________________________________

## Policy Types and Evaluation Logic

**The problem:** in a big company, several policies can apply to the same request: the developer's own policy, a company-wide guardrail, a limit set by their manager, the bucket's own policy. You need to know exactly which one wins, or you'll either leak access or spend a day debugging "Access Denied".

### The rule, in three lines

1. Everything starts as **denied** (implicit deny).
2. An **explicit `Deny`** in *any* applicable policy wins. Always.
3. Otherwise, the request needs an `Allow` from each policy type that applies, and nothing in the way.

### The policy types that can apply

| Type | Set by | Grants access? | What it does |
|---|---|---|---|
| **Identity-based policy** | Account admins | Yes | The normal permissions of a user or role |
| **Resource-based policy** | Resource owner | Yes | Permissions on the resource itself, can include other accounts |
| **Permissions boundary** | Account admins | **No** | The *maximum* permissions a user or role can ever have |
| **Service control policy (SCP)** | AWS Organizations | **No** | The *maximum* permissions for every principal in member accounts, including their root users |
| **Resource control policy (RCP)** | AWS Organizations | **No** | The *maximum* permissions *on resources* in member accounts (for example: "no one outside our org can touch our S3 buckets") |
| **Session policy** | Whoever assumes the role | **No** | Narrows a single role session further |

**Effective permissions** = the overlap of everything that limits (SCP, RCP, boundary, session policy) **with** what's granted (identity policy, or a resource policy in the same account).

**Everyday comparison:** a hotel key card. Your booking says you can open room 412 and the gym (identity policy). The hotel's rule is that nobody enters the kitchen (SCP). The gym has its own rule: open 6 am to 10 pm (resource policy). A sign on the rooftop door says "No entry" (explicit deny), and it beats everything else.

### Cross-account requests need both sides

When a role in account A reads a bucket in account B:

- Account A's identity policy must **allow** the action, **and**
- Account B's bucket policy must **allow** account A (or the role).

Miss either one and it fails. If the objects are encrypted with a customer managed **KMS key**, the **key policy** must also allow account A. That third check is a favourite exam trick.

### Permissions boundaries: safe delegation

**The problem:** you want developers to create IAM roles for their own Lambda functions without waiting for the security team, but a developer could create a role with `AdministratorAccess` and then use it.

**The fix:** allow developers to create roles **only if** they attach a specific permissions boundary. Whatever policy they attach, the role can never exceed the boundary.

### Exam traps

- "An explicit deny in an SCP, and an allow in the user's policy" → **denied**
- "SCP allows S3, but the user has no IAM policy" → **denied**: SCPs never grant anything
- "Let developers create roles but never exceed a set of permissions" → **permissions boundary**
- "Cross-account access to SSE-KMS encrypted objects fails even though the bucket policy allows it" → update the **KMS key policy**
- "SCP applied, but the management account's users are unaffected" → correct: **SCPs don't apply to the management account**

________________________________________________________________________________

## IAM Roles and AWS STS

**The problem:** long-term access keys are the most common way AWS accounts get breached. In 2016, attackers found AWS credentials in a private GitHub repository used by Uber engineers, used them to download data on 57 million riders and drivers from S3, and Uber paid them to keep quiet. Keys copied into code, laptops and CI tools live forever and leak eventually.

**What it is:** a **role** is an identity with permissions but **no password and no permanent keys**. Someone or something *assumes* it and receives **temporary credentials** from **AWS STS** (Security Token Service) that expire on their own.

### How assuming a role works

1. A principal (an EC2 instance, a Lambda function, a user from another account, a GitHub Actions job) calls `sts:AssumeRole`.
2. STS checks the role's **trust policy**: is this principal allowed to assume me?
3. STS returns an access key ID, a secret key and a **session token**, valid from 15 minutes up to the role's maximum session duration (1 hour by default, up to 12 hours).
4. The caller uses them. When they expire, it simply assumes the role again.

Every role has **two** policies: the **trust policy** (*who* can assume it) and the **permissions policy** (*what* it can do).

### The STS calls to recognise

| API | Who uses it |
|---|---|
| `AssumeRole` | Cross-account access, services, users switching roles |
| `AssumeRoleWithSAML` | Users signed in through a corporate SAML identity provider |
| `AssumeRoleWithWebIdentity` | Apps and CI systems with an OIDC token (GitHub Actions, Kubernetes service accounts, Google sign-in). For mobile apps AWS recommends Cognito instead |
| `GetSessionToken` | An IAM user getting temporary credentials, typically after MFA |

### Roles on EC2: instance profiles and IMDSv2

An EC2 instance gets a role through an **instance profile**. Code on the instance fetches temporary credentials from the **Instance Metadata Service** (IMDS) at `169.254.169.254`, and SDKs do this automatically. No keys on disk.

**Why IMDSv2 matters:** in the **2019 Capital One breach**, an attacker tricked a misconfigured web application firewall running on EC2 into requesting the metadata URL for them (server-side request forgery). It returned the instance role's credentials, and the role could read far more S3 buckets than it needed: data on over 100 million people leaked. **IMDSv2** requires a session token obtained with a `PUT` request first, which blocks most such attacks. Require IMDSv2 on every instance, and keep roles minimal.

### Third parties and the confused deputy

When you let a SaaS vendor (a monitoring tool, say) assume a role in your account, add an **External ID** condition to the trust policy. Without it, another customer of the same vendor could give the vendor *your* role ARN and trick the vendor into acting on your account. That's the "confused deputy" problem.

### Passing roles to services

To launch an EC2 instance with a role, or create a Lambda function with an execution role, the person doing it needs **`iam:PassRole`** for that role. This stops a junior developer from attaching an admin role to a function and borrowing its power.

### Exam traps

- "Application on EC2 needs to access DynamoDB securely" → **IAM role via instance profile**, never access keys in code or config files
- "Users from account A need to work in account B" → **role in account B** whose trust policy allows account A
- "Third party needs access to our account" → **cross-account role with External ID**
- "CI pipeline (GitHub Actions) deploys to AWS without stored keys" → **OIDC identity provider + AssumeRoleWithWebIdentity**
- "Protect instance credentials from SSRF attacks" → **IMDSv2 required**
- "User can't attach a role to a new Lambda function" → missing **`iam:PassRole`**

________________________________________________________________________________

## AWS Organizations, SCPs and Control Tower

**The problem:** one AWS account for everything means one mistake, or one stolen password, affects everything. In June 2014, an attacker got into the AWS console of **Code Spaces**, a code-hosting company, and when it refused to pay a ransom, deleted its servers, data *and* backups, which were all in the same account. The company shut down within days. Separate accounts would have contained the damage.

**What it is:** **AWS Organizations** groups many accounts under one **management account**, arranged in **organizational units** (OUs), with central billing and central guardrails.

A common layout:

| OU | Accounts | Purpose |
|---|---|---|
| Security | Log archive, Security tooling | CloudTrail logs land here; security team's tools run here; almost nobody else has access |
| Infrastructure | Networking, Shared services | Transit Gateway, DNS, Direct Connect |
| Workloads / Prod | One account per application or team | Production systems |
| Workloads / Non-prod | Dev, test, staging | Experiments that can't touch production |
| Sandbox | Personal accounts | Learning, with tight budget limits |

### Service control policies (SCPs)

SCPs set the **maximum permissions** for all principals in member accounts, including each account's root user. They are inherited down the OU tree, and they **never grant** permissions on their own.

Example: deny everything outside two Regions (shortened; real policies exempt more global services):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "DenyOutsideMumbaiAndVirginia",
      "Effect": "Deny",
      "NotAction": ["iam:*", "organizations:*", "route53:*", "cloudfront:*", "support:*", "sts:*"],
      "Resource": "*",
      "Condition": {
        "StringNotEquals": { "aws:RequestedRegion": ["ap-south-1", "us-east-1"] }
      }
    }
  ]
}
```

Other classic SCPs: stop anyone from disabling CloudTrail or GuardDuty, stop accounts leaving the organization, block the root user in member accounts, require encryption.

**SCP facts:** they don't affect the **management account**; they don't affect **service-linked roles**; they need Organizations in "all features" mode (not just consolidated billing).

**Other Organizations policy types:** **tag policies** (standard tag keys and values), **backup policies** (central AWS Backup plans), **AI services opt-out policies**, and since late 2024 **resource control policies** (limit what can be done *to* resources, such as "only principals from our org may access our S3 buckets").

### AWS Control Tower

Setting up a multi-account environment properly by hand takes weeks. **Control Tower** builds a **landing zone** in about an hour: the OU structure, a log archive account, an audit account, IAM Identity Center, and **controls** (guardrails):

| Control type | How it works | Example |
|---|---|---|
| **Preventive** | SCPs (and RCPs) block the action | "Disallow deleting the log archive" |
| **Detective** | AWS Config rules report violations | "Detect S3 buckets with public read access" |
| **Proactive** | CloudFormation hooks check resources *before* they're created | "Block creating an unencrypted RDS instance from a template" |

**Account Factory** creates new, pre-configured accounts on request, so every account starts compliant.

### Exam traps

- "Prevent all accounts from using unapproved Regions" → **SCP** with `aws:RequestedRegion`
- "Set up a secure multi-account environment quickly following best practices" → **AWS Control Tower**
- "Detect (not prevent) non-compliant resources across accounts" → **detective controls** (AWS Config)
- "Restrict the root user of member accounts" → **SCP** (impossible with IAM policies)
- "Central backup rules for all accounts" → **backup policies** in Organizations (with AWS Backup)
- "Consolidated bill with volume discounts across accounts" → **Organizations consolidated billing**

________________________________________________________________________________

## Federation and Directory Services

**The problem:** a company with 2,000 employees already manages them in Microsoft Active Directory, Okta or Microsoft Entra ID. Creating 2,000 IAM users means two sets of passwords, and when someone leaves, their AWS access is easily forgotten. You want people to sign in with their **existing corporate identity**.

**Federation** means AWS trusts an external identity provider (IdP): people sign in there, and AWS hands them temporary role credentials.

### IAM Identity Center (the default answer for workforce access)

- One portal where employees sign in once and see **all the AWS accounts and roles** they're allowed to use, plus business apps (Salesforce, Microsoft 365).
- **Identity source:** its own directory, Active Directory, or an external IdP (Okta, Entra ID, Google Workspace) using SAML 2.0, with automatic user sync (SCIM).
- **Permission sets** define access once ("ReadOnly for finance", "Admin for platform team") and Identity Center creates the matching roles in each account.
- Works with the CLI: `aws sso login`, then short-lived credentials. No access keys.
- Formerly called **AWS Single Sign-On (AWS SSO)**.

Older setups configure a **SAML identity provider directly in IAM** in each account. It works, but Identity Center is easier for many accounts.

### AWS Directory Service options

| Option | What it is | Choose when |
|---|---|---|
| **AWS Managed Microsoft AD** | A real Microsoft Active Directory run by AWS, across 2 AZs | You need AD *in* AWS: Windows servers joining a domain, FSx for Windows, RDS for SQL Server with Windows authentication, trust relationships with your on-premises AD |
| **AD Connector** | A proxy that forwards sign-in requests to your **on-premises** AD; stores nothing in the cloud | You want users to sign in with existing AD credentials and keep AD on premises. Needs VPN or Direct Connect |
| **Simple AD** | A small, AD-compatible directory (Samba-based) | Small, basic needs; no trusts, no MFA |

### Exam traps

- "Employees should use their existing corporate credentials to access multiple AWS accounts" → **IAM Identity Center** connected to the corporate IdP
- "Use on-premises Active Directory without replicating it to the cloud" → **AD Connector**
- "Need AD in AWS with a trust to the on-premises domain" → **AWS Managed Microsoft AD**
- "SAML 2.0 identity provider" → **federation** (Identity Center or IAM SAML), not IAM users
- "Authenticate *customers* of a mobile app" → **not** Identity Center: that's Cognito (next topic)

________________________________________________________________________________

## Amazon Cognito

**The problem:** your food-delivery app needs sign-up, login, "forgot password", Google and Apple sign-in, and MFA, for millions of customers. Building that yourself means storing passwords safely, handling tokens, and fighting credential-stuffing bots. And after login, the app may need to upload a profile photo straight to S3 without a server in between.

**What it is:** **identity for your app's customers** (not your employees). It has two parts that are often confused:

| | **User pools** | **Identity pools** |
|---|---|---|
| Answers | *Who is this user?* (authentication) | *What AWS resources may they use?* (authorization) |
| Gives you | A user directory, sign-up and sign-in, MFA, social and SAML/OIDC login, and **JWT tokens** (ID, access, refresh) | **Temporary AWS credentials** (via STS) mapped to IAM roles |
| Typical use | Logging users into your app and protecting your APIs | Letting the mobile app write directly to S3 or DynamoDB |
| Guest users | No | Yes: an "unauthenticated" role |

**The classic pattern:** user signs in through a **user pool**, the app exchanges the token at an **identity pool** for temporary credentials, and the IAM policy uses a variable such as `${cognito-identity.amazonaws.com:sub}` so each user can only touch **their own folder** in S3.

**Where else Cognito plugs in:**

- **API Gateway:** a Cognito user pool **authorizer** checks the JWT before your Lambda runs.
- **Application Load Balancer:** can authenticate users with Cognito (or any OIDC provider) *before* traffic reaches your servers, with no login code in the app.
- **Lambda triggers** customise flows: block sign-ups from disposable email domains, add custom claims to tokens, migrate users from an old system on first login.

**Everyday comparison:** a user pool is the gate guard checking your ID card at a housing society. An identity pool is the guard then handing you a temporary key that opens only your own flat's letterbox.

### Exam traps

- "Sign-up and sign-in for millions of mobile or web users, with social login" → **Cognito user pools**
- "Give app users temporary AWS credentials to access S3 directly" → **Cognito identity pools**
- "Guest (unauthenticated) access to limited AWS resources" → **identity pools**
- "Authenticate users at the load balancer without changing app code" → **ALB + Cognito authentication**
- "Workforce access to AWS accounts" → **IAM Identity Center**, not Cognito

________________________________________________________________________________

## Sharing Across Accounts: RAM and Resource Policies

**The problem:** with many accounts, teams need to share things. The networking team builds one well-designed VPC and wants 20 application accounts to use it; a Transit Gateway should connect them all; a security account needs to read logs from everywhere. Copying resources into every account is expensive and drifts apart.

### Two ways to share

| Approach | How it works | Examples |
|---|---|---|
| **Resource-based policy** | The resource's own policy grants another account access to call APIs on it | S3 bucket policy, KMS key policy, SQS queue policy, Lambda function policy, ECR repository policy |
| **AWS Resource Access Manager (RAM)** | Shares the resource itself, so it appears in the other account as if it lived there | **Subnets** (VPC sharing), **Transit Gateways**, Route 53 Resolver rules, prefix lists, License Manager configurations, Aurora clusters for cloning, capacity reservations |

### VPC sharing in detail

- The **networking account owns** the VPC, subnets, route tables, NAT gateways and network ACLs.
- **Participant accounts** launch their own EC2 instances, RDS databases and Lambda functions **into the shared subnets**. They can't modify the network.
- Everyone gets **one network** with no VPC peering between them, fewer IP addresses wasted and one place to apply network controls. Each account still pays for its own resources.

### A role vs a resource-based policy

When you **assume a role** in another account, you temporarily **give up your own permissions** and act only with the role's. With a **resource-based policy**, you keep your own permissions, which matters when you need to read from a bucket in account B and write to a bucket in account A in the same operation.

### Exam traps

- "Multiple accounts should deploy resources into a centrally managed VPC" → **VPC sharing with AWS RAM**
- "Share a Transit Gateway with other accounts in the organization" → **AWS RAM**
- "Copy data between a bucket in account A and one in account B with one set of credentials" → **resource-based (bucket) policy**, so the principal keeps its own permissions
- "Allow another account to use our KMS key" → **KMS key policy** (plus IAM permissions on their side)

________________________________________________________________________________

# Part 2: Data Protection and Threat Detection (Domain 1, 30%)

How data is encrypted, where secrets live, how the edge is defended, and how you find out that something is wrong.

## Encryption Choices for Architects

**The problem:** a laptop with an unencrypted database backup gets stolen; an employee at a storage vendor copies disks; someone taps network traffic between two servers. Encryption makes stolen bytes useless. The architect's real decisions are *where* encryption happens and *who controls the keys*.

### At rest vs in transit

| | At rest | In transit |
|---|---|---|
| Protects | Data stored on disks, snapshots, backups, S3 | Data moving across a network |
| How on AWS | Server-side encryption with KMS keys: S3, EBS, RDS, DynamoDB, EFS, and most other storage services, often with one checkbox | **TLS** (HTTPS): certificates from ACM on load balancers, CloudFront and API Gateway; TLS connections to databases |
| Note | Many services now encrypt at rest by default (S3, DynamoDB) | Enforce it: S3 bucket policies with `aws:SecureTransport`, `rds.force_ssl`, HTTPS-only listeners |

### Server-side vs client-side

- **Server-side:** AWS encrypts data after receiving it and decrypts it when an authorised caller reads it. Easy and transparent.
- **Client-side:** your application encrypts *before* sending, so AWS only ever stores ciphertext. Use it when the requirement says "AWS must never see the plaintext" or "encrypt before upload".

### Envelope encryption (how KMS handles big data)

KMS never encrypts your 5 GB file directly (its `Encrypt` call accepts at most 4 KB). Instead:

1. KMS generates a **data key** and returns it twice: in plaintext and encrypted under your KMS key.
2. Your service encrypts the file locally with the plaintext data key, then throws that key away.
3. It stores the **encrypted data key next to the encrypted file**.
4. To decrypt, it asks KMS to decrypt the small data key, then decrypts the file locally.

**Everyday comparison:** you lock your documents in a box with an ordinary key, then lock that key inside the bank's safe-deposit locker. Only the locker is guarded by the bank (KMS), and it's tiny.

### Exam traps

- "Data must be encrypted before it leaves the application / AWS must not see plaintext" → **client-side encryption**
- "Encrypt data larger than 4 KB with KMS" → **envelope encryption** (data keys)
- "Enforce encryption in transit to S3" → bucket policy denying **`aws:SecureTransport` = false**

________________________________________________________________________________

## AWS KMS in Depth

**The problem:** encryption is only as good as key management. Keys stored in a config file next to the data protect nothing; keys that nobody can audit can be misused silently.

**What it is:** **AWS Key Management Service** creates and holds encryption keys inside hardware security modules that AWS can't read out, controls who can use each key, and logs every use in **CloudTrail**.

### Three kinds of KMS keys

| | AWS owned keys | AWS managed keys | Customer managed keys |
|---|---|---|---|
| Example | Used invisibly by some services (DynamoDB's default) | `aws/s3`, `aws/ebs`, `aws/rds` | Keys you create |
| Visible in your account | No | Yes | Yes |
| You control the key policy | No | No | **Yes** |
| Rotation | AWS decides | Automatic, every year | Optional automatic rotation (period you choose), or on demand |
| Cross-account use | No | **No** | **Yes** |
| Cost | Free | Free (pay for API calls) | About USD 1 per key per month + API calls |

**Choose a customer managed key when** you need to control who can use it, share it with other accounts, audit its use separately, disable it in an emergency, or set your own rotation.

### Key policies: the part people miss

Every KMS key has a **key policy** (a resource-based policy). If the key policy doesn't allow it, **IAM policies alone can't grant use of the key**. The default key policy delegates to IAM by trusting the account; a stricter policy can lock a key to specific roles only. **Grants** give temporary, programmatic use of a key to an AWS service (EBS uses them behind the scenes).

### Keys are Regional

A KMS key lives in one Region. That shapes several designs:

- **Copying an encrypted EBS snapshot or AMI to another Region** → it gets **re-encrypted with a key in the destination Region**.
- **Multi-Region keys** share the same key ID and key material across Regions, so data encrypted in Mumbai can be decrypted in Singapore without a call back to Mumbai. Use them for client-side encryption of globally replicated data and for disaster recovery.

### Encrypting things that are already unencrypted

You can't flip encryption on for an existing unencrypted RDS database or EBS volume. The pattern:

1. Take a **snapshot**.
2. **Copy** the snapshot and choose encryption with a KMS key.
3. **Restore** (RDS) or **create a volume** (EBS) from the encrypted copy, then switch over.

Turn on **EBS encryption by default** per Region so new volumes are always encrypted.

### Sharing encrypted snapshots and AMIs

To share an encrypted snapshot or AMI with another account, it must be encrypted with a **customer managed key**, and you must share that key in its key policy. Snapshots encrypted with the AWS managed key (`aws/ebs`) **can't be shared**.

### Cost and limits

KMS has per-second request quotas (thousands to tens of thousands per second, depending on Region). A busy S3 bucket using SSE-KMS calls KMS for every object. **S3 Bucket Keys** cut those calls (and the KMS bill) by up to 99%.

### Exam traps

- "Company must control the key policy / rotate on its own schedule / share with another account" → **customer managed key**
- "Share an encrypted AMI with another account" → re-encrypt with a **customer managed key** and grant that account access in the **key policy**
- "Encrypt an existing unencrypted RDS database" → **snapshot → encrypted copy → restore**
- "Decrypt in a second Region without cross-Region calls" → **multi-Region keys**
- "SSE-KMS on S3 is causing throttling or high KMS costs" → **S3 Bucket Keys**
- "Audit who used a key and when" → **CloudTrail** logs every KMS API call

________________________________________________________________________________

## CloudHSM and When KMS Isn't Enough

**The problem:** some regulations, banking contracts and payment schemes say the organisation itself must have **exclusive control of the hardware security module** holding its keys, or the application must talk to the HSM through industry-standard crypto interfaces (PKCS#11, Java JCE, Microsoft CNG).

**What it is:** **AWS CloudHSM** gives you **dedicated, single-tenant HSMs** inside your VPC. AWS manages the hardware, but **only you manage users and keys**: if you lose the credentials, AWS cannot recover your keys.

| | AWS KMS | AWS CloudHSM |
|---|---|---|
| Tenancy | Multi-tenant, fully managed | **Single-tenant**, in your VPC |
| Who controls keys | You, through KMS policies | **Only you** (AWS has no access) |
| Integration | Built into 100+ AWS services | Standard APIs: PKCS#11, JCE, CNG; you write the integration |
| High availability | Automatic | You run a **cluster of 2+ HSMs across AZs** |
| Typical use | Encrypting AWS resources | Payment and banking keys, SSL/TLS offload for web servers, Oracle TDE, private keys of your own certificate authority |

**Middle ground:** a KMS **custom key store** backed by your CloudHSM cluster gives you KMS's integration with AWS services while key material stays in your dedicated HSMs. An **external key store** keeps keys in an HSM outside AWS entirely.

> **Note:** older material says "KMS is FIPS 140-2 Level 2, CloudHSM is Level 3". KMS's HSMs have since been validated at Level 3 too. On the exam, the deciding words are **single-tenant**, **dedicated** and **full/exclusive control**.

### Exam traps

- "Dedicated / single-tenant HSM", "exclusive control of keys", "AWS must not have access" → **CloudHSM**
- "Offload SSL/TLS processing from web servers to an HSM" → **CloudHSM**
- "Use AWS service integrations but keep key material in our own HSMs" → **KMS custom key store** backed by CloudHSM
- "Managed encryption for S3 / EBS / RDS with the least overhead" → **KMS**, not CloudHSM

________________________________________________________________________________

## Secrets Manager vs Parameter Store

**The problem:** database passwords end up in source code, in `.env` files on servers and in CI variables. They're never changed because changing them means editing ten places and restarting everything. When a developer leaves, the password they knew still works.

### AWS Secrets Manager

- Stores secrets (database credentials, API keys, OAuth tokens), encrypted with KMS.
- **Automatic rotation**: built in for RDS, Aurora, Redshift and DocumentDB; a Lambda function you provide for anything else. The app always fetches the current value, so rotation doesn't break it.
- **Cross-Region replication** of secrets for multi-Region apps and disaster recovery.
- RDS can create and manage its master password directly in Secrets Manager.
- Costs about USD 0.40 per secret per month plus API calls.

### AWS Systems Manager Parameter Store

- Stores configuration values in a hierarchy (`/myapp/prod/db-url`), as plain text or as **SecureString** encrypted with KMS.
- **Standard parameters are free** (up to 10,000, 4 KB each). Advanced parameters (8 KB, expiry policies) cost a little.
- **No built-in rotation.**
- Versioned, and readable by path, so one call can load all of an app's config.

| Need | Choose |
|---|---|
| Database password that must **rotate automatically** | **Secrets Manager** |
| Secret replicated to other Regions | **Secrets Manager** |
| App configuration, feature flags, URLs, non-rotating values | **Parameter Store** |
| Cheapest place for a few encrypted values | **Parameter Store** (SecureString) |

### Exam traps

- "Rotate database credentials automatically with the least operational overhead" → **Secrets Manager**
- "Store configuration data and secrets hierarchically at no extra cost" → **Parameter Store**
- "Credentials are hard-coded in the application" → move them to **Secrets Manager** (or Parameter Store) and read them at runtime through an IAM role

________________________________________________________________________________

## Certificates: ACM and AWS Private CA

**The problem:** in February 2020, Microsoft Teams went down for about three hours worldwide because an authentication certificate had been allowed to expire. Certificate renewals are easy to forget, and an expired certificate looks to users exactly like an outage.

**What it is:** **AWS Certificate Manager (ACM)** issues **free public TLS certificates** and **renews them automatically**, then attaches them to AWS services so you never handle private keys.

- Works with **Elastic Load Balancing, CloudFront, API Gateway**, App Runner, Amplify and other integrated services.
- Use **DNS validation** (a CNAME record in Route 53) so renewals happen with no human action. Email validation needs someone to click a link at each renewal.
- **Certificates for CloudFront must be requested in `us-east-1`**, whatever Region your origin is in. Certificates for an ALB must be in the ALB's Region.
- You can **import** certificates from other authorities, but ACM can't renew imported ones (it sends expiry reminders through EventBridge).

**AWS Private CA** runs your own private certificate authority for internal names: service-to-service **mutual TLS**, internal websites, IoT devices and VPN clients.

> **2026 note:** traditionally ACM public certificates couldn't be exported, so for TLS directly on an EC2 instance you needed another source (or a load balancer in front). Since 2025, ACM can also issue **exportable public certificates** for a fee. Exam questions predate this: for them, ACM certificates are used on integrated services such as ELB and CloudFront.

### Exam traps

- "Free certificates with automatic renewal for an ALB / CloudFront" → **ACM**
- "CloudFront can't find the ACM certificate" → it must be in **us-east-1**
- "Internal services need certificates for mutual TLS" → **AWS Private CA**
- "Offload TLS from EC2 instances" → terminate HTTPS on the **load balancer** with an ACM certificate

________________________________________________________________________________

## Securing Amazon S3

**The problem:** misconfigured S3 buckets have exposed voter rolls, military files and millions of customer records, almost always because someone made a bucket public "for a quick test" or wrote an over-broad policy. S3 is private by default; most leaks come from changes people made.

### Layers of S3 protection

| Control | What it does |
|---|---|
| **Block Public Access** | Account-level and bucket-level switches that override any policy or ACL making data public. **On by default** for new buckets. Keep it on unless the bucket truly serves public content (and even then, prefer CloudFront with OAC) |
| **Bucket policy** | Resource-based policy: who can do what, from where (VPC endpoint, IP, org), with which encryption, over HTTPS only |
| **Object Ownership** | "Bucket owner enforced" (the default since 2023) disables ACLs, so the bucket owner owns every object, including those uploaded by other accounts |
| **Default encryption** | Every new object is encrypted (SSE-S3 by default since January 2023). Set SSE-KMS as default if you need key control |
| **Access points** | Separate entry points to one bucket, each with its own policy (for example, analytics read-only, ingestion write-only, VPC-only) |
| **Presigned URLs** | Time-limited links that let someone without AWS credentials download or upload one specific object |
| **VPC endpoint policies** | Limit which buckets can be reached through your VPC endpoint, which stops data being copied to a personal bucket |

### Encryption options

| Option | Keys managed by | Choose when |
|---|---|---|
| **SSE-S3** | S3 | Default; no special requirements |
| **SSE-KMS** | KMS (AWS managed or customer managed key) | Need key policies, separate audit trail in CloudTrail, or the ability to revoke access by disabling the key |
| **DSSE-KMS** | KMS, two layers of encryption | Compliance rules requiring dual-layer encryption |
| **SSE-C** | You provide the key with every request | You must keep keys yourself, outside AWS; HTTPS required |
| **Client-side** | You, before upload | AWS must never see the plaintext |

### Making data impossible to delete

- **Versioning:** keeps every version; a delete just adds a "delete marker", so accidental deletes and overwrites are recoverable.
- **MFA Delete:** permanently deleting a version (or switching off versioning) requires the root user's MFA code.
- **S3 Object Lock (WORM: write once, read many):** requires versioning.
  - **Governance mode:** users with a special permission can still remove the lock. Protects against accidents.
  - **Compliance mode:** **nobody, not even the root user**, can delete or shorten retention until it expires. Meets rules such as SEC 17a-4.
  - **Legal hold:** an indefinite lock until someone removes it (for lawsuits).

### Exam traps

- "Prevent any bucket in the account from ever becoming public" → **S3 Block Public Access at the account level**
- "Share one private object temporarily with a user who has no AWS account" → **presigned URL**
- "Records must not be deleted or changed by anyone for 7 years" → **Object Lock in compliance mode**
- "Protect against accidental deletion" → **versioning** (plus MFA Delete for extra protection)
- "Each team needs different permissions on the same large bucket" → **S3 access points**
- "Objects uploaded by a partner account are owned by the partner" → set **Object Ownership to bucket owner enforced**

________________________________________________________________________________

## Edge and Network Protection: WAF, Shield, Network Firewall and Firewall Manager

**The problem:** public applications get attacked constantly: bots hammering login pages with stolen passwords, SQL injection probes, floods of traffic. In February 2020 AWS Shield absorbed a 2.3 Tbps DDoS attack, at the time the largest ever reported. Different attacks hit different layers, so you need different tools.

### Which tool for which layer

| Tool | Layer | Protects | Use it for |
|---|---|---|---|
| **AWS WAF** | 7 (HTTP) | **CloudFront, ALB, API Gateway, AppSync, Cognito user pools** | SQL injection, cross-site scripting, bad bots, blocking countries, **rate limiting** per IP, CAPTCHA |
| **Shield Standard** | 3/4 | Everything, automatically, free | Common network floods (SYN floods, UDP reflection) |
| **Shield Advanced** | 3/4/7 | CloudFront, Route 53, Global Accelerator, ELB, Elastic IPs | Large or targeted DDoS: 24/7 **Shield Response Team**, **cost protection** (credits for scaling during an attack), advanced detection. About USD 3,000/month per organization |
| **AWS Network Firewall** | 3–7 inside the VPC | Traffic entering, leaving and moving between VPCs | Stateful inspection, intrusion prevention rules, **allow-listing outbound domains** |
| **Route 53 Resolver DNS Firewall** | DNS | DNS queries from your VPCs | Blocking lookups of known-malicious domains, stopping data exfiltration over DNS |
| **Gateway Load Balancer** | 3 | Traffic routed through third-party appliances | Running Palo Alto, Fortinet or other virtual firewalls at scale |
| **AWS Firewall Manager** | Management | All of the above, across accounts | Central rules for WAF, Shield Advanced, security groups, Network Firewall and DNS Firewall across an organization, applied to new resources automatically |

**A WAF rate-based rule** blocks an IP that sends more than a set number of requests in a time window, which is the classic answer for "a single IP is flooding the login page".

### Exam traps

- "Block SQL injection / cross-site scripting" → **AWS WAF**
- "Block requests from specific countries" → **WAF geo match** (or CloudFront geo restriction)
- "Too many requests from one IP address" → **WAF rate-based rule**
- "DDoS protection with 24/7 expert response and cost protection" → **Shield Advanced**
- "Filter outbound traffic from a VPC to an approved list of domains" → **AWS Network Firewall**
- "Apply WAF rules across all accounts, including new ones" → **Firewall Manager**
- "WAF on a Network Load Balancer" → not supported: WAF works at layer 7 (ALB, CloudFront, API Gateway)

________________________________________________________________________________

## Threat Detection and Response: GuardDuty, Inspector, Macie, Detective and Security Hub

**The problem:** a stolen access key starts launching GPU instances in a Region you never use; a container image ships with a library that has a known critical vulnerability; someone uploads a spreadsheet of customers' Aadhaar numbers to a shared bucket. You need to find these things in minutes, not at the end-of-month bill or in the news.

| Service | Question it answers | How |
|---|---|---|
| **Amazon GuardDuty** | "Is someone attacking or misusing my account right now?" | Machine learning and threat intelligence over **CloudTrail events, VPC Flow Logs and DNS logs** (no need to enable those yourself), with optional protection for S3, EKS, RDS logins, Lambda, runtime monitoring and malware scanning |
| **Amazon Inspector** | "Which of my workloads have known vulnerabilities?" | Continuous scanning of **EC2 instances, ECR container images and Lambda functions** for CVEs and unintended network exposure |
| **Amazon Macie** | "Where is sensitive data stored in S3?" | Machine learning finds **PII**, financial data and credentials in S3 objects; flags public or unencrypted buckets |
| **Amazon Detective** | "How did this happen, and what else did the attacker touch?" | Builds a graph from logs to **investigate the root cause** of a finding |
| **AWS Security Hub** | "What's my overall security posture across all accounts?" | **Aggregates findings** from the services above and partner tools, and runs automated checks against standards (AWS Foundational Security Best Practices, CIS, PCI DSS) |
| **IAM Access Analyzer** | "What is shared outside my account or org? Which permissions are unused?" | Analyses resource policies and access activity |

**Automated response pattern:** GuardDuty finding → **EventBridge rule** → Lambda (isolate the instance by swapping its security group, disable the access key) and SNS (page the on-call engineer).

> **2026 note:** in 2025 AWS expanded Security Hub into a broader console that correlates findings into exposures; the original checks-and-standards features are now called **Security Hub CSPM**. For the exam, Security Hub = central view of security findings and posture.

### Exam traps

- "Detect compromised instances, crypto-mining, unusual API calls" → **GuardDuty**
- "Scan EC2 / container images / Lambda for software vulnerabilities" → **Inspector**
- "Find PII in S3 buckets" → **Macie**
- "Investigate the root cause of a security finding" → **Detective**
- "Single dashboard of security findings across accounts, with compliance checks" → **Security Hub**
- "Automatically respond to a GuardDuty finding" → **EventBridge + Lambda**

________________________________________________________________________________

## Logging and Auditing: CloudTrail, Config and Flow Logs

**The problem:** after an incident, the first questions are: *who* did it, *what* changed, *when*, and *what did the network see?* If the logs weren't switched on beforehand, or the attacker could delete them, those questions have no answers.

| Service | Records | Answers |
|---|---|---|
| **AWS CloudTrail** | Every **API call**: who, when, from which IP, with what result | "Who deleted this security group at 2 am?" |
| **AWS Config** | The **configuration of each resource over time**, evaluated against rules | "Was this bucket public last Tuesday? Which volumes are unencrypted right now?" |
| **VPC Flow Logs** | **Metadata about IP traffic** (source, destination, port, accepted or rejected); not packet contents | "Which IP was talking to this instance on port 22?" |
| **ELB / CloudFront / S3 access logs** | Individual requests to those services | "Which user agents hit this page?" |
| **CloudWatch Logs** | Application and system logs | "What did the app print before it crashed?" |

### CloudTrail details that appear in questions

- **Management events** (create, delete, modify resources) are logged by default and viewable for **90 days** in Event history.
- **Data events** (S3 object reads and writes, Lambda invocations, DynamoDB item activity) are high-volume and **must be turned on** in a trail.
- Create an **organization trail** that writes every account's events to a bucket in the **log archive account**.
- **Log file integrity validation** produces signed digest files that prove the logs weren't altered. Add **S3 Object Lock** to the log bucket so nobody can delete them.

### AWS Config details

- **Managed rules** ("s3-bucket-public-read-prohibited", "encrypted-volumes") or custom rules.
- **Automatic remediation** with Systems Manager Automation: for example, re-enable Block Public Access the moment someone turns it off.
- **Aggregators** show compliance across all accounts and Regions.
- **Conformance packs** bundle rules for a standard, such as PCI DSS.

**Packet contents?** Flow logs only show metadata. To inspect packets, use **VPC Traffic Mirroring** to copy traffic to an analysis appliance.

### Exam traps

- "Who made this API call?" → **CloudTrail**
- "Track configuration changes and compliance of resources over time" → **AWS Config**
- "Automatically fix non-compliant resources" → **Config rule + SSM Automation remediation**
- "Log S3 object-level access (GetObject)" → **CloudTrail data events** (or S3 server access logs)
- "Prove log files were not modified" → **CloudTrail log file integrity validation**
- "Troubleshoot why traffic is rejected to an instance" → **VPC Flow Logs**
- "Inspect the actual packets" → **Traffic Mirroring**

________________________________________________________________________________

# Part 3: Networking (Domains 1, 3 and 4)

How traffic gets in, out and around: VPC design, private access to AWS services, connecting VPCs and offices, DNS, content delivery and load balancing.

## VPC Design: CIDR Blocks, Subnets and Route Tables

**The problem:** in 2015 a fast-growing startup creates its first VPC with the default-looking range `10.0.0.0/16` and puts everything in two public subnets. Three years later it acquires a company whose network also uses `10.0.0.0/16`, opens a second Region, and needs a VPN to an office that uses `10.0.0.0/8`. Now nothing can connect without renumbering, which means downtime. Most VPC pain comes from decisions made in the first hour.

**What it is:** a **VPC** is your private network in one Region. You choose its IP range (**CIDR block**), divide it into **subnets** (each in exactly **one AZ**), and control traffic with **route tables**.

### CIDR planning rules

- VPC size: from **/16** (65,536 addresses) down to **/28** (16 addresses). You can add secondary CIDR blocks later.
- Use private ranges: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.
- **Never overlap** with other VPCs, offices or partner networks you might ever connect to. VPC peering and most routing **don't work with overlapping CIDRs**.
- AWS **reserves 5 addresses in every subnet** (the first four and the last). A /24 subnet gives 251 usable IPs, not 256.

### Public vs private subnets

There's no "public" checkbox. A subnet is **public** only because its route table sends `0.0.0.0/0` to an **internet gateway**.

| Subnet | Route table has | Put here |
|---|---|---|
| **Public** | `0.0.0.0/0 → internet gateway` | Load balancers, NAT gateways, bastion hosts (if any) |
| **Private** | `0.0.0.0/0 → NAT gateway` (or no internet route at all) | Application servers, containers, Lambda functions in the VPC |
| **Isolated / database** | Only the `local` route | Databases, caches |

**A standard production layout:** 3 tiers × 2 or 3 AZs. For example `10.20.0.0/16` with public subnets `10.20.0.0/24` and `10.20.1.0/24`, app subnets `10.20.10.0/24` and `10.20.11.0/24`, and database subnets `10.20.20.0/24` and `10.20.21.0/24`.

**IPv6:** VPCs can be dual-stack. IPv6 addresses are globally unique, so there's no NAT; an **egress-only internet gateway** allows outbound IPv6 traffic while blocking inbound connections.

**Everyday comparison:** the VPC is a gated housing society; subnets are its separate wings; route tables are the signboards at each junction telling traffic where to go; the internet gateway is the main gate.

### Exam traps

- "How many usable IPs in a /28 subnet?" → **11** (16 minus 5 reserved)
- "Two VPCs with overlapping CIDRs must communicate" → **not with VPC peering**; re-address, or expose specific services with **PrivateLink**
- "What makes a subnet public?" → a **route to an internet gateway**
- "High availability" in any VPC design → **subnets in at least two AZs**

________________________________________________________________________________

## Internet Access: Internet Gateway, NAT Gateway and Private Instances

**The problem:** your application servers must download security patches and call a payment gateway's API, but nothing on the internet should be able to start a connection *to* them.

### The pieces

| Component | Direction | Notes |
|---|---|---|
| **Internet gateway (IGW)** | In and out, for resources with public IPs | One per VPC, highly available, no bandwidth limit, no hourly charge |
| **NAT gateway** | **Outbound only** for private subnets | Managed, lives in a **public subnet** with an Elastic IP; scales automatically up to 100 Gbps |
| **NAT instance** | Outbound only | Old do-it-yourself approach on EC2 (disable source/destination check). Only for exam questions about very low cost and tiny traffic |
| **Egress-only internet gateway** | Outbound only, **IPv6** | IPv6 version of NAT's job |

### NAT gateway design rules

- A NAT gateway lives in **one AZ**. If that AZ fails, private subnets in other AZs that route through it lose internet access. For high availability: **one NAT gateway per AZ**, with each AZ's private route table pointing to its own.
- It costs per hour **and per GB processed**. Heavy traffic to S3 or DynamoDB through a NAT gateway is a classic waste: use **gateway VPC endpoints** instead (free).

### Reaching private instances without opening SSH

| Option | How | Verdict |
|---|---|---|
| **Bastion host** | An EC2 instance in a public subnet with SSH open to the office IP; you hop through it | Works, but it's one more server to patch and protect |
| **Systems Manager Session Manager** | Browser or CLI shell through the SSM agent; **no inbound ports, no SSH keys**, sessions logged | The modern default |
| **EC2 Instance Connect Endpoint** | SSH or RDP to private instances through an endpoint in the VPC, no public IP needed | Good when you need real SSH |

> **2026 note:** since February 2024, AWS charges for **every public IPv4 address** (about USD 0.005 per hour), including those on EC2 instances and load balancers. Keeping servers in private subnets behind load balancers and NAT also saves money.

### Exam traps

- "Private instances need to download updates; must not be reachable from the internet" → **NAT gateway** in a public subnet
- "NAT must survive an AZ failure" → **one NAT gateway per AZ**
- "Reduce NAT gateway data processing costs for S3 traffic" → **S3 gateway endpoint**
- "Remote shell access without opening port 22 or managing keys" → **Session Manager**
- "IPv6 outbound only" → **egress-only internet gateway**

________________________________________________________________________________

## Security Groups vs Network ACLs

**The problem:** the database should accept connections only from the application servers, and the application servers only from the load balancer. And sometimes you need to block one abusive IP range across a whole subnet right now.

| | **Security group** | **Network ACL** |
|---|---|---|
| Attached to | An ENI (instance, RDS, Lambda in VPC, load balancer) | A **subnet** |
| State | **Stateful**: reply traffic is allowed automatically | **Stateless**: you must allow reply traffic explicitly (ephemeral ports 1024–65535) |
| Rules | **Allow only** | **Allow and deny** |
| Evaluation | All rules together | **In number order**, first match wins |
| Default | Deny all inbound, allow all outbound | The default NACL allows everything; a new custom NACL denies everything |
| Can reference | **Other security groups** ("allow 3306 from sg-app") | Only CIDR ranges |

**The pattern to know:** chain security groups by reference:

- ALB security group: allow 443 from `0.0.0.0/0`.
- App security group: allow 8080 **from the ALB security group**.
- Database security group: allow 5432 **from the app security group**.

Instances can come and go with any IP address; the rules still work.

**Everyday comparison:** a security group is the guard at your flat's door who remembers who went in, so they can walk back out. A NACL is the checkpoint at the society gate that checks everyone both ways against a list, and can turn specific people away.

### Exam traps

- "Block a specific IP address or range" → **network ACL deny rule** (security groups can't deny)
- "Allow only the web tier to reach the database" → database security group allows traffic **from the web tier's security group**
- "Return traffic is blocked even though inbound is allowed" → **NACL** (stateless) is missing the outbound **ephemeral port** rule
- "Instance-level firewall" → **security group**; "subnet-level" → **NACL**

________________________________________________________________________________

## VPC Endpoints and AWS PrivateLink

**The problem:** a Lambda function in a private subnet writes to S3. Without an endpoint, that traffic goes out through the NAT gateway onto AWS's public service endpoints: it costs NAT processing fees, and auditors ask why customer data leaves the private network at all.

**What it is:** a **VPC endpoint** lets resources in your VPC reach AWS services **privately**, without an internet gateway, NAT or public IPs.

| | **Gateway endpoint** | **Interface endpoint (PrivateLink)** |
|---|---|---|
| Services | **Only S3 and DynamoDB** | Most AWS services (SQS, SNS, KMS, Secrets Manager, ECR, CloudWatch, Bedrock and many more), S3 too, and partner/your own services |
| How | A route in your **route table** pointing at the service's prefix list | An **ENI with a private IP** in your subnet; private DNS makes the normal service name resolve to it |
| Cost | **Free** | Per hour per AZ + per GB |
| Reachable from on-premises or peered VPCs | **No** | **Yes** (over VPN or Direct Connect) |
| Security | Endpoint policy | Endpoint policy + security groups |

**Endpoint policies** limit what can pass through, such as "only our company's buckets", which stops someone copying data to a personal bucket through your endpoint. Combine with a bucket policy that **requires `aws:SourceVpce`** to lock the bucket to the endpoint.

### PrivateLink for your own services

You run an API that 200 customer VPCs (or other teams' accounts) must call privately. Instead of peering with all of them:

1. Put the service behind a **Network Load Balancer**.
2. Create an **endpoint service** from it.
3. Consumers create an **interface endpoint** in their VPC.

Traffic flows one way (consumer → provider), **overlapping CIDRs don't matter**, and nobody gets access to anyone's whole network. This is how many SaaS products are offered privately in the AWS Marketplace.

### Exam traps

- "Private access to S3 or DynamoDB at no extra cost" → **gateway endpoint**
- "Access S3 privately from on-premises over Direct Connect" → **S3 interface endpoint** (gateway endpoints aren't reachable from on-premises)
- "Private access to SQS / KMS / Secrets Manager from a private subnet" → **interface endpoint**
- "Expose a service to many VPCs or accounts privately, with overlapping CIDRs" → **PrivateLink** (NLB + endpoint service)
- "Lambda in a private subnet times out calling DynamoDB" → no NAT and no endpoint: add a **gateway endpoint**

________________________________________________________________________________

## Connecting VPCs: Peering, Transit Gateway and VPC Lattice

**The problem:** a company starts with 3 VPCs and peers them. Two years later it has 40 VPCs across 3 Regions and an office VPN. Full-mesh peering would need 780 connections, each with route-table entries on both sides. Something has to give.

### VPC peering

- A private connection between **two** VPCs (same or different account or Region).
- **Not transitive:** if A peers with B and B with C, A can't reach C through B.
- **No overlapping CIDRs.** You update route tables on both sides.
- No edge-to-edge routing: A can't use B's internet gateway, NAT or VPN.
- No hourly charge; you pay normal data transfer. Fine for a handful of VPCs.

### AWS Transit Gateway

- A **regional hub router**. Attach VPCs, Site-to-Site VPNs and Direct Connect gateways once; everything can route through the hub (**transitive**).
- **Multiple route tables** let you segment: prod VPCs can't reach dev VPCs, but both reach shared services.
- **Peer Transit Gateways across Regions** for a global network.
- Supports **ECMP over multiple VPN connections**, which is how you get more VPN bandwidth than one tunnel's ~1.25 Gbps.
- Charged per attachment per hour plus per GB processed.

**AWS Cloud WAN** builds and manages a global network of Transit-Gateway-like segments from one policy, for large multi-Region networks.

### Amazon VPC Lattice

For service-to-service calls (HTTP, HTTPS, gRPC) between microservices in different VPCs and accounts, **VPC Lattice** connects *services* rather than networks: you define a service network, attach services and consumers, and write auth policies. No peering, no Transit Gateway, and overlapping CIDRs are fine.

| Need | Choose |
|---|---|
| Connect 2–3 VPCs simply and cheaply | **VPC peering** |
| Connect many VPCs and on-premises networks through a hub | **Transit Gateway** |
| One service consumed privately by many VPCs | **PrivateLink** |
| Microservices across accounts talking over HTTP with fine-grained auth | **VPC Lattice** |

### Exam traps

- "VPC A peers with B, B with C; A can't reach C" → peering is **not transitive**: peer A and C directly, or use **Transit Gateway**
- "Hub-and-spoke for hundreds of VPCs and on-premises" → **Transit Gateway**
- "Prod and dev attached to one hub must not talk to each other" → separate **Transit Gateway route tables**
- "VPN throughput beyond a single tunnel" → **Transit Gateway with ECMP** across multiple VPN connections

________________________________________________________________________________

## Hybrid Connectivity: Site-to-Site VPN, Direct Connect and Client VPN

**The problem:** a hospital moves its patient portal to AWS but keeps its lab systems on premises for years. The two must talk reliably, privately and, for imaging data, fast.

| | **Site-to-Site VPN** | **AWS Direct Connect (DX)** |
|---|---|---|
| Path | **Encrypted IPsec tunnels over the internet** | A **dedicated private fibre** from your data centre (or a colocation facility) to AWS |
| Setup time | **Minutes to hours** | **Weeks to months** (physical cross-connect) |
| Bandwidth | About 1.25 Gbps per tunnel | Dedicated 1, 10, 100 or 400 Gbps; hosted connections from partners in smaller sizes |
| Latency | Varies with the internet | Consistent and low |
| Encryption | Yes, always | **Not by default**: add **MACsec** or run a VPN over DX |
| Cost | Low | Port hours + data out (cheaper per GB than the internet) |

### Site-to-Site VPN pieces

- **Customer gateway:** your on-premises router or firewall.
- **Virtual private gateway** (attached to one VPC) or **Transit Gateway** (for many VPCs) on the AWS side.
- Every connection has **two tunnels** to different AWS endpoints for redundancy. Use dynamic routing (BGP) for automatic failover.
- **Accelerated VPN** routes the tunnels over AWS's global network via Global Accelerator for better performance (requires Transit Gateway).

### Direct Connect pieces

- **Virtual interfaces (VIFs):** *private* VIF to reach VPCs, *public* VIF to reach AWS public endpoints such as S3, *transit* VIF to reach a Transit Gateway.
- **Direct Connect gateway:** one DX connection reaching VPCs in **multiple Regions**.
- **Link aggregation group (LAG):** bundle several connections at one location for more bandwidth.
- **Resilience:** one connection is a single point of failure. For critical workloads, use **two connections at two different DX locations**. The cost-effective backup is a **Site-to-Site VPN** that takes over if DX fails.

### AWS Client VPN

A managed VPN for **individual users** (laptops) to reach a VPC, and on-premises networks through it. Uses OpenVPN-based clients and authenticates with Active Directory, SAML or certificates. Site-to-Site connects *networks*; Client VPN connects *people*.

### Exam traps

- "Connect on-premises to AWS quickly / within days / at low cost" → **Site-to-Site VPN**
- "Consistent network performance, large data volumes, private dedicated connection" → **Direct Connect**
- "Direct Connect traffic must be encrypted" → **MACsec** or **IPsec VPN over Direct Connect**
- "Cost-effective backup for a Direct Connect link" → **Site-to-Site VPN**
- "Maximum resilience for Direct Connect" → **multiple connections at multiple DX locations**
- "One DX connection to VPCs in several Regions" → **Direct Connect gateway**
- "Remote employees need access to private resources in a VPC" → **AWS Client VPN**

________________________________________________________________________________

## Amazon Route 53 in Depth

**The problem:** DNS is the first step of every request. If it points at a dead server, a perfectly healthy application looks down. Good DNS does more than map names to IPs: it can send users to the closest Region, split traffic for a gradual launch, and steer around failures.

**What it is:** AWS's **highly available DNS service** (the only AWS service with a 100% availability SLA), plus domain registration and health checks.

### Records worth knowing

| Record | Points | Notes |
|---|---|---|
| **A / AAAA** | Name → IPv4 / IPv6 address | |
| **CNAME** | Name → another name | **Not allowed at the zone apex** (`example.com` itself) |
| **Alias** (AWS extension) | Name → an AWS resource: ELB, CloudFront, API Gateway, S3 website, Global Accelerator, VPC endpoint, another record | **Works at the zone apex**, follows the resource's IP changes automatically, and queries to AWS resources are **free** |

### Routing policies

| Policy | What it does | Example |
|---|---|---|
| **Simple** | One record, one or more values, no health checks | Small site |
| **Weighted** | Splits traffic by percentage | Send 10% to the new version (canary), 90% to the old |
| **Latency-based** | Sends users to the Region with the **lowest latency** for them | Users in Chennai go to Mumbai, users in Berlin to Frankfurt |
| **Failover** | **Active-passive**: primary while healthy, secondary otherwise | Main site in one Region, standby or static "sorry" page in another |
| **Geolocation** | By the user's **continent, country or state** | Legal rules: EU users must be served from the EU; country-specific content or pricing |
| **Geoproximity** | By distance, with a **bias** to grow or shrink an area | Shift more traffic to a bigger Region |
| **Multivalue answer** | Returns up to 8 **healthy** records at random | Simple client-side load spreading with health checks |
| **IP-based** | By the client's IP range (CIDR) | Route an ISP's users to a specific endpoint |

### Health checks

- **Endpoint checks** from AWS checkers around the world (HTTP, HTTPS, TCP).
- **Calculated checks** combine others ("healthy if 2 of 3 are healthy").
- **CloudWatch alarm checks** for **private resources**: the global checkers can't reach private IPs, so you alarm on a metric and check the alarm.

### Hybrid DNS: Route 53 Resolver

- **Private hosted zones** answer DNS only inside the VPCs you associate with them (`db.internal.company`).
- **Inbound endpoints:** on-premises servers can resolve names in your private hosted zones.
- **Outbound endpoints + forwarding rules:** resources in AWS can resolve on-premises names (`*.corp.company.local`). Share the rules with other accounts through RAM.

### Exam traps

- "Point the zone apex (`example.com`) at a load balancer" → **Alias record** (CNAME isn't allowed there)
- "Send users to the Region with the lowest latency" → **latency-based routing**
- "Content must be served based on the user's country (legal/compliance)" → **geolocation routing**
- "Active-passive disaster recovery across Regions" → **failover routing + health checks**
- "Gradually shift 10% of traffic to a new stack" → **weighted routing**
- "Health check for a resource in a private subnet" → **CloudWatch alarm-based health check**
- "On-premises servers must resolve private hosted zone records" → **Route 53 Resolver inbound endpoint**

________________________________________________________________________________

## Amazon CloudFront in Depth

**The problem:** a video-learning startup in Bengaluru serves course videos and its React app from one S3 bucket in Mumbai. Students in Toronto wait seconds for each chunk, the S3 data-transfer bill grows with every view, and the bucket must stay public for it to work at all.

**What it is:** AWS's **CDN**: hundreds of edge locations that **cache** content close to users, terminate TLS near them, and carry requests to your origin over AWS's backbone.

### Origins and how to protect them

| Origin | Protect it with |
|---|---|
| **S3 bucket** | **Origin Access Control (OAC)**: the bucket stays private and its policy allows only your distribution (OAC replaced the older Origin Access Identity, OAI) |
| **ALB, EC2, any HTTP server** (custom origin) | Allow only CloudFront: the AWS-managed **CloudFront prefix list** in the security group, plus a secret custom header checked by the ALB. Or use **VPC origins** to keep the ALB fully private |
| **Origin group** (primary + secondary) | **Origin failover**: if the primary returns errors, CloudFront retries the secondary |

### Controlling who can see content

- **Signed URLs:** access to **one file** (a purchased video, a private download), with an expiry time.
- **Signed cookies:** access to **many files** without changing their URLs (all episodes of a paid course).
- **Geo restriction:** allow or block whole countries (licensing rules).
- **WAF** on the distribution for application-layer protection.
- **Field-level encryption:** encrypt specific form fields (card numbers) at the edge so only a specific backend service can decrypt them.

### Caching basics

- **Cache behaviors** map path patterns (`/images/*`, `/api/*`) to origins and caching rules.
- The **cache key** decides what counts as "the same object": include only the headers, cookies and query strings that really change the response, or the hit ratio collapses.
- To update content, use **versioned file names** (`app.3f9a.js`); **invalidations** work but are slower and cost money beyond a free monthly quota.
- **Origin Shield** adds a central caching layer to reduce load on the origin further.

### Code at the edge

| | **CloudFront Functions** | **Lambda@Edge** |
|---|---|---|
| Runs at | Viewer request / response only | Viewer and origin request / response |
| Speed and scale | Sub-millisecond, millions of requests per second, very cheap | Milliseconds to seconds |
| Can do | Header changes, URL rewrites and redirects, simple token checks | Network calls, larger code, reading the request body, more complex logic |

### CloudFront vs S3 Transfer Acceleration

Both use edge locations. CloudFront **caches content for many readers**; **S3 Transfer Acceleration** speeds up **uploads to (and downloads from) one bucket** from far away, with no caching.

### Exam traps

- "Serve a private S3 bucket through CloudFront only" → **Origin Access Control (OAC)**
- "Paid users access one file / many files" → **signed URL / signed cookies**
- "Block content in certain countries" → **CloudFront geo restriction**
- "Automatically fail over to a second origin" → **origin group / origin failover**
- "Lightweight header manipulation or redirects at the edge, cheapest" → **CloudFront Functions**
- "Users far away upload large files to one bucket slowly" → **S3 Transfer Acceleration**
- "Reduce load on the origin and latency for static content" → **CloudFront**

________________________________________________________________________________

## AWS Global Accelerator

**The problem:** a multiplayer game's servers run in Mumbai and Frankfurt. Players' UDP packets cross many public internet hops with variable latency, and when the Mumbai Region has trouble, DNS-based failover can take minutes because client devices cache old DNS answers.

**What it is:** **two static anycast IP addresses** that are announced from AWS's edge locations worldwide. A player's traffic enters the AWS global network at the **nearest edge** and travels to the best healthy **regional endpoint** (ALB, NLB, EC2 instance or Elastic IP).

- **Failover in seconds** without DNS changes: the IP addresses never change; only the route behind them does.
- Works for **TCP and UDP**: gaming, VoIP, IoT, financial protocols, not just HTTP.
- **Static IPs** are easy for corporate firewalls and partners to allow-list.
- **Traffic dials** and endpoint weights shift traffic between Regions gradually.
- Can preserve the client's IP address.

| | **CloudFront** | **Global Accelerator** |
|---|---|---|
| Caches content | **Yes** | No: it carries packets |
| Protocols | HTTP / HTTPS / WebSocket | **TCP and UDP** |
| Fixed IP addresses | No | **Yes, 2 static anycast IPs** |
| Best for | Websites, APIs, video, downloads | Gaming, VoIP, IoT, non-HTTP apps, fast multi-Region failover |

### Exam traps

- "Static IP addresses for a global application" → **Global Accelerator**
- "UDP traffic, gaming, VoIP with low latency worldwide" → **Global Accelerator**
- "Fast regional failover without relying on DNS TTLs" → **Global Accelerator**
- "Cache static content near users" → **CloudFront**, not Global Accelerator

________________________________________________________________________________

## Elastic Load Balancing in Depth

**The problem:** on a sale day, 30 servers must share the traffic evenly, broken servers must stop receiving requests within seconds, and the app should be reachable through one name with one certificate.

### The three load balancers

| | **Application Load Balancer (ALB)** | **Network Load Balancer (NLB)** | **Gateway Load Balancer (GWLB)** |
|---|---|---|---|
| Layer | 7 (HTTP, HTTPS, gRPC, WebSocket) | 4 (TCP, UDP, TLS) | 3 (IP packets) |
| Routing by | **Host, path, headers, query string, method, source IP** | Port and protocol | Sends traffic through appliances |
| Targets | Instances, IPs, **Lambda functions** | Instances, IPs, **an ALB** | Virtual appliances |
| Static IP | **No** | **Yes: one per AZ, can be Elastic IPs** | No |
| Performance | Very high | **Millions of requests per second, ultra-low latency** | High |
| Special powers | Redirects (HTTP→HTTPS), fixed responses, **user authentication** (Cognito/OIDC), WAF, weighted target groups | Preserves client IP, TLS passthrough, **backs PrivateLink endpoint services** | Transparent firewalls and IDS (GENEVE, port 6081) |

The old **Classic Load Balancer** is legacy; don't choose it for anything new.

### Features that show up in questions

- **Health checks:** unhealthy targets stop receiving traffic. With an Auto Scaling group, enable **ELB health checks** in the group so failed instances are *replaced*, not just skipped.
- **Cross-zone load balancing:** spreads traffic evenly across all targets in all AZs. Always on for ALB; off by default for NLB.
- **Sticky sessions:** a user keeps hitting the same target (cookie-based). It helps legacy apps that keep sessions in memory, but it unbalances load. The better fix is moving sessions to ElastiCache or DynamoDB.
- **Deregistration delay** (connection draining): lets in-flight requests finish before a target is removed (default 300 seconds).
- **SNI:** one HTTPS listener can serve **multiple certificates** for multiple domains.
- **Client IP:** ALB passes the original client IP in the **`X-Forwarded-For`** header; NLB preserves it directly.
- **Static IP in front of an ALB:** put an **NLB** (with Elastic IPs) in front of the ALB, or use **Global Accelerator**.

### Exam traps

- "Route `/api/*` and `/images/*` to different services" or "route by hostname" → **ALB**
- "Millions of requests per second, ultra-low latency, TCP/UDP" → **NLB**
- "Static IP / Elastic IP for the load balancer" → **NLB** (or Global Accelerator)
- "Deploy third-party firewall appliances transparently" → **Gateway Load Balancer**
- "Users get logged out when traffic moves to another instance" → **sticky sessions**, or better, external session storage
- "Application needs the client's IP address behind an ALB" → read **`X-Forwarded-For`**
- "Multiple HTTPS domains on one load balancer" → **SNI**

________________________________________________________________________________

# Part 4: Compute and Scaling (Domains 2, 3 and 4)

Choosing between servers, containers and functions, buying capacity cleverly, and scaling with demand.

## Choosing Compute on AWS

**The problem:** the same app can run on EC2, ECS, EKS, Fargate, Lambda, Elastic Beanstalk or Lightsail. Exam questions describe a workload's shape (how long each task runs, how spiky traffic is, how much control the team needs) and expect you to match it.

| Workload shape | Best fit | Why |
|---|---|---|
| Needs a specific OS, kernel, GPU, licence tied to hardware, or full control | **EC2** | You control everything (and patch everything) |
| Containers, team doesn't want to manage servers | **ECS on Fargate** | Containers without servers |
| Containers, team already uses Kubernetes or needs portability | **EKS** (with Fargate or EC2 nodes) | Standard Kubernetes APIs |
| Short, event-driven tasks (under 15 minutes), spiky or unpredictable traffic | **Lambda** | Pay per millisecond, scales to zero |
| Web app; developers just want to upload code | **Elastic Beanstalk** | Provisions EC2, load balancer and Auto Scaling for you |
| Thousands of batch jobs (rendering, genomics, simulations) | **AWS Batch** | Queues and schedules jobs on EC2 or Spot |
| Simple website or small app with a fixed monthly price | **Lightsail** | Bundled server, storage and data transfer |
| Must run on premises with AWS APIs | **Outposts** | AWS racks in your data centre |
| Single-digit millisecond latency to users in one metro area / to 5G devices | **Local Zones / Wavelength** | Compute at the edge |

### Exam traps

- "Run containers without managing servers or clusters" → **Fargate** (with ECS or EKS)
- "Job runs 2 hours" → **not Lambda** (15-minute limit): use ECS/Fargate, Batch or EC2
- "Developers want to deploy a web app without managing infrastructure" → **Elastic Beanstalk**
- "Existing Kubernetes manifests" → **EKS**

________________________________________________________________________________

## Amazon EC2 for Architects

**The problem:** "an EC2 instance" can mean a 2-vCPU burstable machine for a blog or a 192-vCPU machine with 8 GPUs for model training. Picking the wrong family wastes money or throttles performance.

### Instance families

| Family | Optimised for | Examples |
|---|---|---|
| **General purpose** (M, T) | Balanced; T types are **burstable** (earn CPU credits when idle, spend them in bursts) | Web servers, small databases, dev boxes |
| **Compute optimised** (C) | High CPU per GB of memory | Batch processing, game servers, ad serving, video encoding |
| **Memory optimised** (R, X, z) | Large RAM | In-memory caches, real-time analytics, big relational databases |
| **Storage optimised** (I, D, H) | Fast local NVMe storage, huge sequential throughput | NoSQL databases, data warehousing, Kafka |
| **Accelerated computing** (P, G, Inf, Trn) | GPUs and AWS ML chips (Inferentia, Trainium) | ML training and inference, graphics |

**Reading a name:** `m7g.xlarge` = family **m**, generation **7**, **g** = Graviton (AWS's ARM processor), size **xlarge**. Graviton instances typically give better price-performance than x86 equivalents if your software runs on ARM.

### Features that matter for design

- **AMI (Amazon Machine Image):** the template for an instance's root volume. Bake a "golden AMI" with your software pre-installed so new instances boot ready, which makes Auto Scaling faster. AMIs are Regional: **copy** them to other Regions for DR. **EC2 Image Builder** automates building and patching them.
- **User data:** a script that runs at first boot (install packages, pull config).
- **Instance metadata (IMDS):** where an instance learns its own ID, IP and role credentials. **Require IMDSv2.**
- **Hibernation:** saves RAM to the encrypted root EBS volume, so a stopped instance resumes with its memory intact (fast restart for apps with long warm-up).
- **Elastic IP:** a static public IPv4 address you can move between instances. Prefer a load balancer or DNS instead.
- **Elastic Network Interface (ENI):** a virtual network card. A secondary ENI can be moved to a standby instance for quick failover with the same private IP.
- **Elastic Fabric Adapter (EFA):** very low-latency networking for tightly coupled HPC and ML training across instances.

### Placement groups

| Type | Places instances | Use for | Trade-off |
|---|---|---|---|
| **Cluster** | Close together in **one AZ** | HPC, low-latency node-to-node traffic | One AZ failure takes all of them |
| **Spread** | On **different hardware racks** (max 7 per AZ per group) | A few critical instances that must not fail together | Small groups only |
| **Partition** | In partitions that don't share racks | Large distributed systems: HDFS, Cassandra, Kafka | You place replicas across partitions |

### Exam traps

- "Lowest latency between instances for an HPC job" → **cluster placement group** (+ EFA)
- "Critical instances must not share underlying hardware" → **spread placement group**
- "Large distributed database with rack awareness" → **partition placement group**
- "Instances take too long to become ready during scale-out" → **pre-baked AMI** (golden image) instead of long user-data scripts
- "Keep in-memory state across a stop/start" → **hibernation**

________________________________________________________________________________

## EC2 Purchasing Options and Capacity

**The problem:** the same instance can cost full price, roughly a third of that, or a tenth of it, depending on how you buy it. Choosing the right mix is one of the biggest levers on any AWS bill.

| Option | Discount vs On-Demand | Commitment | Best for |
|---|---|---|---|
| **On-Demand** | None | None | Unpredictable, short-term or new workloads |
| **Compute Savings Plans** | Up to ~66% | $/hour for 1 or 3 years | Steady usage that may **change instance family, Region, OS, or move to Fargate/Lambda** |
| **EC2 Instance Savings Plans** | Up to ~72% | $/hour for one instance family in one Region | Steady usage on a known family |
| **Reserved Instances (Standard)** | Up to ~72% | Specific instance type, 1 or 3 years | Steady databases and servers (also available for RDS, ElastiCache, Redshift, OpenSearch) |
| **Reserved Instances (Convertible)** | Up to ~66% | Can exchange for another type | Steady usage with flexibility |
| **Spot Instances** | Up to ~90% | None; AWS can reclaim with a **2-minute warning** | Fault-tolerant, flexible work: batch, CI, rendering, stateless web tiers in a mixed group |
| **Dedicated Hosts** | (premium) | Optional reservation | **Bring-your-own licences** tied to physical cores or sockets; compliance needing a specific physical server |
| **Dedicated Instances** | (premium) | None | Hardware not shared with other customers, without host-level control |
| **On-Demand Capacity Reservations** | None (combine with Savings Plans for discount) | None | **Guaranteed capacity** in a specific AZ for a known event or DR |

### How to use Spot without getting hurt

- Spread across **many instance types and AZs** (Spot pools), and use the **price-capacity-optimized** allocation strategy.
- Design for interruption: checkpoint work, keep state off the instance, handle the 2-minute notice (EventBridge or instance metadata).
- In an Auto Scaling group, use a **mixed instances policy**: a base of On-Demand for the minimum, Spot for the rest.

### Exam traps

- "Steady 24/7 workload for 3 years, lowest cost" → **Reserved Instances or Savings Plans** (3-year, all upfront is cheapest)
- "Commitment must cover EC2, Fargate and Lambda, and allow changing instance families" → **Compute Savings Plans**
- "Batch job that can be interrupted and restarted, lowest cost" → **Spot Instances**
- "Software licensed per physical core / socket" → **Dedicated Hosts**
- "Guarantee capacity in a specific AZ for a launch event" → **On-Demand Capacity Reservation**
- "Workload must run without interruption" → **never Spot alone**

________________________________________________________________________________

## EC2 Auto Scaling in Depth

**The problem:** Indian cricket streaming shows what spiky looks like: millions of viewers join within minutes when a big match starts, and leave at the end. Hotstar's engineers have described scaling up *ahead* of big matches, because waiting for CPU to rise and then booting servers is too slow for that kind of jump. Reactive scaling alone isn't enough for every pattern; you need to know all the options.

**What it is:** an **Auto Scaling group** (ASG) keeps a fleet between a **minimum** and **maximum**, aiming for a **desired** count, launches instances from a **launch template**, spreads them across AZs, and replaces unhealthy ones.

### Scaling policies

| Policy | How it works | Use when |
|---|---|---|
| **Target tracking** | "Keep average CPU at 50%" (or requests per target, or a custom metric); AWS does the maths | **The default choice** for most workloads |
| **Step scaling** | Add 2 instances at 70% CPU, 5 at 90% | You need different reactions to different alarm levels |
| **Simple scaling** | One alarm, one action, then a cooldown | Legacy; prefer target tracking |
| **Scheduled** | "Set desired to 20 at 9 am on weekdays" | **Known, predictable** patterns |
| **Predictive** | Machine learning forecasts traffic from history and scales **in advance** | Regular daily or weekly cycles with slow-booting instances |

### Features to know

- **Health checks:** EC2 status checks by default; turn on **ELB health checks** so instances failing the load balancer's check are replaced.
- **Instance warm-up / cooldown:** ignore new instances' metrics until they're ready, so the group doesn't overreact.
- **Lifecycle hooks:** pause an instance while launching (install software, register with a service) or terminating (copy logs off, drain work).
- **Warm pools:** keep pre-initialised, stopped instances ready, to scale out in seconds instead of minutes.
- **Mixed instances policy:** several instance types, with an On-Demand base and Spot on top.
- **Instance refresh:** roll out a new AMI or launch template across the group gradually.
- **Termination policy:** by default the group balances AZs first, then removes the instance with the oldest launch template.
- **Scaling on queue depth:** for workers reading from SQS, scale on **backlog per instance** (messages visible ÷ running instances).

**Launch templates vs launch configurations:** launch configurations are the old, deprecated way. Use **launch templates** (versioned, support mixed instances and Spot).

### Exam traps

- "Keep CPU around 50% automatically" → **target tracking**
- "Traffic spikes every weekday at 9 am" → **scheduled scaling** (or predictive)
- "Instances take a long time to initialise; scale-out is too slow" → **warm pools** or **predictive scaling** (and a pre-baked AMI)
- "Run a script before an instance is terminated" → **lifecycle hook**
- "Unhealthy instances behind the ALB aren't being replaced" → enable **ELB health checks** on the ASG
- "Workers process an SQS queue; scale with the backlog" → scale on **queue messages per instance**

________________________________________________________________________________

## AWS Lambda for Architects

**The problem:** a photo app needs a thumbnail every time someone uploads an image. Traffic is 50 uploads an hour at night and 50,000 an hour during a festival. Running servers sized for the peak wastes money all year; running servers sized for the average falls over at the peak.

**What it is:** you upload a function; AWS runs it **in response to events**, as many copies in parallel as needed, and bills **per request and per millisecond** of compute. Idle costs nothing.

### Limits that decide exam answers

| Limit | Value |
|---|---|
| Maximum run time | **15 minutes** |
| Memory | 128 MB to **10,240 MB** (CPU scales with memory) |
| Temporary disk (`/tmp`) | Up to **10 GB** |
| Payload: synchronous call | 6 MB |
| Payload: asynchronous call | **1 MB** (raised from 256 KB in October 2025) |
| Deployment package | 50 MB zipped upload, 250 MB unzipped; **container images up to 10 GB** |
| Concurrency | **1,000** per Region by default (a soft limit you can raise) |

### Concurrency

- **Reserved concurrency:** guarantees a function a slice of the account's concurrency, **and caps it** there (protects a database from being overwhelmed by too many parallel functions).
- **Provisioned concurrency:** keeps a number of execution environments **initialised and warm**, removing **cold starts** for latency-sensitive APIs. Costs money even when idle.
- **SnapStart** (Java, Python, .NET): snapshots the initialised environment so cold starts become much faster, at low or no extra cost.

### Lambda inside a VPC

- Lambda can attach to your VPC to reach private resources (RDS, ElastiCache).
- It then has **no internet access** unless its subnets route through a **NAT gateway**; reach AWS services through **VPC endpoints**.
- Hundreds of concurrent functions each opening a database connection can exhaust RDS. Put **RDS Proxy** in between to pool connections.

### When Lambda is the wrong answer

- Runs longer than 15 minutes, needs GPUs, or needs a long-lived connection to one specific server.
- Constant high load all day: containers or EC2 with Savings Plans can be cheaper. Amazon Prime Video's monitoring team wrote in 2023 that moving one high-volume video-inspection pipeline from Lambda and Step Functions to containers on ECS **cut its cost by about 90%**. Serverless is cheapest for spiky, event-driven work, not for everything.

### Exam traps

- "Run code in response to S3 uploads / queue messages / API calls, no servers, pay per use" → **Lambda**
- "Process takes 30 minutes" → **not Lambda**: ECS/Fargate, Batch, or Step Functions splitting the work
- "Eliminate cold starts for a latency-sensitive API" → **provisioned concurrency** (or SnapStart)
- "Lambda functions exhaust database connections" → **RDS Proxy**
- "Lambda in a VPC can't reach the internet" → add a **NAT gateway** route (or VPC endpoints for AWS services)
- "Limit a function so it can't overwhelm a downstream system" → **reserved concurrency**

________________________________________________________________________________

## Amazon API Gateway

**The problem:** your Lambda functions and microservices need one secure, public front door: HTTPS, authentication, request throttling so one client can't flood you, API keys for partners, and versions such as `/v1` and `/v2`.

**What it is:** a fully managed service to **create, secure and scale APIs**, with no servers.

| API type | Use for |
|---|---|
| **REST API** | The most features: API keys and **usage plans**, request validation, caching, WAF, private APIs, request/response transformation |
| **HTTP API** | Simpler and **cheaper**, lower latency: proxying to Lambda or HTTP backends with JWT/OIDC auth |
| **WebSocket API** | Two-way, real-time messaging: chat, live dashboards, multiplayer lobbies |

**Endpoint types (REST):** **edge-optimised** (routed through CloudFront locations for global clients), **Regional** (clients in the same Region, or your own CloudFront in front), **private** (reachable only from your VPCs through an interface endpoint).

### Features that matter

- **Throttling:** account-level defaults (thousands of requests per second) plus per-stage, per-method and **per-client limits through usage plans and API keys**. Excess requests get `429 Too Many Requests`.
- **Caching** (REST): responses cached per stage for a TTL, which cuts backend calls.
- **Authorisation:** IAM (SigV4), **Cognito user pool authorizer**, **Lambda authorizer** (custom logic, for example validating a third-party token), or JWT authorizers on HTTP APIs.
- **Integrations:** Lambda, any HTTP endpoint, private services through VPC links, and **AWS services directly** (put a message on SQS or start a Step Functions execution with no Lambda in between).
- **Stages** (`dev`, `prod`) with stage variables, and **canary deployments** on a stage.
- Integration timeout is **29 seconds** by default: long work should be accepted and processed asynchronously.

### Exam traps

- "Serverless REST API in front of Lambda" → **API Gateway + Lambda**
- "Limit each partner to N requests per second / issue API keys" → **usage plans + API keys**
- "Cheapest, simplest API for Lambda proxying" → **HTTP API**
- "Real-time two-way communication" → **WebSocket API**
- "API accessible only from inside the VPC" → **private REST API** + interface endpoint
- "Request takes several minutes" → don't hold the API call open: **queue the work** (SQS / Step Functions) and return immediately

________________________________________________________________________________

## Containers: ECS, EKS, Fargate and ECR

**The problem:** "it works on my machine" kills releases. Containers package the app with its dependencies so it runs identically everywhere. But running containers at scale needs something to schedule them onto machines, restart failed ones, connect them to load balancers and roll out new versions.

| Service | What it is | Choose when |
|---|---|---|
| **Amazon ECS** | AWS's own container orchestrator: simple, deeply integrated with AWS | You want the easiest path to run containers on AWS |
| **Amazon EKS** | Managed **Kubernetes** control plane | You use Kubernetes already, want portability across clouds or on premises, or need the Kubernetes ecosystem |
| **AWS Fargate** | **Serverless compute for containers**: no EC2 instances to manage | Used *with* ECS or EKS when you don't want to manage nodes |
| **Amazon ECR** | Private **container image registry** with vulnerability scanning and lifecycle rules | Storing images for ECS, EKS, Lambda |

### ECS details worth knowing

- **Task definition:** the blueprint (image, CPU, memory, ports, environment, secrets). A **service** keeps N tasks running and registers them with a load balancer.
- **Launch types:** **EC2** (you manage the instances: cheaper at steady scale, needed for GPUs or special instance types) or **Fargate** (no instances).
- **Two IAM roles:** the **task role** is what *your app* uses to call AWS (S3, DynamoDB); the **task execution role** lets ECS **pull the image and fetch secrets** and write logs.
- **Fargate Spot:** interruptible Fargate capacity at a large discount.
- **Service Auto Scaling:** target tracking on CPU, memory or requests per target.

> **2026 note:** **AWS App Runner** (fully managed web apps from code or images) stopped accepting new customers in **April 2026**. AWS points new customers to **Amazon ECS Express Mode**, which deploys a web service on Fargate with a load balancer and auto scaling from just a container image. Older questions may still answer "simplest way to run a containerised web app" with App Runner.

### Exam traps

- "Run Docker containers with the least operational overhead" → **ECS on Fargate**
- "Company already uses Kubernetes; migrate with minimal changes" → **EKS**
- "Containers need GPUs or specific instance types" → **ECS/EKS on EC2**
- "Container must read from S3" → grant the **task role**, not the execution role
- "Store and scan private container images" → **ECR**

________________________________________________________________________________

## Batch, HPC and Elastic Beanstalk

**The problem:** some work isn't a web app at all: render 10,000 animation frames overnight, run a genome analysis on 500 samples, run a weather simulation across 200 tightly connected nodes. And some teams just want "upload my Java app and make it run".

### AWS Batch

- You submit **jobs** to **queues**; Batch provisions the right EC2 or Fargate capacity (including **Spot**), runs the containers, retries failures and scales back to zero.
- Unlike Lambda, no 15-minute limit. Unlike raw EC2, no scheduler to build.

### High-performance computing (HPC) building blocks

- **Cluster placement groups** + **Elastic Fabric Adapter (EFA)** for low-latency node-to-node messaging.
- **FSx for Lustre** for a shared, very fast file system (can load data from and write results back to S3).
- **AWS ParallelCluster** to build and manage HPC clusters (with the Slurm scheduler).
- Spot for the parts of the job that can tolerate interruption.

### AWS Elastic Beanstalk

- Upload code (Java, .NET, Node.js, Python, PHP, Ruby, Go, Docker); Beanstalk creates the **EC2 instances, load balancer, Auto Scaling group and monitoring**, and handles deployments.
- You can still see and tune every resource it created. You pay only for those resources.
- **Web server** environments serve HTTP; **worker** environments process messages from an SQS queue.
- Deployment policies: all at once, rolling, rolling with an additional batch, immutable, traffic splitting, and blue/green by swapping environment URLs.

### Exam traps

- "Run large numbers of batch jobs with automatic provisioning and Spot" → **AWS Batch**
- "Tightly coupled HPC workload" → **cluster placement group + EFA** (+ FSx for Lustre)
- "Developers want to deploy a web app quickly without managing infrastructure, keeping control of resources" → **Elastic Beanstalk**
- "Background tasks for a Beanstalk app" → **worker environment** with SQS

________________________________________________________________________________

# Part 5: Storage (Domains 3 and 4)

Block, file and object storage, the S3 storage classes that save the most money, moving data into AWS, and backing it all up.

## Choosing Storage on AWS

**The problem:** "we need storage" can mean a boot disk for one server, a shared folder for 200 containers, a Windows file share with Active Directory permissions, or a place to keep 2 PB of video for ten years. Each has a different right answer, and the exam lists all of them as options.

| Need | Choose | Why |
|---|---|---|
| Boot disk or database disk for **one EC2 instance** | **EBS** | Low-latency block storage in one AZ |
| Temporary, extremely fast disk; data can be lost | **Instance store** | Physically attached NVMe |
| Shared **Linux** file system for many instances or containers across AZs | **EFS** | Managed NFS that grows automatically |
| Shared **Windows** file system (SMB, Active Directory) | **FSx for Windows File Server** | Native Windows file server |
| HPC / ML scratch space with huge throughput | **FSx for Lustre** | Hundreds of GB/s, integrates with S3 |
| Moving a NetApp NAS (NFS + SMB + iSCSI) to AWS | **FSx for NetApp ONTAP** | Same features as on premises |
| Objects of any size, any amount, accessed over HTTP; backups, data lakes, media, static websites | **S3** | Virtually unlimited, 11 nines durability, cheapest at scale |
| On-premises apps need cloud-backed storage with a local cache | **Storage Gateway** | NFS/SMB/iSCSI/tape interfaces backed by S3 |

### Exam traps

- "Shared storage for Linux instances in multiple AZs" → **EFS**
- "Shared storage for Windows instances" → **FSx for Windows File Server**
- "Block storage for a database on EC2" → **EBS**
- "Highest IOPS, data can be recreated" → **instance store**

________________________________________________________________________________

## Amazon S3: Storage Classes and Lifecycle

**The problem:** a news site stores every photo ever published. Today's photos are viewed millions of times; photos from 2014 almost never, but they must load instantly when an old article goes viral. Keeping all of it in the most expensive class wastes money; moving it to tape-like storage breaks the viral-article case.

### The storage classes

| Class | Retrieval | Minimum storage charge | Use for |
|---|---|---|---|
| **S3 Standard** | Milliseconds | None | Frequently accessed data |
| **S3 Intelligent-Tiering** | Milliseconds (optional archive tiers are slower) | None (small monitoring fee per object) | **Unknown or changing access patterns**: S3 moves objects between tiers automatically, with **no retrieval fees** |
| **S3 Standard-IA** | Milliseconds, per-GB retrieval fee | 30 days, 128 KB per object | Infrequently accessed, needs instant access (backups, older data) |
| **S3 One Zone-IA** | Milliseconds, retrieval fee | 30 days | Infrequent data you can **recreate**: one AZ only, about 20% cheaper than Standard-IA |
| **S3 Glacier Instant Retrieval** | **Milliseconds**, higher retrieval fee | 90 days | Archive data read about **once a quarter** that still needs instant access (medical images, news archives) |
| **S3 Glacier Flexible Retrieval** | Expedited **1–5 minutes**, standard **3–5 hours**, bulk **5–12 hours** (free) | 90 days | Archives read once or twice a year, where waiting is fine |
| **S3 Glacier Deep Archive** | Standard **within 12 hours**, bulk **within 48 hours** | 180 days | **Cheapest**: long-term compliance archives, data read maybe once a year or never |
| **S3 Express One Zone** | **Single-digit milliseconds**, one AZ | Designed for short-lived, hot data | Very high request rates: ML training data, interactive analytics. Uses special "directory buckets" |

All classes except the One Zone ones store data across **at least 3 AZs**. All are designed for **11 nines durability**.

### Lifecycle rules

Rules move or delete objects automatically, by age, prefix or tag:

- **Transition:** for example, Standard → Standard-IA after 30 days → Glacier Flexible Retrieval after 90 days → Deep Archive after 1 year.
- **Expiration:** delete after 7 years; delete **old (noncurrent) versions** after 30 days in versioned buckets.
- **Abort incomplete multipart uploads** after a few days: failed uploads leave invisible parts that you keep paying for.
- Objects must stay in Standard at least **30 days** before a transition to Standard-IA or One Zone-IA.
- **S3 Storage Class Analysis** watches access patterns to tell you when a transition pays off.

> **2026 note:** the original standalone **Amazon Glacier** service (with "vaults" and its own API, *not* the S3 Glacier storage classes) stopped accepting new customers in **December 2025**. New archives use the S3 Glacier storage classes. Old questions mentioning **Glacier Vault Lock** map to **S3 Object Lock** today.

### Exam traps

- "Access pattern unknown or unpredictable" → **S3 Intelligent-Tiering**
- "Infrequently accessed, must be available in milliseconds, can be recreated" → **S3 One Zone-IA**
- "Accessed once a quarter, needs millisecond retrieval" → **S3 Glacier Instant Retrieval**
- "Archive, retrieval within a few minutes occasionally" → **Glacier Flexible Retrieval with expedited retrieval**
- "Cheapest storage for data kept 10 years and rarely or never read; 12–48 hours is fine" → **Glacier Deep Archive**
- "Remove old versions automatically" → lifecycle **noncurrent version expiration**
- "Paying for storage that doesn't show up in the bucket listing" → **incomplete multipart uploads**: add an abort rule

________________________________________________________________________________

## Amazon S3: Versioning, Replication and Performance

**The problem:** a deployment script with a bad path variable runs `delete` on the wrong prefix. Or the whole Region has an outage, and the business needs its data in another one. Or a data pipeline writes 20,000 objects a second and starts getting `503 Slow Down` errors.

### Versioning

- Keeps every version of every object. A delete adds a **delete marker**; removing the marker brings the object back.
- Required for **replication** and **Object Lock**.
- Once enabled, it can only be **suspended**, never fully turned off.

### Replication

| | **Cross-Region Replication (CRR)** | **Same-Region Replication (SRR)** |
|---|---|---|
| Use for | Disaster recovery, lower latency for users elsewhere, compliance copies in another Region | Aggregating logs into one bucket, copying production data to a test account, keeping a copy under a different owner |

- **Versioning must be on** in both buckets.
- Replication only copies objects written **after** it's enabled. For existing objects, use **S3 Batch Replication**.
- Replication isn't chained: A → B → C doesn't copy A's objects to C.
- **Replication Time Control (RTC):** replicates 99.99% of objects **within 15 minutes**, backed by an SLA, for strict RPOs.
- The replica can go to a cheaper storage class and to a bucket owned by another account.

### Performance

- S3 supports at least **3,500 writes and 5,500 reads per second per prefix**. Spread hot data across more prefixes (`/2026-12-11/hour-09/...`) to multiply that.
- **Multipart upload:** recommended above **100 MB**, required above **5 GB** (the largest single PUT). Parts upload in parallel and retry individually.
- **Byte-range fetches:** download parts of an object in parallel, or just the header of a large file.
- **S3 Transfer Acceleration:** faster long-distance uploads through edge locations.
- **Consistency:** S3 has **strong read-after-write consistency** for all operations since December 2020. Read your write immediately; no workarounds needed.

### Events and other features

- **Event notifications** on object created, deleted, restored, and more → **SQS, SNS, Lambda**, or **EventBridge** (more filtering options and many targets).
- **Static website hosting** serves HTTP only: put **CloudFront** in front for HTTPS and a custom domain certificate.
- **Requester Pays:** the downloader pays the transfer costs (sharing large research datasets).
- **S3 Inventory** and **S3 Storage Lens** report what you store and how it's used; **S3 Batch Operations** runs one action (copy, tag, restore, invoke Lambda) on billions of objects.

> **2026 note:** the maximum S3 object size rose from **5 TB to 50 TB** in December 2025. Exam questions use 5 TB.

### Exam traps

- "Copy objects automatically to a bucket in another Region for DR" → **Cross-Region Replication** (versioning on both)
- "Replicate objects that already exist" → **S3 Batch Replication**
- "Replication must complete within 15 minutes, with an SLA" → **S3 Replication Time Control**
- "Upload large files faster and more reliably" → **multipart upload**
- "High request rate causes 503 errors" → spread requests across **more prefixes**
- "Trigger processing when an object is uploaded" → **S3 event notification** to Lambda / SQS / EventBridge
- "Serve a static website over HTTPS" → **CloudFront** in front of S3

________________________________________________________________________________

## Amazon EBS and Instance Store

**The problem:** a reporting database on EC2 crawls every night at 2 am. CloudWatch shows the volume pinned at its IOPS limit, while the team has been paying for a bigger instance that changes nothing. Storage performance on AWS is something you provision, separately from the instance.

### EBS volume types

| Type | Kind | Performance | Use for |
|---|---|---|---|
| **gp3** (General Purpose SSD) | SSD | Baseline **3,000 IOPS and 125 MiB/s at any size**; IOPS and throughput can be raised separately from size | **The default** for boot volumes and most databases |
| **gp2** (older) | SSD | IOPS **tied to size** (3 IOPS per GiB, bursting to 3,000 on small volumes) | Legacy. Moving to gp3 is usually about 20% cheaper |
| **io2 Block Express** | SSD | Up to **256,000 IOPS**, sub-millisecond latency, 99.999% durability | Critical databases needing sustained high IOPS: SAP HANA, big Oracle or SQL Server |
| **io1** | SSD | Up to 64,000 IOPS | Older provisioned-IOPS volumes |
| **st1** (Throughput Optimized HDD) | HDD | Up to 500 MiB/s, **sequential** | Big data, log processing, Kafka. **Can't be a boot volume** |
| **sc1** (Cold HDD) | HDD | Up to 250 MiB/s, lowest cost | Rarely accessed sequential data. **Can't be a boot volume** |

> **2026 note:** in September 2025 AWS raised gp3's maximums to **64 TiB, 80,000 IOPS and 2,000 MiB/s** (from 16 TiB, 16,000 IOPS, 1,000 MiB/s). Exam questions use the old figures: "more than 16,000 IOPS" pointed to io1/io2.

### EBS facts that decide designs

- A volume lives in **one AZ** and attaches to instances in that AZ. To move it to another AZ or Region: **snapshot → copy → create volume**.
- **Multi-Attach** (io1/io2 only): one volume attached to up to 16 instances in the same AZ, for clustered applications that coordinate writes themselves.
- The root volume is deleted on termination by default; extra volumes are kept by default.
- **Snapshots** are incremental, stored durably in S3 behind the scenes, and can be copied across Regions and accounts.
- **Data Lifecycle Manager** (or AWS Backup) schedules snapshots and deletes old ones.
- **Fast Snapshot Restore** removes the slow "first read" penalty on volumes created from snapshots.
- **Snapshot archive tier:** up to 75% cheaper for snapshots kept 90+ days, with a 24–72 hour restore.
- **Recycle Bin:** recover snapshots and AMIs deleted by mistake, within a retention period you set.

### Instance store

- Disks **physically attached** to the host: the highest IOPS and lowest latency available.
- **Ephemeral:** data **survives a reboot** but is **lost when the instance stops, hibernates or terminates**, or when the host fails.
- Use for caches, buffers, scratch files, and data that's replicated elsewhere (Cassandra, Kafka with replication).

### Exam traps

- "General purpose, cost-effective SSD; set IOPS independently of size" → **gp3**
- "Sustained very high IOPS, sub-millisecond latency, mission-critical database" → **io2 Block Express**
- "Large sequential reads, lowest cost, big data / logs" → **st1**
- "Rarely accessed cold data on HDD, cheapest" → **sc1**
- "Move an EBS volume to another AZ" → **snapshot**, then create a volume in the new AZ
- "Temporary data, highest performance, OK to lose" → **instance store**
- "Recover from an accidentally deleted snapshot" → **Recycle Bin**

________________________________________________________________________________

## Amazon EFS

**The problem:** a content-management system runs on 12 Linux servers across 3 AZs. Uploaded images must be visible to all of them immediately. EBS attaches to one server in one AZ; syncing files between servers with scripts is fragile.

**What it is:** **Amazon Elastic File System** is a fully managed **NFS** file system for **Linux**: mount it on thousands of EC2 instances, containers (ECS, EKS, Fargate) and Lambda functions at once, across AZs. It **grows and shrinks automatically**; you pay for what you store.

| Setting | Options |
|---|---|
| **Availability** | **Regional** (data across multiple AZs; the default) or **One Zone** (cheaper, one AZ) |
| **Storage classes** | **Standard**, **Infrequent Access**, **Archive**; **lifecycle management** moves files that haven't been read for N days to cheaper classes |
| **Throughput modes** | **Elastic** (scales automatically, pay per use: the default and usual answer), Provisioned, Bursting |
| **Performance modes** | General Purpose (lowest latency, default); Max I/O (legacy, for extremely parallel workloads) |

- **Access points** give each application its own directory and POSIX user, which makes sharing one file system safer.
- **EFS Replication** keeps a copy in another Region for DR.
- Encrypted at rest and in transit.
- **Windows clients?** Not EFS: use **FSx for Windows File Server**.

### Exam traps

- "Shared file system for Linux EC2 instances / containers across multiple AZs" → **EFS**
- "Lambda functions need a shared file system" → **EFS**
- "Reduce EFS cost for files rarely accessed after 30 days" → **EFS lifecycle management** to Infrequent Access
- "Throughput needs vary unpredictably" → **Elastic throughput**

________________________________________________________________________________

## Amazon FSx Family

**The problem:** many companies run file servers that aren't plain Linux NFS: Windows shares with Active Directory permissions, NetApp filers used by every department, HPC clusters needing hundreds of GB per second. Rewriting the applications isn't an option.

**What it is:** **fully managed third-party file systems**, run by AWS:

| FSx flavour | Protocols | Choose when |
|---|---|---|
| **FSx for Windows File Server** | **SMB**, NTFS, integrates with **Active Directory**, DFS namespaces, shadow copies; Multi-AZ option | Windows apps, home directories, SharePoint, SQL Server file shares |
| **FSx for Lustre** | Lustre (POSIX) | **HPC, ML training, video rendering, financial modelling**: sub-millisecond latency, hundreds of GB/s; **links to an S3 bucket** (loads data on first access, writes results back) |
| **FSx for NetApp ONTAP** | **NFS, SMB and iSCSI** at once | Moving NetApp storage to AWS unchanged: snapshots, SnapMirror replication, instant clones, deduplication |
| **FSx for OpenZFS** | NFS | Moving ZFS or Linux file servers; very low latency, snapshots and clones |

**FSx for Lustre deployment types:** **scratch** (temporary, cheapest, no data replication: for short jobs) and **persistent** (replicated within the AZ, for long-running workloads).

### Exam traps

- "Windows file share with Active Directory integration" → **FSx for Windows File Server**
- "High-performance file system for HPC / ML that works with data in S3" → **FSx for Lustre**
- "Short-term processing, cost matters more than durability" → **FSx for Lustre scratch**
- "Migrate NetApp, or need NFS and SMB and iSCSI from one system" → **FSx for NetApp ONTAP**
- "Linux shared storage, simple, elastic" → **EFS**, not FSx

________________________________________________________________________________

## Hybrid Storage and Data Transfer: Storage Gateway, DataSync and Transfer Family

**The problem:** a hospital has 400 TB on file servers, backup software that writes to tape, and partners who send lab results over SFTP every night. It wants to stop buying storage hardware without changing how people and partners work.

### AWS Storage Gateway

A VM (or EC2 instance) on premises that **looks like local storage but keeps data in AWS**, with a local cache for speed:

| Gateway type | Looks like | Stored as | Use for |
|---|---|---|---|
| **S3 File Gateway** | **NFS / SMB** file share | **Objects in S3** (one file = one object) | File shares backed by S3, backups to S3, feeding on-premises files into a data lake |
| **Volume Gateway** | **iSCSI** block volumes | EBS snapshots in S3 | **Cached mode:** primary data in AWS, hot data cached locally. **Stored mode:** all data on premises, backed up asynchronously to AWS |
| **Tape Gateway** | A **virtual tape library** | Virtual tapes in S3, archived to Glacier / Deep Archive | **Replacing physical tapes** without changing backup software (Veeam, NetBackup) |

(FSx File Gateway, which cached FSx for Windows shares on premises, stopped accepting new customers in 2024.)

### AWS DataSync

- **Online transfer service** for moving lots of files between on-premises storage (NFS, SMB, HDFS, object storage), other clouds and AWS (**S3, EFS, all FSx types**), and between AWS storage services.
- An agent reads from your systems; DataSync handles parallelism, retries, encryption, **integrity verification**, scheduling and bandwidth limits, and keeps file metadata and permissions.
- Use it for **one-time migrations** and **recurring syncs**.

### AWS Transfer Family

- Managed **SFTP, FTPS, FTP and AS2** endpoints that store files directly in **S3 or EFS**.
- Partners keep using the same SFTP clients and scripts; you stop running an SFTP server.
- Authenticate users with service-managed keys, Active Directory or your own identity provider.

### Big offline transfers

> **2026 note:** the **Snow family** is effectively gone for new customers (Snowmobile retired in 2024, Snowcone discontinued, Snowball Edge closed to new customers in November 2025). AWS now points to **DataSync** over the network (Direct Connect for very large volumes) and the **AWS Data Transfer Terminal**, physical locations where you bring storage devices to upload at high speed. Older exam questions answer "petabytes, slow internet, weeks to transfer" with **Snowball Edge**.

### Exam traps

- "On-premises apps need NFS/SMB file shares backed by S3" → **S3 File Gateway**
- "Replace physical tape backups without changing backup software" → **Tape Gateway**
- "iSCSI volumes, keep frequently accessed data local, the rest in AWS" → **Volume Gateway, cached mode**
- "Migrate files from on-premises NAS to EFS / FSx / S3, with verification and scheduling" → **DataSync**
- "Partners send files over SFTP; store them in S3 without managing servers" → **Transfer Family**
- "Petabytes, limited bandwidth" (older questions) → **Snowball Edge**

________________________________________________________________________________

## AWS Backup

**The problem:** on 31 January 2017, a tired GitLab engineer deleted a production database directory while fighting a spam attack. The team then discovered that none of its five backup and replication methods had been working properly, and about six hours of data was lost. Backups that are scattered, unmonitored and never test-restored aren't really backups.

**What it is:** **one service to schedule, retain, copy, monitor and restore backups** across AWS: EC2 and EBS, RDS and Aurora, DynamoDB, EFS, FSx, S3, DocumentDB, Neptune, Redshift, Storage Gateway volumes, and VMware or on-premises workloads.

- **Backup plans:** frequency, retention, and moving old recovery points to cold storage. Assign resources by **tag** (`backup=gold`), so new resources are covered automatically.
- **Backup vaults:** where recovery points live, encrypted with KMS.
- **Cross-Region and cross-account copies:** protect against a Region outage, and against an attacker or insider who gains control of the production account.
- **Vault Lock:** makes recovery points **immutable** (WORM); in compliance mode nobody, including the root user, can delete them before retention ends. **Logically air-gapped vaults** add isolation and can be shared with a recovery account.
- **Restore testing:** automatically restores backups on a schedule to prove they work.
- **Backup Audit Manager:** reports for auditors showing your backups meet policy.
- With AWS Organizations, **backup policies** apply plans across every account.

### Exam traps

- "Centrally manage and automate backups across many AWS services and accounts" → **AWS Backup**
- "Backups must be immutable; protect against ransomware / malicious deletion" → **AWS Backup Vault Lock** (+ cross-account copies)
- "Copy backups to another Region for DR" → **AWS Backup cross-Region copy**
- "Prove to auditors that backups meet policy" → **Backup Audit Manager**

________________________________________________________________________________

# Part 6: Databases (Domains 2, 3 and 4)

Picking the right database, making it highly available, scaling reads and writes, caching, and migrating to it.

## Choosing a Database

**The problem:** for twenty years most companies put everything in one big relational database: orders, sessions, product search, analytics. It worked until it didn't: the nightly sales report locked tables that checkout needed, and session lookups consumed the CPU that payments needed. AWS's approach is **purpose-built databases**: pick the database that matches the access pattern.

| Data and access pattern | Choose |
|---|---|
| Relational data, SQL, joins, transactions (orders, accounts, ERP) | **Amazon RDS** or **Aurora** |
| Relational with very high throughput, fast failover, global reads | **Aurora** (Global Database for multi-Region) |
| Key-value or document access at any scale, single-digit millisecond latency, serverless | **DynamoDB** |
| Microsecond reads in front of a database; sessions; leaderboards | **ElastiCache** (Valkey / Redis OSS / Memcached) |
| Durable in-memory primary database (Redis/Valkey API) | **MemoryDB** |
| Data warehouse: complex analytics over terabytes to petabytes | **Redshift** |
| Ad-hoc SQL directly over files in S3 | **Athena** (Part 7) |
| JSON documents with MongoDB compatibility | **DocumentDB** |
| Highly connected data: social graphs, fraud rings, recommendations | **Neptune** |
| Apache Cassandra workloads, serverless | **Keyspaces** |
| Time-series metrics from IoT or monitoring | **Timestream** |
| Full-text search, log analytics | **OpenSearch Service** |

### Exam traps

- "Relational, minimal administration, high availability" → **RDS Multi-AZ** or **Aurora**
- "Unpredictable traffic, key-value, serverless, scales automatically" → **DynamoDB on-demand**
- "Analytics on historical data with complex queries" → **Redshift**, not RDS
- "Graph relationships" → **Neptune**; "MongoDB" → **DocumentDB**; "Cassandra" → **Keyspaces**

________________________________________________________________________________

## Amazon RDS in Depth

**The problem:** a self-managed MySQL server on EC2 needs OS patches, MySQL upgrades, backup scripts, monitoring, replication setup and a tested failover plan. Most teams do some of that; few do all of it well, and they find out during an outage.

**What it is:** **managed relational databases**: MySQL, PostgreSQL, MariaDB, Oracle, SQL Server and Db2 (plus Aurora, next topic). AWS handles provisioning, patching, backups, failover and monitoring. You handle schema, queries and indexes.

### High availability vs read scaling: the most tested difference

| | **Multi-AZ (DB instance)** | **Multi-AZ DB cluster** | **Read replicas** |
|---|---|---|---|
| Purpose | **High availability** | High availability **+ readable standbys** | **Read scaling** (and cross-Region DR) |
| Replication | **Synchronous** to one standby in another AZ | Semi-synchronous to **two readable standbys** in other AZs | **Asynchronous** |
| Standby readable? | **No** | Yes | Yes, each has its **own endpoint** |
| Failover | **Automatic**, same DNS endpoint, typically 1–2 minutes | Automatic, typically under 35 seconds | **Manual** promotion |
| Engines | All | MySQL, PostgreSQL | Most (up to 15 replicas for MySQL, MariaDB, PostgreSQL) |
| Across Regions | No | No | **Yes** |

**Remember:** Multi-AZ keeps you running when an AZ fails; read replicas take load off the primary. A read replica can also be **promoted** to a standalone database, which makes a **cross-Region read replica** a simple DR plan.

### Backups and restores

- **Automated backups:** daily snapshot + transaction logs, retained **1 to 35 days**. **Point-in-time restore** to any second in that window, up to about the last 5 minutes.
- **Manual snapshots:** kept until you delete them; copy across Regions, share across accounts.
- Every restore creates a **new** DB instance with a new endpoint.

### Other features in questions

- **RDS Proxy:** pools and shares connections. Essential for **Lambda** (thousands of short-lived connections) and it makes failovers faster for the app. Can enforce IAM authentication and read credentials from Secrets Manager.
- **IAM database authentication** (MySQL, PostgreSQL, MariaDB): log in with a short-lived token instead of a password.
- **Storage auto scaling:** grows storage when free space runs low.
- **Encryption:** chosen **at creation**. To encrypt an existing database: snapshot → encrypted copy → restore.
- **Blue/Green Deployments:** a synchronised copy for testing major upgrades, then a switchover in about a minute.
- **RDS Custom** (Oracle, SQL Server): managed, but with OS and database access for apps that need special configuration.
- You can **stop** an instance for up to 7 days (it starts again automatically).

### Exam traps

- "Automatic failover / high availability for RDS" → **Multi-AZ**, not read replicas
- "Read-heavy app; offload reporting queries" → **read replicas** (point reports at the replica endpoint)
- "DR in another Region with low RPO" → **cross-Region read replica** (promote on disaster) or Aurora Global Database
- "Restore the database to how it was at 10:42 yesterday" → **point-in-time restore** (creates a new instance)
- "Lambda functions exhaust RDS connections" → **RDS Proxy**
- "Avoid storing database passwords in the app" → **IAM database authentication** or **Secrets Manager**

________________________________________________________________________________

## Amazon Aurora in Depth

**The problem:** standard MySQL and PostgreSQL were designed for a single server with local disks. Replication copies whole pages over the network, replicas lag, and failover takes minutes. AWS rebuilt the storage layer for the cloud.

**What it is:** a **MySQL- and PostgreSQL-compatible** database whose storage is a distributed, self-healing volume shared by all instances in the cluster.

### Architecture in four facts

1. Data is stored as **6 copies across 3 AZs**. It keeps writing even if 2 copies are lost, and keeps reading even if 3 are lost.
2. Storage **grows automatically** to well over 100 TiB; you never provision disk.
3. Up to **15 Aurora Replicas** read from the **same shared storage**, so replica lag is usually milliseconds.
4. If the writer fails, a replica is promoted, typically **within 30 seconds**.

### Endpoints

| Endpoint | Points to |
|---|---|
| **Cluster (writer) endpoint** | The current primary, even after failover |
| **Reader endpoint** | Load-balances connections across replicas |
| **Custom endpoint** | A subset of instances you choose (for example, bigger replicas for analytics queries) |

### Features that answer specific questions

- **Aurora Serverless v2:** capacity scales up and down in small steps within seconds, and can pause at zero when idle. For **variable, unpredictable or intermittent** workloads, dev/test databases, and multi-tenant SaaS.
- **Aurora Global Database:** one primary Region plus read-only secondary Regions, replicated at the storage layer with **typically under 1 second of lag**. Promote a secondary in about **a minute** if the primary Region fails (RPO ~1 second, RTO ~1 minute). Gives low-latency local reads worldwide.
- **Backtrack** (Aurora MySQL): rewind the database in place to a moment in the past, without a restore. Perfect for "someone ran a bad `DELETE` 10 minutes ago".
- **Fast cloning:** a copy-on-write clone of a big database in minutes, for testing against production data.
- **Aurora I/O-Optimized:** no per-request I/O charges; cheaper when I/O exceeds about a quarter of your Aurora bill.
- **Zero-ETL integration with Redshift:** transactional data appears in Redshift for analytics within seconds, with no pipelines to build.

> **2026 note:** **Aurora DSQL** (generally available since 2025) is a serverless, PostgreSQL-compatible distributed SQL database with **active-active writes across Regions**. Newer than the exam, but it's AWS's answer to "relational, multi-Region writes, strong consistency".

### Exam traps

- "MySQL/PostgreSQL compatible, highest performance and availability, minimal management" → **Aurora**
- "Unpredictable or intermittent relational workload; pay only for capacity used" → **Aurora Serverless v2**
- "Global relational database, low-latency reads in multiple Regions, Region-level DR with RPO of seconds" → **Aurora Global Database**
- "Undo a mistake quickly without restoring from backup" → **Aurora Backtrack**
- "Create a test copy of a production database quickly" → **Aurora cloning**
- "Route analytics queries to specific replicas" → **custom endpoint**

________________________________________________________________________________

## Amazon DynamoDB in Depth

**The problem:** Amazon built DynamoDB because its relational databases couldn't keep up with holiday traffic for simple key lookups like shopping carts. During Prime Day 2023, DynamoDB served Amazon's own systems at a peak of **126 million requests per second**, with single-digit millisecond responses.

**What it is:** a **serverless NoSQL key-value and document database**: no servers, no versions, no maintenance windows; data replicated across 3 AZs.

### Data model essentials

- A **table** holds **items** (up to **400 KB** each) made of attributes.
- **Primary key:** a **partition key** alone, or partition key + **sort key** (for example `customerId` + `orderDate`, to fetch a customer's orders by date range).
- Design the keys around your **access patterns**; a partition key with few distinct values (like `status`) creates **hot partitions**.

### Capacity modes

| | **On-demand** | **Provisioned** |
|---|---|---|
| You set | Nothing | Read and write capacity units, with **auto scaling** |
| Pay | Per request | Per provisioned capacity per hour (reserved capacity gives discounts) |
| Best for | **Unpredictable, spiky or new** workloads | **Steady, predictable** traffic (cheaper at sustained load) |

### Indexes

| | **Global secondary index (GSI)** | **Local secondary index (LSI)** |
|---|---|---|
| Keys | **Different partition key** and sort key | Same partition key, **different sort key** |
| Created | **Any time** | **Only at table creation** |
| Consistency | Eventually consistent only | Strongly consistent possible |
| Capacity | Its own | Shares the table's |

### Features that answer specific questions

- **DAX (DynamoDB Accelerator):** an in-memory cache with the **same API**, cutting reads from milliseconds to **microseconds** with minimal code changes. For read-heavy, eventually consistent workloads.
- **Streams:** an ordered log of item changes (kept 24 hours) that can trigger **Lambda**: send a welcome email when a user item is created, or update a search index.
- **Global tables:** **multi-Region, multi-active** replication; users read and write in their nearest Region; typically replicated in about a second; last writer wins on conflicts. (AWS added a multi-Region strong consistency option in 2025.)
- **TTL:** items expire and are deleted automatically, at no cost (sessions, temporary tokens).
- **Point-in-time recovery:** restore to any second in up to the last **35 days**. **On-demand backups** for long-term retention. Both restore to a **new table**.
- **Export to S3** (without consuming read capacity) for analytics with Athena.
- **Transactions:** all-or-nothing writes across multiple items and tables.
- **Standard-IA table class:** cheaper storage for tables where storage, not requests, dominates the bill.
- **Fine-grained access control:** IAM conditions so each user can only access items with their own partition key.

### When not to use DynamoDB

Complex ad-hoc queries, joins across many entities, or analytics. Use a relational database, Redshift, or Athena on an S3 export.

### Exam traps

- "Serverless NoSQL with single-digit millisecond latency at any scale" → **DynamoDB**
- "Microsecond reads for DynamoDB with minimal code change" → **DAX**
- "Multi-Region, multi-active writes" → **DynamoDB global tables**
- "React to item changes / trigger a function on new records" → **DynamoDB Streams + Lambda**
- "Delete session records automatically after 24 hours" → **TTL**
- "Query on an attribute that isn't the key, added after table creation" → **GSI**
- "Traffic is unpredictable" → **on-demand**; "steady and predictable, minimise cost" → **provisioned with auto scaling**
- "Recover from accidental writes in the last week" → **point-in-time recovery**

________________________________________________________________________________

## Caching: ElastiCache, MemoryDB and DAX

**The problem:** during a flash sale, the product page for one phone is requested 40,000 times a second, and every request runs the same database query. The database melts while answering an identical question over and over.

**What it is:** an in-memory store **in front of** the database. The first request reads from the database and saves the answer in memory; later requests are served from memory in **sub-millisecond** time.

### ElastiCache engines

| | **Valkey / Redis OSS** | **Memcached** |
|---|---|---|
| Data types | Strings, hashes, lists, sets, **sorted sets** (leaderboards), streams | Simple strings |
| Replication and Multi-AZ failover | **Yes** | No |
| Persistence, backup and restore | **Yes** | No |
| Pub/sub, transactions, Lua | Yes | No |
| Scaling | Cluster mode shards data; read replicas | Add nodes; multi-threaded |
| Choose when | You need **high availability, persistence, complex data types** (almost always) | You need a simple, multi-threaded cache and can lose it |

**Valkey** is the open-source fork of Redis that AWS backs since 2024; ElastiCache for Valkey is priced lower than Redis OSS. **ElastiCache Serverless** removes capacity planning.

### Caching strategies

| Strategy | How | Trade-off |
|---|---|---|
| **Lazy loading** (cache-aside) | Read from cache; on a miss, read the database and fill the cache | Only requested data is cached; the first read is slow; data can go stale |
| **Write-through** | Every database write also updates the cache | Cache always fresh; writes slower; caches data that may never be read |
| **TTL** | Every entry expires after N seconds | Bounds staleness. Use it with either strategy |

**Session store:** keeping user sessions in ElastiCache (or DynamoDB) makes web servers **stateless**: any server can handle any request, Auto Scaling can remove servers freely, and you don't need sticky sessions.

### MemoryDB vs ElastiCache vs DAX

| Service | Role |
|---|---|
| **ElastiCache** | A cache in front of *any* database; needs **application code changes** |
| **DAX** | A cache **only for DynamoDB**, using the same API: almost no code changes |
| **MemoryDB** | A **durable primary database** with the Redis/Valkey API (data written to a Multi-AZ transaction log): microsecond reads, no separate database behind it |

### Exam traps

- "Reduce load on RDS for frequently read data; sub-millisecond latency" → **ElastiCache**
- "Cache must be highly available with automatic failover and persistence" → **ElastiCache for Valkey/Redis OSS**, not Memcached
- "Real-time leaderboard" → **Valkey/Redis sorted sets**
- "Store session state so web servers are stateless" → **ElastiCache** (or DynamoDB)
- "Cache DynamoDB reads with minimal code changes" → **DAX**
- "Redis-compatible database that must not lose data" → **MemoryDB**

________________________________________________________________________________

## Amazon Redshift

**The problem:** the sales director asks: "Revenue by product category, by city, by month, for the last five years, compared with marketing spend." On the production MySQL database this query runs for an hour and slows checkout for everyone.

**What it is:** a **petabyte-scale data warehouse**. Data is stored **by column** and queries run in parallel across nodes (massively parallel processing), so analytical queries that scan billions of rows return in seconds.

- **RA3 nodes** use managed storage, so compute and storage scale independently. **Redshift Serverless** removes clusters entirely: pay for compute while queries run.
- **Redshift Spectrum:** query data **sitting in S3** together with tables in Redshift, without loading it.
- **Concurrency scaling:** adds temporary capacity automatically when many users query at once.
- **Data sharing:** other clusters or accounts query live data without copies.
- **Snapshots** to S3, with automatic **cross-Region snapshot copy** for DR.
- **Zero-ETL integrations** bring in data from Aurora, RDS and DynamoDB automatically.

### Redshift vs Athena

| | **Redshift** | **Athena** |
|---|---|---|
| Data lives in | Redshift (plus S3 through Spectrum) | **S3** |
| Model | Warehouse you load and tune | **Serverless**, pay per TB scanned |
| Best for | Frequent, complex BI queries and dashboards over structured data; heavy joins | **Ad-hoc** queries on logs and data lakes; occasional analysis |

### Exam traps

- "Data warehouse, OLAP, complex analytical queries over large datasets" → **Redshift**
- "Query S3 data from Redshift without loading it" → **Redshift Spectrum**
- "Occasional ad-hoc SQL on files in S3, serverless" → **Athena**
- "Disaster recovery for Redshift" → **cross-Region snapshot copy**

________________________________________________________________________________

## Purpose-Built Databases

**The problem:** some data simply doesn't fit rows and columns or key-value pairs well. A fraud team asks "which accounts share a phone number, device or address with a known fraudster, up to three hops away?" In SQL that's a nightmare of self-joins; in a graph database it's one short query.

| Service | Model | Problem it solves | Example |
|---|---|---|---|
| **Amazon DocumentDB** | Document, **MongoDB-compatible** | Run MongoDB workloads without managing replica sets | Product catalogues, user profiles, content management |
| **Amazon Neptune** | **Graph** (Gremlin, openCypher, SPARQL) | Queries about **relationships**, many hops deep | Fraud rings, social networks, recommendation engines, knowledge graphs |
| **Amazon Keyspaces** | Wide-column, **Cassandra-compatible**, serverless | Cassandra apps without cluster operations | High-scale messaging, IoT, device data |
| **Amazon Timestream** | **Time series** | Values arriving with timestamps, queried by time window | IoT sensor readings, app and infrastructure metrics |
| **Amazon OpenSearch Service** | Search and analytics engine | **Full-text search**, log analytics, observability dashboards | Product search with typo tolerance; searching application logs |

> **2026 notes:** **Amazon QLDB** (immutable, cryptographically verifiable ledger) reached **end of support in July 2025**; older questions still answer "immutable, verifiable history of changes" with QLDB. **Timestream for LiveAnalytics** closed to new customers in June 2025; new time-series projects use **Timestream for InfluxDB**.

### Exam traps

- "MongoDB-compatible, managed" → **DocumentDB**
- "Graph database / relationships / fraud detection across connections" → **Neptune**
- "Apache Cassandra-compatible, serverless" → **Keyspaces**
- "Time-series data from IoT devices" → **Timestream**
- "Full-text search" or "log analytics with dashboards" → **OpenSearch Service**
- "Immutable, cryptographically verifiable ledger" (older questions) → **QLDB**

________________________________________________________________________________

## Database Migration: DMS, Schema Conversion and Babelfish

**The problem:** in October 2019, Amazon's consumer business switched off its last Oracle database after moving about 75 PB of data to DynamoDB, Aurora and Redshift. Most companies face a smaller version of that job: move a live database to AWS, sometimes to a different engine, without a long outage.

### AWS Database Migration Service (DMS)

- Copies data from a source database to a target **while the source stays fully operational**.
- **Full load**, then **change data capture (CDC)**: ongoing replication of every change, so you cut over with **minimal downtime** when ready.
- **Homogeneous** (Oracle → RDS for Oracle) or **heterogeneous** (Oracle → Aurora PostgreSQL, SQL Server → MySQL).
- Targets also include **S3, Redshift, DynamoDB, Kinesis, OpenSearch**: DMS is often used to stream database changes into a data lake.
- Runs on a replication instance, or **DMS Serverless**.

### Schema conversion

Heterogeneous migrations need the **schema** (tables, views, stored procedures) converted first:

- **AWS Schema Conversion Tool (SCT)**: a desktop tool.
- **DMS Schema Conversion**: the same job inside the DMS console, now with generative-AI help for code it can't convert automatically.

Both report what converted automatically and what needs manual work.

### Babelfish for Aurora PostgreSQL

Lets **SQL Server applications** talk to Aurora PostgreSQL using **T-SQL** and the SQL Server wire protocol, so you can move off SQL Server licences with **minimal application changes**.

### Exam traps

- "Migrate a database with minimal downtime; source stays available" → **DMS with CDC**
- "Oracle to Aurora PostgreSQL" → **SCT / DMS Schema Conversion**, then **DMS**
- "Continuously replicate database changes to S3 or Kinesis" → **DMS (CDC)**
- "Move from SQL Server to Aurora PostgreSQL with minimal code changes" → **Babelfish**

________________________________________________________________________________

# Part 7: Decoupling, Streaming, Analytics and Machine Learning (Domains 2 and 3)

How components talk to each other without failing together, how data streams in, how it's analysed, and which AI services do the work for you.

## Why Decouple: Synchronous vs Asynchronous Design

**The problem:** an online store's checkout calls the payment service, which calls the inventory service, which calls the email service, all synchronously. One day the email provider slows down. Inventory calls pile up waiting, payment threads run out, and checkout fails for everyone because a confirmation email was slow. In a **tightly coupled** system, the slowest part sets the speed and availability of the whole.

**Decoupling** puts a buffer or a message router between components, so each one works at its own pace and can fail without dragging the others down.

### The three patterns you'll meet constantly

| Pattern | How | Example |
|---|---|---|
| **Queue-based load levelling** | Producers put work on a **queue**; consumers process it at their own speed | A ticket-booking site accepts 50,000 booking requests a minute into SQS; workers process them steadily; nothing is lost at the 10 am rush |
| **Fan-out (publish/subscribe)** | One event goes to a **topic**; every subscriber gets a copy | "Order placed" → billing, warehouse, analytics and email each get their own copy, and each can fail and retry independently |
| **Event routing** | Events go to a **bus**; rules route them by content | "Payment failed for amount > ₹50,000" → fraud team's Lambda; all other events → archive |

**Orchestration vs choreography:** with **orchestration**, one coordinator (Step Functions) tells each step what to do and handles failures centrally. With **choreography**, services react to each other's events (EventBridge, SNS) and nobody is in charge. Orchestration is easier to follow and debug; choreography is looser and scales organisationally.

**Everyday comparison:** a restaurant where the waiter stands in the kitchen until each dish is cooked (synchronous) vs one where orders go on a ticket rail and cooks pick them up as they're free (asynchronous). The second restaurant survives the dinner rush.

### Exam traps

- "Components must scale independently; failure of one must not affect others" → put **SQS** (or SNS/EventBridge) between them
- "Traffic spikes overwhelm the backend; requests must not be lost" → **SQS queue** in front of the backend
- "One event must trigger several independent processes" → **SNS fan-out** (or EventBridge)

________________________________________________________________________________

## Amazon SQS in Depth

**The problem:** a video platform receives uploads faster than its transcoding servers can process them. Without a buffer, uploads fail at peak times and servers sit idle at night.

**What it is:** a fully managed **message queue**. Producers send messages; consumers poll, process and delete them. Practically unlimited throughput, no servers.

### Standard vs FIFO

| | **Standard** | **FIFO** |
|---|---|---|
| Throughput | **Nearly unlimited** | 300 messages/s per API action, **3,000 with batching** (more with high-throughput mode) |
| Delivery | **At least once** (occasional duplicates) | **Exactly-once processing** |
| Order | Best effort | **Strict order** within a message group |
| Name | Anything | Must end in `.fifo` |
| Use when | Throughput matters; consumers are idempotent | **Order and no duplicates matter**: payments, stock trades, ledger entries |

### Settings that answer questions

| Setting | Meaning | Values |
|---|---|---|
| **Visibility timeout** | After a consumer receives a message, it's hidden from others for this long. If not deleted in time, it reappears and **gets processed twice** | Default 30 s, max 12 hours. Set it longer than your processing time |
| **Retention** | How long unprocessed messages are kept | Default 4 days, up to **14 days** |
| **Long polling** | `ReceiveMessage` waits up to 20 s for messages instead of returning empty | Fewer empty responses, **lower cost**, lower latency |
| **Dead-letter queue (DLQ)** | Messages that fail processing `maxReceiveCount` times are moved aside for inspection, then can be **redriven** back | Stops one "poison" message blocking or looping forever |
| **Delay queue** | New messages stay invisible for a while before delivery | Up to 15 minutes |
| **Message size** | Payload limit | **1 MiB** since August 2025 (was 256 KB). Larger payloads: store in S3 and send a pointer (Extended Client Library) |
| **Deduplication** (FIFO) | Duplicates with the same deduplication ID within 5 minutes are dropped | Content-based or explicit ID |

### Scaling consumers

- **EC2 workers:** Auto Scaling on **backlog per instance** (queue length ÷ number of instances), not CPU.
- **Lambda:** SQS as an event source; Lambda polls and scales its pollers automatically. Use **partial batch responses** so one bad message doesn't retry the whole batch.

### Exam traps

- "Decouple components; absorb traffic spikes; no message loss" → **SQS**
- "Messages must be processed in order, exactly once" → **SQS FIFO**
- "Messages are processed more than once" → **visibility timeout** is shorter than processing time (or consumers aren't deleting messages)
- "Reduce empty responses / cost of polling" → **long polling**
- "Isolate messages that repeatedly fail" → **dead-letter queue**
- "Message bigger than the size limit" → store payload in **S3**, send the reference in the message
- "Scale EC2 consumers based on the queue" → target tracking on **backlog per instance**

________________________________________________________________________________

## Amazon SNS and Fan-Out

**The problem:** when an order is placed, five systems need to know: billing, inventory, shipping, analytics, and customer notifications. If the order service calls each one directly, adding a sixth system means changing and redeploying the order service.

**What it is:** **Amazon Simple Notification Service**, a fully managed **publish/subscribe** service. Publishers send to a **topic**; SNS **pushes** a copy to every subscriber.

- **Subscribers:** SQS queues, Lambda functions, HTTP/HTTPS endpoints, email, SMS, mobile push, Data Firehose.
- **Message filtering:** each subscription can have a **filter policy** so it receives only matching messages (for example, the warehouse queue only gets orders with `shipping = physical`).
- **FIFO topics** keep order and remove duplicates, delivering to SQS FIFO queues.
- Failed deliveries are retried, and can go to a dead-letter queue.

### The fan-out pattern: SNS + SQS

Publish once to SNS; subscribe **one SQS queue per consumer**. Each consumer processes at its own speed, can be down for maintenance without losing messages, and retries independently.

**S3 events and fan-out:** an S3 event notification for a given event type and prefix can go to only **one** destination. To send the same upload event to several consumers, send it to an **SNS topic** (or EventBridge) and fan out from there.

### SQS vs SNS vs EventBridge

| | **SQS** | **SNS** | **EventBridge** |
|---|---|---|---|
| Model | Queue (consumers **pull**) | Pub/sub (SNS **pushes**) | Event bus with **content-based rules** |
| Consumers per message | One | Many | Many (per matching rule) |
| Persistence | Up to 14 days | None (deliver or retry) | Archive and replay (optional) |
| Best for | Buffering work | Fast fan-out to many subscribers, including people (SMS, email, push) | Routing events by content, reacting to AWS service events and SaaS events |

### Exam traps

- "Send the same message to multiple systems for parallel, independent processing" → **SNS topic with multiple SQS queues** (fan-out)
- "Each subscriber should receive only certain messages" → **SNS message filtering**
- "One S3 upload must trigger several different processes" → S3 event → **SNS** (or EventBridge) → multiple targets
- "Send SMS / email / mobile push notifications" → **SNS**

________________________________________________________________________________

## Amazon EventBridge

**The problem:** your systems need to react to things happening everywhere: an EC2 instance changes state, a GuardDuty finding appears, a customer opens a ticket in Zendesk, a payment event arrives from your own service. Wiring each source to each target by hand creates a tangle.

**What it is:** a **serverless event bus**. Events arrive on a bus; **rules** match them by content (an **event pattern**) and send them to **targets**.

- **Sources:** AWS services (most emit events to the **default bus** automatically), your own applications (**custom buses**), and **SaaS partners** (Zendesk, Datadog, Shopify and more, through **partner buses**).
- **Targets:** Lambda, SQS, SNS, Step Functions, Kinesis, ECS tasks, another bus or account, and **API destinations** (any HTTPS API, with rate limits and authentication).
- **EventBridge Scheduler:** millions of one-time or recurring schedules (cron and rate expressions), such as "send a reminder 24 hours before each appointment".
- **EventBridge Pipes:** point-to-point integration from a source (SQS, Kinesis, DynamoDB Streams) through optional filtering and enrichment to a target, with no glue code.
- **Archive and replay:** store events and replay them later (for example, to reprocess after fixing a bug).
- **Schema registry:** discovers event structures and generates code bindings.

### Exam traps

- "React to AWS service events (EC2 state change, GuardDuty finding)" → **EventBridge rule**
- "Run a task on a schedule (cron) serverlessly" → **EventBridge Scheduler** (+ Lambda or ECS task)
- "Receive events from a SaaS application" → **EventBridge partner event bus**
- "Route events to different targets based on their content" → **EventBridge rules**
- "Replay past events after a bug fix" → **EventBridge archive and replay**

________________________________________________________________________________

## AWS Step Functions

**The problem:** a loan application goes through credit check, fraud check, document verification, possibly a human underwriter's approval (which might take two days), then account creation. Writing that as Lambda functions calling each other means retry logic, timeouts and state scattered across code, and when step 4 fails, nobody can see where the application got stuck.

**What it is:** a **serverless workflow orchestrator**. You define a **state machine** (visually or in JSON); Step Functions runs each step, passes data between them, retries failures and shows every execution's path in the console.

### Standard vs Express workflows

| | **Standard** | **Express** |
|---|---|---|
| Maximum duration | **1 year** | **5 minutes** |
| Execution guarantee | Exactly once | At least once |
| Volume | Thousands per second | **Very high** (100,000+ per second) |
| Pricing | Per state transition | Per request and duration |
| Use for | Long-running business processes, human approvals, anything auditable | High-volume, short event processing: IoT ingestion, streaming transforms |

### Features to know

- **States:** Task (do work), Choice (branch), Parallel, **Map** (run steps for each item; **Distributed Map** processes millions of S3 objects in parallel), Wait, Succeed, Fail.
- **Error handling:** declarative **Retry** (with exponential backoff) and **Catch** (go to a fallback step) per state.
- **Callback pattern:** pause until an external system or a person returns a **task token** (human approval, a partner's webhook).
- **Run a job and wait** (`.sync`): start an ECS task, Batch job, Glue job or EMR step and wait for it to finish.
- **Direct integrations** with 200+ AWS services: call DynamoDB, SQS, SNS or Bedrock from a state with no Lambda in between.

### Exam traps

- "Coordinate multiple Lambda functions / services in a workflow with retries and error handling" → **Step Functions**
- "Workflow includes a human approval step that may take days" → **Step Functions Standard** with a **callback (task token)**
- "Process each of millions of S3 objects in parallel" → **Distributed Map**
- "High-volume, short-duration event processing workflows" → **Express workflows**
- "Visual view of where each process failed" → **Step Functions** execution history

________________________________________________________________________________

## Amazon MQ

**The problem:** a bank's 15-year-old Java applications exchange messages through an on-premises ActiveMQ broker using JMS. Rewriting them for SQS and SNS would take a year. They need to move to AWS now.

**What it is:** **managed Apache ActiveMQ and RabbitMQ** brokers. Applications keep using the standard protocols they already speak: **JMS, AMQP, MQTT, OpenWire, STOMP**, WebSocket.

- AWS handles setup, patching and failover (**active/standby across two AZs** for ActiveMQ; clusters for RabbitMQ).
- It runs on broker instances, so it doesn't scale as limitlessly as SQS and SNS.

| Choose | When |
|---|---|
| **Amazon MQ** | **Migrating existing applications** that use industry-standard messaging protocols, without code changes |
| **SQS / SNS** | New cloud applications: simpler, serverless, scale without limits |

### Exam traps

- "Migrate an on-premises message broker (ActiveMQ / RabbitMQ / JMS / AMQP / MQTT) without changing application code" → **Amazon MQ**
- "New application, needs a highly scalable queue" → **SQS**, not Amazon MQ

________________________________________________________________________________

## Streaming: Kinesis Data Streams, Data Firehose, MSK and Flink

**The problem:** a ride-hailing app receives GPS pings from 500,000 drivers every few seconds. It needs live surge pricing (analysed within seconds), a fraud model reading the same data, and everything archived to S3 for later analysis. A queue delivers each message to one consumer and deletes it; this data must be **read by many consumers, in order, and replayable**.

### Amazon Kinesis Data Streams

- A **real-time stream** divided into **shards**. Records with the same **partition key** go to the same shard, **in order**.
- **Provisioned mode:** each shard takes **1 MB/s or 1,000 records/s in** and serves **2 MB/s out**; you add shards to scale. **On-demand mode** scales shards automatically.
- **Retention** 24 hours by default, up to **365 days**; consumers can **replay** from any point.
- **Multiple consumers** read the same data independently: Lambda, Kinesis Client Library applications, Managed Service for Apache Flink, Firehose. **Enhanced fan-out** gives each consumer its own 2 MB/s per shard.

### Amazon Data Firehose (formerly Kinesis Data Firehose)

- The **simplest way to load streaming data into destinations**: **S3, Redshift, OpenSearch, Splunk, Snowflake, Apache Iceberg tables, HTTP endpoints** and third-party tools.
- Fully managed, scales automatically, **no shards, no consumers to write**.
- **Buffers** by size or time before delivering, so it's **near real-time** (seconds to minutes), not instant.
- Can **transform** records with Lambda, **convert JSON to Parquet/ORC**, compress, and partition data in S3 automatically.
- **No storage and no replay**: data is delivered, not kept.

### Amazon Managed Service for Apache Flink

Runs **Apache Flink** applications that analyse streams in real time: rolling averages, windowed counts, anomaly detection, joining two streams.

> **2026 note:** the older **Kinesis Data Analytics for SQL** stopped accepting new applications in October 2025 and was shut down in January 2026. Old questions saying "run SQL queries on streaming data" now map to **Managed Service for Apache Flink**.

### Amazon MSK

**Managed Streaming for Apache Kafka** (provisioned clusters or **MSK Serverless**). Choose it when the company already uses **Kafka** or needs the Kafka ecosystem (Kafka Connect, Kafka Streams).

| Need | Choose |
|---|---|
| Custom real-time processing, multiple consumers, ordering, replay | **Kinesis Data Streams** |
| Load streaming data into S3 / Redshift / OpenSearch with no code, near real-time | **Data Firehose** |
| Real-time analytics on streams (windows, aggregations) | **Managed Service for Apache Flink** |
| Existing Kafka workloads | **MSK** |
| Decoupling with no ordering or replay needs | **SQS** |

### Exam traps

- "Real-time data, multiple consumers, replay, ordering per key" → **Kinesis Data Streams**
- "Load streaming data into S3 / Redshift / OpenSearch with the least operational overhead" → **Data Firehose**
- "Convert incoming JSON to Parquet before storing in S3" → **Firehose format conversion**
- "Analyse streaming data in real time with SQL or Flink" → **Managed Service for Apache Flink**
- "Migrate an existing Kafka cluster" → **MSK**
- "`ProvisionedThroughputExceeded` on a stream" → add shards (or **on-demand mode**), or choose a partition key with more distinct values

________________________________________________________________________________

## Data Lakes and Analytics: Glue, Athena, Lake Formation, EMR and Quick Sight

**The problem:** a retailer has sales in Aurora, clickstream in Kinesis, CSV exports from partners, and logs from 2,000 servers. The analytics team wants to ask questions across all of it without building a new database for every source.

**A data lake** stores all of it, raw and processed, in **S3**, in open formats, and lets many tools query it.

### The typical pipeline

| Stage | Service | What it does |
|---|---|---|
| Ingest | **Data Firehose, DMS, DataSync, Transfer Family** | Land raw data in S3 |
| Catalogue | **AWS Glue Data Catalog** + **crawlers** | Crawlers scan S3, infer schemas and create table definitions that every analytics service can use |
| Transform | **AWS Glue ETL** (serverless Spark) or **EMR** | Clean, join and convert data to **Parquet**, partitioned by date |
| Govern | **AWS Lake Formation** | Central permissions at database, table, **column, row and cell level** across Athena, Redshift Spectrum, EMR and Glue |
| Query | **Athena** (serverless SQL) or **Redshift Spectrum** | SQL over S3 |
| Visualise | **Amazon Quick Sight** | Dashboards and reports |

### Key services in one line each

- **AWS Glue:** serverless **ETL** and the **Data Catalog**; job bookmarks process only new data; **Glue DataBrew** prepares data visually without code.
- **Amazon Athena:** **serverless SQL directly on S3**, pay **per TB scanned**. Cut cost and time by using **columnar formats (Parquet/ORC), compression and partitions**, so queries scan less.
- **AWS Lake Formation:** builds and **secures** data lakes; fine-grained and tag-based access control; shares data across accounts.
- **Amazon EMR:** managed **Hadoop, Spark, Hive, Presto, HBase** clusters for big data processing. Run task nodes on **Spot**; or use **EMR Serverless**.
- **Amazon Quick Sight:** serverless **BI dashboards**, pay per user, with an in-memory engine (SPICE) and natural-language questions.

> **2026 note:** **QuickSight** is now part of **Amazon Quick**, AWS's AI workspace, and appears as **Quick Sight**. Exam questions call it QuickSight.

### Exam traps

- "Query data in S3 with SQL, serverless, pay per query" → **Athena**
- "Athena queries are slow and expensive" → convert to **Parquet**, **compress**, **partition**
- "Discover and catalogue schemas of data in S3" → **Glue crawlers + Data Catalog**
- "Serverless ETL" → **AWS Glue**
- "Column-level / row-level permissions on data lake tables" → **Lake Formation**
- "Run Spark/Hadoop at scale, minimise cost" → **EMR** with **Spot** task nodes
- "Interactive BI dashboards" → **QuickSight**

________________________________________________________________________________

## Machine Learning and AI Services

**The problem:** a logistics company wants to read scanned delivery receipts, a bank wants to flag negative customer emails, and a news app wants to add audio versions of articles. Hiring ML teams for each would take years; AWS offers **pre-trained AI services** you call with an API.

| Service | Does | Typical question wording |
|---|---|---|
| **Amazon Rekognition** | Image and video analysis: objects, faces, text, celebrities, **unsafe content moderation**, PPE detection | "Detect inappropriate images uploaded by users" |
| **Amazon Textract** | Extract **text, forms and tables** from scanned documents | "Extract data from scanned invoices / forms" |
| **Amazon Comprehend** | NLP: **sentiment**, entities, key phrases, language, **PII detection**. **Comprehend Medical** for clinical text | "Analyse customer reviews for sentiment" |
| **Amazon Transcribe** | **Speech to text**, with speaker labels and PII redaction | "Convert call-centre recordings to text" |
| **Amazon Polly** | **Text to speech** | "Read articles aloud" |
| **Amazon Translate** | Language translation | "Translate product descriptions into Hindi and Tamil" |
| **Amazon Lex** | **Chatbots** with voice and text (the technology behind Alexa) | "Build a conversational interface / IVR" |
| **Amazon Personalize** | Real-time **recommendations** | "Recommend products based on browsing history" |
| **Amazon SageMaker AI** | Build, train and deploy **your own** ML models | "Data scientists need to train custom models" |
| **Amazon Bedrock** | **Generative AI**: foundation models from Anthropic, Amazon, Meta, Mistral and others through one API, plus knowledge bases (RAG), agents and guardrails | "Add a generative AI assistant using a foundation model without managing infrastructure" |

> **2026 notes:** **Amazon Forecast** (closed to new customers 2024) and **Amazon Fraud Detector** (closed November 2025) no longer take new customers; **Amazon Kendra** (ML-powered enterprise search) is in maintenance. Older questions still use them: Forecast for "time-series forecasting", Fraud Detector for "detect online fraud", Kendra for "intelligent search over company documents".

### Exam traps

- "Pre-trained, no ML expertise, least effort" → pick the matching **AI service**, not SageMaker
- "Custom model trained on our own data by data scientists" → **SageMaker AI**
- "Detect PII in text" → **Comprehend**; "in S3 at scale" → **Macie**
- "Generative AI with foundation models, serverless" → **Bedrock**

________________________________________________________________________________

# Part 8: Resilience and Disaster Recovery (Domain 2, 26%)

Designing systems that keep working when servers, AZs or whole Regions fail, and choosing a recovery strategy the business can afford.

## Designing for High Availability

**The problem:** on 28 February 2017, an engineer debugging S3's billing system in `us-east-1` mistyped a command and removed far more servers than intended. S3 in that Region was down for about four hours, and with it thousands of websites and apps that kept everything in one Region. Failures aren't rare events to plan around; they're normal events to design for.

### Principles

1. **No single points of failure.** Every tier has at least two of everything, in **at least two AZs**.
2. **Stateless application tier.** Sessions and uploaded files live in ElastiCache, DynamoDB, S3 or EFS, never on one server's disk. Then any server can die, and Auto Scaling just replaces it.
3. **Health checks everywhere.** The load balancer stops sending traffic to failed targets; the Auto Scaling group replaces them; Route 53 stops sending users to a failed Region.
4. **Loose coupling.** Queues and events between components (Part 7), so one slow part doesn't stall everything.
5. **Retries with exponential backoff and jitter**, plus timeouts, so temporary errors heal themselves without a stampede of retries.
6. **Static stability.** Pre-provision enough capacity in each AZ that losing one AZ doesn't require launching new resources during the crisis (when everyone else is launching too).

### A highly available three-tier web application

| Tier | Highly available design |
|---|---|
| DNS | **Route 53** (100% SLA) with health checks |
| Edge | **CloudFront** for static content, **WAF** in front |
| Load balancing | **ALB** across 2–3 AZs |
| Application | **Auto Scaling group** across the same AZs, min ≥ 2, ELB health checks |
| Sessions | **ElastiCache** (Multi-AZ) or **DynamoDB** |
| Database | **RDS Multi-AZ** or **Aurora** with replicas in other AZs |
| Files | **S3** or **EFS** (Regional) |
| Outbound internet | **NAT gateway in each AZ** |

### Exam traps

- "Highly available" without "multi-Region" → **Multi-AZ** across at least two AZs is enough
- "Users lose their sessions when an instance is terminated" → store sessions in **ElastiCache or DynamoDB**
- "Single EC2 instance runs the whole app" → **ALB + Auto Scaling group across multiple AZs**
- "Database is a single point of failure" → **RDS Multi-AZ** / Aurora replicas

________________________________________________________________________________

## Disaster Recovery Strategies

**The problem:** in March 2021, a fire destroyed one of OVHcloud's data centres in Strasbourg. Some customers kept their backups in the same building and lost everything; others had copies elsewhere and were back within hours. Disaster recovery is decided before the disaster, by two numbers and a budget.

**The two numbers** (from the CLF notes):

- **RTO (Recovery Time Objective):** how long you can be **down**.
- **RPO (Recovery Point Objective):** how much **data** (measured in time) you can lose.

### The four strategies

| Strategy | What runs in the DR Region before a disaster | RTO | RPO | Cost |
|---|---|---|---|---|
| **Backup and restore** | Nothing but **backups** (snapshots, AMIs, S3 copies) | **Hours** | Hours (since last backup) | **$** |
| **Pilot light** | **Core data is live-replicated** (database replica); servers are *off* or not yet created (AMIs and templates ready) | **Tens of minutes** | Minutes | **$$** |
| **Warm standby** | A **scaled-down but fully working** copy of the whole system, taking no (or little) traffic | **Minutes** | Seconds to minutes | **$$$** |
| **Multi-site active-active** | A **full-size** copy **serving live traffic** | **Near zero** | Near zero | **$$$$** |

**How to tell pilot light from warm standby:** in pilot light, the app servers *aren't running* (just the data layer is). In warm standby, *everything* runs, just smaller, so it could handle some traffic immediately.

**Everyday comparison:** backup and restore is keeping photocopies of your documents at a relative's house. Pilot light is a second flat with the gas connected but no furniture. Warm standby is a furnished second flat with one bed made. Active-active is living in two flats at once.

### AWS services for each piece

| Need | Service |
|---|---|
| Copy backups to another Region / account | **AWS Backup** cross-Region and cross-account copies |
| Keep data replicated continuously | **S3 Cross-Region Replication**, **Aurora Global Database**, **DynamoDB global tables**, RDS **cross-Region read replicas**, **EFS Replication** |
| Recreate infrastructure quickly | **CloudFormation** templates, **AMIs copied** to the DR Region |
| Replicate whole servers (on-premises or EC2) | **AWS Elastic Disaster Recovery (DRS)**: continuous block-level replication to a low-cost staging area; launch recovery instances in minutes (RPO seconds, RTO minutes) |
| Send users to the DR Region | **Route 53 failover routing** with health checks, or **Global Accelerator** |

### Exam traps

- "Lowest cost DR, RTO of hours is acceptable" → **backup and restore**
- "Database replicated; servers launched only during a disaster" → **pilot light**
- "Scaled-down, fully functional copy always running; RTO of minutes" → **warm standby**
- "Zero downtime, zero data loss, cost no object" → **multi-site active-active**
- "Replicate on-premises servers to AWS for DR with RPO of seconds" → **AWS Elastic Disaster Recovery**
- "Automatically redirect users to the DR site" → **Route 53 failover routing**

________________________________________________________________________________

## Multi-Region Architectures

**The problem:** on 20 October 2025, a DNS problem affecting DynamoDB's endpoint in `us-east-1` cascaded into a long outage across many AWS services in that Region, taking down apps from games to banks and smart doorbells. Companies running only in `us-east-1` could do nothing but wait. Multi-AZ protects against a data-centre failure; only **multi-Region** protects against a Regional one.

### Why go multi-Region

- **Disaster recovery** from a Region-wide failure.
- **Latency:** serve users from a Region near them.
- **Data residency:** keep EU users' data in the EU, Indian users' data in India.

### Active-passive vs active-active

| | **Active-passive** | **Active-active** |
|---|---|---|
| Traffic | One Region serves; the other waits | Both serve users |
| Routing | **Route 53 failover** | **Route 53 latency-based** or geolocation, or **Global Accelerator** |
| Data | One writer Region, replicas elsewhere | Every Region writes: **DynamoDB global tables**, Aurora DSQL; or each user's data "lives" in one Region |
| Complexity | Moderate | High: write conflicts, data consistency, testing |

### Data replication options by service

| Service | Multi-Region option |
|---|---|
| S3 | Cross-Region Replication (+ RTC); **Multi-Region Access Points** give one global endpoint |
| DynamoDB | **Global tables** (multi-active) |
| Aurora | **Global Database** (one writer, fast failover; write forwarding from secondaries) |
| RDS | Cross-Region read replicas |
| ElastiCache | Global Datastore (Valkey/Redis OSS) |
| EBS / AMIs | Snapshot and AMI copies |
| Secrets Manager / KMS | Replicated secrets / multi-Region keys |

**Practise the failover.** **Route 53 Application Recovery Controller** provides readiness checks and highly reliable routing controls to fail over on command; **AWS Fault Injection Service** runs controlled experiments (stop instances, break an AZ) to prove the design works. Netflix made this famous with Chaos Monkey, which randomly kills production instances so engineers build systems that survive it.

### Exam traps

- "Survive the failure of an entire Region" → **multi-Region** design (Multi-AZ isn't enough)
- "Users worldwide need low-latency reads *and* writes" → **DynamoDB global tables**
- "Global relational database with a single writer and fast cross-Region failover" → **Aurora Global Database**
- "One endpoint for S3 data replicated across Regions" → **S3 Multi-Region Access Points**
- "Test resilience by injecting failures" → **AWS Fault Injection Service**

________________________________________________________________________________

## Scaling Patterns: Caching, Read Replicas, Queues and Sharding

**The problem:** a news site's traffic triples on election results day. Which part breaks first? Usually the database. Scaling the web tier is easy (more instances); scaling state is where design matters.

| Pattern | Use when | AWS implementation |
|---|---|---|
| **Scale out the stateless tier** | More web/app requests | Auto Scaling group behind an ALB; Lambda; Fargate |
| **Cache at the edge** | Same content requested by many users | **CloudFront** |
| **Cache in front of the database** | Same queries repeated | **ElastiCache**, **DAX**, API Gateway caching |
| **Read replicas** | Read-heavy database | RDS read replicas, Aurora Replicas (reader endpoint) |
| **Queue the writes** | Write spikes; work can be processed a little later | **SQS** in front of workers |
| **Partition / shard** | Data or writes too big for one node | **DynamoDB** (automatic partitioning), Aurora Limitless Database, ElastiCache cluster mode, Kinesis shards |
| **Purpose-built stores** | One database doing too many jobs | Move search to OpenSearch, analytics to Redshift, sessions to ElastiCache |
| **Scale up** (bigger instance) | Quick fix, short term | Change instance class. Has a ceiling, and often needs a restart |

**Vertical vs horizontal:** scaling **up** (vertical) means a bigger machine: simple, but limited and usually involves downtime. Scaling **out** (horizontal) means more machines: needs a stateless design, but has no practical ceiling. Exam answers almost always prefer horizontal.

### Exam traps

- "Database CPU is high because of repeated read queries" → **ElastiCache** (or read replicas)
- "Read traffic is growing; writes are steady" → **read replicas**
- "Write spikes overwhelm the database; slight delay acceptable" → **SQS** buffer + workers
- "Static content slow for global users and loads the origin" → **CloudFront**
- "Scale with no upper limit and no downtime" → **horizontal scaling**

________________________________________________________________________________

## Automating Infrastructure: CloudFormation, Systems Manager and Config Remediation

**The problem:** the DR Region was "set up the same way" by hand eight months ago. Since then, production got three new security groups, a parameter change and a bigger instance type. On the day of the disaster, the DR environment doesn't work. Anything built by hand drifts.

### AWS CloudFormation

- Describe infrastructure in **templates** (YAML/JSON); CloudFormation creates, updates and deletes the **stack** in the right order, and rolls back on failure.
- **Change sets** preview what an update will do before you run it.
- **StackSets** deploy the same stack to **many accounts and Regions** at once (baseline security roles, Config rules, DR environments).
- **Drift detection** shows resources someone changed by hand.
- **AWS CDK** lets you write the same infrastructure in TypeScript, Python, Java or Go; it produces CloudFormation templates.

### AWS Systems Manager

| Capability | Use |
|---|---|
| **Session Manager** | Shell access without SSH or bastions, logged |
| **Run Command** | Run a command on 500 instances at once |
| **Patch Manager** | Patch fleets on a schedule, with compliance reports |
| **Automation** | Runbooks for common tasks (create an AMI, restart a service, fix a misconfiguration) |
| **Parameter Store** | Configuration and secrets (Part 2) |
| **Inventory / Fleet Manager** | What's installed where |

### Self-healing with Config + Automation

An **AWS Config rule** detects a non-compliant resource (a security group opening port 22 to the world) and triggers a **Systems Manager Automation** runbook that fixes it, within minutes and without a human.

### Exam traps

- "Deploy identical infrastructure in multiple Regions / accounts repeatably" → **CloudFormation StackSets**
- "Preview changes before updating a stack" → **change sets**
- "Detect manual changes to stack resources" → **drift detection**
- "Patch hundreds of instances automatically" → **Systems Manager Patch Manager**
- "Automatically remediate non-compliant resources" → **AWS Config rule + SSM Automation**

________________________________________________________________________________

# Part 9: Cost Optimization (Domain 4, 20%)

The cheapest design that still meets every requirement: compute, storage, databases, data transfer, and the tools that find waste.

## Cost-Optimized Compute

**The problem:** a typical first AWS bill is dominated by EC2 instances running at 8% CPU, 24 hours a day, at On-Demand prices, including dev servers nobody uses at night. Compute is usually the biggest line on the bill and the easiest to cut.

### The levers, in the order to pull them

1. **Turn off what isn't used.** Dev and test environments run about 50 hours a week, not 168. Schedule them off at night and weekends (the **Instance Scheduler on AWS** solution, or Auto Scaling scheduled actions). That's roughly a 70% saving on those instances.
2. **Rightsize.** **AWS Compute Optimizer** analyses CloudWatch metrics and recommends smaller instance types, EBS volumes, Lambda memory sizes and ECS task sizes.
3. **Use Graviton.** ARM-based Graviton instances usually cost less for the same work if your software runs on ARM (most Linux, Java, Node.js, Python and containers do).
4. **Match capacity to demand.** Auto Scaling, so you don't pay for peak capacity all day.
5. **Commit for the steady baseline.** **Savings Plans** or **Reserved Instances** for the always-on part.
6. **Spot for flexible work.** Batch, CI/CD, rendering, stateless web tiers in a mixed instances group: up to 90% off.
7. **Pick the right model.** Spiky and event-driven → **Lambda**; steady high-volume → containers or EC2 with Savings Plans.

### Choosing commitments

| Situation | Best fit |
|---|---|
| Steady usage, may change instance family, Region, or move to Fargate/Lambda | **Compute Savings Plans** |
| Steady usage, will stay on one instance family in one Region, maximum discount | **EC2 Instance Savings Plans** or **Standard RIs** |
| Steady RDS, ElastiCache, Redshift or OpenSearch | **Reserved Instances / reserved nodes** for that service |
| Short-lived, unpredictable | **On-Demand** |
| Can be interrupted | **Spot** |

**Payment options:** all upfront gives the biggest discount, then partial upfront, then no upfront. 3 years saves more than 1 year.

### Exam traps

- "Most cost-effective for a steady 24/7 workload for the next 3 years" → **3-year Savings Plan or RI** (all upfront is cheapest)
- "Fault-tolerant batch processing, lowest cost" → **Spot Instances**
- "Instances are consistently underutilised" → **rightsize** (Compute Optimizer)
- "Dev environments only used during business hours" → **stop them outside business hours**
- "Mixed baseline + spiky load" → **Savings Plans for the baseline + On-Demand/Spot via Auto Scaling for the peaks**

________________________________________________________________________________

## Cost-Optimized Storage

**The problem:** storage grows quietly. Logs nobody reads, snapshots of instances deleted two years ago, unattached volumes, and petabytes of "might need it someday" data in S3 Standard. Unlike compute, nobody turns storage off at night.

### S3

- **Lifecycle rules** move data down the storage classes as it ages, and **expire** what you don't need (Part 5).
- **S3 Intelligent-Tiering** for data with unknown or changing access: no retrieval fees, automatic savings.
- **Abort incomplete multipart uploads** and expire **old versions** in versioned buckets.
- **S3 Storage Lens** shows which buckets and prefixes are growing and how they're used.
- **Compress** data and use columnar formats (Parquet) for analytics.
- **Requester Pays** when others download your large public datasets.

### EBS

- Move **gp2 → gp3**: about 20% cheaper per GB, and you pay only for the IOPS you need.
- **Delete unattached volumes** (Trusted Advisor and Compute Optimizer flag them).
- **Snapshot hygiene:** Data Lifecycle Manager retention rules; move old snapshots to the **archive tier**.
- Use **st1 or sc1** for large sequential or cold data instead of SSD.

### File storage

- **EFS lifecycle management** to Infrequent Access and Archive classes.
- **EFS One Zone** or **FSx single-AZ** for data that doesn't need multi-AZ (dev, easily recreated data).
- **FSx for Lustre scratch** for short-lived HPC jobs.

### Exam traps

- "Unknown access patterns, minimise cost without operational overhead" → **S3 Intelligent-Tiering**
- "Data rarely accessed after 90 days, must be kept 7 years" → **lifecycle rule** to Glacier classes, then expiration
- "Reduce EBS costs without changing performance" → **gp2 to gp3**
- "Large number of old EBS snapshots" → **lifecycle policies** (DLM) and **snapshot archive**
- "Reproducible data in S3, infrequent access" → **S3 One Zone-IA**

________________________________________________________________________________

## Cost-Optimized Databases

**The problem:** databases are often provisioned for peak load, Multi-AZ everywhere (even in dev), and on the most expensive engine licence, then left running unchanged for years.

| Situation | Cost-optimized choice |
|---|---|
| Relational workload that's **idle most of the time** or very spiky | **Aurora Serverless v2** (can scale to zero) |
| Steady relational workload | **Reserved Instances** for RDS / Aurora |
| Dev and test databases | **Single-AZ**, smaller instances; **stop** them when idle (RDS can stay stopped up to 7 days) |
| Read-heavy load | **ElastiCache** or read replicas before buying a bigger primary |
| I/O makes up a large share of the Aurora bill | **Aurora I/O-Optimized** |
| Commercial engine licences (Oracle, SQL Server) are expensive | Migrate to **Aurora PostgreSQL/MySQL** (DMS, Babelfish for SQL Server apps) |
| DynamoDB with unpredictable traffic | **On-demand** capacity |
| DynamoDB with steady traffic | **Provisioned + auto scaling**, plus **reserved capacity** |
| DynamoDB table where storage dominates and access is rare | **Standard-IA table class** |
| Old DynamoDB items no longer needed | **TTL** deletes them for free |
| Redshift used only during business hours | **Pause** the provisioned cluster, or use **Redshift Serverless** |
| Analytics run occasionally on S3 data | **Athena** instead of a running warehouse |

### Exam traps

- "Database used only a few hours a day, unpredictably" → **Aurora Serverless v2**
- "Lower cost of a read-heavy database with repeated queries" → **ElastiCache**
- "Reduce licensing costs of Oracle / SQL Server" → **migrate to Aurora** (DMS + SCT, or Babelfish)
- "Steady DynamoDB traffic, minimise cost" → **provisioned capacity with auto scaling** (+ reserved capacity)
- "Delete expired items without consuming write capacity" → **DynamoDB TTL**

________________________________________________________________________________

## Cost-Optimized Networking (Data Transfer)

**The problem:** data transfer charges surprise everyone. A team moves its analytics job to a different AZ from its database, and the bill grows by thousands of dollars a month from cross-AZ traffic alone. Another routes terabytes of S3 traffic through a NAT gateway and pays a processing fee on every GB.

### What costs what (typical `us-east-1` prices; they vary by Region)

| Traffic | Cost |
|---|---|
| **Into AWS from the internet** | **Free** |
| Within the **same AZ** using private IPs | **Free** |
| **Between AZs** in a Region | About **USD 0.01/GB in each direction** |
| **Between Regions** | About USD 0.02/GB (varies by Region pair) |
| **Out to the internet** | About **USD 0.09/GB** for the first tiers (the first 100 GB a month is free) |
| AWS origin → **CloudFront** | **Free**; CloudFront → users is usually cheaper than direct internet egress |
| Through a **NAT gateway** | Hourly charge + **about USD 0.045/GB processed** |
| **Gateway endpoint** (S3, DynamoDB) | **Free** |
| **Interface endpoint** | Hourly per AZ + a small per-GB charge |
| **Direct Connect** data out | Lower per GB than internet egress |
| **Public IPv4 address** | About USD 0.005/hour each (since February 2024) |

### Design moves that save money

- Use **S3 and DynamoDB gateway endpoints** so that traffic skips the NAT gateway.
- Serve content through **CloudFront** instead of straight from S3 or EC2.
- Keep chatty components in the **same AZ** when high availability allows it (for example, batch jobs reading a replica in their own AZ).
- Use **private IPs**, not public or Elastic IPs, for traffic inside AWS.
- For heavy, steady hybrid traffic, **Direct Connect** lowers the per-GB cost.
- Compare **VPC peering** (no hourly charge) with **Transit Gateway** (per-attachment and per-GB charges) when only a few VPCs need connecting.
- Compress data before sending it.

### Exam traps

- "Reduce costs of EC2 instances in private subnets downloading from S3" → **S3 gateway endpoint** (free; skips NAT charges)
- "Reduce data transfer out costs for static content" → **CloudFront**
- "Lowest-cost connectivity between two VPCs" → **VPC peering** (vs Transit Gateway)
- "High cross-AZ data transfer charges" → co-locate components in the same AZ where availability allows, or reduce chatty traffic
- "Large, steady data transfer between on-premises and AWS" → **Direct Connect** (lower per-GB pricing)

________________________________________________________________________________

## Cost Visibility and Governance Tools

**The problem:** "The bill went up 40% this month. Why?" Without tags, budgets and anomaly alerts, finding out takes days of digging, and by then another month has been spent.

| Tool | Does | Use when |
|---|---|---|
| **AWS Cost Explorer** | Visualise and filter spend over time; **forecast**; Savings Plans and RI **recommendations**; rightsizing suggestions | "Where is the money going?" |
| **AWS Budgets** | Alerts when actual or forecast cost/usage crosses a threshold; **budget actions** can apply an IAM policy or SCP, or stop EC2/RDS instances | "Warn me (or act) before we overspend" |
| **AWS Cost Anomaly Detection** | Machine learning spots **unusual spend** and alerts you | "Tell me the day a runaway resource starts, not at month end" |
| **Cost allocation tags** | Tags such as `project`, `team`, `env` appear in billing data, *after you activate them* in the Billing console | "Charge each team for what it uses" |
| **Data Exports / Cost and Usage Report (CUR)** | The most detailed billing data, delivered to S3; query with Athena, visualise with QuickSight | Custom chargeback and FinOps analysis |
| **AWS Compute Optimizer** | Rightsizing recommendations for EC2, Auto Scaling groups, EBS, Lambda, ECS on Fargate, RDS | "Which resources are oversized?" |
| **Cost Optimization Hub** | Collects savings recommendations across accounts and Regions in one place, ranked by savings | "What should we do first?" |
| **AWS Trusted Advisor** | Checks for idle resources, unattached volumes, underused reservations, plus security and limits | Quick wins |
| **AWS Pricing Calculator** | Estimates the cost of a design *before* building it | Planning |
| **AWS Organizations consolidated billing** | One bill; usage pooled for **volume discounts**; RIs and Savings Plans **shared across accounts** | Multi-account companies |

### Exam traps

- "Alert when forecast spend exceeds the budget" → **AWS Budgets**
- "Automatically stop resources or restrict permissions when a budget is exceeded" → **Budgets actions**
- "Detect unusual spending patterns automatically" → **Cost Anomaly Detection**
- "Break down costs by department / project" → **cost allocation tags** (activated) + Cost Explorer or CUR
- "Most detailed billing data for custom analysis" → **CUR / Data Exports** to S3 + Athena
- "Recommendations to reduce instance sizes" → **Compute Optimizer**
- "Share RI discounts across accounts" → **consolidated billing** in Organizations

________________________________________________________________________________

# Part 10: Last-Week Revision Sheet

Everything above, compressed for the final days. Read this daily in exam week.

## Which Service? Keyword Lookup

| If the question says... | Think |
|---|---|
| Temporary credentials, no access keys, EC2/Lambda needs AWS access | **IAM role** |
| Employees sign in with corporate credentials to many accounts | **IAM Identity Center** + corporate IdP |
| Customer sign-up / sign-in for a mobile app | **Cognito user pools** |
| App users need temporary AWS credentials | **Cognito identity pools** |
| Restrict all accounts in an organization | **SCP** |
| Multi-account setup with guardrails, quickly | **Control Tower** |
| Share subnets / Transit Gateway with other accounts | **AWS RAM** |
| Encrypt with keys we control, audit key use | **KMS customer managed key** |
| Single-tenant HSM, exclusive control | **CloudHSM** |
| Automatic database password rotation | **Secrets Manager** |
| Free TLS certificates, auto-renewed | **ACM** (us-east-1 for CloudFront) |
| SQL injection, XSS, rate limiting per IP | **WAF** |
| DDoS with 24/7 response team and cost protection | **Shield Advanced** |
| Filter outbound traffic by domain name | **Network Firewall** |
| Detect compromised instances / unusual API calls | **GuardDuty** |
| Vulnerability scanning of EC2, containers, Lambda | **Inspector** |
| Find PII in S3 | **Macie** |
| Who made this API call? | **CloudTrail** |
| Resource configuration history and compliance | **AWS Config** |
| Private access to S3/DynamoDB, free | **Gateway endpoint** |
| Private access to other AWS services, or S3 from on-premises | **Interface endpoint (PrivateLink)** |
| Expose a service privately to many VPCs | **PrivateLink** (NLB + endpoint service) |
| Connect many VPCs and on-premises, transitively | **Transit Gateway** |
| Quick, encrypted connection to on-premises over the internet | **Site-to-Site VPN** |
| Dedicated, consistent, private connection | **Direct Connect** |
| Zone apex record pointing at an AWS resource | **Route 53 alias** |
| Lowest-latency Region per user | **Route 53 latency routing** |
| Country-based content rules | **Route 53 geolocation** |
| Private S3 content through a CDN | **CloudFront + OAC** |
| Static anycast IPs, UDP, fast regional failover | **Global Accelerator** |
| Path/host-based routing, Lambda targets | **ALB** |
| Static IP, millions of requests/s, TCP/UDP | **NLB** |
| Third-party firewall appliances | **Gateway Load Balancer** |
| Containers without managing servers | **Fargate** |
| Existing Kubernetes | **EKS** |
| Event-driven code under 15 minutes | **Lambda** |
| Lots of batch jobs, Spot, automatic provisioning | **AWS Batch** |
| Lowest latency between instances (HPC) | **Cluster placement group** + EFA |
| Interruptible work, lowest cost | **Spot** |
| BYOL per physical core | **Dedicated Hosts** |
| Shared Linux file system across AZs | **EFS** |
| Windows file share with AD | **FSx for Windows File Server** |
| HPC file system linked to S3 | **FSx for Lustre** |
| NFS/SMB on premises backed by S3 | **S3 File Gateway** |
| Replace physical tapes | **Tape Gateway** |
| Online migration of files to S3/EFS/FSx | **DataSync** |
| SFTP into S3 | **Transfer Family** |
| Unknown access patterns in S3 | **S3 Intelligent-Tiering** |
| Archive, millisecond retrieval, quarterly access | **S3 Glacier Instant Retrieval** |
| Cheapest archive, 12–48 h retrieval OK | **S3 Glacier Deep Archive** |
| WORM, nobody can delete | **S3 Object Lock (compliance mode)** |
| Central, immutable backups across services | **AWS Backup** (+ Vault Lock) |
| Relational, automatic failover | **RDS Multi-AZ** / Aurora |
| Read scaling for relational | **Read replicas** |
| Relational, unpredictable or intermittent load | **Aurora Serverless v2** |
| Global relational DB, RPO ~1 s | **Aurora Global Database** |
| Serverless NoSQL, any scale | **DynamoDB** |
| Microsecond DynamoDB reads | **DAX** |
| Multi-Region, multi-active NoSQL | **DynamoDB global tables** |
| Sub-millisecond cache, sessions, leaderboards | **ElastiCache (Valkey/Redis OSS)** |
| Data warehouse | **Redshift** |
| SQL on files in S3, serverless | **Athena** |
| Serverless ETL and data catalogue | **Glue** |
| Fine-grained data lake permissions | **Lake Formation** |
| Graph / MongoDB / Cassandra | **Neptune / DocumentDB / Keyspaces** |
| Database migration with minimal downtime | **DMS** (+ SCT for different engines) |
| Decouple, buffer, absorb spikes | **SQS** |
| Order and exactly-once processing | **SQS FIFO** |
| One message to many subscribers | **SNS** (fan-out with SQS) |
| React to AWS service or SaaS events; content-based routing | **EventBridge** |
| Workflow with retries, human approval | **Step Functions** |
| Migrate ActiveMQ / RabbitMQ apps unchanged | **Amazon MQ** |
| Real-time stream, multiple consumers, replay | **Kinesis Data Streams** |
| Load streaming data into S3/Redshift/OpenSearch, no code | **Data Firehose** |
| Existing Kafka | **MSK** |
| Server replication for DR, RPO in seconds | **Elastic Disaster Recovery** |
| Same stack in many accounts/Regions | **CloudFormation StackSets** |
| Rightsizing recommendations | **Compute Optimizer** |
| Alert or act on budget thresholds | **AWS Budgets** |
| Unusual spend detection | **Cost Anomaly Detection** |

________________________________________________________________________________

## Architecture Patterns to Recognise

Most questions are variations of these designs. Learn to see them in a paragraph of text.

1. **Highly available web app:** Route 53 → CloudFront (+ WAF) → ALB across 2–3 AZs → Auto Scaling group → Aurora / RDS Multi-AZ; sessions in ElastiCache; NAT gateway per AZ.
2. **Serverless API:** API Gateway → Lambda → DynamoDB; Cognito for auth; static frontend on S3 + CloudFront (OAC).
3. **Static website:** S3 (private) + CloudFront with OAC + ACM certificate in us-east-1 + Route 53 alias.
4. **Upload processing:** S3 upload → event → SQS → Lambda (or EC2 workers scaling on backlog) → results to S3/DynamoDB; DLQ for failures.
5. **Fan-out:** producer → SNS topic → several SQS queues → independent consumers (or EventBridge rules → targets).
6. **Long workflow with human step:** Step Functions Standard orchestrating Lambda/ECS tasks, with a callback task token for approval.
7. **Streaming analytics:** producers → Kinesis Data Streams → Lambda / Managed Flink (real-time) and Firehose → S3 (Parquet) → Athena / Redshift → QuickSight.
8. **Data lake:** sources → S3 raw → Glue crawler + Data Catalog → Glue ETL to Parquet → Lake Formation permissions → Athena / Redshift Spectrum / EMR.
9. **Private access to AWS services:** private subnets with gateway endpoints (S3, DynamoDB) and interface endpoints (everything else); no NAT needed for AWS traffic.
10. **Hybrid network:** on-premises → Direct Connect (primary) + Site-to-Site VPN (backup) → Transit Gateway → many VPCs; Route 53 Resolver endpoints for DNS both ways.
11. **Multi-account landing zone:** Control Tower; OUs for security, infrastructure, workloads; SCPs; IAM Identity Center; central log archive account with organization CloudTrail.
12. **Pilot-light DR:** Aurora Global Database or cross-Region replica live; AMIs and CloudFormation templates ready in the DR Region; Route 53 failover; scale up on disaster.
13. **Lambda with a relational database:** Lambda (in VPC) → RDS Proxy → RDS/Aurora; credentials in Secrets Manager.
14. **Spot-heavy batch:** AWS Batch or an Auto Scaling group with a mixed instances policy; checkpoints to S3; SQS for job distribution.

________________________________________________________________________________

## Commonly Confused Services

| These two... | The difference |
|---|---|
| **Multi-AZ** vs **read replica** | Multi-AZ = automatic failover (HA). Replica = read scaling, async, manual promotion |
| **Security group** vs **NACL** | SG: stateful, allow only, instance level. NACL: stateless, allow + deny, subnet level |
| **Gateway** vs **interface endpoint** | Gateway: S3/DynamoDB only, route table, free, not from on-premises. Interface: ENI, most services, paid, reachable from on-premises |
| **VPC peering** vs **Transit Gateway** | Peering: 1:1, not transitive, no hourly fee. TGW: hub, transitive, per-attachment and per-GB fees |
| **CloudFront** vs **Global Accelerator** | CloudFront caches HTTP content. GA gives static anycast IPs for TCP/UDP, no caching |
| **CloudFront** vs **S3 Transfer Acceleration** | CloudFront: cached delivery to many users. Transfer Acceleration: fast uploads/downloads to one bucket |
| **ALB** vs **NLB** | ALB: layer 7 routing rules. NLB: layer 4, static IPs, extreme performance |
| **SQS** vs **SNS** | SQS: queue, one consumer per message, pull. SNS: pub/sub, many subscribers, push |
| **SNS** vs **EventBridge** | SNS: high-throughput fan-out, SMS/email/push. EventBridge: content-based routing, AWS and SaaS events, schedules |
| **Kinesis Data Streams** vs **Firehose** | Streams: real-time, custom consumers, replay. Firehose: managed delivery to destinations, near real-time, no replay |
| **EBS** vs **EFS** vs **S3** | EBS: block, one instance, one AZ. EFS: shared Linux files across AZs. S3: objects over HTTP |
| **EFS** vs **FSx for Windows** | EFS: Linux/NFS. FSx for Windows: SMB + Active Directory |
| **ElastiCache** vs **DAX** | ElastiCache: any database, code changes. DAX: DynamoDB only, same API |
| **Secrets Manager** vs **Parameter Store** | Secrets Manager: rotation, replication, paid. Parameter Store: config + SecureString, free tier, no rotation |
| **KMS** vs **CloudHSM** | KMS: managed, multi-tenant, integrated. CloudHSM: single-tenant, you alone control keys |
| **CloudTrail** vs **Config** | CloudTrail: who did what (API calls). Config: what a resource looked like over time, compliance |
| **GuardDuty** vs **Inspector** | GuardDuty: threats and suspicious activity. Inspector: software vulnerabilities |
| **Pilot light** vs **warm standby** | Pilot light: data live, servers off. Warm standby: everything running, scaled down |
| **Savings Plans** vs **Reserved Instances** | Compute SP: flexible across families/Regions/Fargate/Lambda. RIs: tied to instance attributes; also for RDS etc. |
| **Spread** vs **partition** vs **cluster placement** | Spread: separate racks, few instances. Partition: groups of racks for big distributed systems. Cluster: same rack area, lowest latency |
| **Athena** vs **Redshift** | Athena: serverless SQL on S3, ad hoc. Redshift: warehouse for frequent, complex BI |
| **AD Connector** vs **Managed Microsoft AD** | AD Connector: proxy to on-premises AD. Managed AD: real AD in AWS, trusts possible |
| **Cognito user pools** vs **identity pools** | User pools: sign-in, JWTs. Identity pools: temporary AWS credentials |
| **Storage Gateway** vs **DataSync** | Storage Gateway: ongoing hybrid access with a local cache. DataSync: moving/syncing data |

________________________________________________________________________________

## Numbers to Remember

| Item | Number |
|---|---|
| Reserved IPs per subnet | **5** |
| VPC CIDR size | **/16 to /28** |
| Site-to-Site VPN tunnel bandwidth | **~1.25 Gbps** per tunnel, 2 tunnels per connection |
| Lambda max duration / memory / `/tmp` | **15 min / 10,240 MB / 10 GB** |
| Lambda payload sync / async | **6 MB / 1 MB** (async was 256 KB before Oct 2025) |
| Lambda default concurrency per Region | **1,000** |
| API Gateway integration timeout | **29 seconds** (default) |
| SQS visibility timeout | Default **30 s**, max **12 h** |
| SQS retention | Default **4 days**, max **14 days** |
| SQS long polling wait | Up to **20 s** |
| SQS max message size | **1 MiB** (256 KB in older questions) |
| SQS FIFO throughput | **300 msg/s**, **3,000** with batching |
| Kinesis shard (provisioned) | **1 MB/s or 1,000 records/s in, 2 MB/s out** |
| Kinesis retention | **24 h** default, up to **365 days** |
| Step Functions Standard / Express max duration | **1 year / 5 minutes** |
| S3 durability | **11 nines** |
| S3 request rate per prefix | **3,500 writes / 5,500 reads per second** |
| S3 single PUT / multipart recommended / max object | **5 GB / >100 MB / 5 TB** (50 TB since Dec 2025) |
| S3 Standard-IA / One Zone-IA minimum duration | **30 days** |
| S3 Glacier Instant / Flexible minimum duration | **90 days** |
| S3 Glacier Deep Archive minimum duration | **180 days** |
| Glacier Flexible retrieval | Expedited **1–5 min**, standard **3–5 h**, bulk **5–12 h** |
| Glacier Deep Archive retrieval | Standard **≤12 h**, bulk **≤48 h** |
| S3 RTC replication SLA | **15 minutes** |
| gp3 baseline | **3,000 IOPS, 125 MiB/s** (exam max 16,000 IOPS) |
| io2 Block Express max IOPS | **256,000** |
| EBS Multi-Attach | io1/io2, up to **16** instances, same AZ |
| Spot interruption notice | **2 minutes** |
| Spread placement group | Max **7** instances per AZ |
| RDS automated backup retention | **1–35 days** |
| RDS read replicas (MySQL/PostgreSQL/MariaDB) | Up to **15** |
| Aurora storage copies | **6 copies across 3 AZs** |
| Aurora Replicas | Up to **15**; failover typically **<30 s** |
| Aurora Global Database | Replication lag **<1 s**, failover about **1 minute** |
| DynamoDB max item size | **400 KB** |
| DynamoDB PITR window | Up to **35 days** |
| DynamoDB Streams retention | **24 hours** |
| CloudTrail Event history | **90 days** |
| Inter-AZ data transfer | About **USD 0.01/GB each way** |

________________________________________________________________________________

## Retired and Renamed Services (2026 Check)

Exam questions were written before these changes. Answer the exam with the old name or service, but know the current situation.

| Service in older questions | Status in December 2026 | What to use now |
|---|---|---|
| **Snowball Edge / Snowcone / Snowmobile** | Snowmobile retired 2024; Snowcone discontinued; Snowball Edge closed to new customers Nov 2025 | DataSync, Direct Connect, Data Transfer Terminal |
| **Amazon Glacier (vaults, Vault Lock)** | Original vault service closed to new customers Dec 2025 | S3 Glacier storage classes; S3 Object Lock |
| **Kinesis Data Analytics** | Renamed Managed Service for Apache Flink (2023); the SQL version shut down Jan 2026 | Managed Service for Apache Flink |
| **Kinesis Data Firehose** | Renamed **Amazon Data Firehose** (2024) | Same service |
| **AWS App Runner** | Closed to new customers April 2026 | Amazon ECS Express Mode |
| **Amazon QLDB** | End of support July 2025 | Aurora PostgreSQL (with audit history) |
| **Timestream for LiveAnalytics** | Closed to new customers June 2025 | Timestream for InfluxDB |
| **Amazon QuickSight** | Now **Quick Sight**, part of Amazon Quick | Same capability |
| **Amazon Forecast / Fraud Detector** | Closed to new customers (2024 / 2025) | SageMaker-based solutions |
| **Amazon Kendra** | In maintenance | Bedrock Knowledge Bases for new search/RAG |
| **Origin Access Identity (OAI)** | Legacy | Origin Access Control (OAC) |
| **Launch configurations** | Deprecated | Launch templates |
| **AWS Single Sign-On** | Renamed IAM Identity Center | Same service |
| **Security Hub** | Original features renamed Security Hub CSPM (2025) | Security Hub |
| **AWS Fault Injection Simulator** | Renamed AWS Fault Injection Service | Same service |
| **SQS 256 KB limit / Lambda async 256 KB** | Raised to 1 MiB / 1 MB (2025) | Same services |
| **S3 5 TB object limit** | Raised to 50 TB (Dec 2025) | Same service |
| **gp3 16,000 IOPS limit** | Raised to 80,000 IOPS (Sept 2025) | Same service |

________________________________________________________________________________

## Exam-Day Strategy

**Time:** 130 minutes for 65 questions is 2 minutes each. Aim to finish the first pass in about 95 minutes, leaving 35 for flagged questions.

1. **Read the last sentence first.** Find the qualifier: cost, overhead, security, availability, performance.
2. **Underline numbers and absolutes:** RTO/RPO, "milliseconds", "without code changes", "must not use the internet", "once a year".
3. **Eliminate fast.** Anything that breaks a requirement or a hard limit goes first.
4. **Prefer managed and native** when the qualifier is operational overhead; prefer **cheaper storage classes and commitments** when it's cost; prefer **Multi-AZ** (or multi-Region if stated) when it's availability.
5. **Flag and move on** after 2 minutes. Don't let one question eat five.
6. **Multiple response:** the question tells you how many to pick. Each choice must be correct on its own.
7. **Never leave a blank.** No penalty for guessing.
8. **Change answers only for a reason** (you misread a requirement), not a feeling.

**The night before:** read the keyword lookup and the confused-services table once. Sleep. For an online exam, test your system and clear your desk; for a test centre, arrive 30 minutes early with matching ID.

________________________________________________________________________________

