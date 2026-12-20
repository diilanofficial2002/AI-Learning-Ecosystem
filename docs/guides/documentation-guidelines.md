# Documentation guidelines

Start at the [docs index](../index.md). These rules apply to contributors and coding agents.

## Where to write

| Location | What belongs there |
| --- | --- |
| Root README.md | Project overview, quick start, and a link to the docs. |
| Component README, such as apps/web/README.md | How to run and test that component, a short folder map, and links to deeper docs. |
| docs/features/ | One page per feature, including features that span the web, API, and AI service. Use lowercase kebab-case names such as assignment-submission.md. |
| [Architecture](../architecture/architecture.md) | System-wide boundaries, responsibilities, and design decisions. |
| docs/guides/ | Team practices, including development workflow and these documentation rules. |

Update the existing page before creating a new one. Do not duplicate feature details in component READMEs or write a separate page for every source file.

## What to include on a feature page

- Who uses the feature and what they can do.
- The main user flow and how data moves between the components involved.
- The key source paths, relevant tests, and what each is responsible for. Use relative Markdown links where the destination is inside the vault. For files outside a docs-only vault, list their exact repo-relative paths so agents can open them directly. Do not write a separate note for every function.
- How to verify the behavior, including important edge cases or limits. Separate implemented behavior from future plans.

## Link pages for GitHub and Obsidian

- Use standard relative Markdown links, not wiki links or absolute paths on your computer. From a feature page inside docs/features/, use `[Architecture](../architecture/architecture.md)`, for example.
- Add each feature page to the [feature index](../features/features-index.md). Link to that note from the relevant component README as soon as the links are useful.
- Link directly to related pages where it helps the reader. Check that every new or changed link points to an existing file and that its case matches.
- See the [Graph View color guide](./obsidian-graph.md) to group new notes and link features to code. Share only the approved graph.json presets; keep all other Obsidian settings local.

## Include docs in the same pull request

For every local commit, review the documentation and links affected by that commit. Update them in the same commit whenever the change makes them incomplete or inaccurate. After push approval and before pushing the completed feature, double-check that the documentation reflects all outgoing commits. Include the final documentation in the same pull request as the feature. If the existing docs are still accurate, no edit is needed.

### Required check before pushing a completed feature

1. Get explicit approval to push from the developer directing the agent. Approval is for the agreed remote branch and work only; see the [push approval rules](./development-workflow.md#local-commits-and-push-approval).
2. After approval and before pushing, check that the feature page and related links reflect the completed code and that any required updates are committed.
3. If anything is missing or stale, update it, verify the links, and commit the docs locally before pushing. Do not push the completed feature without its current docs. If the docs commit was not covered by the developer's approval, show the updated commit list and confirm before pushing.
