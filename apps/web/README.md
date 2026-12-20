# Web application

The Next.js and TypeScript starter serves a simple home page. It does not call the API or the AI Service.

See the [starter notes](../../docs/features/web-api-starter.md) for Docker instructions. To run locally later, use Node.js 22 and run `npm install` and `npm run dev` from this folder.

## Unit tests in CI

Run `npm test` here after installing dependencies. The first install generates `package-lock.json`; review and commit it before opening a PR so [Project CI](../../docs/guides/development-workflow.md#shared-pr-ci) can run `npm ci` and the web test.
