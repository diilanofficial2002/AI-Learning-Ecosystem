# AI Learning Ecosystem: MVP architecture

[Documentation index](../index.md) · [Repository layout](#repository-layout) · [Submission and grading](#submission-and-grading) · [Open decisions](#open-decisions)

> **Status:** Target architecture for the MVP. This is not a deployed system. The repository layout below describes where future code should go, not what already exists.

## 1. MVP purpose

Start in one academic program. The first goal is to reduce the manual work of creating and grading assignments. AI can help draft from approved course material and grade submitted work against instructor-defined criteria. Instructors do not monitor each grading job; they review results and exceptions at the end and control when grades are released. Using results to plan the next lesson remains a product goal, not the primary MVP gate. A formal time-saving evaluation is deferred.

## 2. System map

```mermaid
flowchart LR
  Web["Next.js: teacher and student views"]
  Api["FastAPI: application API"]
  Pg["PostgreSQL: course data, submissions, jobs and results"]
  Worker["Grading worker: application backend"]
  AI["Internal AI Service"]
  Hub["Knowledge Hub: approved text and pgvector"]
  Store["Private S3-compatible object storage"]
  Model["Self-hosted open-source model"]

  Web --> Api
  Api --> Pg
  Api --> Store
  Api -->|"request an assessment draft"| AI
  Worker -->|"claim pending jobs and save results"| Pg
  Worker -->|"grade one submitted answer set"| AI
  AI --> Hub
  AI -->|"read authorized source files for indexing"| Store
  AI --> Model
```

| Component | Responsibility and boundary |
| --- | --- |
| **Next.js web** | Teacher and student views. Calls the application API, not the AI Service, database, or model. |
| **FastAPI application API** | Owns course membership, role checks, taught coverage, assessment versions, submissions, and publication. Computes the permitted scope on the server. |
| **Grading worker** | A background process in the application backend. Reads saved jobs, calls the AI Service when needed, and persists results or a retryable failure. It is not the model and does not need a separate public API. |
| **PostgreSQL** | System of record for users, courses, assessment and rubric versions, submissions, grading jobs/results, and file ownership and access metadata. |
| **Knowledge Hub** | Approved course material and searchable passages. Each passage points to a course, topic, source version, and page or section. pgvector is the planned retrieval index, not the original-file store. |
| **Private object store** | Stores uploaded originals and generated artifacts. PostgreSQL stores their object keys and access records. The storage provider is not selected. |
| **AI Service and model runtime** | Separate and internal. The service handles document processing, scoped retrieval, drafting, and proposed grading. It returns structured results; it does not write official grades or publish anything. The model is called on demand. We intend to self-host an open-source model; the specific model and runtime are open. |

The Knowledge Hub is a logical component, not another public application. Its pgvector index may share the PostgreSQL instance initially, while application data and retrieval data retain separate ownership. Browser requests cannot supply trusted course or chapter permissions directly to the AI Service.

## 3. Main data flows

### Assessment drafting

1. The instructor uploads or selects course material and marks what has been taught. **An upload does not mark a topic as taught.**
2. The application API checks membership and supplies the permitted course, taught topics, and approved source versions. The AI Service applies these filters before model input is assembled.
3. The AI Service returns a draft with traceable references or says that evidence is insufficient. The instructor reviews and edits before publishing. Teacher rubrics and answer keys are distinct from student-facing source material.

### Submission and grading

```mermaid
sequenceDiagram
  actor Student
  participant API as FastAPI
  participant DB as PostgreSQL
  participant Worker as Grading worker
  participant AI as AI Service
  actor Teacher

  Student->>API: Submit answers
  API->>DB: Save answers and pending grading job in one transaction
  API-->>Student: Submitted; grading is pending
  Worker->>DB: Claim pending job and read rubric version
  Worker->>AI: Request grading for this job
  AI-->>Worker: Proposed scores, reasons and review flags
  Worker->>DB: Save result or record failure for retry
  Teacher->>API: Review results and exceptions
  Teacher->>API: Approve and release the reviewed results
```

- The student receives confirmation once the database transaction succeeds, without waiting for inference. The worker only calls the AI Service after the submission is saved.
- Use a PostgreSQL-backed job record as the initial design. The worker can retry temporary failures without requiring a new student submission. Reprocessing the same job must not create duplicate grade records. Redis or an external queue is not required by this design and remains an option if needed.
- Bind each job to the submitted assessment and rubric version so later edits do not silently change the scoring criteria. The worker passes only the information needed to grade; the service returns a proposed score, reasons, and review flags.
- Job completion is not grade publication. Keep machine-generated results distinct from instructor-approved results. If a job fails permanently or the service cannot grade a response, show it in the review list rather than publishing a guess.

## Repository layout

The repository root is `AI-Learning-Ecosystem/`. The web, API, worker, AI, migration, and CI directories are scaffolded as placeholders on develop. No application services, migrations, or CI jobs are implemented by this scaffold. The root Compose and environment files and the deployment folders are also scaffolded. The Compose and environment example files contain comments only; there are no configured services, environment values, or deployment manifests.

```text
AI-Learning-Ecosystem/
├── README.md
├── AGENTS.md                         # shared coding-agent rules
├── docs/
│   ├── index.md
│   ├── architecture/architecture.md
│   └── guides/ (development-workflow.md, documentation-guidelines.md)
│   └── features/features-index.md
├── apps/
│   ├── web/                          # Next.js and TypeScript
│   │   ├── src/                      # pages, shared UI and API client
│   │   └── tests/                    # web tests
│   └── api/                          # FastAPI application backend
│       ├── app/                      # HTTP routes and application rules
│       ├── worker/                   # background grading entry point
│       └── tests/                    # API and worker tests
├── services/
│   └── ai/                           # separate internal Python AI Service
│       ├── app/                      # indexing, retrieval, drafting and grading
│       └── tests/                    # scope filters and result format tests
├── db/
│   └── migrations/                   # PostgreSQL schema changes and pgvector setup
├── .github/
│   └── workflows/                    # CI checks
├── deploy/
│   └── k8s/                          # reserved for later; not needed for local MVP work
├── compose.yaml                      # local Compose scaffold; no services yet
└── .env.example                     # placeholder for local environment variables
```

| Put it here | What belongs there |
| --- | --- |
| `apps/web/` | Teacher and student screens, API client, and user-facing states including submitted, grading pending, and results available. No database access, model calls, or signing keys. |
| `apps/api/` | Request validation, permissions, course and assignment logic, durable submissions, grade review/release, and the worker that calls the AI Service. |
| `services/ai/` | File-to-text/indexing logic, scoped retrieval, prompts and model integration, references, and grading output validation. Keep grading rules and publication authority in the application rather than relying on prompts to enforce access. |
| `db/migrations/` | One place for tracked schema changes, including the submission/job records and pgvector setup. Not a place for database dumps, student data, or uploaded documents. |
| `docs/` | Markdown design and workflow notes. Use relative Markdown links so they work in GitHub and Obsidian. |
| `.github/workflows/` | Automated build and test checks, including unit tests before merge. |
| `compose.yaml`, `.env.example`, `deploy/k8s/` | Local service configuration at the root; later infrastructure manifests go in the reserved directory. Keep real credentials outside Git. |

## 5. Safety and acceptance checks

- Start with test accounts and synthetic data. A saved submission survives an AI Service outage, and a retry does not duplicate its grade.
- Documents from another course and future chapters do not enter the generation context. If the approved scope has no usable source, the request produces no publishable draft.
- A student can access the published assessment but cannot access an instructor's draft, answer key, or unreleased grade. Review and release stay under instructor control.
- Store only what the job needs, avoid logging raw student answers or credentials, and do not expose the AI Service publicly.
- Write unit tests for authorization, taught-scope filtering, and job transitions; check the full submission-to-review flow separately when an implementation exists.

## Open decisions

- **Object store:** Private S3-compatible storage is the target. [SeaweedFS](https://github.com/seaweedfs/seaweedfs) and [Garage](https://garagehq.deuxfleurs.fr/) are unranked candidates. [MinIO Community](https://github.com/minio/minio) is source-only and its repository is archived. Before choosing a provider, verify upload, download, and authorized versus cross-course access using synthetic files.
- **Model and ingestion:** Choose the model, embeddings, allowed file types, indexing approach, hosting resources, and which student data the institution allows the model runtime to process.
- **MVP feature boundaries:** Confirm which assessment types, anonymous pre-tests, individual histories, slide creation, and student feedback release timing are in scope. The architecture does not promise those features.
- **Operational details:** Define job retry limits and staff review rules. Consider a separate queue only if the PostgreSQL-backed approach does not meet the workload. The planned Kubernetes directory is reserved; deployment is not configured.
