# Reference Material Analysis & Source Audit (7 Facebook URLs)

**Last Verified:** 2026-12-27  
**Inspection Policy:** Publicly viewable content only. No login performed, no login wall bypassed, no CAPTCHA solved, no content fabricated for inaccessible resources.  
**Supplemental Research Standards Verified (2025–2026):**
- DORA Software Delivery Metrics (**5 metrics** — Deployment Rework Rate added as the 5th metric; MTTR redefined as Failed Deployment Recovery Time).
- NIST SP 800-61 Rev. 3 (April 2025 — supersedes Rev. 2; aligns Incident Response with NIST CSF 2.0 functions: Govern, Identify, Protect, Detect, Respond, Recover).
- Model Context Protocol (MCP) official architecture (JSON-RPC, client–host–server model).
- OWASP Top 10 for LLM Applications 2026 Edition (`LLM01:2026`–`LLM10:2026`, published August 2026).

---

## Master Reference Summary Table

| Ref | URL | Status | Creator / Page | Title / Topic | Extracted Items |
|---|---|---|---|---|---|
| **Ref 1** | https://www.facebook.com/share/r/1CheVmm41U/ | Accessible | Codesera (`codesera.io`) | 8 Types of Neural Networks | **8 / 8** |
| **Ref 2** | https://www.facebook.com/share/p/1CqRinZxBC/ | **Inaccessible (Login Wall)** | Not visible (numeric ID `100063901299675`) | Unknown — **Do NOT invent** | **0** (pending user upload) |
| **Ref 3** | https://www.facebook.com/share/r/1F41RfUJa4/ | Accessible | Coder.X | 10 OOP Concepts Every Dev Should Know | **10 / 10** (incl. #9 & #10 verbatim) |
| **Ref 4** | https://www.facebook.com/share/r/1CKvd8h5oh/ | Accessible | Coder.X | 50 Concepts Asked in Cybersecurity Interviews | **50 / 50** (all 5 slides verbatim) |
| **Ref 5** | https://www.facebook.com/share/r/19qbmGPknk/ | Accessible | Coder.X | 50 Concepts Asked in DevOps Interviews | **50 / 50** (incl. #30 *Probes & autoscaling* verbatim; #49 title hit 30s modal during pass 2, description verbatim) |
| **Ref 6** | https://www.facebook.com/share/r/1Haf2emN1L/ | Accessible | Code Crack (`CodeCrackAI`) | 12 LLM Concepts | **12 / 12** (all verbatim) |
| **Ref 7** | https://www.facebook.com/share/r/1JeidhsnYN/ | Accessible | HackProduct (`@HACKPRODUCT`) | System Design Interview Prep: 15 Patterns | **15 / 15** (all verbatim) |

**Total Verifiable Concepts Extracted:** **145 items** across 6 accessible reels. *(Comments on all reels require login and were not read.)*

---

## Per-Reference Detailed Analysis

### Ref 1 — 8 Types of Neural Networks (`share/r/1CheVmm41U/`)
- **Canonical URL:** `https://www.facebook.com/reel/29790883107212237`
- **Creator:** Codesera (`codesera.io`)
- **Hashtags:** `#MachineLearning #ArtificialIntelligence #DeepLearning #NeuralNetworks #DataScience`
- **Extracted Concepts (8/8 verbatim):**
  1. `MLP` (*fully connected*) — simple, tabular predictions
  2. `LSTM` (*gated memory*) — sequences: text, audio, time series
  3. `Transformer` (*attention*) — engine behind modern LLMs
  4. `Autoencoder` (*compress and rebuild*) — denoising and anomaly detection
  5. `CNN` (*sliding filters*) — edges, shapes, textures in images
  6. `GAN` (*two-player game*) — generator vs critic
  7. `Diffusion` (*denoising*) — removes noise step by step to create images
  8. `GNN` (*graph messages*) — graphs, molecules, networks
- **Tools / Technologies / Skills Mentioned:** General deep learning architectures (no vendor frameworks named).
- **Missing Prerequisites Added to Curriculum:** AI vs ML vs DL vs GenAI, Supervised/Unsupervised/RL, Weights/Loss/Training/Inference, Overfitting/Underfitting & Evaluation Metrics.

### Ref 2 — Inaccessible Post (`share/p/1CqRinZxBC/`)
- **Status:** **Confirmed hard redirect to Facebook Login** (`story_fbid=1698286542311373`, `id=100063901299675`). Zero public caption, author name, image, or preview is visible without authentication.
- **Data Integrity Rule Applied:** Zero topics were invented or guessed from this link.
- **Action Requested From User:** Please share **screenshots, screen recording/video, or pasted transcript/text** of post `1CqRinZxBC` so its exact concepts can be extracted and merged into the appropriate domain and module.

### Ref 3 — 10 OOP Concepts Every Dev Should Know (`share/r/1F41RfUJa4/`)
- **Canonical URL:** `https://www.facebook.com/reel/2561808837634912`
- **Creator:** Coder.X
- **Hashtags:** `#Java #Python #OOP #Programming #SystemDesign`
- **Extracted Concepts (10/10 verbatim — #9 and #10 verified on second pass):**
  1. `Class & Object` — "One blueprint, many objects"
  2. `Constructor` — "Sets up each new object"
  3. `Encapsulation` — "Data hidden behind methods"
  4. `Abstraction` — "Use it without the details"
  5. `Inheritance` — "Child reuses the parent's code"
  6. `Polymorphism` — "Same call, different behaviour"
  7. `Method Overriding` — "Child replaces the parent's version"
  8. `Method Overloading` — "Same name, different inputs"
  9. `Interface` — "A promise every class keeps"
  10. `Composition` — "Objects built from other objects"
- **Tools / Languages Mentioned:** Java, Python.
- **Missing Prerequisites Added:** Software/Server/Data/API basics, Git & Version Control, SOLID Principles.

### Ref 4 — 50 Concepts Asked in Cybersecurity Interviews (`share/r/1CKvd8h5oh/`)
- **Canonical URL:** `https://www.facebook.com/reel/1138312222543677`
- **Creator:** Coder.X
- **Hashtags:** `#cybersecurity #hackers #DevSecOps #InterviewPreparation`
- **Extracted Concepts (50/50 verbatim from video frames):**
  - **01–10 Security Foundations:** CIA triad, Least privilege, Defense in depth, Threat/vuln/risk, Symmetric vs asymmetric, Hashing, Digital signatures, TLS handshake, AuthN vs AuthZ, MFA.
  - **11–20 Network & Web Security:** TCP three-way handshake, DNS security, Firewalls, IDS vs IPS, VPN, Network segmentation, SQL injection, XSS, CSRF, SSRF.
  - **21–30 Attacks & Threats:** Phishing, Ransomware, DDoS, Man-in-the-middle, Privilege escalation, Lateral movement, Zero-day, Social engineering, Supply chain attack, Credential stuffing.
  - **31–40 Detection & Response:** SIEM, EDR, Incident response, Threat hunting, MITRE ATT&CK, Indicators of compromise, Log analysis, Digital forensics, Vulnerability scanning, Penetration testing.
  - **41–50 Cloud, IAM & Governance:** Zero trust, IAM, Secrets management, Shared responsibility, Container security, DevSecOps, Patch management, Risk assessment, Compliance frameworks, Backup & recovery.
- **Tools / Standards Mentioned:** TLS, DNSSEC, CSP, SameSite, MITRE ATT&CK, ISO 27001, SOC 2, RPO/RTO.
- **Up-to-Date Gaps Added:** NIST SP 800-61 Rev. 3 (CSF 2.0 alignment), OWASP Top 10 for LLM Applications 2026 (`LLM01`–`LLM10`).

### Ref 5 — 50 Concepts Asked in DevOps Interviews (`share/r/19qbmGPknk/`)
- **Canonical URL:** `https://www.facebook.com/reel/1156578787177970`
- **Creator:** Coder.X
- **Hashtags:** `#DevOps #Kubernetes #Docker #interviewprep`
- **Extracted Concepts (50/50 — #10, #20, #30, #40, #50 fully recovered on second pass!):**
  - **01–10 DevOps Foundations:** DevOps culture, CI vs CD, CI/CD pipeline, Git branching, Trunk-based development, Infrastructure as code, Immutable infrastructure, Environments, Artifact repository, DORA metrics (`Deploy frequency, lead time, change failure rate and recovery time`).
  - **11–20 Linux & Networking:** Linux processes, File permissions, systemd, Bash scripting, DNS, Load balancer, Reverse proxy, TCP vs UDP, SSH, Cron jobs (`Schedule tasks by time. Log the output and avoid overlapping runs.`).
  - **21–30 Docker & Kubernetes:** Containers vs VMs, Docker image, Dockerfile, Docker volumes, Pod, Deployment, Service, Ingress, ConfigMap & Secret, **#30 `Probes & autoscaling`** (`Readiness and liveness probes guard traffic. HPA scales pods on load.`).
  - **31–40 Cloud, IaC & Delivery:** Terraform, Terraform state, Ansible, Idempotency, Blue-green deployment, Canary release, Rolling update, Feature flags, GitOps, IAM least privilege.
  - **41–50 SRE & Security:** Monitoring vs observability, Metrics/logs/traces, Prometheus & Grafana, SLI/SLO/SLA, Error budget, Alerting, Incident management, Secrets management, **#49** *(title obscured by 30s modal on pass 2; pass-1 title `Shift-left security` + pass-2 verbatim description: `Scan code, dependencies and images in the pipeline before release.`)*, Backups & recovery (`Test restores and set RPO and RTO targets. An untested backup is a guess.`).
- **Tools / Technologies Mentioned:** Git, `ps`, `top`, `kill`, `chmod`, `chown`, `systemd`, Bash (`set -e`), Nginx, SSH, Cron, Docker, Kubernetes (Pod, Deployment, Service, Ingress, ConfigMap, Secret, HPA), Terraform, Ansible (YAML over SSH), Prometheus, Grafana.
- **Up-to-Date Gaps Added:** 5th DORA metric (*Deployment Rework Rate*), OpenTelemetry (OTel), Cloud service models (IaaS/PaaS/SaaS/Serverless/VPC), optional Namespaces & Helm overview.

### Ref 6 — 12 LLM Concepts (`share/r/1Haf2emN1L/`) [NEW]
- **Canonical URL:** `https://www.facebook.com/reel/1893845411968541`
- **Creator:** Code Crack (`CodeCrackAI`)
- **Hashtags:** `#ai #llm #machinelearning`
- **Extracted Concepts (12/12 verbatim):**
  1. `Tokens` — "Text cut into pieces." (`un, believ, able`)
  2. `Context Window` — "How much it can read at once." (example: 20K–200K tokens)
  3. `Embeddings` — "Meaning as numbers." (`[0.12, -0.8, ...]`)
  4. `Temperature` — "How random the next word is." (`0 = same answer | 1 = more varied`)
  5. `System Prompt` — "Rules set before you type." (`be brief, be polite`)
  6. `RAG` — "Look up docs, then answer." (`find, then answer`)
  7. `Fine-Tuning` — "Extra training on your data." (`your examples`)
  8. `Hallucination` — "Confident and wrong." (`made-up source`)
  9. `Tool Calling` — "The model asks your code to act." (`get_weather()`)
  10. `Attention` — "Which words matter to which." (`it → the cat`)
  11. `Quantization` — "Smaller numbers, smaller model." (`4 bits / 3 bits per weight`)
  12. `Evals` — "Tests for model answers." (`4 of 5 passed`)
- **Tools / Technologies Mentioned:** Conceptual (no vendor frameworks named); illustrative `get_weather()` function call.
- **Missing Prerequisites & Modern Gaps Added:** Structured Outputs (JSON Schema), Top-P sampling, LoRA/QLoRA & RLHF/DPO, Vector DBs & hybrid search/reranking, AI Agents & **MCP** (JSON-RPC client–host–server), Prompt Caching/KV Cache/Model Routing/Streaming (TTFT), LLMOps & **OWASP Top 10 for LLM Applications 2026**.

### Ref 7 — System Design Interview Prep: 15 Patterns (`share/r/1JeidhsnYN/`) [NEW]
- **Canonical URL:** `https://www.facebook.com/reel/1191675840017028`
- **Creator:** HackProduct (`@HACKPRODUCT`)
- **Hashtags:** `#systemdesign #systemdesigninterview #interviewprep #softwareengineer #codinginterview` (+ plain tags: `backend distributedsystems softwarearchitecture techinterview faang dataengineering scalability hackproduct`)
- **Extracted Concepts (15/15 verbatim, grouped into 5 problems):**
  - *Read faster:* `01 Caching` ("same data, every time"), `02 Indexing` ("lookups are slow"), `03 Replication` ("too many reads")
  - *Scale out:* `04 Load balancing` ("one server is melting"), `05 Sharding` ("data outgrew one DB"), `06 Consistent hashing` ("nodes come and go")
  - *Control traffic:* `07 API gateway` ("too many endpoints"), `08 Rate limiting` ("one user floods us"), `09 Message queue` ("sudden traffic spikes")
  - *Deliver safely:* `10 Pub/Sub` ("many need one event"), `11 Idempotency` ("charged twice!"), `12 Retry + backoff` ("random timeouts")
  - *Survive failure:* `13 Circuit breaker` ("a dependency is down"), `14 Health checks` ("is that server alive?"), `15 Failover` ("the primary just died")
- **Key Insight Captured From Reel Caption:** *"Naming the pattern is the easy half. Strong candidates also say what it costs. Caching? Stale data. Replication? Lag."* — Every System Design section explicitly includes **Trade-offs & Costs**!
- **Missing Prerequisites & Related Gaps Added:** Client-Server, Monolith vs Microservices, SQL vs NoSQL, Horizontal vs Vertical Scaling, Reverse Proxy (Nginx), API Styles (REST, GraphQL, gRPC, WebSockets/SSE), CAP Theorem & Consistency.


### Ref 8 — DevOps Engineering Roadmap 2027 & 4 Portfolio Projects (`share/r/1GuSCmZQiq/`) [ADDED v2.1.0]
- **Canonical URL:** `https://www.facebook.com/reel/1374559841280052`
- **Creator:** `HelloWorldavani`
- **Hashtags:** `#devops #trending #fyp #cloudcomputing #jobopportunity`
- **Extracted Structure (92 roadmap items across 8 slides + 4 portfolio projects, 23/24 project pills readable):**
  - **Slide 1 — Linux & OS:** Fundamentals, Commands, File System, Permissions, Users & Groups, Process Management, Package Management, Shell/Bash Scripting, Cron Jobs, System Monitoring.
  - **Slide 2 — Networking:** OSI Model, TCP/IP Model, IP Addressing, Subnetting, DNS, DHCP, HTTP/HTTPS, TCP/UDP, Ports & Protocols, Firewalls, Load Balancing, VPN.
  - **Slide 3 — CI/CD & Automation:** Jenkins, GitHub Actions, GitLab CI/CD, Build/Test/Deploy Automation, Pipeline Config & Triggers, Artifact/Release Management, Rollbacks.
  - **Slide 4 — Programming & Version Control:** Bash (variables, functions, loops, conditionals, file/error handling), Git, GitHub, Branches & Merging, Commit/Push, Git Workflows, GitHub Actions.
  - **Slide 5 — Docker & Containers:** Images, Containers, Dockerfile, Docker Compose, Volumes, Networks, Registries, Security, Multi-stage builds, Image Optimization, Deployment.
  - **Slide 6 — Kubernetes:** Architecture, Pods, Deployments, Services, Namespaces, ConfigMaps, Secrets, Ingress, Persistent Volumes (PV/PVC), HPA, Helm Charts, Monitoring.
  - **Slide 7 — Cloud & Infrastructure:** AWS (`EC2`, `S3`, `IAM`, `VPC`), Azure Fundamentals, Terraform, IaC, Ansible, CloudFormation, Auto Scaling, Cloud Security.
  - **Slide 8 — Monitoring & Observability:** Prometheus, Grafana, ELK Stack, Loki, App/Perf Monitoring, Log Management, Metrics, Distributed Tracing, Alerting, Health Checks, Incident Management.
  - **Slide 9 — 4 DevOps Portfolio Projects:**
    1. Kubernetes Deployment Project (YAML manifests, rolling update/rollback, Services & Ingress, scaling/auto-healing, monitoring/logging, security).
    2. Dockerized Web Application (Dockerfile, Compose, container registry, vulnerability scanning, monitoring/logging).
    3. Complete AWS Infrastructure using Terraform (VPC/Subnets/IGW, EC2/S3/RDS, IAM/Security Groups, CloudWatch, Auto Scaling/HA).
    4. Automated CI/CD Pipeline using Jenkins (pipeline design, setup, Git integration, build/test automation, deployment strategies; *6th pill item obscured by caption overlay — not guessed*).
- **New Sections Added in `v2.1.0` From Gap Analysis:**
  - `S1.1.2.6` — Linux Filesystem Hierarchy, Users/Groups & Package Management
  - `S1.1.3.5` — OSI & TCP/IP Models, IP Addressing, Subnetting (CIDR), DHCP & Common Ports
  - `S3.1.1.3` — Core AWS Services Primer & CloudFormation (with Azure/GCP Equivalents)
  - `S3.3.1.4` — Docker Compose & Docker Networks
  - `S3.4.1.6` — Kubernetes Architecture & Persistent Volumes (PV / PVC)
  - `S4.5.1.1` — 4 DevOps Engineering Portfolio Projects (new Module `M4.5`)
  - Plus `S1.1.2.4` enriched with Bash variables/functions/loops/conditionals/file & error handling.
