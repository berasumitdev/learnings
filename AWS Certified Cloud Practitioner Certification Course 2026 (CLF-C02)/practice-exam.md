# CLF-C02 Practice Exam

> 65 questions · 90 minutes · written to match the real exam's style and domain weights
> Study notes: [study-guide.md](study-guide.md)

**How to take it**

1. Set a 90-minute timer. No notes, no searching.
2. Write your answers on paper, 1 to 65. For "Choose TWO", write both letters.
3. When time is up, mark yourself with the answer key at the bottom. Then open each **Show answer** for the ones you got wrong, and read the linked section in the notes.
4. A "Choose TWO" question counts only if both letters are right, just like the real exam.

| Score | What it means |
|---|---|
| 52–65 (80%+) | Ready. Do the official AWS practice set, then book the exam |
| 46–51 (70–79%) | Close. Re-read your weakest domain and retake in 3 days |
| Below 46 | Go back through the Part for your weakest domain first |

**Questions per domain** (same weights as the real exam):

| Domain | Questions | Question numbers |
|---|---|---|
| 1. Cloud Concepts | 16 | 1, 7, 12, 17, 21, 26, 31, 36, 40, 42, 43, 47, 49, 52, 57, 61 |
| 2. Security and Compliance | 19 | 3, 6, 9, 13, 15, 20, 23, 28, 30, 34, 37, 41, 44, 48, 51, 54, 55, 58, 62 |
| 3. Cloud Technology and Services | 22 | 2, 5, 8, 10, 14, 16, 19, 22, 24, 27, 29, 32, 35, 38, 45, 50, 53, 56, 59, 60, 63, 65 |
| 4. Billing, Pricing, and Support | 8 | 4, 11, 18, 25, 33, 39, 46, 64 |

________________________________________________________________________________

### Question 1

A startup does not want to buy servers for a launch-day peak that may never happen. Which advantage of cloud computing does this describe?

- **A.** Benefit from massive economies of scale
- **B.** Increase speed and agility
- **C.** Go global in minutes
- **D.** Stop guessing capacity

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 1: Cloud Concepts

Not having to predict and buy capacity in advance is **stop guessing capacity**. Economies of scale are about AWS's lower unit costs; agility is about speed of getting resources; going global is about Regions.

Review: [Six Advantages of Cloud Computing](study-guide.md#six-advantages-of-cloud-computing)

</details>

________________________________________________________________________________

### Question 2

A company wants to run code automatically whenever an image is uploaded to an S3 bucket, without provisioning or managing servers. Which service should it use?

- **A.** AWS Lambda
- **B.** Amazon EC2
- **C.** AWS Elastic Beanstalk
- **D.** Amazon Lightsail

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 3: Cloud Technology and Services

Lambda runs code in response to events such as S3 uploads, with no servers to manage. EC2 and Lightsail are servers you manage; Elastic Beanstalk deploys whole applications onto EC2.

Review: [Serverless and AWS Lambda](study-guide.md#serverless-and-aws-lambda)

</details>

________________________________________________________________________________

### Question 3

Under the AWS shared responsibility model, which task is the customer's responsibility when using Amazon EC2?

- **A.** Physical security of the data centre
- **B.** Maintaining the hypervisor
- **C.** Patching the guest operating system
- **D.** Replacing failed disks in the host server

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 2: Security and Compliance

With EC2 (IaaS) the customer manages everything from the guest OS up, including patches. Physical security, the hypervisor and hardware are AWS's side: security OF the cloud.

Review: [Shared Responsibility Model](study-guide.md#shared-responsibility-model)

</details>

________________________________________________________________________________

### Question 4

A company has a workload that will run 24/7 for the next three years. It wants a large discount but must keep the freedom to change instance families and Regions. Which option fits best?

- **A.** On-Demand Instances
- **B.** Spot Instances
- **C.** Dedicated Hosts
- **D.** Compute Savings Plans

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 4: Billing, Pricing, and Support

Compute Savings Plans give up to 66% off for a 1- or 3-year $/hour commitment and apply across instance families, sizes, Regions, OS, and even Fargate and Lambda. Spot can be interrupted; On-Demand has no discount; Dedicated Hosts are the most expensive.

Review: [EC2 Pricing Options](study-guide.md#ec2-pricing-options)

</details>

________________________________________________________________________________

### Question 5

Several Linux EC2 instances in different Availability Zones must read and write the same files at the same time. Which storage service should be used?

- **A.** Amazon EFS
- **B.** Amazon EBS
- **C.** EC2 instance store
- **D.** Amazon S3 Glacier Deep Archive

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 3: Cloud Technology and Services

EFS is a shared NFS file system that many Linux instances across AZs can mount at once. An EBS volume belongs to one AZ and usually one instance; instance store is temporary and local; Deep Archive is for archives.

Review: [Amazon EFS and Amazon FSx](study-guide.md#amazon-efs-and-amazon-fsx)

</details>

________________________________________________________________________________

### Question 6

An auditor asks for AWS's SOC 2 report and ISO 27001 certificate. Where can the company download them?

- **A.** AWS Config
- **B.** AWS Audit Manager
- **C.** AWS Artifact
- **D.** Amazon Inspector

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 2: Security and Compliance

AWS Artifact gives self-service access to AWS's compliance reports and agreements. Config checks your own resources' configuration; Audit Manager collects evidence about your own usage; Inspector scans for vulnerabilities.

Review: [Compliance: AWS Artifact and Compliance Programs](study-guide.md#compliance-aws-artifact-and-compliance-programs)

</details>

________________________________________________________________________________

### Question 7

Which pillar of the AWS Well-Architected Framework includes the design principle "automatically recover from failure"?

- **A.** Operational excellence
- **B.** Reliability
- **C.** Performance efficiency
- **D.** Sustainability

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 1: Cloud Concepts

Reliability's principles include automatically recovering from failure, testing recovery procedures, scaling horizontally and stopping guessing capacity.

Review: [AWS Well-Architected Framework](study-guide.md#aws-well-architected-framework)

</details>

________________________________________________________________________________

### Question 8

A company serves users in Asia and Europe from two AWS Regions. It wants each user's DNS queries answered with the Region that gives that user the lowest latency. What should it use?

- **A.** Amazon CloudFront with geographic restrictions
- **B.** AWS Global Accelerator with weighted endpoints
- **C.** Elastic Load Balancing cross-zone load balancing
- **D.** Amazon Route 53 latency-based routing

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 3: Cloud Technology and Services

Route 53 is AWS's DNS service, and its latency-based routing policy returns the Region with the lowest latency for each user. The other options are not DNS routing policies.

Review: [Amazon Route 53](study-guide.md#amazon-route-53)

</details>

________________________________________________________________________________

### Question 9

Which of the following are best practices for the AWS account root user? (Choose TWO.)

- **A.** Enable multi-factor authentication (MFA)
- **B.** Create access keys for daily CLI use
- **C.** Share the root credentials with the administrator team
- **D.** Attach an IAM policy to limit its permissions
- **E.** Use it only for tasks that require the root user

<details>
<summary>Show answer</summary>

**Answer: A and E** · Domain 2: Security and Compliance

Protect root with MFA and use it only for the few tasks that require it. Never create root access keys or share the credentials. IAM policies cannot restrict the root user.

Review: [IAM: The Root User](study-guide.md#iam-the-root-user)

</details>

________________________________________________________________________________

### Question 10

Which AWS service is a fully managed NoSQL database that delivers single-digit millisecond performance at any scale?

- **A.** Amazon DynamoDB
- **B.** Amazon RDS
- **C.** Amazon Redshift
- **D.** Amazon Aurora

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 3: Cloud Technology and Services

DynamoDB is a serverless key-value and document (NoSQL) database built for consistent single-digit millisecond performance. RDS and Aurora are relational; Redshift is a data warehouse.

Review: [Amazon DynamoDB](study-guide.md#amazon-dynamodb)

</details>

________________________________________________________________________________

### Question 11

A team wants to estimate the monthly cost of a new three-tier application before deploying anything. Which tool should it use?

- **A.** AWS Cost Explorer
- **B.** AWS Budgets
- **C.** AWS Pricing Calculator
- **D.** AWS Cost and Usage Report

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 4: Billing, Pricing, and Support

The Pricing Calculator estimates costs before you build. Cost Explorer and the Cost and Usage Report analyse costs you already have; Budgets alerts on spending.

Review: [Cost Management Tools](study-guide.md#cost-management-tools)

</details>

________________________________________________________________________________

### Question 12

A company moves its application to Amazon EC2 exactly as it is, with no code changes. Which migration strategy is this?

- **A.** Refactor
- **B.** Rehost
- **C.** Replatform
- **D.** Repurchase

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 1: Cloud Concepts

Moving an application as-is is rehosting ("lift and shift"). Replatform makes small optimisations, refactor re-architects, and repurchase switches to a different product such as SaaS.

Review: [Migration Strategies: The 7 Rs](study-guide.md#migration-strategies-the-7-rs)

</details>

________________________________________________________________________________

### Question 13

An application running on EC2 needs to read objects from an S3 bucket. What is the MOST secure way to grant access?

- **A.** Store an IAM user's access keys in the application's configuration file
- **B.** Make the bucket public and keep the URL secret
- **C.** Use the root user's access keys
- **D.** Attach an IAM role with the required S3 permissions to the EC2 instance

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 2: Security and Compliance

An IAM role gives the instance temporary, automatically rotated credentials with only the permissions it needs. Stored access keys can leak, public buckets expose data to everyone, and root keys should never exist.

Review: [IAM: Users, Groups, Roles and Policies](study-guide.md#iam-users-groups-roles-and-policies)

</details>

________________________________________________________________________________

### Question 14

Which service distributes incoming application traffic across multiple EC2 instances in multiple Availability Zones and stops sending traffic to instances that fail health checks?

- **A.** Elastic Load Balancing
- **B.** Amazon Route 53
- **C.** AWS Auto Scaling
- **D.** Amazon CloudFront

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 3: Cloud Technology and Services

Elastic Load Balancing spreads traffic across healthy targets in several AZs. Auto Scaling changes the number of instances but doesn't route traffic; CloudFront is a CDN; Route 53 is DNS.

Review: [Elastic Load Balancing](study-guide.md#elastic-load-balancing)

</details>

________________________________________________________________________________

### Question 15

Which service uses machine learning and threat intelligence to detect malicious activity by analysing CloudTrail events, VPC Flow Logs and DNS logs?

- **A.** Amazon Inspector
- **B.** Amazon GuardDuty
- **C.** Amazon Macie
- **D.** Amazon Detective

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 2: Security and Compliance

GuardDuty is AWS's intelligent threat-detection service built on those log sources. Inspector finds software vulnerabilities, Macie finds sensitive data in S3, and Detective investigates findings after the fact.

Review: [Threat Detection and Security Posture](study-guide.md#threat-detection-and-security-posture)

</details>

________________________________________________________________________________

### Question 16

A media company wants its videos and images cached at locations close to viewers around the world to reduce latency. Which service should it use?

- **A.** S3 Transfer Acceleration
- **B.** AWS Direct Connect
- **C.** Amazon CloudFront
- **D.** AWS Global Accelerator

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 3: Cloud Technology and Services

CloudFront is AWS's content delivery network and caches content at edge locations. Global Accelerator improves routing but does not cache; Transfer Acceleration speeds up uploads to S3; Direct Connect is a private network line.

Review: [CloudFront, Global Accelerator and API Gateway](study-guide.md#cloudfront-global-accelerator-and-api-gateway)

</details>

________________________________________________________________________________

### Question 17

Which of the following are business outcomes of using the AWS Cloud Adoption Framework (AWS CAF)? (Choose TWO.)

- **A.** Free AWS credits for the migration
- **B.** Reduced business risk
- **C.** Increased operational efficiency
- **D.** Guaranteed 100% uptime
- **E.** Removal of all security responsibilities

<details>
<summary>Show answer</summary>

**Answer: B and C** · Domain 1: Cloud Concepts

The CAF lists four outcomes: reduced business risk, improved ESG performance, increased revenue and increased operational efficiency. It gives no credits or uptime guarantees, and security stays shared.

Review: [AWS Cloud Adoption Framework (AWS CAF)](study-guide.md#aws-cloud-adoption-framework-aws-caf)

</details>

________________________________________________________________________________

### Question 18

Which is the lowest-cost AWS Support plan that includes 24/7 phone access to Cloud Support Engineers?

- **A.** Basic
- **B.** Developer
- **C.** Enterprise
- **D.** Business

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 4: Billing, Pricing, and Support

Business is the cheapest plan with 24/7 phone, chat and email support. Developer has business-hours email only; Basic has no technical support; Enterprise also has it but costs far more.

Review: [AWS Support Plans](study-guide.md#aws-support-plans)

</details>

________________________________________________________________________________

### Question 19

A company must keep records for 7 years for compliance. They will almost never be read, and retrieval within 48 hours is acceptable. Which S3 storage class is MOST cost-effective?

- **A.** S3 Glacier Deep Archive
- **B.** S3 Standard-IA
- **C.** S3 One Zone-IA
- **D.** S3 Glacier Instant Retrieval

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 3: Cloud Technology and Services

Glacier Deep Archive is the cheapest class, designed for long-term retention with retrieval within 12 hours (standard) or 48 hours (bulk). The other classes cost more because they offer instant access.

Review: [Amazon S3](study-guide.md#amazon-s3)

</details>

________________________________________________________________________________

### Question 20

A company wants to centrally manage 30 AWS accounts, group them into organizational units and receive a single consolidated bill. Which service should it use?

- **A.** AWS IAM Identity Center
- **B.** AWS Config
- **C.** AWS Organizations
- **D.** AWS Trusted Advisor

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 2: Security and Compliance

AWS Organizations manages multiple accounts, OUs, service control policies and consolidated billing. Identity Center handles sign-in, Config tracks configuration, Trusted Advisor gives recommendations.

Review: [AWS Organizations and Control Tower](study-guide.md#aws-organizations-and-control-tower)

</details>

________________________________________________________________________________

### Question 21

Which statement BEST describes elasticity?

- **A.** The ability to keep data safe from loss
- **B.** The ability to automatically add and remove resources to match demand
- **C.** The ability to keep running with zero downtime when a component fails
- **D.** The ability to deploy in multiple Regions within minutes

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 1: Cloud Concepts

Elasticity is scaling out **and in** automatically with demand. Data safety is durability, zero downtime is fault tolerance, and deploying worldwide is going global in minutes.

Review: [Cloud Architecture Terminologies](study-guide.md#cloud-architecture-terminologies)

</details>

________________________________________________________________________________

### Question 22

A company needs a private, dedicated network connection from its data centre to AWS that does not use the public internet and gives consistent performance. Which service meets this need?

- **A.** AWS Site-to-Site VPN
- **B.** AWS Client VPN
- **C.** VPC Peering
- **D.** AWS Direct Connect

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 3: Cloud Technology and Services

Direct Connect is a dedicated private line to AWS. Site-to-Site VPN and Client VPN run encrypted tunnels over the public internet; VPC Peering connects two VPCs.

Review: [AWS Direct Connect](study-guide.md#aws-direct-connect)

</details>

________________________________________________________________________________

### Question 23

Which AWS service helps protect a web application from SQL injection and cross-site scripting attacks?

- **A.** AWS Shield Standard
- **B.** AWS WAF
- **C.** Amazon GuardDuty
- **D.** Network ACLs

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 2: Security and Compliance

AWS WAF filters HTTP requests with rules that block SQL injection, XSS and other web exploits. Shield protects against DDoS floods, GuardDuty detects threats from logs, and NACLs filter by IP and port only.

Review: [Network and Application Protection: WAF, Shield and Firewalls](study-guide.md#network-and-application-protection-waf-shield-and-firewalls)

</details>

________________________________________________________________________________

### Question 24

A data team wants to run SQL queries directly on log files stored in Amazon S3, without loading them into a database or managing any servers. Which service should it use?

- **A.** Amazon Redshift
- **B.** Amazon EMR
- **C.** Amazon Athena
- **D.** AWS Glue

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 3: Cloud Technology and Services

Athena is serverless and queries data in S3 in place with standard SQL, charging per TB scanned. Redshift needs data loaded into a warehouse, EMR runs big-data clusters, and Glue is for ETL and cataloguing.

Review: [Analytics Services](study-guide.md#analytics-services)

</details>

________________________________________________________________________________

### Question 25

A company has several AWS accounts in AWS Organizations with consolidated billing. Which benefits does this provide? (Choose TWO.)

- **A.** Usage is combined across accounts to reach volume pricing tiers sooner
- **B.** Every account receives the Business Support plan for free
- **C.** All data transfer between accounts becomes free
- **D.** AWS manages the IAM users in every account
- **E.** Reserved Instance and Savings Plans discounts can be shared across accounts

<details>
<summary>Show answer</summary>

**Answer: A and E** · Domain 4: Billing, Pricing, and Support

Consolidated billing combines usage for volume discounts and shares RI and Savings Plans discounts, at no extra cost. It doesn't include support plans, free data transfer or IAM management.

Review: [AWS Organizations and Consolidated Billing](study-guide.md#aws-organizations-and-consolidated-billing)

</details>

________________________________________________________________________________

### Question 26

Which of the following is an example of trading fixed expense for variable expense?

- **A.** Buying servers for a new data centre
- **B.** Signing a five-year lease for data centre space
- **C.** Paying each month only for the compute time actually used
- **D.** Purchasing perpetual software licences upfront

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 1: Cloud Concepts

Paying only for what you use, as you use it, is a variable expense. The other three are fixed, upfront commitments.

Review: [Cloud Economics](study-guide.md#cloud-economics)

</details>

________________________________________________________________________________

### Question 27

A company already runs its containers on Kubernetes in its own data centre and wants a managed Kubernetes service on AWS. Which service should it choose?

- **A.** Amazon ECS
- **B.** Amazon ECR
- **C.** AWS Fargate
- **D.** Amazon EKS

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 3: Cloud Technology and Services

Amazon EKS is managed Kubernetes. ECS is AWS's own orchestrator (not Kubernetes), ECR stores container images, and Fargate is a serverless compute engine that ECS or EKS can use.

Review: [Containers: ECS, EKS, Fargate and ECR](study-guide.md#containers-ecs-eks-fargate-and-ecr)

</details>

________________________________________________________________________________

### Question 28

Who is responsible for patching the database engine of an Amazon RDS for MySQL database?

- **A.** AWS
- **B.** The customer
- **C.** Both share it equally
- **D.** An AWS Partner

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 2: Security and Compliance

RDS is a managed service, so AWS installs and patches the OS and the database engine. The customer still manages database users, network access, encryption settings and data.

Review: [Shared Responsibility Model](study-guide.md#shared-responsibility-model)

</details>

________________________________________________________________________________

### Question 29

Which AWS service decouples application components by holding messages in a queue until a consumer is ready to process them?

- **A.** Amazon SNS
- **B.** Amazon SQS
- **C.** Amazon EventBridge
- **D.** AWS Step Functions

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 3: Cloud Technology and Services

SQS is a managed message queue where consumers pull messages at their own pace. SNS pushes to subscribers, EventBridge routes events by rules, and Step Functions orchestrates workflows.

Review: [Application Integration: SQS, SNS, EventBridge, Step Functions](study-guide.md#application-integration-sqs-sns-eventbridge-step-functions)

</details>

________________________________________________________________________________

### Question 30

A security engineer needs to find out which IAM user deleted an S3 bucket yesterday. Which service should be used?

- **A.** Amazon CloudWatch
- **B.** AWS Config
- **C.** AWS Trusted Advisor
- **D.** AWS CloudTrail

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 2: Security and Compliance

CloudTrail records API calls: who did what, when and from where. Config records configuration state, CloudWatch records performance metrics and logs, and Trusted Advisor gives recommendations.

Review: [Logging, Auditing and Governance: CloudTrail, Config, CloudWatch, Audit Manager](study-guide.md#logging-auditing-and-governance-cloudtrail-config-cloudwatch-audit-manager)

</details>

________________________________________________________________________________

### Question 31

A company plans to move its self-managed MySQL database from an on-premises server to Amazon RDS for MySQL, without changing the application's code. Which migration strategy is this?

- **A.** Replatform
- **B.** Rehost
- **C.** Refactor
- **D.** Retire

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 1: Cloud Concepts

Moving to a managed version of the same database without redesigning the app is replatforming ("lift, tinker and shift"). Rehost would move the database server as-is to EC2.

Review: [Migration Strategies: The 7 Rs](study-guide.md#migration-strategies-the-7-rs)

</details>

________________________________________________________________________________

### Question 32

What is an AWS Availability Zone?

- **A.** A geographic area that contains multiple Regions
- **B.** A caching site used by Amazon CloudFront
- **C.** One or more discrete data centres with redundant power, networking and connectivity within a Region
- **D.** A telecom provider's 5G site that runs AWS compute

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 3: Cloud Technology and Services

An AZ is one or more data centres inside a Region, isolated from the other AZs. A Region contains AZs (not the other way round); caching sites are edge locations; 5G sites are Wavelength Zones.

Review: [Availability Zones](study-guide.md#availability-zones)

</details>

________________________________________________________________________________

### Question 33

A company runs a nightly batch job that can be stopped and restarted at any time. It wants the lowest possible compute cost. Which EC2 option should it use?

- **A.** On-Demand Instances
- **B.** Spot Instances
- **C.** Reserved Instances
- **D.** Dedicated Instances

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 4: Billing, Pricing, and Support

Spot Instances offer up to 90% off for interruptible work. Reserved Instances need a 1- or 3-year commitment, On-Demand is full price, and Dedicated Instances cost extra.

Review: [EC2 Pricing Options](study-guide.md#ec2-pricing-options)

</details>

________________________________________________________________________________

### Question 34

A company must find out whether any of its S3 buckets contain credit card numbers or other personal data. Which service should it use?

- **A.** Amazon Inspector
- **B.** AWS KMS
- **C.** AWS Shield
- **D.** Amazon Macie

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 2: Security and Compliance

Macie uses machine learning and pattern matching to discover sensitive data such as PII in S3. Inspector scans for software vulnerabilities, KMS manages keys, and Shield protects against DDoS.

Review: [Threat Detection and Security Posture](study-guide.md#threat-detection-and-security-posture)

</details>

________________________________________________________________________________

### Question 35

A company runs Windows applications that need a shared file system using the SMB protocol and integrated with Active Directory. Which service should it use?

- **A.** Amazon FSx for Windows File Server
- **B.** Amazon EFS
- **C.** Amazon FSx for Lustre
- **D.** Amazon EBS

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 3: Cloud Technology and Services

FSx for Windows File Server provides fully managed Windows shares (SMB, NTFS, Active Directory). EFS is NFS for Linux, FSx for Lustre is for HPC, and EBS is block storage for one instance.

Review: [Amazon EFS and Amazon FSx](study-guide.md#amazon-efs-and-amazon-fsx)

</details>

________________________________________________________________________________

### Question 36

Which AWS CAF perspective focuses on staff skills, training, culture and organisational change?

- **A.** Business
- **B.** People
- **C.** Governance
- **D.** Operations

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 1: Cloud Concepts

The People perspective covers culture, organisation structure, leadership, skills and change management. Business covers strategy and outcomes, Governance covers programme management and risk, Operations covers running services.

Review: [AWS Cloud Adoption Framework (AWS CAF)](study-guide.md#aws-cloud-adoption-framework-aws-caf)

</details>

________________________________________________________________________________

### Question 37

Which of the following tasks can ONLY be performed by the AWS account root user? (Choose TWO.)

- **A.** Launching an EC2 instance
- **B.** Creating an IAM group
- **C.** Closing the AWS account
- **D.** Changing the email address of the root user
- **E.** Viewing CloudWatch metrics

<details>
<summary>Show answer</summary>

**Answer: C and D** · Domain 2: Security and Compliance

Closing the account and changing account settings such as the root email address require the root user. The other tasks can be done by any IAM identity with the right permissions.

Review: [IAM: The Root User](study-guide.md#iam-the-root-user)

</details>

________________________________________________________________________________

### Question 38

A developer wants to deploy a web application by uploading the code, while AWS automatically handles capacity provisioning, load balancing, auto scaling and health monitoring. Which service should be used?

- **A.** AWS CloudFormation
- **B.** Amazon EC2
- **C.** AWS Elastic Beanstalk
- **D.** Amazon Lightsail

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 3: Cloud Technology and Services

Elastic Beanstalk is AWS's PaaS: upload code and it builds and manages the environment. CloudFormation needs you to describe every resource yourself, EC2 is raw servers, and Lightsail is simple fixed-price servers.

Review: [Other Compute Services: Elastic Beanstalk, Lightsail, Batch](study-guide.md#other-compute-services-elastic-beanstalk-lightsail-batch)

</details>

________________________________________________________________________________

### Question 39

Which AWS tool can send an alert when actual or forecasted monthly costs exceed a threshold the company sets?

- **A.** AWS Budgets
- **B.** AWS Cost Explorer
- **C.** AWS Pricing Calculator
- **D.** AWS Trusted Advisor

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 4: Billing, Pricing, and Support

AWS Budgets alerts on actual or forecasted spending against a budget you define, and can even take actions. Cost Explorer analyses spending, the Pricing Calculator estimates before you build, and Trusted Advisor gives recommendations.

Review: [Cost Management Tools](study-guide.md#cost-management-tools)

</details>

________________________________________________________________________________

### Question 40

During migration planning, a company finds an internal application that nobody has used for 18 months. Which migration strategy should it apply?

- **A.** Retain
- **B.** Rehost
- **C.** Relocate
- **D.** Retire

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 1: Cloud Concepts

Applications that are no longer needed should be retired (decommissioned), which saves money. Retain keeps an application on-premises because it's still needed.

Review: [Migration Strategies: The 7 Rs](study-guide.md#migration-strategies-the-7-rs)

</details>

________________________________________________________________________________

### Question 41

Which statement about security groups is correct?

- **A.** They operate at the instance level and are stateful
- **B.** They operate at the subnet level and are stateless
- **C.** They support explicit deny rules
- **D.** They apply to an entire Region

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 2: Security and Compliance

Security groups are instance-level, stateful firewalls with allow rules only. Network ACLs are the subnet-level, stateless firewalls that support deny rules.

Review: [VPC (Virtual Private Cloud)](study-guide.md#vpc-virtual-private-cloud)

</details>

________________________________________________________________________________

### Question 42

Which pillar of the AWS Well-Architected Framework focuses on minimising the environmental impact of running cloud workloads?

- **A.** Cost optimization
- **B.** Performance efficiency
- **C.** Reliability
- **D.** Sustainability

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 1: Cloud Concepts

Sustainability, the sixth pillar (added in 2021), focuses on reducing energy use and environmental impact, for example by maximising utilisation.

Review: [AWS Well-Architected Framework](study-guide.md#aws-well-architected-framework)

</details>

________________________________________________________________________________

### Question 43

A company must move 500 TB of data from its data centre to AWS. Its internet connection is slow and the move must finish within a few weeks. Which option is MOST suitable?

- **A.** AWS Site-to-Site VPN
- **B.** Amazon CloudFront
- **C.** AWS Snowball Edge
- **D.** S3 Transfer Acceleration

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 1: Cloud Concepts

Over a slow link, 500 TB would take months. Snowball Edge devices are shipped to you, loaded locally and shipped back. A VPN and Transfer Acceleration still depend on the slow internet link; CloudFront delivers content to users.

Review: [Migration Tools and Data Transfer](study-guide.md#migration-tools-and-data-transfer)

</details>

________________________________________________________________________________

### Question 44

Which service lets a company create and control the encryption keys used to encrypt data in S3, EBS and RDS?

- **A.** AWS Certificate Manager
- **B.** AWS Key Management Service (KMS)
- **C.** AWS Secrets Manager
- **D.** AWS Shield

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 2: Security and Compliance

KMS creates and manages encryption keys and integrates with S3, EBS, RDS and many more services. ACM manages TLS certificates, Secrets Manager stores secrets, and Shield is DDoS protection.

Review: [Encryption and Key Management](study-guide.md#encryption-and-key-management)

</details>

________________________________________________________________________________

### Question 45

Which database service is BEST suited for running complex analytical queries across petabytes of historical sales data?

- **A.** Amazon DynamoDB
- **B.** Amazon ElastiCache
- **C.** Amazon RDS for MySQL
- **D.** Amazon Redshift

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 3: Cloud Technology and Services

Redshift is a columnar data warehouse built for OLAP analytics on huge datasets. DynamoDB and RDS are for transactions (OLTP), and ElastiCache is an in-memory cache.

Review: [Other Databases: ElastiCache, Redshift and Purpose-Built Databases](study-guide.md#other-databases-elasticache-redshift-and-purpose-built-databases)

</details>

________________________________________________________________________________

### Question 46

Which AWS Support plan includes a designated Technical Account Manager (TAM)?

- **A.** Enterprise
- **B.** Enterprise On-Ramp
- **C.** Business
- **D.** Developer

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 4: Billing, Pricing, and Support

Enterprise includes a designated TAM. Enterprise On-Ramp gives access to a pool of TAMs; Business and Developer have no TAM.

Review: [AWS Support Plans](study-guide.md#aws-support-plans)

</details>

________________________________________________________________________________

### Question 47

Which of the following help make an application highly available on AWS? (Choose TWO.)

- **A.** Running the whole application on one large EC2 instance
- **B.** Deploying resources across multiple Availability Zones
- **C.** Storing all data on instance store volumes
- **D.** Disabling load balancer health checks
- **E.** Using a load balancer to send traffic only to healthy instances

<details>
<summary>Show answer</summary>

**Answer: B and E** · Domain 1: Cloud Concepts

High availability comes from removing single points of failure: several AZs plus a load balancer with health checks. One big instance is a single point of failure, and instance store data is lost when an instance stops.

Review: [Cloud Architecture Terminologies](study-guide.md#cloud-architecture-terminologies)

</details>

________________________________________________________________________________

### Question 48

A company wants employees to sign in once with their existing corporate credentials and then access several AWS accounts. Which service should it use?

- **A.** Amazon Cognito
- **B.** IAM groups
- **C.** AWS IAM Identity Center
- **D.** Amazon Inspector

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 2: Security and Compliance

IAM Identity Center provides single sign-on for the workforce across multiple AWS accounts and connects to existing identity providers. Cognito is for an application's customers, not employees.

Review: [IAM Identity Center, Federation and Cognito](study-guide.md#iam-identity-center-federation-and-cognito)

</details>

________________________________________________________________________________

### Question 49

Which costs of running an on-premises data centre does a company STOP paying directly when it moves workloads to AWS? (Choose TWO.)

- **A.** Developing new application features
- **B.** Training staff to use the business application
- **C.** Data centre power and cooling
- **D.** Responsibility for its own customer data
- **E.** Replacing server hardware every few years

<details>
<summary>Show answer</summary>

**Answer: C and E** · Domain 1: Cloud Concepts

Power, cooling and hardware refreshes are part of on-premises total cost of ownership that AWS takes over. Building features, training users and protecting your own data remain the company's job.

Review: [Cloud Economics](study-guide.md#cloud-economics)

</details>

________________________________________________________________________________

### Question 50

EC2 instances in a private subnet must download software updates from the internet, but must not accept connections started from the internet. What should be used?

- **A.** An Internet Gateway attached to the private subnet
- **B.** A NAT Gateway in a public subnet
- **C.** VPC Peering
- **D.** A gateway VPC endpoint

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 3: Cloud Technology and Services

A NAT Gateway lets private instances start outbound connections while blocking inbound ones. An Internet Gateway route would make the subnet public, peering connects VPCs, and gateway endpoints only reach S3 and DynamoDB.

Review: [VPC (Virtual Private Cloud)](study-guide.md#vpc-virtual-private-cloud)

</details>

________________________________________________________________________________

### Question 51

Which service provides 24/7 access to a DDoS response team and protects against DDoS-related scaling charges?

- **A.** AWS Shield Advanced
- **B.** AWS Shield Standard
- **C.** AWS WAF
- **D.** AWS Firewall Manager

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 2: Security and Compliance

Shield Advanced ($3,000/month) adds the Shield Response Team, cost protection and advanced detection. Shield Standard is free and automatic but has neither.

Review: [Network and Application Protection: WAF, Shield and Firewalls](study-guide.md#network-and-application-protection-waf-shield-and-firewalls)

</details>

________________________________________________________________________________

### Question 52

Which TWO of the following are advantages of cloud computing as defined by AWS? (Choose TWO.)

- **A.** Trade variable expense for fixed expense
- **B.** Increase ownership of physical hardware
- **C.** Benefit from massive economies of scale
- **D.** Go global in minutes
- **E.** Guarantee zero downtime for every application

<details>
<summary>Show answer</summary>

**Answer: C and D** · Domain 1: Cloud Concepts

Economies of scale and going global in minutes are two of the six advantages. The real advantage is trading **fixed for variable** expense (option A reverses it), and AWS doesn't guarantee zero downtime.

Review: [Six Advantages of Cloud Computing](study-guide.md#six-advantages-of-cloud-computing)

</details>

________________________________________________________________________________

### Question 53

Which AWS service converts text into lifelike speech?

- **A.** Amazon Transcribe
- **B.** Amazon Comprehend
- **C.** Amazon Lex
- **D.** Amazon Polly

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 3: Cloud Technology and Services

Polly turns text into speech. Transcribe does the opposite (speech to text), Comprehend analyses text, and Lex builds chatbots.

Review: [AI and Machine Learning Services](study-guide.md#ai-and-machine-learning-services)

</details>

________________________________________________________________________________

### Question 54

Which AWS service can report, as part of its best-practice checks, that the root user has no MFA and that a security group allows unrestricted access on port 22?

- **A.** AWS Trusted Advisor
- **B.** Amazon Macie
- **C.** AWS Artifact
- **D.** Amazon Inspector

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 2: Security and Compliance

Trusted Advisor's security checks include MFA on root and security groups open to the world. Macie finds sensitive data, Artifact provides compliance reports, and Inspector scans for software vulnerabilities.

Review: [AWS Trusted Advisor and AWS Health Dashboard](study-guide.md#aws-trusted-advisor-and-aws-health-dashboard)

</details>

________________________________________________________________________________

### Question 55

Which service continuously records configuration changes to resources and evaluates them against rules such as "all EBS volumes must be encrypted"?

- **A.** AWS CloudTrail
- **B.** Amazon CloudWatch
- **C.** AWS Config
- **D.** AWS Artifact

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 2: Security and Compliance

AWS Config records configuration history and evaluates compliance with Config rules. CloudTrail records API calls, CloudWatch handles metrics and alarms, and Artifact holds AWS's compliance reports.

Review: [Logging, Auditing and Governance: CloudTrail, Config, CloudWatch, Audit Manager](study-guide.md#logging-auditing-and-governance-cloudtrail-config-cloudwatch-audit-manager)

</details>

________________________________________________________________________________

### Question 56

When an order is placed, a company wants to notify an email address, an SQS queue and a Lambda function at the same time. Which service should it use?

- **A.** Amazon SQS
- **B.** Amazon SNS
- **C.** AWS Step Functions
- **D.** Amazon SES

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 3: Cloud Technology and Services

SNS publishes one message to a topic and pushes it to all subscribers, including email, SQS and Lambda (fan-out). SQS is a single queue, Step Functions orchestrates workflows, and SES sends email only.

Review: [Application Integration: SQS, SNS, EventBridge, Step Functions](study-guide.md#application-integration-sqs-sns-eventbridge-step-functions)

</details>

________________________________________________________________________________

### Question 57

What does the Recovery Point Objective (RPO) measure?

- **A.** The maximum acceptable downtime after a disaster
- **B.** The time needed to launch a replacement instance
- **C.** The number of backup copies stored
- **D.** The maximum acceptable data loss, measured in time

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 1: Cloud Concepts

RPO is how much data (measured as time since the last good copy) the business can afford to lose. The maximum acceptable downtime is RTO.

Review: [Business Continuity and Disaster Recovery (RTO and RPO)](study-guide.md#business-continuity-and-disaster-recovery-rto-and-rpo)

</details>

________________________________________________________________________________

### Question 58

Which IAM identity provides temporary credentials and can be assumed by AWS services or by users from another AWS account?

- **A.** IAM user
- **B.** IAM role
- **C.** IAM group
- **D.** IAM policy

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 2: Security and Compliance

Roles have no long-term credentials; trusted entities assume them and receive temporary credentials. Users have long-term credentials, groups are collections of users, and policies are permission documents.

Review: [IAM: Users, Groups, Roles and Policies](study-guide.md#iam-users-groups-roles-and-policies)

</details>

________________________________________________________________________________

### Question 59

Which service lets a company run AWS infrastructure and services in its own data centre, using the same APIs and tools as in AWS Regions?

- **A.** AWS Local Zones
- **B.** AWS Wavelength
- **C.** AWS Outposts
- **D.** AWS Snowball Edge

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 3: Cloud Technology and Services

Outposts installs AWS-managed racks or servers on-premises. Local Zones are AWS sites in big cities, Wavelength sits in telecom 5G networks, and Snowball Edge is a portable transfer and edge device.

Review: [AWS Outposts](study-guide.md#aws-outposts)

</details>

________________________________________________________________________________

### Question 60

Which S3 feature automatically moves objects to cheaper storage classes, or deletes them, as they age?

- **A.** S3 Versioning
- **B.** S3 Cross-Region Replication
- **C.** S3 Transfer Acceleration
- **D.** S3 Lifecycle policies

<details>
<summary>Show answer</summary>

**Answer: D** · Domain 3: Cloud Technology and Services

Lifecycle policies transition objects between storage classes and expire them on a schedule. Versioning keeps old versions, replication copies objects, and Transfer Acceleration speeds up uploads.

Review: [Amazon S3](study-guide.md#amazon-s3)

</details>

________________________________________________________________________________

### Question 61

A company keeps some systems in its own data centre and connects them to workloads running on AWS. Which cloud deployment model is this?

- **A.** Hybrid
- **B.** Cloud (all-in)
- **C.** On-premises
- **D.** Multi-Region

<details>
<summary>Show answer</summary>

**Answer: A** · Domain 1: Cloud Concepts

Combining on-premises infrastructure with cloud resources is a hybrid deployment. Multi-Region is an architecture choice, not a deployment model.

Review: [Cloud Deployment Models](study-guide.md#cloud-deployment-models)

</details>

________________________________________________________________________________

### Question 62

Which service gives a single place to view and prioritise security findings from GuardDuty, Inspector and Macie, and checks accounts against security standards such as the CIS AWS Foundations Benchmark?

- **A.** Amazon Detective
- **B.** AWS Security Hub
- **C.** AWS Trusted Advisor
- **D.** Amazon CloudWatch

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 2: Security and Compliance

Security Hub aggregates findings across services and accounts and runs automated security-standard checks. Detective investigates root causes; Trusted Advisor covers broader best practices.

Review: [Threat Detection and Security Posture](study-guide.md#threat-detection-and-security-posture)

</details>

________________________________________________________________________________

### Question 63

Which TWO of the following AWS services are serverless? (Choose TWO.)

- **A.** AWS Lambda
- **B.** Amazon EC2
- **C.** Amazon RDS for Oracle
- **D.** Amazon DynamoDB
- **E.** EC2 Dedicated Hosts

<details>
<summary>Show answer</summary>

**Answer: A and D** · Domain 3: Cloud Technology and Services

Lambda and DynamoDB need no server provisioning, scale automatically and charge by use. EC2, RDS for Oracle and Dedicated Hosts all run on instances you choose and pay for while they run.

Review: [Serverless and AWS Lambda](study-guide.md#serverless-and-aws-lambda)

</details>

________________________________________________________________________________

### Question 64

A company wants to use its existing Windows Server licences, which are counted per physical socket, on AWS. Which EC2 option should it use?

- **A.** Spot Instances
- **B.** On-Demand Instances
- **C.** Dedicated Hosts
- **D.** Compute Savings Plans

<details>
<summary>Show answer</summary>

**Answer: C** · Domain 4: Billing, Pricing, and Support

Dedicated Hosts give a whole physical server with visibility of sockets and cores, which is needed to bring per-socket or per-core licences (BYOL).

Review: [EC2 Pricing Options](study-guide.md#ec2-pricing-options)

</details>

________________________________________________________________________________

### Question 65

Which AWS database is MySQL- and PostgreSQL-compatible and stores six copies of the data across three Availability Zones?

- **A.** Amazon DocumentDB
- **B.** Amazon Aurora
- **C.** Amazon Neptune
- **D.** Amazon DynamoDB

<details>
<summary>Show answer</summary>

**Answer: B** · Domain 3: Cloud Technology and Services

Aurora is AWS's cloud-native relational database, compatible with MySQL and PostgreSQL, with storage replicated six ways across three AZs. DocumentDB is MongoDB-compatible, Neptune is a graph database, and DynamoDB is NoSQL.

Review: [Databases: Self-Managed vs Managed, Amazon RDS and Aurora](study-guide.md#databases-self-managed-vs-managed-amazon-rds-and-aurora)

</details>

________________________________________________________________________________

## Answer Key

| Q | Answer | Q | Answer | Q | Answer | Q | Answer | Q | Answer |
|---|---|---|---|---|---|---|---|---|---|
| 1 | D | 14 | A | 27 | D | 40 | D | 53 | D |
| 2 | A | 15 | B | 28 | A | 41 | A | 54 | A |
| 3 | C | 16 | C | 29 | B | 42 | D | 55 | C |
| 4 | D | 17 | B + C | 30 | D | 43 | C | 56 | B |
| 5 | A | 18 | D | 31 | A | 44 | B | 57 | D |
| 6 | C | 19 | A | 32 | C | 45 | D | 58 | B |
| 7 | B | 20 | C | 33 | B | 46 | A | 59 | C |
| 8 | D | 21 | B | 34 | D | 47 | B + E | 60 | D |
| 9 | A + E | 22 | D | 35 | A | 48 | C | 61 | A |
| 10 | A | 23 | B | 36 | B | 49 | C + E | 62 | B |
| 11 | C | 24 | C | 37 | C + D | 50 | B | 63 | A + D |
| 12 | B | 25 | A + E | 38 | C | 51 | A | 64 | C |
| 13 | D | 26 | C | 39 | A | 52 | C + D | 65 | B |

**After marking:** count your wrong answers per domain using the table at the top. The domain with the most misses is the Part to re-read first.
