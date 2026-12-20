# Project documentation

Start here when exploring the repository or when asking an AI coding agent to work on it.

## Product

Discussion only. These notes can change and are not approved implementation requirements. Coding agents should skip this section unless the requesting developer explicitly asks them to work with these notes.

- [Project overview](./product/project-overview.md): purpose, intended users, MVP scope, and current implementation.
- [Product ideas](./product/product-ideas.md): discussion notes, release checkpoints, and open decisions.

## System

- [Architecture](./architecture/architecture.md): system boundaries, how a quiz moves through the system, and the open decisions for the MVP.

## Team guides

- [Development workflow](./guides/development-workflow.md): Issues, branches, unit tests, CI, and pull requests.
- [Documentation guidelines](./guides/documentation-guidelines.md): where to write docs, what to include, and how to link pages for GitHub and Obsidian.

- [Graph View color guide](./guides/obsidian-graph.md): how notes are grouped and colored in Obsidian.

## Features

- [Feature index](./features/features-index.md): feature notes and pointers to the code and tests for each feature.

## Repository entry points

These links work in GitHub and in Obsidian when the project root is opened as the vault.

- [Project README](../README.md)
- [Web](../apps/web/README.md): UI, API client, and web tests.
- [Application API](../apps/api/README.md): API routes, grading worker, and tests.
- [Internal AI Service](../services/ai/README.md): retrieval, grading proposals, and tests.
- [Database migrations](../db/migrations/README.md): PostgreSQL and pgvector.
- [Deployment scaffold](../deploy/README.md): reserved for future configuration.
