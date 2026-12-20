# AI Learning Ecosystem: Product ideas

[Documentation index](../index.md) | [Project overview](./project-overview.md) | [MVP architecture](../architecture/architecture.md)

This note captures ideas from product discussions. Items outside the working MVP are proposals, not commitments or permission to build them.

## Development checkpoints

| Checkpoint | Intent | Boundary |
| --- | --- | --- |
| MVP | Prove the assignment workflow in one academic program: draft, publish, submit, propose grades, and release reviewed results. | Reduce manual preparation and grading first. Formal time-savings evaluation is deferred. |
| First release | Decide what is needed for wider routine use after the MVP. | Scope, readiness criteria, and rollout timing are still open. Keep initial test identities replaceable by university sign-in. |
| Broader ecosystem | Help instructors adapt the next class and students target their gaps, then expand gradually. | Agree on the evidence, privacy model, and scope before expanding. |

## Ideas to revisit

- **Student learning:** Let students review approved material and identify gaps through low-stakes checks. Consider anonymous pre-/post-tests for class-level signals, separate from identified assignments used for individual progress.
- **Teaching feedback:** Consider anonymous feedback on slides or teaching materials. Surface common gaps so instructors can decide what to reteach rather than treating AI summaries as final judgments.
- **Teaching materials:** Explore drafting slides from the Knowledge Hub and revising them based on recurring student feedback, with instructor review.
- **Deployment and data ownership:** Explore university-hosted deployment if institutions need to keep data on their own servers. The current direction is a self-hosted open-source model rather than a model subscription; the model, hosting arrangements, and running costs remain open.

## Open decisions

- Which assessment types belong in the first release, and when should students see scores, explanations, or feedback?
- Which results should be visible at individual versus class level, and what must remain anonymous?
- What evidence shows the first release is ready to expand? When formal evaluation starts, separate assignment time saved (including AI correction time) from whether instructors can make better next-class decisions.
- What are the requirements for university sign-in, data retention, and institution-managed hosting before expanding beyond the initial program?
