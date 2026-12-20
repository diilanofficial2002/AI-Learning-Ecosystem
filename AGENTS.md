# AGENTS.md

These repository-wide rules apply to coding agents and contributors working on AI Learning Ecosystem.

## Start here

- Read [README](./README.md), then use the [docs index](./docs/index.md) to find the relevant sections of the [MVP architecture](./docs/architecture/architecture.md) and [development workflow](./docs/guides/development-workflow.md).
- Navigate by task: from the [docs index](./docs/index.md), open the relevant [feature note](./docs/features/features-index.md) or component README. Follow its pointers to the code and tests involved. Read only what is relevant to the Issue and expand to other components when the change crosses a boundary. Follow the [documentation guidelines](./docs/guides/documentation-guidelines.md#link-pages-for-github-and-obsidian) when adding or updating those pointers.
- Skip `docs/product/` during implementation, review, and testing. It contains draft product notes, not approved requirements. Read it only when the requesting developer explicitly asks you to work with those notes. Implement against the assigned Issue and its approved acceptance criteria; ask the developer if a requirement is missing or unclear.
- Read the assigned Issue and its acceptance criteria before editing. Treat proposed folders, tools, and open decisions as plans, not as working features or permission to implement them.
- Stay within the Issue. Preserve existing user changes. Ask before changing a shared API, schema, architectural boundary, or adding a dependency outside the approved scope.

## Where changes belong

- All contributors and agents must write or update repository documentation in English, including READMEs and notes under docs/.
- `apps/web/`: Next.js screens and browser-side API calls. The browser calls the application API, not the database, AI Service, or model.
- `apps/api/`: FastAPI, permissions, assessment and submission lifecycle, grade review and release, and the grading worker.
- `services/ai/`: internal document processing, scoped retrieval, AI drafting, and proposed grading. The service must not publish assessments or release official grades.
- `db/migrations/`: versioned database changes; never include student records or database dumps.
- `docs/`: Read and follow the [documentation guidelines](./docs/guides/documentation-guidelines.md) before creating or updating documentation. Use the [Graph View color guide](./docs/guides/obsidian-graph.md) to group new notes and connect them to code.

## Product rules to preserve

- Uploading a document does not mark its topic as taught. Filter AI retrieval by authorized course, approved source version, and taught topics.
- Save the submission and its grading job before calling AI. AI results are proposals. Instructors control release; failed grading must not discard an accepted submission.
- Use synthetic data for development and tests. Never commit credentials, real student data, or local `.env` files. Do not send student data to an unapproved external service.

## Git, tests, and handoff

- Follow the [development workflow](./docs/guides/development-workflow.md) for branches, commits, PRs, and code comments. Read its [commit message](./docs/guides/development-workflow.md#commit-messages) and [code comment](./docs/guides/development-workflow.md#code-comments) rules before contributing. Follow the [local commit and push approval rules](./docs/guides/development-workflow.md#local-commits-and-push-approval). Do not create a PR unless requested.
- Add or update unit tests for changed behavior and important edge cases. Run the relevant documented checks if available; do not invent commands or claim a test passed when it did not run. For docs-only changes, check Markdown links and rendering.
- Before handoff, inspect the diff. Report what changed, the checks actually run and their results, and anything still unverified.
