# AI Learning Ecosystem: Project overview

[Documentation index](../index.md) | [Product ideas](./product-ideas.md) | [MVP architecture](../architecture/architecture.md)

AI Learning Ecosystem helps instructors spend less time creating and grading assignments. Over time, it should also help instructors see what students did not understand after class and decide what to revisit in the next lesson. AI assists with drafting and grading; instructors retain control over what is published and which results are released.

## Who it serves

- **Instructors** organize approved course material in the Knowledge Hub, mark which topics have been taught, review AI-drafted assignments, and review proposed grades against their rubric.
- **Students** review instructor-approved material, submit assignments, and use released results to see what they should revisit.

## Where the MVP starts

Start in one academic program. The first goal is to reduce manual assignment preparation and grading through one complete workflow:

1. An instructor approves course material and marks what has been taught. Uploading a file does not mark a topic as taught.
2. AI drafts an assignment from approved material for the course and taught topics. The instructor reviews and publishes the assignment.
3. A student submits their work. The system saves the submission before AI grading starts.
4. AI proposes grades against the instructor's rubric. The instructor reviews results and exceptions, then decides when to release them.

Using results to plan the next class remains a broader product goal, not the primary MVP gate. See [Product ideas](./product-ideas.md) for options still under discussion.

## Current implementation

The runnable starter is a Next.js homepage and a FastAPI liveness endpoint, launched locally with Docker Compose. The Knowledge Hub, assignment workflow, and AI grading described above are planned, not features of the starter. See the [Web and API starter](../features/web-api-starter.md) for setup, code, and tests.
