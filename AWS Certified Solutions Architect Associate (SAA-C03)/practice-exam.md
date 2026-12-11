# SAA-C03 Practice Exam

> 65 questions · 130 minutes · written to match the real exam's style and domain weights
> Study notes: [study-guide.md](study-guide.md)

**How to take it**

1. Set a 130-minute timer. No notes, no searching.
2. Write your answers on paper, 1 to 65. For "Choose TWO", write both letters.
3. When time is up, mark yourself with the answer key at the bottom. Then open each **Show answer** for the ones you got wrong, and read the linked section in the notes.
4. A "Choose TWO" question counts only if both letters are right, just like the real exam.

| Score | What it means |
|---|---|
| 52–65 (80%+) | Ready. Do the official AWS practice set, then book the exam |
| 47–51 (72–79%) | Close. Re-read your weakest domain and retake in 3 days |
| Below 47 | Go back through the Parts for your weakest domain first |

**Questions per domain** (same weights as the real exam):

| Domain | Questions | Question numbers |
|---|---|---|
| 1. Design Secure Architectures | 20 | 1, 5, 8, 11, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 47, 51, 54, 58, 62, 65 |
| 2. Design Resilient Architectures | 17 | 3, 6, 10, 14, 18, 21, 24, 28, 31, 34, 38, 42, 46, 48, 52, 56, 60 |
| 3. Design High-Performing Architectures | 15 | 2, 7, 12, 17, 22, 27, 32, 37, 41, 45, 49, 53, 57, 61, 64 |
| 4. Design Cost-Optimized Architectures | 13 | 4, 9, 15, 20, 25, 30, 35, 40, 44, 50, 55, 59, 63 |

________________________________________________________________________________

### Question 1

A company runs an application on Amazon EC2 instances that reads and writes items in an Amazon DynamoDB table. A security review found the application's AWS access keys stored in a configuration file on each instance. What is the MOST secure way to give the application access to DynamoDB?

- **A.** Store the access keys in AWS Systems Manager Parameter Store as a SecureString and load them at startup.
- **B.** Encrypt the configuration file with an AWS KMS key and rotate the access keys every 90 days.
- **C.** Create an IAM role with the required DynamoDB permissions and attach it to the instances through an instance profile.
- **D.** Create an IAM user for each instance and attach a policy that allows DynamoDB access.

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 1: Design Secure Architectures

An **IAM role** attached through an instance profile gives the application **temporary credentials** that rotate automatically, with no long-term keys anywhere. Options A and B still rely on long-term access keys (just stored more carefully); D creates even more of them.

Review: [IAM Roles and AWS STS](study-guide.md#iam-roles-and-aws-sts)

</details>

________________________________________________________________________________

### Question 2

A media company runs a content-management application as Amazon ECS tasks on AWS Fargate across three Availability Zones. All tasks must read and write the same set of uploaded files, and the amount of data grows unpredictably. Which storage solution meets these requirements with the LEAST operational overhead?

- **A.** An Amazon EFS file system mounted by all tasks
- **B.** An Amazon EBS volume with Multi-Attach shared by the tasks
- **C.** An Amazon S3 bucket mounted as a local disk with a third-party tool in each task
- **D.** An Amazon FSx for Windows File Server file system

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 3: Design High-Performing Architectures

**EFS** is a shared NFS file system that works across AZs, grows automatically and mounts directly in Fargate tasks. EBS Multi-Attach is limited to io1/io2 volumes in one AZ and isn't available to Fargate. A third-party S3 mount adds tooling to maintain and isn't a true POSIX file system. FSx for Windows serves SMB to Windows workloads.

Review: [Amazon EFS](study-guide.md#amazon-efs)

</details>

________________________________________________________________________________

### Question 3

An e-commerce company's order service calls its invoicing service synchronously. During sales events, the invoicing service can't keep up, requests time out, and orders fail. Invoices can be generated a few minutes after an order is placed. Which design change will make the system MOST resilient?

- **A.** Increase the instance size of the invoicing service.
- **B.** Place an Amazon SQS queue between the order service and the invoicing service, and have the invoicing service process messages from the queue.
- **C.** Put an Application Load Balancer in front of the invoicing service.
- **D.** Use Amazon SNS to email invoice requests to the finance team.

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 2: Design Resilient Architectures

An **SQS queue** decouples the services: orders succeed even when invoicing is slow, nothing is lost, and invoicing workers can scale on the queue backlog. A bigger instance (A) still has a ceiling and keeps the services coupled. A load balancer (C) spreads load but doesn't buffer spikes. Emailing requests (D) isn't a system design.

Review: [Amazon SQS in Depth](study-guide.md#amazon-sqs-in-depth)

</details>

________________________________________________________________________________

### Question 4

A company runs a steady workload 24/7 on Amazon EC2 and expects usage to stay constant for 3 years. Over that period it plans to move some services to AWS Fargate and AWS Lambda, and to switch EC2 instance families as newer generations launch. Which purchasing option gives the LARGEST discount while allowing these changes?

- **A.** EC2 Instance Savings Plans
- **B.** Standard Reserved Instances
- **C.** Spot Instances
- **D.** Compute Savings Plans

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 4: Design Cost-Optimized Architectures

**Compute Savings Plans** apply across instance families, sizes, Regions and operating systems, **and to Fargate and Lambda**. EC2 Instance Savings Plans and Standard RIs are tied to an instance family (and don't cover Fargate or Lambda). Spot can be interrupted, so it doesn't suit a steady workload.

Review: [Cost-Optimized Compute](study-guide.md#cost-optimized-compute)

</details>

________________________________________________________________________________

### Question 5

A company's application runs in private subnets and accesses an Amazon S3 bucket through a gateway VPC endpoint. The security team requires that the bucket can't be accessed from anywhere except through this endpoint. What should a solutions architect do?

- **A.** Add a bucket policy that denies access unless the request comes from the VPC's CIDR range, using the aws:SourceIp condition key.
- **B.** Enable S3 Block Public Access on the bucket.
- **C.** Attach an endpoint policy to the gateway endpoint that allows access only to this bucket.
- **D.** Add a bucket policy that denies all access unless the aws:SourceVpce condition key matches the endpoint ID.

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 1: Design Secure Architectures

A bucket policy with **`aws:SourceVpce`** rejects any request that didn't arrive through that endpoint. `aws:SourceIp` doesn't work for requests through VPC endpoints (A). Block Public Access (B) doesn't stop authenticated users elsewhere. An endpoint policy (C) limits what the endpoint can reach, not who can reach the bucket by other paths.

Review: [VPC Endpoints and AWS PrivateLink](study-guide.md#vpc-endpoints-and-aws-privatelink)

</details>

________________________________________________________________________________

### Question 6

A stock trading application sends buy and sell orders to a processing service. Orders for the same account must be processed in the exact order they were placed, and no order may be processed twice. Which solution meets these requirements?

- **A.** An Amazon SQS FIFO queue that uses the account ID as the message group ID
- **B.** An Amazon SQS standard queue with long polling enabled
- **C.** An Amazon SNS standard topic with an AWS Lambda subscriber
- **D.** An Amazon Data Firehose stream delivering to Amazon S3

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 2: Design Resilient Architectures

**SQS FIFO** keeps strict order within a **message group** (one per account here) and provides exactly-once processing. Standard queues deliver at least once with best-effort ordering. A standard SNS topic doesn't guarantee order. Firehose delivers data to storage; it isn't a processing queue.

Review: [Amazon SQS in Depth](study-guide.md#amazon-sqs-in-depth)

</details>

________________________________________________________________________________

### Question 7

A company hosts a website's images, JavaScript and CSS files in an S3 bucket in the ap-south-1 Region. Users in North America and Europe report slow page loads. Which solution will improve load times for these users with the LEAST effort?

- **A.** Enable S3 Cross-Region Replication to buckets in us-east-1 and eu-west-1.
- **B.** Enable S3 Transfer Acceleration on the bucket.
- **C.** Serve the content through an Amazon CloudFront distribution with the S3 bucket as the origin.
- **D.** Move the files to Amazon EFS and mount it on the web servers.

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 3: Design High-Performing Architectures

**CloudFront** caches the files at edge locations near users, which is exactly this problem. Replication (A) needs routing logic and duplicate buckets. Transfer Acceleration (B) speeds transfers to one bucket but doesn't cache content for many readers. EFS (D) does nothing for global latency.

Review: [Amazon CloudFront in Depth](study-guide.md#amazon-cloudfront-in-depth)

</details>

________________________________________________________________________________

### Question 8

Account A owns an S3 bucket whose objects are encrypted with SSE-KMS using a customer managed key in account A. The bucket policy allows an IAM role in account B to call s3:GetObject. Users of the role get AccessDenied errors when downloading objects. What should a solutions architect do?

- **A.** Change the bucket's default encryption to SSE-S3 and upload all objects again.
- **B.** Update the KMS key policy in account A to allow the role in account B to use the key for decryption, and allow kms:Decrypt in the role's IAM policy.
- **C.** Enable S3 Object Ownership with the bucket owner enforced setting.
- **D.** Create a gateway VPC endpoint for Amazon S3 in account B.

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 1: Design Secure Architectures

Cross-account reads of SSE-KMS objects need **three** permissions: the bucket policy, the caller's IAM policy, and the **KMS key policy**. The key policy is the missing piece. Re-encrypting everything (A) works but weakens key control and is heavy. Object Ownership (C) concerns who owns uploaded objects. A VPC endpoint (D) is unrelated to authorisation.

Review: [Policy Types and Evaluation Logic](study-guide.md#policy-types-and-evaluation-logic)

</details>

________________________________________________________________________________

### Question 9

A company runs a nightly rendering job that takes 6 hours on 50 EC2 instances. The job saves checkpoints to Amazon S3 and can resume if instances are interrupted. It must finish by morning but can tolerate an hour of delay. Which option is the MOST cost-effective?

- **A.** Spot Instances across multiple instance types and Availability Zones
- **B.** On-Demand Instances
- **C.** 1-year Standard Reserved Instances for 50 instances
- **D.** Dedicated Hosts

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 4: Design Cost-Optimized Architectures

A checkpointed, flexible job is the ideal **Spot** workload: up to 90% off, and diversifying instance types and AZs reduces interruptions. Reserved Instances (C) bill for 24 hours a day for a 6-hour job. On-Demand (B) costs more than Spot. Dedicated Hosts (D) are the most expensive option.

Review: [EC2 Purchasing Options and Capacity](study-guide.md#ec2-purchasing-options-and-capacity)

</details>

________________________________________________________________________________

### Question 10

When a customer uploads a document to an S3 bucket, three separate systems must process it: virus scanning, thumbnail generation and search indexing. Each system must be able to fail and retry without affecting the others. Which architecture meets these requirements?

- **A.** Configure three S3 event notifications for the same event type and prefix, each sending to a different AWS Lambda function.
- **B.** Configure an S3 event notification that invokes one Lambda function, which calls the three systems in sequence.
- **C.** Configure an S3 event notification to an Amazon SNS topic, subscribe three Amazon SQS queues to the topic, and have each system process its own queue.
- **D.** Configure an S3 event notification to a single Amazon SQS queue that all three systems poll.

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 2: Design Resilient Architectures

**SNS fan-out to SQS queues** gives each system its own copy and its own retries. S3 doesn't allow overlapping notifications for the same event type and prefix to several destinations (A). One function calling all three (B) couples them: one failure affects the rest. With one shared queue (D), each message is consumed by only one system.

Review: [Amazon SNS and Fan-Out](study-guide.md#amazon-sns-and-fan-out)

</details>

________________________________________________________________________________

### Question 11

A company uses AWS Organizations. For data residency reasons, no one in any member account, including administrators, may create resources outside the ap-south-1 and ap-south-2 Regions. Which solution meets this requirement with the LEAST operational overhead?

- **A.** Attach a service control policy (SCP) to the organization root that denies actions when aws:RequestedRegion is not ap-south-1 or ap-south-2, with exceptions for global services.
- **B.** Attach an IAM policy that denies other Regions to every user and role in each account.
- **C.** Use AWS Config rules in each account to detect resources in other Regions and notify administrators.
- **D.** Configure AWS Budgets to alert when spend appears in other Regions.

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 1: Design Secure Architectures

One **SCP** at the root applies to every principal in every member account, including administrators and root users, who can't remove it. Per-account IAM policies (B) are a lot of work and administrators could change them. Config rules (C) and Budgets (D) only detect after the fact; they don't prevent.

Review: [AWS Organizations, SCPs and Control Tower](study-guide.md#aws-organizations-scps-and-control-tower)

</details>

________________________________________________________________________________

### Question 12

A gaming company runs multiplayer game servers on EC2 instances behind Network Load Balancers in two AWS Regions. The game uses UDP. Players worldwide need the lowest possible latency; if one Region fails, players must be redirected within seconds; and corporate partners need fixed IP addresses to allow-list. Which solution meets these requirements?

- **A.** Amazon CloudFront with the NLBs as origins
- **B.** Amazon Route 53 latency-based routing with health checks
- **C.** Amazon Route 53 failover routing with a low TTL
- **D.** AWS Global Accelerator with endpoint groups in both Regions

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 3: Design High-Performing Architectures

**Global Accelerator** provides two static anycast IPs, carries **UDP**, routes players to the nearest healthy Region over the AWS network, and fails over in seconds without DNS changes. CloudFront (A) is for HTTP content, not UDP game traffic. Route 53 options (B, C) depend on client DNS caching and don't give fixed IPs.

Review: [AWS Global Accelerator](study-guide.md#aws-global-accelerator)

</details>

________________________________________________________________________________

### Question 13

A company wants to detect EC2 instances that communicate with known cryptocurrency-mining servers, and automatically isolate an affected instance by replacing its security group. Which combination of steps meets these requirements with the LEAST operational overhead? (Choose TWO.)

- **A.** Enable VPC Flow Logs and run a script on an EC2 instance that searches the logs every hour.
- **B.** Enable Amazon GuardDuty in the account.
- **C.** Enable Amazon Inspector to scan the instances.
- **D.** Create an Amazon EventBridge rule for GuardDuty findings that invokes an AWS Lambda function to replace the instance's security group.
- **E.** Enable Amazon Macie on all S3 buckets.

<details>
<summary>Show answer</summary>

**Answer: B and D** · Domain 1: Design Secure Architectures

**GuardDuty** detects crypto-mining traffic using threat intelligence on flow and DNS logs, and an **EventBridge rule + Lambda** automates the response. A homemade log search (A) is slow and high-maintenance. Inspector (C) finds software vulnerabilities, and Macie (E) finds sensitive data in S3: neither detects this threat.

Review: [Threat Detection and Response: GuardDuty, Inspector, Macie, Detective and Security Hub](study-guide.md#threat-detection-and-response-guardduty-inspector-macie-detective-and-security-hub)

</details>

________________________________________________________________________________

### Question 14

A company runs a critical PostgreSQL database on Amazon RDS in a single Availability Zone. The database must recover automatically from an AZ failure, without any change to the application's connection string. What should a solutions architect do?

- **A.** Create a read replica in another Availability Zone and update the application to fail over manually.
- **B.** Take hourly snapshots and restore one in another AZ if a failure occurs.
- **C.** Migrate the database to an EC2 instance with an EBS volume that spans two AZs.
- **D.** Convert the DB instance to a Multi-AZ deployment.

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 2: Design Resilient Architectures

**Multi-AZ** keeps a synchronous standby in another AZ and fails over **automatically**, keeping the **same endpoint**. A read replica (A) needs manual promotion and has its own endpoint. Snapshots (B) mean slow recovery and data loss. EBS volumes can't span AZs (C).

Review: [Amazon RDS in Depth](study-guide.md#amazon-rds-in-depth)

</details>

________________________________________________________________________________

### Question 15

A company stores 400 TB of user-generated content in S3 Standard. Some objects are read daily for months; others are never read after upload, and there's no way to predict which. The company wants to cut storage costs without affecting retrieval performance and without managing lifecycle rules. Which storage class should it use?

- **A.** S3 Standard-IA
- **B.** S3 Intelligent-Tiering
- **C.** S3 Glacier Flexible Retrieval
- **D.** S3 One Zone-IA

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 4: Design Cost-Optimized Architectures

**Intelligent-Tiering** moves each object between tiers based on its own access, keeps millisecond access in the frequent and infrequent tiers, and charges **no retrieval fees**. Standard-IA (A) and One Zone-IA (D) charge retrieval fees on objects that turn out to be popular, and One Zone-IA reduces resilience. Glacier Flexible Retrieval (C) takes minutes to hours.

Review: [Amazon S3: Storage Classes and Lifecycle](study-guide.md#amazon-s3-storage-classes-and-lifecycle)

</details>

________________________________________________________________________________

### Question 16

A company has 30 AWS accounts in AWS Organizations and 1,500 employees managed in Microsoft Entra ID. Employees must sign in with their existing corporate credentials and get access to specific accounts based on their job role. When an employee leaves, their AWS access must end automatically. Which solution meets these requirements?

- **A.** Create IAM users in each account with the same usernames as the employees' corporate accounts.
- **B.** Use Amazon Cognito user pools with Entra ID as a SAML identity provider.
- **C.** Use AWS IAM Identity Center with Entra ID as the external identity provider, synchronize users with SCIM, and assign permission sets to accounts.
- **D.** Set up AWS Directory Service AD Connector in each account.

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 1: Design Secure Architectures

**IAM Identity Center** is the workforce sign-in for many accounts; SCIM sync means disabling a user in Entra ID removes their AWS access. IAM users (A) duplicate identities and are forgotten when people leave. Cognito (B) is for an application's customers. AD Connector (D) proxies to an on-premises Active Directory and doesn't provide multi-account role assignment by itself.

Review: [Federation and Directory Services](study-guide.md#federation-and-directory-services)

</details>

________________________________________________________________________________

### Question 17

A ride-sharing company collects GPS updates from 200,000 vehicles every 5 seconds. A pricing application must analyse the data within seconds, a fraud-detection application must read the same data independently, and the data must be replayable for 7 days in case a consumer has a bug. Which service should ingest the data?

- **A.** Amazon SQS standard queue
- **B.** Amazon Kinesis Data Streams
- **C.** Amazon Data Firehose
- **D.** Amazon SNS

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 3: Design High-Performing Architectures

**Kinesis Data Streams** supports multiple independent consumers reading the same records in real time, with retention up to 365 days for **replay**. SQS (A) deletes a message once it's processed by one consumer. Firehose (C) delivers to destinations and can't be replayed. SNS (D) pushes messages without storing them.

Review: [Streaming: Kinesis Data Streams, Data Firehose, MSK and Flink](study-guide.md#streaming-kinesis-data-streams-data-firehose-msk-and-flink)

</details>

________________________________________________________________________________

### Question 18

A web application runs on EC2 instances in an Auto Scaling group behind an Application Load Balancer. Users complain that they are logged out at random, especially when the group scales in. Session data is stored in memory on each instance. Which solution is the MOST reliable fix?

- **A.** Store session data in Amazon ElastiCache and make the application servers stateless.
- **B.** Enable sticky sessions on the ALB.
- **C.** Disable scale-in for the Auto Scaling group.
- **D.** Increase the ALB idle timeout.

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 2: Design Resilient Architectures

Moving sessions to **ElastiCache** (or DynamoDB) makes every server **stateless**: any instance can serve any user, and scale-in loses nothing. Sticky sessions (B) still lose the sessions on a terminated instance and unbalance load. Disabling scale-in (C) wastes money. The idle timeout (D) has nothing to do with sessions.

Review: [Designing for High Availability](study-guide.md#designing-for-high-availability)

</details>

________________________________________________________________________________

### Question 19

A mobile photo app lets users sign in with their Google or Apple accounts. After signing in, the app must upload photos directly to an S3 bucket, and each user must be able to access only objects under their own prefix. Which solution meets these requirements?

- **A.** Embed an IAM user's access keys in the app and use a bucket policy to restrict prefixes.
- **B.** Create an IAM user for each app user when they sign up.
- **C.** Put an Application Load Balancer with OIDC authentication in front of the S3 bucket.
- **D.** Use an Amazon Cognito user pool for sign-in and an identity pool to issue temporary credentials, with an IAM policy that uses the ${cognito-identity.amazonaws.com:sub} variable in the S3 resource ARN.

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 1: Design Secure Architectures

This is the standard **Cognito** pattern: the user pool handles social sign-in, the identity pool exchanges the token for **temporary AWS credentials**, and the policy variable limits each user to their own prefix. Embedded keys (A) leak. IAM users (B) aren't meant for millions of app customers. An ALB (C) can't front S3 uploads or hand out per-user S3 permissions.

Review: [Amazon Cognito](study-guide.md#amazon-cognito)

</details>

________________________________________________________________________________

### Question 20

EC2 instances in private subnets download about 20 TB a month from Amazon S3 in the same Region through a NAT gateway. The company wants to reduce the cost of this traffic. Which solution is the MOST cost-effective?

- **A.** Replace the NAT gateway with a NAT instance.
- **B.** Move the instances to public subnets and assign Elastic IP addresses.
- **C.** Create an S3 gateway VPC endpoint and add it to the private subnets' route tables.
- **D.** Create an S3 interface VPC endpoint in each Availability Zone.

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 4: Design Cost-Optimized Architectures

A **gateway endpoint** is free and routes S3 traffic around the NAT gateway, eliminating the per-GB processing charge. A NAT instance (A) adds management and still costs money. Public subnets (B) weaken security and add public IPv4 charges. Interface endpoints (D) have hourly and per-GB charges.

Review: [Cost-Optimized Networking (Data Transfer)](study-guide.md#cost-optimized-networking-data-transfer)

</details>

________________________________________________________________________________

### Question 21

A company needs a disaster recovery plan in another Region. The business accepts an RTO of 1 hour and an RPO of 5 minutes and wants to keep costs low. The database must be replicated continuously, but application servers should not run in the DR Region until a disaster occurs. Which DR strategy does this describe?

- **A.** Backup and restore
- **B.** Pilot light
- **C.** Warm standby
- **D.** Multi-site active-active

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 2: Design Resilient Architectures

Live data with servers **off** until needed is **pilot light**. Backup and restore (A) has no continuous replication, so RPO is hours. Warm standby (C) keeps a scaled-down copy of the whole system running. Active-active (D) runs full capacity in both Regions.

Review: [Disaster Recovery Strategies](study-guide.md#disaster-recovery-strategies)

</details>

________________________________________________________________________________

### Question 22

A research institute runs genomics analysis on 300 EC2 instances. Input data sits in Amazon S3, and the jobs need a shared file system with sub-millisecond latency and hundreds of GB/s of throughput. Results must be written back to S3. The file system is needed only during each 2-day run. Which solution is MOST suitable?

- **A.** Amazon EFS with Provisioned Throughput
- **B.** Amazon S3 accessed directly from each instance with the AWS CLI
- **C.** Amazon FSx for Lustre with a scratch file system linked to the S3 bucket
- **D.** Amazon FSx for NetApp ONTAP

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 3: Design High-Performing Architectures

**FSx for Lustre** delivers HPC-scale throughput and latency, **loads data from S3 and writes results back**, and the **scratch** deployment type is the cheapest for short runs. EFS (A) isn't built for this level of HPC throughput. Copying with the CLI (B) isn't a shared file system. ONTAP (D) targets enterprise NAS features, not HPC.

Review: [Amazon FSx Family](study-guide.md#amazon-fsx-family)

</details>

________________________________________________________________________________

### Question 23

A company wants to give a third-party monitoring vendor read-only access to its AWS account. The vendor serves many customers from its own AWS account. Which approach is MOST secure?

- **A.** Create an IAM role with read-only permissions that trusts the vendor's AWS account and requires an external ID that the vendor provides.
- **B.** Create an IAM user with read-only permissions and send the access keys to the vendor.
- **C.** Share the root user credentials with the vendor and enable MFA.
- **D.** Create an IAM role with read-only permissions that trusts any AWS account and requires MFA.

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 1: Design Secure Architectures

A **cross-account role with an external ID** gives temporary credentials and prevents the **confused deputy** problem, where another customer of the vendor could trick it into accessing your account. Access keys (B) are long-term and leak. Root credentials (C) must never be shared. Trusting any account (D) is dangerously open.

Review: [IAM Roles and AWS STS](study-guide.md#iam-roles-and-aws-sts)

</details>

________________________________________________________________________________

### Question 24

A global social media company stores user profiles in Amazon DynamoDB in us-east-1. Users in Europe and Asia see high latency when updating their profiles, and the application must keep working in other Regions if one Region becomes unavailable. Which solution meets these requirements with the LEAST operational overhead?

- **A.** Create DynamoDB read replicas in eu-west-1 and ap-southeast-1.
- **B.** Use DynamoDB Streams and Lambda functions to copy changes to tables in other Regions.
- **C.** Convert the table to a DynamoDB global table with replicas in eu-west-1 and ap-southeast-1.
- **D.** Add a DAX cluster in each Region.

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 2: Design Resilient Architectures

**Global tables** give multi-Region, **multi-active** replication: users read and write in their nearest Region, and each Region keeps working if another fails. DynamoDB has no read-replica feature, and the users need local *writes* (A). Custom replication (B) is what global tables already do for you. DAX (D) only caches reads within one Region.

Review: [Amazon DynamoDB in Depth](study-guide.md#amazon-dynamodb-in-depth)

</details>

________________________________________________________________________________

### Question 25

A financial company must keep scanned loan documents for 10 years to satisfy regulators. The documents are almost never accessed. When an auditor requests one, delivering it within 2 days is acceptable. Which storage option is the MOST cost-effective?

- **A.** S3 Standard-IA
- **B.** S3 Glacier Instant Retrieval
- **C.** S3 Intelligent-Tiering
- **D.** S3 Glacier Deep Archive

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 4: Design Cost-Optimized Architectures

**Glacier Deep Archive** is the cheapest storage class, and its retrieval times (within 12 hours standard, 48 hours bulk) fit the 2-day window. The other classes keep millisecond access you don't need, at a higher storage price.

Review: [Amazon S3: Storage Classes and Lifecycle](study-guide.md#amazon-s3-storage-classes-and-lifecycle)

</details>

________________________________________________________________________________

### Question 26

An application on EC2 connects to an Amazon Aurora MySQL database with a username and password stored in a configuration file. The security team requires the password to change automatically every 30 days, without application downtime and with the least development effort. What should a solutions architect recommend?

- **A.** Store the password in AWS Systems Manager Parameter Store as a SecureString and write a cron job to change it monthly.
- **B.** Store the credentials in AWS Secrets Manager, enable automatic rotation every 30 days, and have the application retrieve the secret at runtime.
- **C.** Store the password in an encrypted S3 object and have an administrator update it monthly.
- **D.** Encrypt the configuration file with AWS KMS and rotate the KMS key every 30 days.

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 1: Design Secure Architectures

**Secrets Manager** has built-in rotation for Aurora, and an app that reads the secret at runtime always gets the current password. Parameter Store (A) has no rotation, so you'd build and maintain it. A manual process (C) fails eventually. Rotating a KMS key (D) changes the encryption key, not the database password.

Review: [Secrets Manager vs Parameter Store](study-guide.md#secrets-manager-vs-parameter-store)

</details>

________________________________________________________________________________

### Question 27

A company is splitting a monolithic web application into microservices on Amazon ECS. Requests to /orders/* must go to the orders service, /users/* to the users service, and requests for the hostname api.example.com to a separate API service. Which load balancing solution should be used?

- **A.** An Application Load Balancer with path-based and host-based routing rules
- **B.** A Network Load Balancer with one listener per service
- **C.** A Gateway Load Balancer
- **D.** A Classic Load Balancer for each service

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 3: Design High-Performing Architectures

Only the **ALB** routes on HTTP details such as **path and host header**. An NLB (B) routes by port and protocol only. A GWLB (C) is for inserting network appliances. The Classic Load Balancer (D) is legacy and can't do content-based routing.

Review: [Elastic Load Balancing in Depth](study-guide.md#elastic-load-balancing-in-depth)

</details>

________________________________________________________________________________

### Question 28

A company runs a global e-commerce platform on Amazon Aurora PostgreSQL in eu-west-1. It needs low-latency reads for customers in North America and Asia, and if the Region has an outage it must recover with an RPO of about 1 second and an RTO of about 1 minute. Which solution meets these requirements?

- **A.** Create Aurora Replicas in additional Availability Zones in eu-west-1.
- **B.** Copy automated snapshots to other Regions every hour.
- **C.** Use AWS DMS to replicate data continuously to RDS for PostgreSQL databases in other Regions.
- **D.** Use Amazon Aurora Global Database with secondary Regions in North America and Asia.

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 2: Design Resilient Architectures

**Aurora Global Database** replicates at the storage layer with typically under a second of lag, serves local reads in each secondary Region, and can promote a secondary in about a minute. Extra replicas in one Region (A) don't survive a Regional outage. Hourly snapshots (B) mean an RPO of up to an hour. DMS (C) is slower and much more work to operate.

Review: [Amazon Aurora in Depth](study-guide.md#amazon-aurora-in-depth)

</details>

________________________________________________________________________________

### Question 29

A brokerage firm must store trade records in Amazon S3 so that no user, including the AWS account root user, can delete or overwrite them for 7 years. Which solution meets this requirement?

- **A.** Enable S3 Versioning and MFA Delete on the bucket.
- **B.** Apply a bucket policy that denies s3:DeleteObject to all principals.
- **C.** Enable S3 Object Lock in compliance mode with a 7-year retention period.
- **D.** Enable S3 Object Lock in governance mode with a 7-year retention period.

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 1: Design Secure Architectures

In **compliance mode**, nobody (not even the root user) can delete an object version or shorten its retention until it expires. MFA Delete (A) can be used, and turned off, by the root user. Administrators can change a bucket policy (B). Governance mode (D) can be bypassed by users with a special permission.

Review: [Securing Amazon S3](study-guide.md#securing-amazon-s3)

</details>

________________________________________________________________________________

### Question 30

A company's monthly EBS bill has grown sharply. Most volumes are gp2, and many volumes are no longer attached to any instance. Which actions will reduce EBS costs without reducing the performance of running workloads? (Choose TWO.)

- **A.** Convert all volumes to sc1 (Cold HDD).
- **B.** Migrate gp2 volumes to gp3.
- **C.** Snapshot the unattached volumes that might be needed later, then delete the volumes.
- **D.** Enable EBS Multi-Attach on all volumes.
- **E.** Convert all volumes to io2 Block Express.

<details>
<summary>Show answer</summary>

**Answer: B and C** · Domain 4: Design Cost-Optimized Architectures

**gp3** costs less per GB than gp2 and includes a 3,000 IOPS baseline at any size; and **unattached volumes** cost money while doing nothing (a snapshot is cheaper insurance). sc1 (A) is much slower and can't be a boot volume. Multi-Attach (D) is an io1/io2 feature and saves nothing. io2 (E) costs more.

Review: [Cost-Optimized Storage](study-guide.md#cost-optimized-storage)

</details>

________________________________________________________________________________

### Question 31

An insurance company is building a claims workflow: validate the claim, check for fraud, wait for a human adjuster's approval (which can take up to 5 days), then pay the claim. The workflow needs retries on failures and a clear record of each claim's progress. Which solution meets these requirements with the LEAST operational overhead?

- **A.** An AWS Step Functions Standard workflow that uses a callback task token for the approval step
- **B.** An AWS Step Functions Express workflow
- **C.** A chain of AWS Lambda functions that invoke each other and store state in DynamoDB
- **D.** An Amazon SQS queue polled by a long-running EC2 instance

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 2: Design Resilient Architectures

**Step Functions Standard** workflows run for up to a year, pause for a human with a **callback task token**, retry failed steps, and keep a visual history of every execution. Express workflows (B) stop after 5 minutes. Chained Lambdas (C) and an SQS poller (D) mean building orchestration, retries and tracking yourself.

Review: [AWS Step Functions](study-guide.md#aws-step-functions)

</details>

________________________________________________________________________________

### Question 32

A gaming company stores player profiles in Amazon DynamoDB. During tournaments, the same profiles are read hundreds of thousands of times per second, and the company needs read latency in microseconds. The developers want to avoid significant code changes. Which solution meets these requirements?

- **A.** Increase the table's provisioned read capacity.
- **B.** Add a global secondary index on the player ID.
- **C.** Place an Amazon ElastiCache for Valkey cluster in front of DynamoDB and rewrite the data access layer.
- **D.** Add a DynamoDB Accelerator (DAX) cluster and point the application's DynamoDB client at it.

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 3: Design High-Performing Architectures

**DAX** is an in-memory cache for DynamoDB with the **same API**, giving microsecond reads with minimal code change. More capacity (A) keeps millisecond latency. An index (B) doesn't make reads faster. ElastiCache (C) can work but needs the code rewrite the developers want to avoid.

Review: [Caching: ElastiCache, MemoryDB and DAX](study-guide.md#caching-elasticache-memorydb-and-dax)

</details>

________________________________________________________________________________

### Question 33

A company's public web application runs behind an Application Load Balancer. The security team sees repeated SQL injection attempts, and a single IP address sending thousands of login requests per minute. Which solution protects the application with the LEAST operational overhead?

- **A.** Add network ACL rules that deny the IP address and inspect request payloads.
- **B.** Enable AWS Shield Standard on the ALB.
- **C.** Install a host-based intrusion detection agent on each EC2 instance.
- **D.** Associate an AWS WAF web ACL with the ALB, using the AWS managed SQL injection rule group and a rate-based rule.

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 1: Design Secure Architectures

**AWS WAF** inspects HTTP requests: a managed rule group blocks **SQL injection**, and a **rate-based rule** blocks IPs that send too many requests. Network ACLs (A) can't inspect payloads and need manual IP updates. Shield Standard (B) is automatic network-layer DDoS protection, not application-layer filtering. Agents on every host (C) are more to run.

Review: [Edge and Network Protection: WAF, Shield, Network Firewall and Firewall Manager](study-guide.md#edge-and-network-protection-waf-shield-network-firewall-and-firewall-manager)

</details>

________________________________________________________________________________

### Question 34

A video-processing application runs on EC2 instances that poll an Amazon SQS standard queue. Each video takes about 4 minutes to process. Many videos are being processed two or three times. The queue uses default settings. What is the MOST likely cause and fix?

- **A.** The message retention period is too short; increase it to 14 days.
- **B.** The visibility timeout is shorter than the processing time; increase it to longer than 4 minutes.
- **C.** Long polling isn't enabled; set the receive wait time to 20 seconds.
- **D.** The queue needs a delay; configure a 5-minute delay queue.

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 2: Design Resilient Architectures

The default **visibility timeout** is 30 seconds. After that, the message becomes visible again and another worker picks it up while the first is still working. Make it longer than the processing time. Retention (A) controls how long unprocessed messages are kept. Long polling (C) reduces empty receives. A delay queue (D) only postpones first delivery.

Review: [Amazon SQS in Depth](study-guide.md#amazon-sqs-in-depth)

</details>

________________________________________________________________________________

### Question 35

A company runs 40 development and test EC2 instances On-Demand, 24 hours a day. Developers only use them between 9 AM and 7 PM on weekdays. Which action will reduce cost the MOST with minimal effort?

- **A.** Use the Instance Scheduler on AWS (or a scheduled automation) to stop the instances outside working hours.
- **B.** Purchase 3-year Reserved Instances for all 40 instances.
- **C.** Convert the instances to Spot Instances.
- **D.** Move the instances to Dedicated Hosts.

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 4: Design Cost-Optimized Architectures

The instances are needed for 50 of 168 hours a week, so **stopping them outside working hours** cuts their cost by about 70%. Reserved Instances (B) bill for all 168 hours, so they save less here. Spot (C) can interrupt developers mid-task. Dedicated Hosts (D) cost more.

Review: [Cost-Optimized Compute](study-guide.md#cost-optimized-compute)

</details>

________________________________________________________________________________

### Question 36

A payment processing company must store cryptographic keys in hardware security modules dedicated to the company. Regulations require that the company has exclusive control of the keys and that AWS cannot access them. The application uses the PKCS#11 interface. Which service should the company use?

- **A.** AWS KMS with customer managed keys
- **B.** AWS CloudHSM
- **C.** AWS Secrets Manager
- **D.** AWS Certificate Manager

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 1: Design Secure Architectures

**CloudHSM** provides single-tenant HSMs that only the customer controls, with standard interfaces such as **PKCS#11**. KMS (A) is a managed, multi-tenant service. Secrets Manager (C) stores secrets, not HSM-protected keys. ACM (D) manages TLS certificates.

Review: [CloudHSM and When KMS Isn't Enough](study-guide.md#cloudhsm-and-when-kms-isnt-enough)

</details>

________________________________________________________________________________

### Question 37

A company streams website clickstream events and needs them stored in Amazon S3 as Apache Parquet files, partitioned for querying with Amazon Athena. The company wants no servers or custom consumer code to manage, and a delay of a few minutes is acceptable. Which solution meets these requirements?

- **A.** Amazon Kinesis Data Streams with a fleet of EC2 consumers that convert records to Parquet
- **B.** Amazon SQS with an AWS Lambda function that writes each message to S3
- **C.** Amazon Data Firehose with record format conversion to Parquet and delivery to S3
- **D.** Amazon MSK with Kafka Connect running on EC2

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 3: Design High-Performing Architectures

**Data Firehose** buffers the stream, **converts records to Parquet**, partitions them and delivers them to S3, with nothing to manage. EC2 consumers (A) and Kafka Connect on EC2 (D) are servers to run. One Lambda write per message (B) creates millions of tiny files and needs custom Parquet code.

Review: [Streaming: Kinesis Data Streams, Data Firehose, MSK and Flink](study-guide.md#streaming-kinesis-data-streams-data-firehose-msk-and-flink)

</details>

________________________________________________________________________________

### Question 38

A company is migrating an on-premises application to AWS. Its components exchange messages through Apache ActiveMQ using the JMS API and the OpenWire protocol. The company wants to move quickly without changing the messaging code. Which service should be used?

- **A.** Amazon SQS
- **B.** Amazon SNS
- **C.** Amazon MQ
- **D.** Amazon Kinesis Data Streams

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 2: Design Resilient Architectures

**Amazon MQ** runs managed ActiveMQ (and RabbitMQ) brokers that speak JMS, OpenWire, AMQP, MQTT and STOMP, so existing code keeps working. SQS (A) and SNS (B) use their own APIs and would require code changes. Kinesis (D) is a streaming service, not a message broker.

Review: [Amazon MQ](study-guide.md#amazon-mq)

</details>

________________________________________________________________________________

### Question 39

A company wants its developers to create IAM roles for the Lambda functions they build, without involving the security team each time. The security team must ensure that no role created by developers can ever have more permissions than a defined set. Which solution meets these requirements?

- **A.** Allow developers to create roles only when a specific permissions boundary is attached, and define the maximum permissions in that boundary policy.
- **B.** Give developers the AdministratorAccess policy and review new roles weekly with IAM Access Analyzer.
- **C.** Use an SCP to deny iam:CreateRole in the developer accounts.
- **D.** Require developers to use the root user when creating roles.

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 1: Design Secure Architectures

A **permissions boundary** caps what any role can do, whatever policies are attached to it, which makes delegation safe. Weekly reviews (B) find problems after they happen. Denying `iam:CreateRole` (C) stops developers creating roles at all. Using the root user (D) is never acceptable.

Review: [Policy Types and Evaluation Logic](study-guide.md#policy-types-and-evaluation-logic)

</details>

________________________________________________________________________________

### Question 40

A company serves 200 TB a month of videos and images directly from EC2 instances to users around the world. Data transfer out to the internet is the largest item on its AWS bill. Which change will MOST reduce this cost while also improving performance?

- **A.** Move the EC2 instances to a larger instance type with enhanced networking.
- **B.** Serve the content through Amazon CloudFront.
- **C.** Enable S3 Transfer Acceleration.
- **D.** Put AWS Global Accelerator in front of the instances.

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 4: Design Cost-Optimized Architectures

**CloudFront** caches content at the edge, transfer from AWS origins to CloudFront is free, and CloudFront's delivery pricing is lower than direct internet egress, while users get faster responses. A bigger instance (A) doesn't change transfer volume. Transfer Acceleration (C) and Global Accelerator (D) add per-GB charges and don't cache.

Review: [Cost-Optimized Networking (Data Transfer)](study-guide.md#cost-optimized-networking-data-transfer)

</details>

________________________________________________________________________________

### Question 41

A company runs a tightly coupled computational fluid dynamics simulation across 64 EC2 instances. The nodes exchange large amounts of data, and the job is very sensitive to network latency between nodes. Which actions will improve performance? (Choose TWO.)

- **A.** Launch the instances in a spread placement group across three Availability Zones.
- **B.** Launch the instances in a cluster placement group.
- **C.** Use burstable T-family instances to reduce cost.
- **D.** Attach additional EBS volumes to each instance.
- **E.** Use instance types that support Elastic Fabric Adapter (EFA), and enable it.

<details>
<summary>Show answer</summary>

**Answer: B and E** · Domain 3: Design High-Performing Architectures

A **cluster placement group** puts instances physically close for the lowest latency and highest throughput, and **EFA** provides low-latency networking for tightly coupled HPC (MPI) traffic. Spreading across AZs (A) increases latency. Burstable instances (C) throttle under sustained load. More EBS volumes (D) don't help node-to-node networking.

Review: [Amazon EC2 for Architects](study-guide.md#amazon-ec2-for-architects)

</details>

________________________________________________________________________________

### Question 42

A serverless application uses AWS Lambda functions that write to an Amazon RDS for MySQL database. During traffic spikes, the database rejects new connections with 'too many connections' errors and the application fails. Which solution will MOST improve the application's resilience with minimal code changes?

- **A.** Increase the Lambda function timeout.
- **B.** Increase the Lambda reserved concurrency to 5,000.
- **C.** Convert the database to a Multi-AZ deployment.
- **D.** Place Amazon RDS Proxy between the Lambda functions and the database.

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 2: Design Resilient Architectures

**RDS Proxy** pools and reuses database connections, so thousands of concurrent functions share a manageable number of connections. A longer timeout (A) doesn't reduce connections. More concurrency (B) makes the problem worse. Multi-AZ (C) adds a standby for failover, not connection capacity.

Review: [Amazon RDS in Depth](study-guide.md#amazon-rds-in-depth)

</details>

________________________________________________________________________________

### Question 43

A company has an unencrypted Amazon RDS for PostgreSQL DB instance in production. A new compliance rule requires all databases to be encrypted at rest with an AWS KMS key. What should a solutions architect do?

- **A.** Modify the DB instance and enable encryption in the console.
- **B.** Create an encrypted read replica of the DB instance and promote it.
- **C.** Take a snapshot of the DB instance, copy the snapshot with encryption enabled, and restore a new DB instance from the encrypted copy.
- **D.** Enable EBS encryption by default in the Region and reboot the DB instance.

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 1: Design Secure Architectures

Encryption can't be switched on for an existing RDS instance. The supported path is **snapshot → encrypted copy → restore**, then switch the application over. RDS doesn't offer encryption as a modification (A), and can't create an encrypted read replica of an unencrypted instance (B). EBS default encryption (D) applies to new EBS volumes, not RDS.

Review: [AWS KMS in Depth](study-guide.md#aws-kms-in-depth)

</details>

________________________________________________________________________________

### Question 44

An application stores data in Amazon DynamoDB using on-demand capacity. Over the past year, traffic has been steady and predictable, with a modest daily peak. The company wants to lower its DynamoDB costs. What should a solutions architect recommend?

- **A.** Add a DAX cluster to reduce read requests.
- **B.** Switch the table to the DynamoDB Standard-IA table class.
- **C.** Enable DynamoDB Streams.
- **D.** Switch to provisioned capacity with auto scaling, and consider reserved capacity.

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 4: Design Cost-Optimized Architectures

For **steady, predictable** traffic, **provisioned capacity with auto scaling** costs less than on-demand, and reserved capacity cuts it further. DAX (A) adds a cluster to pay for. Standard-IA (B) lowers storage cost but raises request cost, which suits storage-heavy tables, not this one. Streams (C) don't reduce cost.

Review: [Cost-Optimized Databases](study-guide.md#cost-optimized-databases)

</details>

________________________________________________________________________________

### Question 45

A company is moving Windows-based applications to AWS. They store files on a Windows file server, use SMB, and rely on Active Directory permissions on folders. The file system must stay available if an Availability Zone fails. Which storage solution meets these requirements?

- **A.** Amazon EFS with Max I/O performance mode
- **B.** Amazon FSx for Windows File Server in a Multi-AZ deployment, joined to Active Directory
- **C.** Amazon S3 with an S3 File Gateway
- **D.** Amazon EBS volumes shared between instances with Multi-Attach

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 3: Design High-Performing Architectures

**FSx for Windows File Server** is a native Windows file server: SMB, NTFS permissions, **Active Directory** integration, and a **Multi-AZ** option. EFS (A) is NFS for Linux. S3 File Gateway (C) gives on-premises apps access to S3. EBS Multi-Attach (D) is block storage within one AZ, not an SMB share.

Review: [Amazon FSx Family](study-guide.md#amazon-fsx-family)

</details>

________________________________________________________________________________

### Question 46

A company's VPC has private subnets in three Availability Zones. All private subnets route internet-bound traffic through a single NAT gateway in the first AZ. During an outage of that AZ, instances in the other two AZs lost internet access. How should a solutions architect redesign the network for high availability?

- **A.** Create a NAT gateway in a public subnet in each AZ, and configure each AZ's private route table to use the NAT gateway in the same AZ.
- **B.** Replace the NAT gateway with a larger NAT instance.
- **C.** Add a second internet gateway to the VPC.
- **D.** Move the NAT gateway to a private subnet.

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 2: Design Resilient Architectures

A NAT gateway lives in **one AZ**, so high availability means **one per AZ**, with each AZ's private subnets routing to their own. A NAT instance (B) is still a single point of failure. A VPC can have only one internet gateway, and it isn't the problem (C). A NAT gateway must sit in a public subnet (D).

Review: [Internet Access: Internet Gateway, NAT Gateway and Private Instances](study-guide.md#internet-access-internet-gateway-nat-gateway-and-private-instances)

</details>

________________________________________________________________________________

### Question 47

A company stores millions of customer documents in Amazon S3 buckets across several accounts. The compliance team needs to find which buckets contain personally identifiable information (PII), such as passport and credit card numbers, and be alerted when new PII appears. Which service meets these requirements?

- **A.** Amazon GuardDuty
- **B.** Amazon Inspector
- **C.** AWS Config
- **D.** Amazon Macie

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 1: Design Secure Architectures

**Macie** uses machine learning and pattern matching to discover sensitive data such as PII in S3, and reports findings continuously. GuardDuty (A) detects threats. Inspector (B) finds software vulnerabilities. Config (C) checks resource configuration, not the contents of objects.

Review: [Threat Detection and Response: GuardDuty, Inspector, Macie, Detective and Security Hub](study-guide.md#threat-detection-and-response-guardduty-inspector-macie-detective-and-security-hub)

</details>

________________________________________________________________________________

### Question 48

A company runs its web application on a single EC2 instance, with a MySQL database installed on the same instance. The company wants to make the application highly available with minimal management effort. Which actions should a solutions architect take? (Choose TWO.)

- **A.** Run the web tier in an Auto Scaling group across multiple Availability Zones behind an Application Load Balancer.
- **B.** Move the instance to a larger instance type.
- **C.** Create an AMI of the instance every night.
- **D.** Migrate the database to Amazon RDS for MySQL with a Multi-AZ deployment.
- **E.** Launch a second instance in a cluster placement group.

<details>
<summary>Show answer</summary>

**Answer: A and D** · Domain 2: Design Resilient Architectures

An **ALB with a multi-AZ Auto Scaling group** removes the web tier's single point of failure, and **RDS Multi-AZ** gives the database automatic failover with AWS managing it. A bigger instance (B) is still one instance. Nightly AMIs (C) are backups, not availability. A cluster placement group (E) lives in a single AZ.

Review: [Designing for High Availability](study-guide.md#designing-for-high-availability)

</details>

________________________________________________________________________________

### Question 49

A company runs an online store on Amazon RDS for PostgreSQL. The marketing team runs heavy reporting queries during business hours, which slow down customer checkout. The reports can tolerate data that's a few seconds old. Which solution fixes the problem with the LEAST effort?

- **A.** Create an RDS read replica and point the reporting queries at the replica's endpoint.
- **B.** Enable Multi-AZ and run the reports against the standby.
- **C.** Increase the DB instance size.
- **D.** Export the database to Amazon S3 every night and query it with Athena.

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 3: Design High-Performing Architectures

A **read replica** takes the reporting load off the primary, and its few seconds of asynchronous lag are acceptable here. A Multi-AZ instance standby (B) can't be read. A bigger instance (C) is costly and only delays the problem. A nightly export (D) makes reports up to a day old.

Review: [Amazon RDS in Depth](study-guide.md#amazon-rds-in-depth)

</details>

________________________________________________________________________________

### Question 50

A company wants to be notified when the forecast monthly AWS spend for a project is expected to exceed USD 10,000. If actual spend reaches USD 12,000, it wants to stop the project's IAM users from launching new EC2 instances automatically. Which solution meets these requirements with the LEAST operational overhead?

- **A.** Review spend daily in AWS Cost Explorer and remove permissions manually.
- **B.** Use Amazon CloudWatch billing alarms with an AWS Lambda function that edits IAM policies.
- **C.** Create an AWS Budgets budget with a forecast alert at USD 10,000 and a budget action at USD 12,000 that applies a restrictive IAM policy.
- **D.** Use AWS Cost Anomaly Detection.

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 4: Design Cost-Optimized Architectures

**AWS Budgets** supports **forecast-based alerts** and **budget actions** that apply an IAM policy or SCP automatically. A daily manual review (A) is slow and error-prone. CloudWatch plus custom Lambda code (B) works but is more to build and maintain. Anomaly Detection (D) flags unusual spend; it doesn't enforce thresholds.

Review: [Cost Visibility and Governance Tools](study-guide.md#cost-visibility-and-governance-tools)

</details>

________________________________________________________________________________

### Question 51

A three-tier application has web servers in an Auto Scaling group and an Amazon RDS for MySQL database. The database must accept connections only from the web servers, whose IP addresses change as instances are replaced. What is the MOST effective way to configure this?

- **A.** Add each web server's current private IP address to the database security group, and keep it updated with a script.
- **B.** Configure the database security group to allow port 3306 from the web servers' security group.
- **C.** Configure the database subnet's network ACL to allow port 3306 from 0.0.0.0/0.
- **D.** Place the database in a public subnet and allow port 3306 from the internet with SSL enforced.

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 1: Design Secure Architectures

**Referencing the web tier's security group** allows exactly those instances, whatever their IP addresses. Scripted IP lists (A) are fragile. Allowing 0.0.0.0/0 (C) is far too open. A database in a public subnet (D) is exposed to the internet.

Review: [Security Groups vs Network ACLs](study-guide.md#security-groups-vs-network-acls)

</details>

________________________________________________________________________________

### Question 52

A company runs its application in us-east-1 and keeps a smaller standby copy in us-west-2. If the primary site becomes unhealthy, users must be sent to us-west-2 automatically. Which solution meets this requirement?

- **A.** Route 53 weighted routing that sends 50% of traffic to each Region
- **B.** Route 53 geolocation routing
- **C.** Route 53 failover routing with a health check on the primary endpoint
- **D.** Route 53 simple routing with both IP addresses in one record

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 2: Design Resilient Architectures

**Failover routing** is active-passive: Route 53 answers with the primary while its **health check** passes, and with the secondary when it fails. A 50/50 weighting (A) sends half the users to the standby all the time. Geolocation (B) routes by user location, not health. Simple routing (D) has no health checks.

Review: [Amazon Route 53 in Depth](study-guide.md#amazon-route-53-in-depth)

</details>

________________________________________________________________________________

### Question 53

Users around the world upload 2–5 GB video files to an S3 bucket in ap-south-1. Uploads from distant countries are slow and often fail midway, forcing users to start again from the beginning. Which actions will improve upload speed and reliability? (Choose TWO.)

- **A.** Enable S3 Versioning on the bucket.
- **B.** Use S3 Cross-Region Replication to copy the bucket to other Regions.
- **C.** Use multipart upload so parts upload in parallel and failed parts can be retried individually.
- **D.** Change the storage class to S3 One Zone-IA.
- **E.** Enable S3 Transfer Acceleration and upload through its endpoint.

<details>
<summary>Show answer</summary>

**Answer: C and E** · Domain 3: Design High-Performing Architectures

**Multipart upload** sends parts in parallel and retries only failed parts, and **Transfer Acceleration** carries uploads over AWS's edge network across long distances. Versioning (A), replication (B) and storage class (D) all act after an upload completes and don't make it faster or more reliable.

Review: [Amazon S3: Versioning, Replication and Performance](study-guide.md#amazon-s3-versioning-replication-and-performance)

</details>

________________________________________________________________________________

### Question 54

The security team detects malicious traffic from a specific IP address range reaching all instances in a public subnet. They must block this range immediately for the whole subnet while keeping all other traffic flowing. What should a solutions architect do?

- **A.** Add a deny rule for the range to the instances' security groups.
- **B.** Detach the internet gateway from the VPC.
- **C.** Enable VPC Flow Logs on the subnet.
- **D.** Add an inbound deny rule for the range to the subnet's network ACL, with a lower rule number than the allow rules.

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 1: Design Secure Architectures

**Network ACLs** support **deny** rules at the subnet level and evaluate rules in number order, so a lower-numbered deny wins. Security groups (A) can only allow. Detaching the internet gateway (B) blocks everyone. Flow logs (C) only record traffic.

Review: [Security Groups vs Network ACLs](study-guide.md#security-groups-vs-network-acls)

</details>

________________________________________________________________________________

### Question 55

A company with many AWS accounts in AWS Organizations wants to charge each internal department for its AWS usage. Resources are already tagged with a 'department' tag. Which steps are required to break down costs by department? (Choose TWO.)

- **A.** Enable AWS Config in every account.
- **B.** Create a separate AWS Organization for each department.
- **C.** Enable AWS CloudTrail data events.
- **D.** Activate 'department' as a cost allocation tag in the management account's Billing console.
- **E.** Use AWS Cost Explorer (or Data Exports / CUR) to group and filter costs by the 'department' tag.

<details>
<summary>Show answer</summary>

**Answer: D and E** · Domain 4: Design Cost-Optimized Architectures

User-defined tags appear in billing data only after they're **activated as cost allocation tags**; then **Cost Explorer or CUR** can group costs by them. Config (A) and CloudTrail (C) track configuration and API activity, not cost. Separate organizations (B) would lose consolidated billing benefits.

Review: [Cost Visibility and Governance Tools](study-guide.md#cost-visibility-and-governance-tools)

</details>

________________________________________________________________________________

### Question 56

A company runs 150 servers on premises, including Windows and Linux applications with locally attached databases. It needs disaster recovery in AWS with an RPO of seconds and an RTO of minutes, while keeping costs low until a disaster happens. Which solution meets these requirements?

- **A.** Use AWS Backup to take daily backups of the servers and restore them to EC2 during a disaster.
- **B.** Use AWS Elastic Disaster Recovery to replicate the servers continuously to a low-cost staging area in AWS, and launch recovery instances when needed.
- **C.** Use AWS DataSync to copy server files to Amazon S3 every hour.
- **D.** Run a full copy of all 150 servers on EC2 in an active-active configuration.

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 2: Design Resilient Architectures

**Elastic Disaster Recovery** replicates whole servers continuously at block level into cheap staging resources (RPO of seconds) and launches full recovery instances in minutes. Daily backups (A) mean an RPO of up to 24 hours. Hourly file copies (C) aren't bootable servers. Active-active (D) doubles the cost all the time.

Review: [Disaster Recovery Strategies](study-guide.md#disaster-recovery-strategies)

</details>

________________________________________________________________________________

### Question 57

A company stores application logs as compressed JSON files in Amazon S3. The operations team occasionally runs SQL queries over the last few days of logs to investigate incidents. The company doesn't want to manage infrastructure or pay for idle resources. Which solution meets these requirements?

- **A.** Load the logs into an Amazon Redshift provisioned cluster.
- **B.** Launch an Amazon EMR cluster when needed and run Hive queries.
- **C.** Import the logs into Amazon RDS for PostgreSQL.
- **D.** Catalogue the logs with AWS Glue and query them with Amazon Athena.

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 3: Design High-Performing Architectures

**Athena** runs serverless SQL directly on S3 and charges only per query; the **Glue Data Catalog** holds the table definitions. A provisioned Redshift cluster (A) costs money while idle. EMR (B) means managing clusters. Importing into RDS (C) is extra work and an always-on database.

Review: [Data Lakes and Analytics: Glue, Athena, Lake Formation, EMR and Quick Sight](study-guide.md#data-lakes-and-analytics-glue-athena-lake-formation-emr-and-quick-sight)

</details>

________________________________________________________________________________

### Question 58

A company hosts a static website in an S3 bucket and serves it through Amazon CloudFront. The security team found that users can bypass CloudFront and download files directly from the S3 bucket URL. The bucket must be reachable only through CloudFront. What should a solutions architect do?

- **A.** Configure Origin Access Control (OAC) on the distribution, update the bucket policy to allow only that distribution, and block public access on the bucket.
- **B.** Enable S3 Transfer Acceleration and disable the public bucket URL.
- **C.** Configure CloudFront signed cookies for all users.
- **D.** Enable CloudFront geo restriction.

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 1: Design Secure Architectures

With **OAC**, CloudFront signs its requests to S3, and the bucket policy allows only that distribution, so direct bucket URLs stop working. Transfer Acceleration (B) is about upload speed. Signed cookies (C) control who can use CloudFront, not direct access to the bucket. Geo restriction (D) filters by country.

Review: [Amazon CloudFront in Depth](study-guide.md#amazon-cloudfront-in-depth)

</details>

________________________________________________________________________________

### Question 59

A company has two VPCs in the same Region that exchange a moderate amount of private traffic. Their CIDR blocks don't overlap, and there are no plans to connect more VPCs or on-premises networks. Which solution is the MOST cost-effective?

- **A.** AWS Transit Gateway with both VPCs attached
- **B.** Site-to-Site VPN connections between the two VPCs
- **C.** A VPC peering connection
- **D.** AWS PrivateLink endpoint services for every application in both VPCs

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 4: Design Cost-Optimized Architectures

**VPC peering** has no hourly charge and is the simplest way to connect two VPCs. Transit Gateway (A) adds attachment and per-GB charges that only pay off with many VPCs. VPN (B) sends traffic over the internet and adds complexity. PrivateLink (D) needs an endpoint per service, with hourly and per-GB charges.

Review: [Connecting VPCs: Peering, Transit Gateway and VPC Lattice](study-guide.md#connecting-vpcs-peering-transit-gateway-and-vpc-lattice)

</details>

________________________________________________________________________________

### Question 60

A web application runs on EC2 instances in an Auto Scaling group behind an Application Load Balancer. When the application process crashes, the instance keeps running and the ALB marks it unhealthy, but the Auto Scaling group never replaces it. What should a solutions architect do?

- **A.** Enable detailed monitoring on the instances.
- **B.** Increase the ALB's deregistration delay.
- **C.** Add a scheduled scaling action that replaces instances every hour.
- **D.** Configure the Auto Scaling group to use Elastic Load Balancing health checks in addition to EC2 status checks.

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 2: Design Resilient Architectures

By default an Auto Scaling group only uses **EC2 status checks**, which pass while the OS is running. Turning on **ELB health checks** makes the group replace instances that the load balancer marks unhealthy. Detailed monitoring (A) only adds metrics. Deregistration delay (B) controls draining. Hourly replacement (C) is wasteful and still slow.

Review: [EC2 Auto Scaling in Depth](study-guide.md#ec2-auto-scaling-in-depth)

</details>

________________________________________________________________________________

### Question 61

A company runs a self-managed Oracle database on Amazon EC2. The database needs a sustained 120,000 IOPS with consistent sub-millisecond latency. Which EBS volume type should be used?

- **A.** General Purpose SSD (gp2)
- **B.** Provisioned IOPS SSD (io2 Block Express)
- **C.** Throughput Optimized HDD (st1)
- **D.** Cold HDD (sc1)

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 3: Design High-Performing Architectures

**io2 Block Express** delivers up to 256,000 IOPS with sub-millisecond latency for mission-critical databases. gp2 (A) tops out at 16,000 IOPS (and even today's raised gp3 limit of 80,000 is below the requirement). The HDD types (C, D) are built for throughput and cold data, not IOPS.

Review: [Amazon EBS and Instance Store](study-guide.md#amazon-ebs-and-instance-store)

</details>

________________________________________________________________________________

### Question 62

A security team needs to (1) find out which IAM user deleted a production security group last week, and (2) see what the security group's rules looked like before it was deleted, and get alerts if any security group allows SSH from 0.0.0.0/0 in the future. Which services should the team use? (Choose TWO.)

- **A.** AWS CloudTrail
- **B.** Amazon Inspector
- **C.** AWS Config
- **D.** Amazon Macie
- **E.** AWS Trusted Advisor

<details>
<summary>Show answer</summary>

**Answer: A and C** · Domain 1: Design Secure Architectures

**CloudTrail** records the API call (who deleted the group, and when). **AWS Config** keeps the configuration history of resources and evaluates rules, such as a managed rule that flags unrestricted SSH. Inspector (B) and Macie (D) look for vulnerabilities and sensitive data. Trusted Advisor (E) runs some checks but keeps no change history or who-did-what.

Review: [Logging and Auditing: CloudTrail, Config and Flow Logs](study-guide.md#logging-and-auditing-cloudtrail-config-and-flow-logs)

</details>

________________________________________________________________________________

### Question 63

A company generates thumbnail images from original photos stored in S3 Standard. The thumbnails are accessed infrequently, but when requested they must load in milliseconds. Lost thumbnails can be regenerated from the originals. Which storage class for the thumbnails is the MOST cost-effective?

- **A.** S3 One Zone-IA
- **B.** S3 Standard
- **C.** S3 Glacier Flexible Retrieval
- **D.** S3 Standard-IA

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 4: Design Cost-Optimized Architectures

Infrequent access, millisecond retrieval, and data that can be **recreated** is the textbook case for **One Zone-IA**, the cheapest instant-access class. Standard (B) and Standard-IA (D) pay for multi-AZ resilience the thumbnails don't need. Glacier Flexible Retrieval (C) takes minutes to hours.

Review: [Amazon S3: Storage Classes and Lifecycle](study-guide.md#amazon-s3-storage-classes-and-lifecycle)

</details>

________________________________________________________________________________

### Question 64

A company is launching a new SaaS application backed by a MySQL-compatible database. Usage is unpredictable: some days the database is idle for hours, and on others it gets sudden heavy traffic. The company wants the database to scale automatically without capacity planning. Which solution meets these requirements?

- **A.** Amazon RDS for MySQL on a large instance class
- **B.** Amazon Aurora Serverless v2 (MySQL-compatible)
- **C.** Amazon DynamoDB with on-demand capacity
- **D.** Amazon RDS for MySQL with read replicas

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 3: Design High-Performing Architectures

**Aurora Serverless v2** scales capacity up and down in seconds with demand, and can pause when idle, while staying MySQL-compatible. A large instance (A) is sized for the peak and paid for all the time. DynamoDB (C) isn't MySQL-compatible. Read replicas (D) don't scale writes and don't adjust automatically.

Review: [Amazon Aurora in Depth](study-guide.md#amazon-aurora-in-depth)

</details>

________________________________________________________________________________

### Question 65

A company wants to share a custom AMI with a partner's AWS account. The AMI's EBS snapshots are encrypted with the AWS managed key aws/ebs. The partner can't launch instances from the shared AMI. What should a solutions architect do?

- **A.** Make the AMI public so the partner can use it.
- **B.** Copy the AMI and re-encrypt its snapshots with a customer managed KMS key, share the new AMI with the partner account, and allow the partner account to use the key in the key policy.
- **C.** Share the aws/ebs key with the partner account.
- **D.** Disable encryption on the existing snapshots and share the AMI again.

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 1: Design Secure Architectures

AWS managed keys can't be shared across accounts, so the AMI must be **re-encrypted with a customer managed key** that the partner is allowed to use. Making it public (A) exposes it to everyone, and encrypted AMIs can't be public anyway. The `aws/ebs` key can't be shared (C). Encryption can't be removed from existing snapshots (D).

Review: [AWS KMS in Depth](study-guide.md#aws-kms-in-depth)

</details>

________________________________________________________________________________

## Answer Key

| Q | Answer | Q | Answer | Q | Answer | Q | Answer | Q | Answer |
|---|---|---|---|---|---|---|---|---|---|
| 1 | C | 14 | D | 27 | A | 40 | B | 53 | C + E |
| 2 | A | 15 | B | 28 | D | 41 | B + E | 54 | D |
| 3 | B | 16 | C | 29 | C | 42 | D | 55 | D + E |
| 4 | D | 17 | B | 30 | B + C | 43 | C | 56 | B |
| 5 | D | 18 | A | 31 | A | 44 | D | 57 | D |
| 6 | A | 19 | D | 32 | D | 45 | B | 58 | A |
| 7 | C | 20 | C | 33 | D | 46 | A | 59 | C |
| 8 | B | 21 | B | 34 | B | 47 | D | 60 | D |
| 9 | A | 22 | C | 35 | A | 48 | A + D | 61 | B |
| 10 | C | 23 | A | 36 | B | 49 | A | 62 | A + C |
| 11 | A | 24 | C | 37 | C | 50 | C | 63 | A |
| 12 | D | 25 | D | 38 | C | 51 | B | 64 | B |
| 13 | B + D | 26 | B | 39 | A | 52 | C | 65 | B |

**After marking:** count your wrong answers per domain using the table at the top. The domain with the most misses is the one to re-read first.
