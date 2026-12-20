# Web application

Reserved for the Next.js and TypeScript frontend. Add UI and the API client under src/, and web tests under tests/. The browser talks to the application API only. No web runtime is configured yet.

See the [MVP architecture](../../docs/architecture/architecture.md).

## Unit tests in CI

Use Node.js 22 and npm. When introducing the web app, commit package.json, package-lock.json, and real tests under tests/. Set the npm test script to run once and exit, failing when no tests run. [Project CI](../../docs/guides/development-workflow.md#shared-pr-ci) runs npm ci and npm test for pull requests targeting develop.
