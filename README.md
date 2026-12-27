# Modern Tech Engineering Ebook — Structured Raw Data (v2.1.0)

Bilingual (**Simple English** + **Roman Urdu**) Phase 1 educational dataset covering **8 domains, 15 learning paths, 33 modules, 35 chapters, and 106 sections** (`96 Essential`, `10 Optional Advanced`), built from **8 Facebook references** (7 accessible reels verified verbatim + 1 login-walled post honestly excluded) and **2025–2026 engineering standards**.

## Files

| File | Description |
|---|---|
| [`ebook_raw_data_MASTER.md`](ebook_raw_data_MASTER.md) | **All-in-one Master Markdown file** combining the full study guide, source audit, curriculum/schema spec, and 1-to-1 coverage checklist. |
| [`ebook_data.json`](ebook_data.json) | Validated JSON dataset (`Domain → Learning Path → Module → Chapter → Section`) with 1-to-1 English ↔ Roman Urdu parity. |
| [`ebook_study_guide_bilingual.md`](ebook_study_guide_bilingual.md) | Full bilingual study guide (`D1`–`D8`) in clean Markdown. |
| [`00_source_audit.md`](00_source_audit.md) | Audit of all 8 Facebook reference URLs (incl. **Ref8**: DevOps 2027 Roadmap + 4 Portfolio Projects; `Ref2` login wall noted) + 2025–2026 standards verified. |
| [`01_curriculum_and_schema.md`](01_curriculum_and_schema.md) | Expert personas, language/quality standards, hierarchy numbering, and JSON schema. |
| [`02_coverage_checklist.md`](02_coverage_checklist.md) | Automated 1-to-1 mapping of extracted reel concepts to section IDs. |

## What's New in v2.1.0 (from Ref8 — `share/r/1GuSCmZQiq/`)

- `S1.1.2.6` — Linux Filesystem Hierarchy, Users/Groups & Package Management (`apt`, `dnf`/`yum`, `sudo`)
- `S1.1.3.5` — OSI & TCP/IP Models, IP Addressing, Subnetting (CIDR), DHCP & Common Ports
- `S3.1.1.3` — Core AWS Services Primer (`EC2`, `S3`, `RDS`, `IAM`, `VPC/IGW`, `CloudWatch`) & `CloudFormation` (with Azure/GCP equivalents)
- `S3.3.1.4` — Docker Compose & Docker Networks
- `S3.4.1.6` — Kubernetes Architecture (Control Plane vs Worker Nodes) & Persistent Volumes (`PV`/`PVC`)
- `S4.5.1.1` *(New Module `M4.5`)* — 4 DevOps Engineering Portfolio Projects (Kubernetes, Dockerized Web App, AWS + Terraform, Jenkins CI/CD)
- Enriched `S1.1.2.4` with Bash variables, functions, loops, conditionals, file & error handling.

## Domains Covered

- **D1** Software Development Fundamentals (Web, APIs, Git, Linux, OSI/TCP-IP/CIDR/DHCP/Ports, 10 OOP Concepts, SOLID)
- **D2** System Design Engineering (Architecture, SQL/NoSQL, API Styles, 15 Patterns with trade-offs/costs, CAP)
- **D3** Cloud Computing & Infrastructure (IaaS/PaaS/SaaS/VPC, AWS Core & CloudFormation, Shared Responsibility, Terraform, Ansible, Docker & Compose/Networks, Kubernetes Architecture/PV/PVC)
- **D4** DevOps Engineering & SRE (CI/CD, Branching, DORA 5 Metrics, Release Strategies, GitOps, Observability, SLOs, Recovery, 4 Portfolio Projects)
- **D5** Cybersecurity Engineering (50 Core Concepts + NIST SP 800-61 Rev. 3 / CSF 2.0)
- **D6** AI Engineering & Neural Networks (ML Foundations + 8 Core Neural Networks)
- **D7** LLM Engineering & Production AI (12 LLM Concepts, MCP, Evals, Optimization, OWASP LLM Top 10 2026)
- **D8** Cross-Domain Synthesis & Complete Learning Roadmap
