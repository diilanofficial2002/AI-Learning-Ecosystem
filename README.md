# AI Learning Ecosystem

**Start here:** [Project documentation](./docs/index.md) for the architecture, development workflow, and writing guidelines.

AI Learning Ecosystem helps instructors see what students did not understand after class and use that feedback to plan the next lesson. The project will start within a single academic program.

## What the platform is designed to do

- **Instructors:** Draft quizzes and assignments from the material they taught, spend less time preparing and grading work, and see which topics the class needs to revisit.
- **Students:** Review instructor-provided material, check their understanding, and see which topics to revisit.
- **Knowledge Hub:** Keep approved course materials in one place. AI-assisted quiz drafts use only material that has already been taught, and instructors review them before sharing them with students.

## Project status

Early development. This README describes the intended features; they are not available yet.

## Local starter

Open Docker Desktop and wait until the engine is running. With Node.js 22 or later installed, run one command from the project root:

```sh
node init-local.mjs
```

The script builds and starts the web and API containers in the background. No host npm or Python install is needed. Open the web at http://localhost:3000 and check the API at http://localhost:8000/health. Stop the local stack with `docker compose down` from the project root.

See the [web and API starter](./docs/features/web-api-starter.md) for details.

Rady for delete