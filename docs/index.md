# Project documentation

Start here when exploring the repository or when asking an AI coding agent to work on it.

## System

- [Architecture](./architecture/architecture.md): system boundaries, how a quiz moves through the system, and the open decisions for the MVP.

## Team guides

- [Development workflow](./guides/development-workflow.md): Issues, branches, unit tests, CI, and pull requests.
- [Documentation guidelines](./guides/documentation-guidelines.md): where to write docs, what to include, and how to link pages for GitHub and Obsidian.

- [Graph View color guide](./guides/obsidian-graph.md): how notes are grouped and colored in Obsidian.

## Features

- [Feature index](./features/features-index.md): feature notes and pointers to the code and tests for each feature.

## Repository entry points

These links open in GitHub or when the project root is the Obsidian vault. With docs/ as the vault, use the paths to locate files in the repository.

- [Project README](../README.md)
- [Web](../apps/web/README.md): UI, API client, and web tests.
- [Application API](../apps/api/README.md): API routes, grading worker, and tests.
- [Internal AI Service](../services/ai/README.md): retrieval, grading proposals, and tests.
- [Database migrations](../db/migrations/README.md): PostgreSQL and pgvector.
- [Deployment scaffold](../deploy/README.md): reserved for future configuration.
