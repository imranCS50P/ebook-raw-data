# Master Curriculum Roadmap, Personas & JSON Schema Specification

**Phase 1 Scope:** Structured Educational Content Collection ONLY.  
*(Explicitly excludes cover designs, illustrations, page layouts, color palettes, typography, decorative formatting, or PDF generation.)*

---

## 1. Domain Expert Personas

Each Domain uses a tailored expert teaching persona so explanations stay practical, accurate, and beginner-friendly:

| Domain | Code | Assigned Expert Persona | Primary Teaching Focus |
|---|---|---|---|
| **Software Development Fundamentals** | `D1` | Senior Software Engineering Instructor | Mental models for code, Linux, Git, networking, and clean OOP |
| **System Design Engineering** | `D2` | Principal Distributed Systems Architect | Scaling patterns, data trade-offs, traffic control, and resilience |
| **Cloud Computing & Infrastructure** | `D3` | Cloud Infrastructure Architect | Cloud models, IaC (Terraform/Ansible), Docker, and Kubernetes |
| **DevOps Engineering & SRE** | `D4` | Staff DevOps & SRE Lead | CI/CD automation, safe releases, DORA 5 metrics, observability, recovery |
| **Cybersecurity Engineering** | `D5` | Principal Cybersecurity & AppSec Engineer | Risk mindset, defense in depth, web/network attacks, SOC, governance |
| **AI Engineering & Neural Networks** | `D6` | Applied AI & ML Educator | How models learn, evaluation pitfalls, and 8 core neural architectures |
| **LLM Engineering & Production AI** | `D7` | Staff LLM Systems & AI Safety Engineer | LLM mechanics, RAG, agents/MCP, evals, optimization, OWASP LLM 2026 |
| **Cross-Domain Synthesis & Roadmap** | `D8` | Principal Engineering Mentor | Integrating all domains in real apps & prioritizing study paths |

---

## 2. Language & Quality Standards

- **Version A (`en`):** Simple, concise, beginner-friendly English. No unexplained jargon; introduce new terms before using them heavily.
- **Version B (`ur_hi`):** Natural, conversational **Roman Urdu**. Retains common English technical terms (`API`, `server`, `database`, `container`, `firewall`, `token`, `cache`). Avoids stiff literal translations and difficult Urdu vocabulary.
- **Parity Rule:** Both language versions deliver **equivalent technical facts, examples, terminology, and conceptual depth**.
- **Priority Tagging:** Every section is tagged `"Essential"` (core foundation/interview must-know) or `"Optional Advanced"` (deeper specialization after mastering essentials).
- **Trade-off Rule:** Especially in System Design, Cloud, DevOps, and LLM Engineering, every pattern states both **why to use it** and **what it costs** (e.g., Caching → stale data; Replication → lag; Microservices → network complexity).

---

## 3. Exact Hierarchy & Numbering Scheme

```
Domain (D1 .. D8)
  └── Learning Path (LP1.1 ..)
        └── Module (M1.1 ..)
              └── Chapter (C1.1.1 ..)
                    └── Section (S1.1.1.1 ..)
                          ├── subtopics[]
                          ├── priority ("Essential" | "Optional Advanced")
                          ├── source_refs[]
                          ├── tools_and_technologies[]
                          ├── explanations_en
                          ├── explanations_ur_hi
                          ├── practical_examples { en[], ur_hi[] }
                          ├── key_terminology[] { term, definition_en, definition_ur_hi }
                          ├── prerequisites[]
                          ├── further_learning_topics[]
                          └── domain_connections[]
```

---

## 4. `ebook_data.json` Schema

```json
{
  "metadata": {
    "title_en": "string",
    "title_ur_hi": "string",
    "phase": "Phase 1 — Structured Educational Content Collection (No Visual/Layout Design)",
    "version": "2.0.0",
    "languages": ["en", "ur_hi"],
    "hierarchy": ["Domain", "Learning Path", "Module", "Chapter", "Section"],
    "standards_verified": ["string"],
    "sources": [{ "id": "string", "url": "string", "creator": "string", "status": "string", "extracted_count": 0 }],
    "counts": {
      "domains": 8,
      "learning_paths": 0,
      "modules": 0,
      "chapters": 0,
      "sections": 0,
      "essential_sections": 0,
      "optional_advanced_sections": 0
    }
  },
  "domains": [
    {
      "id": "D1",
      "order": 1,
      "title_en": "string",
      "title_ur_hi": "string",
      "persona": "string",
      "overview_en": "string",
      "overview_ur_hi": "string",
      "learning_paths": [
        {
          "id": "LP1.1",
          "title_en": "string",
          "title_ur_hi": "string",
          "goal_en": "string",
          "goal_ur_hi": "string",
          "modules": [
            {
              "id": "M1.1",
              "title_en": "string",
              "title_ur_hi": "string",
              "chapters": [
                {
                  "id": "C1.1.1",
                  "title_en": "string",
                  "title_ur_hi": "string",
                  "sections": [
                    {
                      "id": "S1.1.1.1",
                      "title_en": "string",
                      "title_ur_hi": "string",
                      "priority": "Essential | Optional Advanced",
                      "source_refs": ["string"],
                      "tools_and_technologies": ["string"],
                      "subtopics": ["string"],
                      "explanations_en": "string",
                      "explanations_ur_hi": "string",
                      "practical_examples": {
                        "en": ["string"],
                        "ur_hi": ["string"]
                      },
                      "key_terminology": [
                        { "term": "string", "definition_en": "string", "definition_ur_hi": "string" }
                      ],
                      "prerequisites": ["string"],
                      "further_learning_topics": ["string"],
                      "domain_connections": ["string"]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```
